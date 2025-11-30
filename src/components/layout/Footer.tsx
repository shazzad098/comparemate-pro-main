import { Link } from 'react-router-dom';
import { BarChart2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <BarChart2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">CompareMate</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The unbiased hardware comparison engine. Make informed decisions with data-driven insights.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/browse/smartphone" className="hover:text-primary transition-colors">Smartphones</Link></li>
              <li><Link to="/browse/cpu" className="hover:text-primary transition-colors">CPUs</Link></li>
              <li><Link to="/browse/gpu" className="hover:text-primary transition-colors">GPUs</Link></li>
              <li><Link to="/browse/ram" className="hover:text-primary transition-colors">RAM</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/compare" className="hover:text-primary transition-colors">Compare</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CompareMate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
