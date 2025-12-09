import Link from "next/link"
import { ArrowLeft, Calendar, Video, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const upcomingWebinars = [
  {
    date: "January 15, 2026",
    time: "2:00 PM EST",
    title: "Explainable AI for Grid Stability Assessment",
    speaker: "Dr. Elena Rodriguez, Technical University of Madrid",
    description: "Deep dive into interpretable machine learning methods for real-time grid stability monitoring.",
  },
  {
    date: "February 8, 2026",
    time: "10:00 AM EST",
    title: "Privacy-Preserving Federated Learning for Smart Grids",
    speaker: "Dr. Li Wei, Tsinghua University",
    description: "Exploring federated approaches to train AI models without sharing sensitive grid data.",
  },
]

// const pastWebinars = [
//   {
//     date: "November 28, 2025",
//     title: "Adversarial Robustness in Power System AI",
//     speaker: "Dr. Michael Chen, MIT",
//     recording: "https://youtube.com",
//   },
//   {
//     date: "October 15, 2025",
//     title: "Uncertainty Quantification in Load Forecasting",
//     speaker: "Prof. Marcus Weber, ETH Zurich",
//     recording: "https://youtube.com",
//   },
//   {
//     date: "September 20, 2025",
//     title: "Trustworthy AI Standards: An Overview",
//     speaker: "Dr. Jane Smith, Stanford University",
//     recording: "https://youtube.com",
//   },
// ]

const conferences = [
  {
    name: "IEEE PES General Meeting 2026",
    date: "19–23 July 2026",
    location: "Montréal, Canada",
    session:
      "Panel Session: From Physics-Informed Neural Networks to Trustworthy AI: Certified, Fast, and Resilient AI for the Future Power Grid",
    status: "Upcoming",
  },
]

export default function ActivitiesPage() {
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
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Activities & Events</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Join our webinars and conference sessions. Stay engaged with the latest developments in trustworthy AI
                for power grids.
              </p>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Tabs defaultValue="webinars" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 max-w-md">
                <TabsTrigger value="webinars" className="gap-2">
                  <Video className="h-4 w-4 hidden sm:inline" />
                  Webinars
                </TabsTrigger>
                <TabsTrigger value="conferences" className="gap-2">
                  <Calendar className="h-4 w-4 hidden sm:inline" />
                  Conferences
                </TabsTrigger>
              </TabsList>

              <TabsContent value="webinars" className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Upcoming Webinars</h2>
                  <Card className="bg-muted/30 border-dashed">
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground mb-4">
                        Exciting webinars are coming soon! Stay tuned for announcements.
                      </p>
                      <p className="text-muted-foreground mb-6">
                        Interested in presenting? We welcome speakers from academia and industry.
                      </p>
                      <Button variant="outline" asChild>
                        <Link href="/contact">
                          Contact Us to Present
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Past Webinars - Commented out for later usage
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Past Webinars</h2>
                  <div className="grid gap-4">
                    {pastWebinars.map((webinar) => (
                      <Card key={webinar.title} className="bg-muted/30">
                        <CardContent className="flex flex-col sm:flex-row sm:items-center gap-4 p-4">
                          <div className="flex-1">
                            <p className="text-sm text-muted-foreground">{webinar.date}</p>
                            <h3 className="font-semibold text-foreground">{webinar.title}</h3>
                            <p className="text-sm text-muted-foreground">{webinar.speaker}</p>
                          </div>
                          <Button variant="outline" size="sm" asChild>
                            <a href={webinar.recording} target="_blank" rel="noopener noreferrer">
                              <Play className="mr-2 h-4 w-4" />
                              Watch Recording
                            </a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                */}
              </TabsContent>

              <TabsContent value="conferences" className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Conference Sessions</h2>
                <div className="grid gap-6">
                  {conferences.map((conf) => (
                    <Card key={conf.name} className="bg-card">
                      <CardHeader>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge variant="secondary">{conf.status}</Badge>
                        </div>
                        <CardTitle className="text-xl">{conf.name}</CardTitle>
                        <CardDescription>
                          {conf.date} • {conf.location}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-foreground font-medium">{conf.session}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
