import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(215_90%_35%)] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8">
          <div>
            <h3 className="font-heading font-bold text-2xl mb-4">DealerDelight</h3>
            <p className="text-white/80 leading-relaxed">
              Modern websites and CRM platform designed specifically for auto dealerships.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-features">Features</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-templates">Templates</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-pricing">Pricing</a></li>
              <li><a href="/demo" className="text-white/80 hover:text-white transition-colors" data-testid="link-demo">Demo</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-help">Help Center</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-blog">Blog</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-guides">Guides</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="link-api">API Docs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-white/80">hello@dealerdelight.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-white/80">+1 (888) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-white/80">San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm">
              © 2025 DealerDelight. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/80 hover:text-white text-sm transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <a href="#" className="text-white/80 hover:text-white text-sm transition-colors" data-testid="link-terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
