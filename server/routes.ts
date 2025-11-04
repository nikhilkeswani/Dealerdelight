import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertUserSchema, insertBusinessDetailsSchema, insertVehicleSchema } from "@shared/schema";
import { sendLeadNotification, sendWelcomeEmail } from "./email";
import { randomBytes } from "crypto";
import bcrypt from "bcrypt";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";

// Simple in-memory session storage (in production, use Redis or database)
const sessions = new Set<string>();
const userSessions = new Map<string, string>(); // token -> userId

// Testing emails that bypass trial restrictions
const TESTING_EMAILS = ['test@dealerdelight.com'];

// Middleware to check admin authentication
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const sessionToken = req.headers.authorization?.replace("Bearer ", "");
  
  if (!sessionToken || !sessions.has(sessionToken)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  next();
}

// Middleware to check user authentication
function requireAuth(req: Request, res: Response, next: NextFunction) {
  const sessionToken = req.headers.authorization?.replace("Bearer ", "");
  
  if (!sessionToken || !userSessions.has(sessionToken)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  // Attach userId to request
  (req as any).userId = userSessions.get(sessionToken);
  next();
}

// Generate a cryptographically secure session token
function generateToken(): string {
  return randomBytes(32).toString('hex');
}

// Generate URL-friendly slug from dealership name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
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

  // POST /api/auth/register - User registration
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, dealershipName } = insertUserSchema.parse(req.body);
      
      // Check if email already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }
      
      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);
      
      // Generate slug from dealership name
      const slug = generateSlug(dealershipName);
      
      // Set trial dates (14 days from now, or 9999 days for testing emails)
      const trialStartsAt = new Date();
      const trialEndsAt = new Date();
      const isTestingEmail = TESTING_EMAILS.includes(email.toLowerCase());
      trialEndsAt.setDate(trialEndsAt.getDate() + (isTestingEmail ? 9999 : 14));
      
      // Create dealership first (no default template - user must choose)
      const dealership = await storage.createDealership({
        name: dealershipName,
        slug,
        templateStyle: '',
        trialStartsAt,
        trialEndsAt,
        subscriptionStatus: 'trial',
      });
      
      // Create user linked to dealership
      const user = await storage.createUser({
        email,
        passwordHash,
        dealershipId: dealership.id,
      });
      
      // Create session token
      const token = generateToken();
      userSessions.set(token, user.id);
      
      // Send welcome email (don't block on this)
      try {
        await sendWelcomeEmail({
          email: user.email,
          dealershipName: dealership.name,
          trialEndsAt: dealership.trialEndsAt,
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
        // Continue anyway - don't block signup
      }
      
      // Return user data without password hash
      res.json({ 
        token,
        user: {
          id: user.id,
          email: user.email,
          dealershipId: user.dealershipId,
        },
        dealership
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Registration failed" 
      });
    }
  });

  // POST /api/auth/login - User login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password required" });
      }
      
      // Find user by email
      const user = await storage.getUserByEmail(email);
      if (!user || !user.passwordHash) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Verify password
      const isValid = await bcrypt.compare(password, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Get dealership
      const dealership = user.dealershipId ? await storage.getDealership(user.dealershipId) : null;
      
      // Create session
      const token = generateToken();
      userSessions.set(token, user.id);
      
      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          dealershipId: user.dealershipId,
        },
        dealership
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // POST /api/auth/logout - User logout
  app.post("/api/auth/logout", requireAuth, (req, res) => {
    const sessionToken = req.headers.authorization?.replace("Bearer ", "");
    if (sessionToken) {
      userSessions.delete(sessionToken);
    }
    res.json({ success: true });
  });

  // GET /api/auth/me - Get current user and dealership
  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const dealership = user.dealershipId ? await storage.getDealership(user.dealershipId) : null;
      const vehicleCount = dealership ? await storage.getVehicleCount(dealership.id) : 0;
      
      res.json({
        user: {
          id: user.id,
          email: user.email,
          dealershipId: user.dealershipId,
        },
        dealership,
        vehicleCount
      });
    } catch (error) {
      console.error("Get current user error:", error);
      res.status(500).json({ error: "Failed to get user data" });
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

  // PATCH /api/dealerships/:id - Update dealership
  app.patch("/api/dealerships/:id", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const dealershipId = req.params.id;
      const { templateStyle, name } = req.body;
      
      // Get user to verify ownership
      const user = await storage.getUser(userId);
      if (!user || user.dealershipId !== dealershipId) {
        return res.status(403).json({ error: "Forbidden: You don't own this dealership" });
      }
      
      // Update dealership
      const updateData: any = {};
      if (templateStyle) updateData.templateStyle = templateStyle;
      if (name) {
        updateData.name = name;
        updateData.slug = generateSlug(name);
      }
      
      const dealership = await storage.updateDealership(dealershipId, updateData);
      res.json(dealership);
    } catch (error) {
      console.error("Error updating dealership:", error);
      res.status(500).json({ error: "Failed to update dealership" });
    }
  });

  // PATCH /api/dealerships/:id/business-details - Update business details
  app.patch("/api/dealerships/:id/business-details", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const dealershipId = req.params.id;
      
      // Get user to verify ownership
      const user = await storage.getUser(userId);
      if (!user || user.dealershipId !== dealershipId) {
        return res.status(403).json({ error: "Forbidden: You don't own this dealership" });
      }
      
      // Validate business details
      const validatedData = insertBusinessDetailsSchema.parse(req.body);
      
      // Update dealership with business details
      const dealership = await storage.updateDealership(dealershipId, validatedData);
      res.json(dealership);
    } catch (error) {
      console.error("Error updating business details:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Failed to update business details" 
      });
    }
  });

  // PATCH /api/dealerships/:id/logo - Update dealership logo
  app.patch("/api/dealerships/:id/logo", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const dealershipId = req.params.id;
      const { logoUrl } = req.body;
      
      // Validate logoUrl is not empty
      if (!logoUrl || logoUrl.trim() === '') {
        return res.status(400).json({ error: "Logo URL is required and cannot be empty" });
      }
      
      // Get user to verify ownership
      const user = await storage.getUser(userId);
      if (!user || user.dealershipId !== dealershipId) {
        return res.status(403).json({ error: "Forbidden: You don't own this dealership" });
      }
      
      // Update dealership with logo
      const dealership = await storage.updateDealership(dealershipId, { logoUrl });
      res.json(dealership);
    } catch (error) {
      console.error("Error updating logo:", error);
      res.status(500).json({ error: "Failed to update logo" });
    }
  });

  // POST /api/objects/upload - Get presigned URL for uploading files
  app.post("/api/objects/upload", requireAuth, async (req, res) => {
    try {
      // Note: File validation happens server-side after upload in the save endpoint
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  // PATCH /api/dealership/logo/upload - Save uploaded logo with ACL and validation
  app.patch("/api/dealership/logo/upload", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const { logoUrl } = req.body;
      
      if (!logoUrl) {
        return res.status(400).json({ error: "logoUrl is required" });
      }
      
      // Get user's dealership
      const user = await storage.getUser(userId);
      if (!user || !user.dealershipId) {
        return res.status(403).json({ error: "User does not have a dealership" });
      }
      
      const objectStorageService = new ObjectStorageService();
      
      // Server-side validation: Verify file exists and check metadata
      try {
        const objectFile = await objectStorageService.getObjectEntityFile(
          objectStorageService.normalizeObjectEntityPath(logoUrl)
        );
        
        const [metadata] = await objectFile.getMetadata();
        const contentType = metadata.contentType || '';
        const fileSize = Number(metadata.size) || 0;
        
        // Validate content type (must be image)
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
        if (!allowedTypes.includes(contentType.toLowerCase())) {
          return res.status(400).json({ 
            error: "Invalid file type. Only images (JPEG, PNG, GIF, WebP, SVG) are allowed." 
          });
        }
        
        // Validate file size (5MB max)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (fileSize > maxSize) {
          return res.status(400).json({ 
            error: `File size exceeds maximum of ${(maxSize / 1024 / 1024).toFixed(1)}MB` 
          });
        }
      } catch (validateError) {
        console.error("File validation error:", validateError);
        return res.status(400).json({ error: "Invalid or inaccessible file" });
      }
      
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        logoUrl,
        {
          owner: userId,
          visibility: "public",
        },
      );
      
      // Update dealership with new logo path
      const dealership = await storage.updateDealership(user.dealershipId, { 
        logoUrl: objectPath 
      });
      
      res.json({
        objectPath: objectPath,
        dealership,
      });
    } catch (error) {
      console.error("Error saving uploaded logo:", error);
      res.status(500).json({ error: "Failed to save logo" });
    }
  });

  // GET /objects/:objectPath(*) - Serve uploaded files
  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      const canAccess = await objectStorageService.canAccessObjectEntity({
        objectFile,
        userId: (req as any).userId,
      });
      if (!canAccess) {
        return res.sendStatus(401);
      }
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error accessing object:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  // POST /api/dealerships/:id/vehicles - Add a vehicle
  app.post("/api/dealerships/:id/vehicles", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const dealershipId = req.params.id;
      
      // Get user to verify ownership
      const user = await storage.getUser(userId);
      if (!user || user.dealershipId !== dealershipId) {
        return res.status(403).json({ error: "Forbidden: You don't own this dealership" });
      }
      
      // Validate vehicle data
      const validatedData = insertVehicleSchema.parse(req.body);
      
      // Create vehicle
      const vehicle = await storage.createVehicle(dealershipId, validatedData);
      res.json(vehicle);
    } catch (error) {
      console.error("Error creating vehicle:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Failed to create vehicle" 
      });
    }
  });

  // GET /api/dealerships/:id/vehicles - Get all vehicles for a dealership
  app.get("/api/dealerships/:id/vehicles", requireAuth, async (req, res) => {
    try {
      const userId = (req as any).userId;
      const dealershipId = req.params.id;
      
      // Get user to verify ownership
      const user = await storage.getUser(userId);
      if (!user || user.dealershipId !== dealershipId) {
        return res.status(403).json({ error: "Forbidden: You don't own this dealership" });
      }
      
      const vehicles = await storage.getVehiclesByDealership(dealershipId);
      res.json(vehicles);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      res.status(500).json({ error: "Failed to fetch vehicles" });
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
