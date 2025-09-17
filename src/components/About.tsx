import { Code2, Zap, Users, Trophy, Heart, Star, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollAnimatedSection } from "@/hooks/useScrollAnimation";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  const stats = [
    { icon: Code2, label: "Devices Monitored", value: "500+", color: "text-primary" },
    { icon: Zap, label: "Years Experience", value: "2+", color: "text-secondary" },
    { icon: Users, label: "Security Incidents", value: "100+", color: "text-accent" },
    { icon: Trophy, label: "Threats Mitigated", value: "50+", color: "text-cyber-pink" },
  ];

  const skills = [
    { category: "SIEM & Monitoring", items: ["IBM QRadar", "Real-time Monitoring", "Log Analysis", "Threat Detection", "Incident Response"] },
    { category: "Security Tools", items: ["Enterprise Antivirus", "Endpoint Security", "Vulnerability Assessment", "System Hardening", "Network Security"] },
    { category: "Technical Skills", items: ["Python", "SQLite", "Java", "Android SDK", "React", "Redux"] },
    { category: "Frameworks & Standards", items: ["OWASP Top 10", "ISO/IEC 27001", "ISO/IEC 27035", "Ethical Hacking", "CIA Triad"] },
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary)) 1px, transparent 1px),
                           radial-gradient(circle at 75% 75%, hsl(var(--secondary)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <ScrollAnimatedSection className="text-center mb-20" animation="fade-in">
          <div className="relative inline-block mb-8">
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="cyber-text relative">
                Hello, I'm
                <br />
                RB DWI RIZKY ARIFANDI
                <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-cyber-blue animate-pulse" />
              </span>
            </h2>
          </div>
          <div className="text-lg text-muted-foreground mb-4">
            <span className="text-primary font-medium">Surabaya Regency, East Java, Indonesia</span>
          </div>

          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Computer Science graduate specializing in cybersecurity with hands-on experience in security monitoring
            and incident response within the banking industry.
            <br />
            <span className="text-primary font-medium">Certified Ethical Hacker ensuring confidentiality, integrity, and availability of data.</span>
          </p>
        </ScrollAnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          {/* Main Content - Left & Center */}
          <div className="lg:col-span-2 space-y-8">
            <ScrollAnimatedSection animation="slide-right" delay={200}>
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground leading-tight">
                  Security Operations Specialist at{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                    Bank Jatim
                  </span>
                </h3>

                <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                  <p className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full">
                    Currently working as a Security Monitoring Specialist at PT Bank Pembangunan Daerah Jawa Timur TBK since January 2023.
                    I oversee real-time monitoring of hundreds of critical devices and applications using SIEM (IBM QRadar) to detect,
                    analyze, and prevent potential cyber threats in the banking sector.
                  </p>

                  <p className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-secondary before:rounded-full">
                    My expertise includes conducting in-depth log analysis, coordinating with network teams to block attacker IPs,
                    and managing enterprise antivirus deployment and updates. I have successfully mitigated multiple security incidents,
                    minimizing downtime and safeguarding critical banking operations while ensuring compliance with security standards.
                  </p>

                  <p className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-accent before:rounded-full">
                    Graduated from Universitas Politeknik Malang with a Bachelor of Applied Science in Informatics (GPA: 3.43) in 2023.
                    Certified Ethical Hacker with proven ability to identify vulnerabilities and mitigate risks aligned with the OWASP Top 10,
                    continuously learning and adapting to emerging cyber threats.
                  </p>
                </div>
              </div>
            </ScrollAnimatedSection>

            {/* Modern Skills Grid */}
            <ScrollAnimatedSection animation="slide-up" delay={400}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skills.map((skillGroup, index) => (
                  <div
                    key={skillGroup.category}
                    className="group p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-primary/10"
                    style={{ animationDelay: `${600 + index * 150}ms` }}
                  >
                    <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIndex) => (
                        <span
                          key={skill}
                          className="px-3 py-2 text-sm rounded-full bg-muted/30 backdrop-blur-sm text-muted-foreground border border-border/30 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-300 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollAnimatedSection>
          </div>

          {/* Profile Photo - Right Side */}
          <ScrollAnimatedSection className="lg:col-span-1 flex justify-center" animation="slide-left" delay={600}>
            <div className="relative group max-w-md">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-700 animate-pulse" />

              {/* Outer Ring */}
              <div className="relative w-80 h-80 rounded-full p-2 bg-gradient-to-r from-primary via-secondary to-accent">
                <div className="w-full h-full rounded-full bg-background p-3">
                  {/* Profile Image */}
                  <img
                    src={profilePhoto}
                    alt="RB Dwi Rizky Arifandi - Cybersecurity Professional"
                    className="w-full h-full rounded-full object-cover border-4 border-background group-hover:scale-110 transition-all duration-700 shadow-2xl"
                  />
                </div>
              </div>

              {/* Floating Security Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                <Heart className="h-6 w-6 text-white" />
              </div>

              <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-r from-accent to-cyber-pink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse">
                <Star className="h-6 w-6 text-white" />
              </div>

              <div className="absolute top-1/2 -left-8 w-8 h-8 rounded-full bg-cyber-blue/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 animate-ping" />

              <div className="absolute top-1/4 -right-8 w-8 h-8 rounded-full bg-cyber-pink/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 animate-ping" />
            </div>
          </ScrollAnimatedSection>
        </div>

        {/* Modern Stats & Philosophy Section */}
        <div className="mt-24 space-y-16">
          {/* Stats Grid - Modern Cards */}
          <ScrollAnimatedSection animation="slide-up" delay={800}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map(({ icon: Icon, label, value, color }, index) => (
                <div
                  key={label}
                  className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-card/60 to-card/20 backdrop-blur-xl border border-border/30 hover:border-primary/40 transition-all duration-700 hover:translate-y-[-12px] hover:shadow-2xl hover:shadow-primary/20"
                  style={{ animationDelay: `${900 + index * 100}ms` }}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 50% 50%, ${color.includes('primary') ? 'hsl(var(--primary))' : color.includes('secondary') ? 'hsl(var(--secondary))' : color.includes('accent') ? 'hsl(var(--accent))' : 'hsl(var(--cyber-pink))'} 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }} />
                  </div>

                  <div className="relative p-8 text-center">
                    <div className="relative mb-6">
                      <Icon className={`h-12 w-12 mx-auto ${color} group-hover:scale-125 transition-all duration-500`} />
                      <div className={`absolute inset-0 ${color} opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500`} />
                    </div>
                    <div className="text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent group-hover:from-primary group-hover:to-secondary transition-all duration-500">
                      {value}
                    </div>
                    <p className="text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors duration-300">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollAnimatedSection>

          {/* Modern Philosophy Card */}
          <ScrollAnimatedSection animation="fade-in" delay={1200}>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all duration-700 group">
              {/* Animated Background */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `linear-gradient(45deg, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(-45deg, hsl(var(--secondary)) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }} />
              </div>

              <div className="relative p-12 text-center space-y-8">
                <h3 className="text-3xl font-bold">
                  <span className="cyber-text">Security Philosophy</span>
                </h3>

                <div className="text-muted-foreground leading-relaxed text-xl italic relative max-w-4xl mx-auto">
                  <span className="text-6xl text-primary/30 absolute -top-4 -left-8 font-serif">"</span>
                  Skilled in log analysis, threat detection, and system hardening to ensure confidentiality,
                  integrity, and availability of data in the banking industry.
                  <span className="text-6xl text-primary/30 absolute -bottom-4 -right-8 font-serif">"</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                  <div className="text-center group/item">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-white">🛡️</span>
                    </div>
                    <div className="text-primary font-bold text-xl mb-2">Real-time Monitoring</div>
                    <div className="text-sm text-muted-foreground">SIEM & QRadar</div>
                  </div>
                  <div className="text-center group/item">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-white">⚡</span>
                    </div>
                    <div className="text-secondary font-bold text-xl mb-2">Incident Response</div>
                    <div className="text-sm text-muted-foreground">Threat Mitigation</div>
                  </div>
                  <div className="text-center group/item">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-white">🎯</span>
                    </div>
                    <div className="text-accent font-bold text-xl mb-2">Continuous Learning</div>
                    <div className="text-sm text-muted-foreground">Ethical Hacking</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;