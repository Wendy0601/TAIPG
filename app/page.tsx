import Link from "next/link"
import { ArrowRight, Shield, Brain, Lock, Users, Calendar, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const announcements = [
  {
    date: "Jul 19-23, 2026",
    title: "Panel Session at IEEE PES General Meeting 2026",
    description:
      "From Physics-Informed Neural Networks to Trustworthy AI: Certified, Fast, and Resilient AI for the Future Power Grid.",
    href: "/activities",
  },
  {
    date: "Coming Soon",
    title: "Webinar Series Launch",
    description: "Stay tuned for our upcoming webinar series on trustworthy AI methods for power systems.",
    href: "/activities",
  },
  {
    date: "Coming Soon",
    title: "Task Force Newsletter",
    description: "Subscribe to receive updates on our activities, publications, and events.",
    href: "/contact",
  },
]

const pillars = [
  {
    icon: Shield,
    title: "Robustness",
    description: "Ensuring AI systems maintain reliable performance under adversarial conditions and edge cases.",
  },
  {
    icon: Brain,
    title: "Explainability",
    description: "Making AI decisions transparent and interpretable for grid operators and stakeholders.",
  },
  {
    icon: Lock,
    title: "Privacy",
    description: "Protecting sensitive grid and consumer data while enabling AI-driven optimization.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary mb-4 tracking-wide uppercase">IEEE PES Task Force</p>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                Trustworthy AI for Power Grids
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl">
                Advancing robust, explainable, and privacy-preserving artificial intelligence solutions for the next
                generation of power grid systems.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link href="/scope">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Join the Task Force</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What is Trustworthy AI?</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We focus on three core pillars to ensure AI systems serve the power grid reliably and ethically.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {pillars.map((pillar) => (
                <Card key={pillar.title} className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <pillar.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{pillar.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Announcements Section */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Upcoming Announcements</h2>
                <p className="mt-2 text-muted-foreground">Stay updated with our upcoming news and events.</p>
              </div>
              <Button variant="ghost" asChild className="hidden sm:flex">
                <Link href="/activities">
                  View All
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {announcements.map((item) => (
                <Link key={item.title} href={item.href} className="group">
                  <Card className="h-full transition-all hover:shadow-md hover:border-primary/50">
                    <CardHeader>
                      <p className="text-sm text-primary font-medium">{item.date}</p>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-8 sm:hidden">
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/activities">View All Announcements</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Chair's Welcome Section - Commented out for now */}
        {/* <section className="py-20 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6">{"Chair's Welcome"}</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    {`Welcome to the IEEE PES Task Force on Trustworthy AI for Power Grids. As we 
                    witness the rapid integration of artificial intelligence into power system 
                    operations, ensuring these systems are robust, explainable, and privacy-preserving 
                    has never been more critical.`}
                  </p>
                  <p>
                    {`Our task force brings together researchers, industry practitioners, and policy 
                    makers to develop standards, share best practices, and advance the state of 
                    trustworthy AI in the energy sector. I invite you to explore our work and 
                    consider joining our mission.`}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Dr. Jane Smith</p>
                    <p className="text-sm text-muted-foreground">Task Force Chair</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-card shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-4xl font-bold text-primary">50+</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">Active Members</CardDescription>
                  </CardContent>
                </Card>
                <Card className="bg-card shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-4xl font-bold text-primary">12</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">Countries Represented</CardDescription>
                  </CardContent>
                </Card>
                <Card className="bg-card shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-4xl font-bold text-primary">8</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">Publications</CardDescription>
                  </CardContent>
                </Card>
                <Card className="bg-card shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-4xl font-bold text-primary">15</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">Webinars Hosted</CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section> */}

        {/* Quick Links Section */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Link href="/activities" className="group">
                <Card className="h-full transition-all hover:shadow-md hover:border-primary">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Upcoming Events
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>View our calendar of webinars and conference sessions.</CardDescription>
                  </CardContent>
                </Card>
              </Link>

              {/* Resources link - Commented out for later
              <Link href="/resources" className="group">
                <Card className="h-full transition-all hover:shadow-md hover:border-primary">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Resources
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Access publications, datasets, and code repositories.</CardDescription>
                  </CardContent>
                </Card>
              </Link>
              */}

              <Link href="/contact" className="group">
                <Card className="h-full transition-all hover:shadow-md hover:border-primary">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Join Us
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Become a member and contribute to trustworthy AI research.</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
