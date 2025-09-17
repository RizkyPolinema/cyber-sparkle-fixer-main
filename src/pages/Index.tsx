import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorAnimation from "@/components/CursorAnimation";
import { ScrollAnimatedSection } from "@/hooks/useScrollAnimation";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <CursorAnimation />
      <ScrollAnimatedSection animation="slide-down">
        <Header />
      </ScrollAnimatedSection>
      <main>
        <ScrollAnimatedSection animation="fade-in">
          <Hero />
        </ScrollAnimatedSection>
        <ScrollAnimatedSection animation="slide-up">
          <About />
        </ScrollAnimatedSection>
        <ScrollAnimatedSection animation="slide-up" delay={200}>
          <Projects />
        </ScrollAnimatedSection>
        <ScrollAnimatedSection animation="slide-up" delay={400}>
          <Certificates />
        </ScrollAnimatedSection>
        <ScrollAnimatedSection animation="slide-up" delay={600}>
          <Contact />
        </ScrollAnimatedSection>
      </main>
      <ScrollAnimatedSection animation="slide-up" delay={800}>
        <Footer />
      </ScrollAnimatedSection>
    </div>
  );
};

export default Index;