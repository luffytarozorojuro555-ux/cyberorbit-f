import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CyberCard from "@/components/CyberCard";

const values = [
  { icon: Target, title: "Mission", desc: "To deliver cutting-edge cybersecurity solutions that empower organizations to operate securely in an ever-evolving digital landscape." },
  { icon: Eye, title: "Vision", desc: "A world where every business, regardless of size, has access to enterprise-grade cybersecurity protection." },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest standards, continuously innovating and improving our services to stay ahead of threats." },
  { icon: Users, title: "Partnership", desc: "We don't just provide services — we become an extension of your team, working together to build a resilient security culture." },
];

const team = [
  { name: "Alex Chen", role: "Chief Security Officer", bio: "15+ years in cybersecurity with experience at Fortune 500 companies." },
  { name: "Sarah Mitchell", role: "Lead Penetration Tester", bio: "Certified ethical hacker with expertise in network and application security." },
  { name: "David Rodriguez", role: "Cloud Security Architect", bio: "Multi-cloud specialist with deep knowledge of AWS, Azure, and GCP security." },
  { name: "Priya Sharma", role: "Compliance Director", bio: "Expert in regulatory frameworks including GDPR, HIPAA, and SOC 2." },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* About Hero */}
      <section className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="About CyberOrbit 365"
            subtitle="We are a team of cybersecurity professionals dedicated to protecting your digital world around the clock"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <p className="text-muted-foreground leading-relaxed text-lg">
              Founded with a mission to make enterprise-grade cybersecurity accessible to businesses of all sizes, 
              CyberOrbit 365 brings together industry veterans and cutting-edge technology to deliver comprehensive 
              protection against modern cyber threats. Our name reflects our commitment — orbiting your digital assets 
              with vigilant protection, every single day of the year.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {values.map((value, i) => (
              <CyberCard key={value.title} delay={i * 0.1}>
                <value.icon className="text-accent mb-4" size={32} />
                <h3 className="font-display font-semibold text-foreground mb-2 text-lg">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </CyberCard>
            ))}
          </div>

          {/* Team */}
          <SectionHeading
            title="Our Team"
            subtitle="Meet the experts behind CyberOrbit 365"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <CyberCard key={member.name} delay={i * 0.1}>
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 mx-auto">
                  <span className="text-xl font-display font-bold text-accent">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-foreground text-center">{member.name}</h3>
                <p className="text-accent text-sm text-center mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground text-center">{member.bio}</p>
              </CyberCard>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
