import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const leadership = [
  {
    name: "Li, Wenting",
    role: "Co-Chair",
    affiliation: "University of Texas at Austin",
  },
  {
    name: "Spyros Chatzivasileiadis",
    role: "Co-Chair",
    affiliation: "Technical University of Denmark",
  },
  {
    name: "Yue Meng",
    role: "Co-Chair",
    affiliation: "Brookhaven National Laboratory",
  },
  {
    name: "Pascal van Hentenryck",
    role: "Co-Chair",
    affiliation: "Georgia Institute of Technology",
  },
  {
    name: "Samuel Chevalier",
    role: "Co-Chair",
    affiliation: "University of Vermont",
  },
  {
    name: "Kazi, Saif Rahaman",
    role: "Secretary",
    affiliation: "Los Alamos National Laboratory",
  },
]

const members = [
  { name: "Dr. Rajesh K Ahir", group: "Webinar" },
  { name: "Youngjin Kim", group: "Newsletter" },
  { name: "Habib Ur Rahman Habib", group: "Webinar" },
  { name: "Ashkan Safari", group: "Webinar" },
  { name: "Masoud Davoudi", group: "N/A" },
  { name: "Xianbang Chen", group: "Newsletter" },
  { name: "Abid Ali", group: "Webinar" },
  { name: "Xiangyu Meng", group: "Newsletter" },
  { name: "Anthony Ayine Apatika", group: "Webinar" },
  { name: "Erkan Dursun", group: "Newsletter" },
  { name: "Chibuike Ohanu", group: "Newsletter" },
  { name: "Zhengmao Li", group: "Webinar" },
  { name: "Jasdeep Kour", group: "Webinar" },
  { name: "Saleh Sadeghi", group: "Newsletter" },
  { name: "Brida Mbuwir", group: "Webinar" },
]

export default function OrganizationPage() {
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
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Organization</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Meet our leadership team and active members who drive the mission of trustworthy AI in power systems.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-12">Leadership</h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((person) => (
                <Card key={person.name} className="bg-card text-center">
                  <CardHeader className="pb-4">
                    <Avatar className="h-24 w-24 mx-auto mb-4">
                      <AvatarFallback className="text-xl bg-primary/10 text-primary">
                        {person.name
                          .split(/[\s,]+/)
                          .filter((n) => n.length > 0)
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-lg">{person.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">{person.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{person.affiliation}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Members Section */}
        <section className="py-16 sm:py-20 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">Active Members</h2>

            <Card className="bg-card">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Group</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {members.map((member) => (
                        <TableRow key={member.name}>
                          <TableCell className="font-medium">{member.name}</TableCell>
                          <TableCell className="text-muted-foreground">{member.group}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Join Us Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 sm:p-12">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-bold tracking-tight mb-4">Join Our Task Force</h2>
                  <p className="text-primary-foreground/80 mb-6">
                    We welcome researchers, industry practitioners, and policy makers who share our commitment to
                    developing trustworthy AI for power systems. Membership provides opportunities to collaborate on
                    cutting-edge research and influence industry standards.
                  </p>
                  <h3 className="font-semibold mb-3">Membership Benefits:</h3>
                  <ul className="space-y-2 text-primary-foreground/80">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      Access to working group meetings and discussions
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      Early access to publications and datasets
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      Networking with leading researchers worldwide
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      Voting rights on task force initiatives
                    </li>
                  </ul>
                  <p className="text-sm text-primary-foreground/60 mt-6">
                    IEEE PES membership is required for voting status. Contact us to learn more about joining.
                  </p>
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
