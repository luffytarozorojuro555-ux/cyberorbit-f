import { useState } from "react";
import { motion } from "framer-motion";
import { Play, CheckCircle, Monitor } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CyberCard from "@/components/CyberCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const demoFeatures = [
  "Live threat detection and monitoring dashboard",
  "Real-time vulnerability scanning demonstration",
  "Incident response workflow walkthrough",
  "Custom security report generation",
  "Cloud infrastructure security overview",
  "Compliance tracking and audit tools",
];

const DemoPage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Demo Request Submitted!",
        description: "Our team will schedule your demo session shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <section className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Request a Demo"
            subtitle="See CyberOrbit 365 in action — experience our cybersecurity platform firsthand"
          />

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* What you'll see */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <CyberCard>
                <div className="flex items-center gap-3 mb-6">
                  <Monitor className="text-accent" size={28} />
                  <h3 className="font-display font-semibold text-foreground text-xl">What You'll See</h3>
                </div>
                <div className="space-y-3">
                  {demoFeatures.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 rounded-lg bg-muted text-center">
                  <p className="text-sm text-muted-foreground">
                    Average demo duration: <span className="text-accent font-semibold">30–45 minutes</span>
                  </p>
                </div>
              </CyberCard>
            </motion.div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="glow-border rounded-lg bg-card p-6 md:p-8 space-y-6 h-fit"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="bg-muted border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="john@company.com" required className="bg-muted border-border" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Your Company" required className="bg-muted border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Company Size</Label>
                  <Select>
                    <SelectTrigger className="bg-muted border-border">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1–10 employees</SelectItem>
                      <SelectItem value="11-50">11–50 employees</SelectItem>
                      <SelectItem value="51-200">51–200 employees</SelectItem>
                      <SelectItem value="201-1000">201–1,000 employees</SelectItem>
                      <SelectItem value="1000+">1,000+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Area of Interest</Label>
                <Select>
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue placeholder="Select area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-platform">Full Platform Demo</SelectItem>
                    <SelectItem value="threat-detection">Threat Detection</SelectItem>
                    <SelectItem value="compliance">Compliance Tools</SelectItem>
                    <SelectItem value="cloud-security">Cloud Security</SelectItem>
                    <SelectItem value="incident-response">Incident Response</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Requirements</Label>
                <Textarea id="notes" placeholder="Any specific features you'd like to see..." rows={3} className="bg-muted border-border" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display text-sm glow-primary">
                {loading ? "Submitting..." : "Request Demo"} <Play className="ml-2" size={16} />
              </Button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DemoPage;
