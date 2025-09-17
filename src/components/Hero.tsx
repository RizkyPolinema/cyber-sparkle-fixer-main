import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/cyber-hero.jpg";
import Lottie from "lottie-react";
import codingAnimation from "@/assets/Coding.json"; // pastikan path sesuai
import { useEffect, useState } from "react";

// Komponen TypingText
const TypingText = ({
  text,
  highlightWords = [],
  speed = 30,
}: {
  text: string;
  highlightWords?: string[];
  speed?: number;
}) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text[index]);
      index++;
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  // Render highlight
  const renderText = () => {
    if (!displayedText) return null;

    if (highlightWords.length === 0) return displayedText;

    const parts = displayedText.split(
      new RegExp(`(${highlightWords.join("|")})`, "gi")
    );
    return parts.map((part, i) =>
      highlightWords.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
        <span key={i} className="text-primary font-semibold">
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return <span>{renderText()}</span>;
};



const Hero = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-dark opacity-90" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 animate-slide-in">

          {/* Kiri: Title, Desc, Social, CTA */}
          <div className="text-center md:text-left space-y-6 flex-1">
            {/* Glitch Effect Title */}
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="cyber-text animate-neon-pulse">CYBER</span>
              <br />
              <span className="text-foreground hover:animate-glitch inline-block">DEFENDER</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              <TypingText
                text="Csybersecurity Analyst, specializing in SOC operations log analysis, and threat hunting. Committed to protecting critical infrastructures and ensuring data security."
                highlightWords={["specializing in SOC operations"]}
                speed={30}
              />
            </p>



            {/* Social Links */}
            <div className="flex justify-center md:justify-start space-x-6 py-4">
              {[
                { icon: Github, href: "https://github.com/RizkyPolinema", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/rb-rizky-a5b6ab383/", label: "LinkedIn" },
                { icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=rbrizky173@gmail.com&su=Halo%20Rizky&body=Isi%20pesan%20di%20sini", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 rounded-full bg-card/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300 cyber-glow group"
                  aria-label={label}
                >
                  <Icon className="h-6 w-6 text-muted-foreground group-hover:text-primary group-hover:animate-float" />
                </a>
              ))}
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center pt-8">
              <Button
                onClick={scrollToProjects}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow group px-8 py-3"
              >
                View Security Portfolio
                <ArrowDown className="ml-2 h-5 w-5 group-hover:animate-bounce" />
              </Button>

              <a
                href="https://drive.google.com/uc?export=download&id=1uvW35BtN083mGQFl6PTnu_wjRbBz8ndD"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="cyber-border px-8 py-3 group"
                >
                  Download CV
                  <Download className="ml-2 h-5 w-5 group-hover:animate-float" />
                </Button>
              </a>
            </div>
          </div>

          {/* Kanan: Coding Animation dengan Lottie */}
          <div className="relative flex justify-center md:justify-end flex-1 order-2 mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/20 rounded-3xl blur-3xl opacity-30 pointer-events-none" />
            <div className="relative z-10 w-full max-w-[250px] sm:max-w-[300px] md:max-w-[350px] lg:max-w-[400px] xl:max-w-[450px]">
              <Lottie animationData={codingAnimation} loop autoplay />
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-gradient-to-b from-primary to-transparent rounded-full" />
      </div>
    </section>
  );
};

export default Hero;
