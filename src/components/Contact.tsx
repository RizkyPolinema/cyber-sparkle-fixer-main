import { Mail, MapPin, Phone, Github, Linkedin, Instagram } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Contact = () => {
  const contactInfo = [
    { icon: Mail, label: "Email", value: "rbrizky173@gmail.com", href: "mailto:rbrizky173@gmail.com" },
    { icon: Phone, label: "Phone", value: "+62 817-5755-069", href: "tel:+6281757550692" },
    { icon: MapPin, label: "Location", value: "Surabaya Regency, East Java, Indonesia", href: "#" },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/RizkyPolinema", color: "hover:text-foreground" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/rb-rizky-a5b6ab383/", color: "hover:text-primary" },
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/rb_rizkys?", color: "hover:text-secondary" },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col justify-center items-center">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="cyber-text">Get In Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start your next project? Let's collaborate and bring your ideas to life.
          </p>
        </div>

        {/* Contact Info & Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl">
          {/* Contact Info */}
          <div className="flex flex-col space-y-6">
            {contactInfo.map(({ icon: Icon, label, value, href }, index) => (
              <a
                key={label}
                href={href}
                className="flex items-center space-x-4 p-4 rounded-lg bg-card cyber-border hover:cyber-glow transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-full bg-primary/10 border border-primary/20">
                  <Icon className="h-6 w-6 text-primary group-hover:animate-float" />
                </div>
                <div className="flex flex-col items-start">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="font-medium text-foreground">{value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Social Links */}
          <Card className="cyber-border hover:cyber-glow transition-all duration-300 w-full">
            <CardHeader className="text-center">
              <CardTitle>Follow Me</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-6">
              <div className="flex space-x-4 justify-center items-center">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full bg-muted hover:bg-muted/80 transition-all duration-300 group cyber-glow ${color}`}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5 group-hover:animate-float" />
                  </a>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border border-border text-center">
                <p className="text-sm text-muted-foreground">
                  💼 Available for freelance projects and full-time opportunities. Let's create something amazing together!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
