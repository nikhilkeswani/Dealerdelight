import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { sendLeadNotification } from "./email";
import { randomBytes } from "crypto";

// Simple in-memory session storage (in production, use Redis or database)
const sessions = new Set<string>();

// Middleware to check admin authentication
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const sessionToken = req.headers.authorization?.replace("Bearer ", "");
  
  if (!sessionToken || !sessions.has(sessionToken)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  next();
}

// Generate a cryptographically secure session token
function generateToken(): string {
  return randomBytes(32).toString('hex');
}

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/admin/login - Admin login with password
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    
    if (!ADMIN_PASSWORD) {
      console.error("ADMIN_PASSWORD environment variable is not set");
      return res.status(500).json({ error: "Server configuration error" });
    }
    
    if (password === ADMIN_PASSWORD) {
      const token = generateToken();
      sessions.add(token);
      res.json({ token });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });
  // POST /api/leads - Create a new lead and send notification email
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      
      // Create lead in database
      const lead = await storage.createLead(validatedData);
      
      // Send email notification
      try {
        await sendLeadNotification({
          name: lead.name,
          email: lead.email,
          countryCode: lead.countryCode,
          phone: lead.phone,
          dealershipName: lead.dealershipName,
          dealerWebsite: lead.dealerWebsite || undefined,
          message: lead.message || undefined
        });
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
        // Continue even if email fails - lead is still saved
      }
      
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Failed to create lead" 
      });
    }
  });

  // GET /api/leads - Get all leads (protected, admin only)
  app.get("/api/leads", requireAdmin, async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  // Test endpoint to check email configuration
  app.get("/api/test-email", async (req, res) => {
    try {
      await sendLeadNotification({
        name: "Test User",
        email: "test@example.com",
        countryCode: "+1",
        phone: "1234567890",
        dealershipName: "Test Dealership",
        dealerWebsite: "https://test-dealership.com",
        message: "This is a test email"
      });
      res.json({ success: true, message: "Email sent successfully" });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown error",
        details: error
      });
    }
  });

  // GET /sitemap.xml - Generate dynamic sitemap for SEO
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const currentDate = new Date().toISOString();
    
    // Only public pages - exclude /admin (password-protected)
    const pages = [
      { url: '/', changefreq: 'weekly', priority: 1.0 },
      { url: '/demo', changefreq: 'weekly', priority: 0.8 }
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  // GET /robots.txt - Guide search engine crawlers
  app.get("/robots.txt", (req, res) => {
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml`;

    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
  });

  const httpServer = createServer(app);

  return httpServer;
}
