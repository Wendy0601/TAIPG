import Link from "next/link"
import { ArrowLeft, FileText, Database, Github, Download, ExternalLink, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const publications = [
  {
    title: "A Survey on Trustworthy AI in Power Systems: Challenges and Opportunities",
    authors: "Smith, J., Chen, M., Rodriguez, E., et al.",
    venue: "IEEE Transactions on Power Systems",
    year: "2025",
    type: "Survey",
    link: "#",
  },
  {
    title: "Robust Deep Learning for Real-Time Grid Stability Assessment",
    authors: "Chen, M., Weber, M., Tanaka, H.",
    venue: "IEEE PES General Meeting",
    year: "2025",
    type: "Conference",
    link: "#",
  },
  {
    title: "Privacy-Preserving Federated Learning for Smart Meter Analytics",
    authors: "Wei, L., Sharma, P., Thompson, E.",
    venue: "Applied Energy",
    year: "2024",
    type: "Journal",
    link: "#",
  },
  {
    title: "Explainable AI Guidelines for Power System Operators",
    authors: "Task Force Technical Committee",
    venue: "IEEE PES White Paper",
    year: "2024",
    type: "White Paper",
    link: "#",
  },
]

const datasets = [
  {
    name: "GridRobust Benchmark",
    description: "Adversarial testing dataset for load forecasting models with distribution shift scenarios.",
    size: "2.3 GB",
    format: "CSV, Parquet",
    link: "#",
  },
  {
    name: "XAI-Grid Explanation Corpus",
    description: "Human-annotated explanations for grid operational decisions to train explainable models.",
    size: "450 MB",
    format: "JSON",
    link: "#",
  },
  {
    name: "Privacy-Sim Smart Meter Data",
    description: "Synthetic smart meter data generated with differential privacy guarantees for research.",
    size: "1.1 GB",
    format: "CSV",
    link: "#",
  },
]

const repositories = [
  {
    name: "trustworthy-grid-ai",
    description: "Reference implementations of robust ML models for power system applications.",
    stars: 245,
    language: "Python",
    link: "https://github.com",
  },
  {
    name: "xai-power-systems",
    description: "Explainability toolkit for interpreting AI decisions in grid operations.",
    stars: 189,
    language: "Python",
    link: "https://github.com",
  },
  {
    name: "federated-grid-learning",
    description: "Privacy-preserving federated learning framework for distributed grid data.",
    stars: 156,
    language: "Python",
    link: "https://github.com",
  },
]

const minutes = [
  { date: "November 15, 2025", title: "Q4 2025 Task Force Meeting", file: "#" },
  { date: "August 20, 2025", title: "Q3 2025 Task Force Meeting", file: "#" },
  { date: "May 18, 2025", title: "Q2 2025 Task Force Meeting", file: "#" },
  { date: "February 12, 2025", title: "Q1 2025 Task Force Meeting", file: "#" },
  { date: "November 8, 2024", title: "Q4 2024 Task Force Meeting", file: "#" },
]

export default function ResourcesPage() {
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
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Resources</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Access our publications, open-source datasets, code repositories, and meeting archives. All resources
                are freely available to support trustworthy AI research in power systems.
              </p>
            </div>

            <div className="mt-8 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="search" placeholder="Search resources..." className="pl-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Resources Tabs */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Tabs defaultValue="publications" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 max-w-2xl">
                <TabsTrigger value="publications" className="gap-2">
                  <FileText className="h-4 w-4 hidden sm:inline" />
                  Publications
                </TabsTrigger>
                <TabsTrigger value="datasets" className="gap-2">
                  <Database className="h-4 w-4 hidden sm:inline" />
                  Datasets
                </TabsTrigger>
                <TabsTrigger value="code" className="gap-2">
                  <Github className="h-4 w-4 hidden sm:inline" />
                  Code
                </TabsTrigger>
                <TabsTrigger value="minutes" className="gap-2">
                  <Download className="h-4 w-4 hidden sm:inline" />
                  Minutes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="publications" className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Publications</h2>
                <div className="grid gap-4">
                  {publications.map((pub) => (
                    <Card key={pub.title} className="bg-card">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="secondary">{pub.type}</Badge>
                          <Badge variant="outline">{pub.year}</Badge>
                        </div>
                        <h3 className="font-semibold text-foreground text-lg mb-2">{pub.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{pub.authors}</p>
                        <p className="text-sm text-primary mb-4">{pub.venue}</p>
                        <Button variant="outline" size="sm" asChild>
                          <a href={pub.link}>
                            <FileText className="mr-2 h-4 w-4" />
                            View Paper
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="datasets" className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Open Datasets</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {datasets.map((dataset) => (
                    <Card key={dataset.name} className="bg-card">
                      <CardHeader>
                        <CardTitle className="text-lg">{dataset.name}</CardTitle>
                        <CardDescription>{dataset.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge variant="outline">{dataset.size}</Badge>
                          <Badge variant="outline">{dataset.format}</Badge>
                        </div>
                        <Button size="sm" asChild>
                          <a href={dataset.link}>
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="code" className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Code Repositories</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {repositories.map((repo) => (
                    <Card key={repo.name} className="bg-card">
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Github className="h-5 w-5 text-muted-foreground" />
                          <CardTitle className="text-lg">{repo.name}</CardTitle>
                        </div>
                        <CardDescription>{repo.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <Badge variant="outline">{repo.language}</Badge>
                          <span className="text-sm text-muted-foreground">⭐ {repo.stars} stars</span>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={repo.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View on GitHub
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="minutes" className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Meeting Minutes</h2>
                <Card className="bg-card">
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      {minutes.map((item) => (
                        <div key={item.date} className="flex items-center justify-between p-4">
                          <div>
                            <p className="text-sm text-muted-foreground">{item.date}</p>
                            <p className="font-medium text-foreground">{item.title}</p>
                          </div>
                          <Button variant="ghost" size="sm" asChild>
                            <a href={item.file}>
                              <Download className="mr-2 h-4 w-4" />
                              PDF
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
