import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Icons } from "@/components/shared/icons"
import { siteConfig } from "@/config/site"
import { Github, Linkedin, Mail, MapPin, Phone, Send, Twitter, X } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | " + siteConfig.name,
  description: "Get in touch with our team. We'd love to hear from you!",
}

const contactInfo = [
  {
    icon: < Mail className="h-6 w-6 text-primary" />,
    title: "Email Us",
    description: "We'll respond within 24 hours",
    value: "hello@codecommando.dev",
    href: "mailto:hello@codecommando.dev",
  },
  {
    icon: < Phone className="h-6 w-6 text-primary" />,
    title: "Call Us",
    description: "Mon-Fri from 9am to 5pm",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: < MapPin className="h-6 w-6 text-primary" />,
    title: "Visit Us",
    description: "Come say hello at our office",
    value: "123 Tech Street, San Francisco, CA 94107",
    href: "https://maps.google.com",
  },
]

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Get in Touch
          </h1>
          <p className="text-muted-foreground text-xl">
            Have questions? We're here to help!
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Contact Information</h2>
            <p className="text-muted-foreground">
              Fill out the form and our team will get back to you as soon as possible.
              Or reach out to us directly using the information below.
            </p>

            <div className="space-y-6 pt-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <h3 className="mb-4 font-medium">Follow Us</h3>
              <div className="flex space-x-4">
                <a
                  href="https://twitter.com/codecommando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <span className="sr-only">Twitter</span>
                  <X className="h-6 w-6" />
                </a>
                <a
                  href="https://github.com/codecommando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <span className="sr-only">GitHub</span>
                  <Github className="h-6 w-6" />
                </a>
                <a
                  href="https://linkedin.com/company/codecommando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <span className="sr-only">LinkedIn</span>
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none" htmlFor="first-name">
                    First Name *
                  </label>
                  <Input id="first-name" placeholder="John" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none" htmlFor="last-name">
                    Last Name *
                  </label>
                  <Input id="last-name" placeholder="Doe" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="email">
                  Email *
                </label>
                <Input id="email" placeholder="john@example.com" required type="email" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="subject">
                  Subject *
                </label>
                <Input id="subject" placeholder="How can we help?" required />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none" htmlFor="message">
                  Message *
                </label>
                <Textarea
                  className="min-h-[120px]"
                  id="message"
                  placeholder="Tell us how we can help..."
                  required
                />
              </div>

              <Button className="w-full" type="submit">
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 overflow-hidden rounded-xl border">
          <div className="aspect-video w-full bg-muted">
            {/* Replace with your actual map embed or component */}
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-2 text-muted-foreground">Map would be displayed here</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="mt-12 rounded-lg bg-muted/50 p-8 text-center">
          <h3 className="text-2xl font-semibold">Frequently Asked Questions</h3>
          <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
            Check out our FAQ section for answers to common questions about our bootcamp,
            admissions process, and more.
          </p>
          <Button variant="outline" className="mt-4"  >
            <a href="/faq">Visit FAQ</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
