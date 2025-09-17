import { Heart, Code } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left side - Brand */}
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-gradient-cyber rounded-md flex items-center justify-center">
              <Code className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold cyber-text">CyberSparkle</span>
          </div>

          {/* Center - Copyright */}
          <div className="flex items-center space-x-2 text-muted-foreground text-sm">
            <span>© {currentYear} CyberSparkle Portfolio.</span>
            <Heart className="h-4 w-4 text-primary animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;