import Link from "next/link"
import { Zap, Github, Mail, Linkedin } from "lucide-react"

const navigation = {
  main: [
    { name: "Scope & Charter", href: "/scope" },
    { name: "Organization", href: "/organization" },
    { name: "Activities", href: "/activities" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "GitHub", href: "https://github.com", icon: Github },
    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { name: "Email", href: "mailto:contact@trustworthy-ai-grid.org", icon: Mail },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Trustworthy AI for Power Grids</p>
              <p className="text-xs text-muted-foreground">IEEE PES Task Force</p>
            </div>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navigation.main.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex gap-4">
            {navigation.social.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <span className="sr-only">{item.name}</span>
                <item.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} IEEE PES Task Force on Trustworthy AI for Power Grids. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
