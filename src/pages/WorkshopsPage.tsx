import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Users, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CyberCard from "@/components/CyberCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const workshops = [
  {
    title: "Cybersecurity Fundamentals",
    duration: "2 Days",
    level: "Beginner",
    desc: "Master the basics of cybersecurity including threat landscapes, security frameworks, and best practices.",
    topics: ["Network Security Basics", "Threat Identification", "Security Policies", "Risk Assessment"],
  },
  {
    title: "Ethical Hacking Bootcamp",
    duration: "5 Days",
    level: "Intermediate",
    desc: "Hands-on penetration testing workshop covering reconnaissance, exploitation, and reporting.",
    topics: ["OWASP Top 10", "Web App Testing", "Network Exploitation", "Report Writing"],
  },
  {
    title: "Cloud Security Masterclass",
    duration: "3 Days",
    level: "Advanced",
    desc: "Deep dive into securing cloud infrastructure across AWS, Azure, and GCP platforms.",
    topics: ["IAM Best Practices", "Container Security", "Serverless Security", "Cloud Compliance"],
  },
  {
    title: "Incident Response Training",
    duration: "2 Days",
    level: "Intermediate",
    desc: "Learn to detect, contain, and recover from security incidents effectively.",
    topics: ["Incident Classification", "Forensic Analysis", "Recovery Planning", "Post-Incident Review"],
  },
];

const WorkshopsPage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Workshop Booking Submitted!",
        description: "We'll send you confirmation details shortly.",
      });
      (e.target as HTMLFormElement).reset();
      setSelectedWorkshop("");
    }, 1000);
  };

  return (
    <Layout>
      <section className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Workshops & Training"
            subtitle="Hands-on cybersecurity training programs designed for teams of all skill levels"
          />

          {/* Workshop Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {workshops.map((ws, i) => (
              <CyberCard key={ws.title} delay={i * 0.1}>
                <div className="flex items-start justify-between mb-3">
                  <BookOpen className="text-accent" size={28} />
                  <div className="flex gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground flex items-center gap-1">
                      <Clock size={12} /> {ws.duration}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-accent">
                      {ws.level}
                    </span>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2 text-lg">{ws.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{ws.desc}</p>
                <div className="space-y-1">
                  {ws.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-accent shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </CyberCard>
            ))}
          </div>

          {/* Booking Form */}
          <div className="max-w-2xl mx-auto">
            <SectionHeading title="Book a Workshop" subtitle="Reserve your spot in our next training session" />
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="glow-border rounded-lg bg-card p-6 md:p-8 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-muted border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="bg-muted border-border" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Your Company" className="bg-muted border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="participants">Number of Participants</Label>
                  <Input id="participants" type="number" min={1} placeholder="1" required className="bg-muted border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Select Workshop</Label>
                <Select value={selectedWorkshop} onValueChange={setSelectedWorkshop}>
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue placeholder="Choose a workshop" />
                  </SelectTrigger>
                  <SelectContent>
                    {workshops.map((ws) => (
                      <SelectItem key={ws.title} value={ws.title}>{ws.title} ({ws.duration})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="preferred-date">Preferred Start Date</Label>
                <Input id="preferred-date" type="date" required className="bg-muted border-border" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display text-sm glow-primary">
                {loading ? "Submitting..." : "Book Workshop"} <Users className="ml-2" size={16} />
              </Button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WorkshopsPage;
