import { Shield, Cpu, Globe, Zap, Lock, Eye, Server, FileSearch, Wifi, Database, Code, Headphones } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CyberCard from "@/components/CyberCard";

const services = [
  { icon: Shield, title: "Cybersecurity Audits", desc: "Thorough evaluation of your security posture, policies, and procedures to identify gaps and recommend improvements." },
  { icon: Cpu, title: "Penetration Testing", desc: "Ethical hacking simulations that test your systems, networks, and applications for exploitable vulnerabilities." },
  { icon: Globe, title: "Cloud Security", desc: "Secure your AWS, Azure, or GCP environments with architecture reviews, IAM policies, and continuous monitoring." },
  { icon: Zap, title: "Incident Response", desc: "24/7 rapid response services including containment, eradication, recovery, and post-incident analysis." },
  { icon: Lock, title: "Compliance & Governance", desc: "Navigate GDPR, HIPAA, SOC 2, ISO 27001, and other frameworks with expert guidance and implementation." },
  { icon: Eye, title: "Threat Intelligence", desc: "Proactive monitoring of the threat landscape to anticipate and prevent attacks before they occur." },
  { icon: Server, title: "Network Security", desc: "Firewalls, IDS/IPS, segmentation, and monitoring to protect your network infrastructure from intrusions." },
  { icon: FileSearch, title: "Vulnerability Assessment", desc: "Automated and manual scanning to discover and prioritize vulnerabilities across your digital assets." },
  { icon: Wifi, title: "Wireless Security", desc: "Assessment and hardening of wireless networks including Wi-Fi, Bluetooth, and IoT device security." },
  { icon: Database, title: "Data Protection", desc: "Encryption, backup strategies, DLP solutions, and data classification to safeguard sensitive information." },
  { icon: Code, title: "Secure Development", desc: "DevSecOps integration, code reviews, and secure SDLC practices for building resilient applications." },
  { icon: Headphones, title: "Security Training", desc: "Awareness programs, phishing simulations, and workshops to educate your team on cybersecurity best practices." },
];

const ServicesPage = () => {
  return (
    <Layout>
      <section className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Services"
            subtitle="End-to-end cybersecurity solutions to protect every layer of your digital infrastructure"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <CyberCard key={service.title} delay={i * 0.05}>
                <service.icon className="text-accent mb-4" size={32} />
                <h3 className="font-display font-semibold text-foreground mb-2 text-lg">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </CyberCard>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
