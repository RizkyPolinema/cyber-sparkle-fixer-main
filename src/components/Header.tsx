import { useState } from "react";
import { Menu, X, Code, User, Briefcase, Mail, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { icon: User, label: "About", href: "#about" },
    { icon: Code, label: "Skills", href: "#skills" },
    { icon: Briefcase, label: "Projects", href: "#projects" },
    { icon: Award, label: "Certificates", href: "#certificates" },
    { icon: Mail, label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-cyber rounded-lg flex items-center justify-center">
              <Code className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold cyber-text">CyberSparkle</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map(({ icon: Icon, label, href }) => (
              <button
                key={label}
                onClick={() => scrollToSection(href)}
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-300 group"
              >
                <Icon className="h-4 w-4 group-hover:animate-float" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden cyber-glow"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-lg border-b border-border animate-slide-in">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            {navItems.map(({ icon: Icon, label, href }) => (
              <button
                key={label}
                onClick={() => scrollToSection(href)}
                className="flex items-center space-x-3 w-full text-left p-3 rounded-lg hover:bg-muted transition-colors duration-300 group"
              >
                <Icon className="h-5 w-5 text-primary group-hover:animate-float" />
                <span className="text-foreground">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;