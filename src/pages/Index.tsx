import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Cpu, Globe, Zap, ArrowRight, Users, Award, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CyberCard from "@/components/CyberCard";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Shield, title: "Cybersecurity Audits", desc: "Comprehensive security assessments to identify vulnerabilities in your infrastructure." },
  { icon: Cpu, title: "Penetration Testing", desc: "Simulated attacks to test your defenses and uncover potential entry points." },
  { icon: Globe, title: "Cloud Security", desc: "Protect your cloud environments with robust security protocols and monitoring." },
  { icon: Zap, title: "Incident Response", desc: "Rapid response and recovery strategies when security breaches occur." },
];

const stats = [
  { icon: Users, value: "500+", label: "Clients Protected" },
  { icon: Award, value: "99.9%", label: "Uptime Guarantee" },
  { icon: Clock, value: "24/7", label: "Monitoring" },
  { icon: Shield, value: "10K+", label: "Threats Blocked" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-overlay" />
          <div className="absolute inset-0 cyber-grid" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-accent text-sm font-medium mb-6"
            >
              Your Cyber Shield, 365 Days a Year
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              <span className="text-foreground">Securing Your</span>
              <br />
              <span className="text-gradient">Digital Future</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              CyberOrbit 365 delivers next-generation cybersecurity solutions to protect your business from evolving digital threats.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-display text-sm glow-primary">
                <Link to="/demo">Request Demo <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-muted font-display text-sm">
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-3 text-accent" size={28} />
                <div className="text-3xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Core Services"
            subtitle="Comprehensive cybersecurity solutions tailored to your needs"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <CyberCard key={service.title} delay={i * 0.1}>
                <service.icon className="text-accent mb-4" size={32} />
                <h3 className="font-display font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </CyberCard>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-border text-foreground hover:bg-muted font-display text-sm">
              <Link to="/services">View All Services <ArrowRight className="ml-2" size={16} /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glow-border rounded-2xl bg-card p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient mb-4">
              Ready to Secure Your Business?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg">
              Book a free consultation or demo session to discover how CyberOrbit 365 can protect your digital assets.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-display text-sm glow-primary">
                <Link to="/appointments">Book Meeting</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-muted font-display text-sm">
                <Link to="/inquiries">Send Inquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
