"use client"

import Link from "next/link"
import { ArrowLeft, Mail, ExternalLink, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const CONTACT_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd92GKFnuSBWH9IAC_K4hq7iIQlyDhoCny8uvphqG23nKpTTA/viewform?usp=publish-editor"
const MAILING_LIST_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdUjv_CxlwKPZh0POJWzYeKEEeWh-pStppnQJex1gPt3abJLQ/viewform?usp=publish-editor"

export default function ContactPage() {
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
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Contact Us</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Have questions about our work? Want to join the task force or collaborate on research? We would love to
                hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                  <CardDescription>
                    Fill out our contact form and we will get back to you within 2-3 business days.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                    <Send className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground text-center mb-6 max-w-sm">
                    Click the button below to open our contact form. We look forward to hearing from you!
                  </p>
                  <Button size="lg" asChild>
                    <a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">
                      Open Contact Form
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <Card className="bg-card">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>General Inquiries</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      For general questions about the task force, our research, or collaboration opportunities.
                    </p>
                    <a href="mailto:wenting.li@austin.utexas.edu" className="text-primary hover:underline font-medium">
                      wenting.li@austin.utexas.edu
                    </a>
                  </CardContent>
                </Card>

                <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle>Join Our Mailing List</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                      Subscribe to receive updates on webinars, publications, and announcements.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="secondary" className="w-full" asChild>
                      <a href={MAILING_LIST_FORM_URL} target="_blank" rel="noopener noreferrer">
                        Subscribe to Mailing List
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <p className="text-xs text-primary-foreground/60 mt-3 text-center">
                      We respect your privacy. Unsubscribe at any time.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
