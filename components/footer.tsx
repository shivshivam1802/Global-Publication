import Link from "next/link";
import { Mail } from "lucide-react";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#eligibility", label: "Eligibility" },
  { href: "#guidelines", label: "Guidelines" },
  { href: "#apply", label: "Apply" },
];

const guidelines = [
  "Blue ball pen only",
  "A4 size paper provided",
  "No whitener allowed",
  "No gel pen allowed",
  "Submit on time",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-block">
              <span className="text-xl font-semibold tracking-tight text-foreground">
                Global Publication
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your trusted partner for genuine work-from-home handwriting
              opportunities.
            </p>
            <a
              href="mailto:contact@globalpublication.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              contact@globalpublication.com
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Work Guidelines</h3>
            <ul className="mt-6 space-y-3">
              {guidelines.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground">
            <strong className="text-foreground">Disclaimer:</strong> This is a handwriting-based assignment
            work. Read all terms carefully before applying.
          </p>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Global Publication. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
