import Link from "next/link"
import { ArrowLeft, CheckCircle, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const objectives = [
  "Develop guidelines and best practices for deploying AI in power grid operations",
  "Establish benchmarks for evaluating AI robustness and reliability in critical infrastructure",
  "Promote explainable AI methods that enable operator understanding and trust",
  "Address privacy concerns in AI-driven grid analytics and smart meter data",
  "Foster collaboration between academia, industry, and regulatory bodies",
  "Create open-source tools and datasets for trustworthy AI research",
]

export default function ScopePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Button variant="ghost" size="sm" asChild className="mb-8">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>

            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Scope & Charter</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                The IEEE PES Task Force on Trustworthy AI for Power Grids is dedicated to advancing the responsible
                development and deployment of artificial intelligence in power system applications.
              </p>
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">Our Objectives</h2>

            <div className="grid gap-4">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30">
                  <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Scope Section */}
        <section className="py-16 sm:py-20 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">Technical Scope</h2>
                <div className="prose prose-lg text-muted-foreground space-y-4">
                  <p>
                    {`Our task force addresses the intersection of artificial intelligence and power 
                    systems engineering, with particular focus on ensuring AI deployments meet the 
                    stringent reliability and safety requirements of critical infrastructure.`}
                  </p>
                  <p>
                    {`We examine AI applications across the power system lifecycle, from planning and 
                    operations to market design and consumer engagement. Our work encompasses machine 
                    learning, deep learning, reinforcement learning, and emerging paradigms as they 
                    apply to grid challenges.`}
                  </p>
                  <p>
                    {`Special attention is given to the unique challenges of power systems: real-time 
                    decision-making requirements, safety-critical operations, legacy system integration, 
                    and the need for interpretable recommendations that operators can act upon with 
                    confidence.`}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Application Areas</h3>
                <div className="space-y-3">
                  {[
                    "Load forecasting and demand prediction",
                    "Renewable energy integration and variability management",
                    "Grid stability and frequency regulation",
                    "Fault detection and predictive maintenance",
                    "Market optimization and trading",
                    "Cybersecurity and anomaly detection",
                    "Distribution system management",
                    "Electric vehicle integration",
                  ].map((area, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                      <div className="h-2 w-2 rounded-full bg-secondary" />
                      <span className="text-foreground">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Parent Organization Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">Organizational Structure</h2>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Parent Committees</CardTitle>
                <CardDescription>
                  Our task force operates under the IEEE Power & Energy Society structure.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-muted/50">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">IEEE PES Big Data & Analytics Subcommittee</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Our direct parent organization focusing on data-driven approaches in power systems.
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://ieee-pes.org" target="_blank" rel="noopener noreferrer">
                        Visit IEEE PES
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-muted/50">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Intelligent Systems Subcommittee</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Collaborative relationship for AI/ML methodology development.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
