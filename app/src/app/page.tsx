import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Shield, HeartPulse, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-background to-secondary/10">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
            <HeartPulse className="h-4 w-4" />
            <span>AI-Powered Community Health</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            Mental Health Screening <br />
            <span className="text-primary">Without the Stigma</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Early detection is the first step to healing. our privacy-first AI platform helps communities understand emotional well-being without compromising identity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/login">
              <Button size="lg" className="rounded-full px-8 text-lg h-12 gap-2">
                Start Screening <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-12">
                Admin / Therapist Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain className="h-10 w-10 text-primary" />}
              title="AI Risk Screening"
              description="Advanced algorithms analyze emotional patterns to detect anxiety, stress, and burnout early."
            />
            <FeatureCard
              icon={<Shield className="h-10 w-10 text-accent" />}
              title="100% Anonymous"
              description="Your data is encrypted and anonymized. No personal identifiers are stored or shared."
            />
            <FeatureCard
              icon={<Activity className="h-10 w-10 text-secondary" />}
              title="Holistic Support"
              description="Access music therapy, breathing exercises, and professional consultations in one place."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-background border shadow-sm hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
