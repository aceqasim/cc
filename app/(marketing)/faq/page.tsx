import { Metadata } from "next"
import Link from "next/link"
import { Icons } from "@/components/shared/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { siteConfig } from "@/config/site"
import { ArrowRight, HelpCircle, Mail, Plus } from "lucide-react"

export const metadata: Metadata = {
  title: "Frequently Asked Questions | " + siteConfig.name,
  description: "Find answers to common questions about our bootcamp, admissions, curriculum, and more.",
}

const faqCategories = [
  {
    id: "general",
    name: "General",
    questions: [
      {
        question: "What is Code Commando?",
        answer: "Code Commando is an intensive 30-day coding bootcamp designed to transform beginners into job-ready full-stack developers through hands-on, project-based learning."
      },
      {
        question: "How is this different from other coding bootcamps?",
        answer: "Our bootcamp focuses on practical, real-world skills with a project-based curriculum, personalized mentorship, and a strong emphasis on career preparation. We also offer a more intensive and focused 30-day program compared to traditional bootcamps."
      },
      {
        question: "Do you offer job placement assistance?",
        answer: "Yes! We provide comprehensive career services including resume reviews, portfolio building, technical interview preparation, and connections to our hiring partners. Many of our graduates secure positions within 3 months of completing the program."
      }
    ]
  },
  {
    id: "admissions",
    name: "Admissions",
    questions: [
      {
        question: "What are the admission requirements?",
        answer: "No prior coding experience is required, but a strong motivation to learn is essential. You'll need a laptop, reliable internet connection, and the ability to commit to the full-time program schedule."
      },
      {
        question: "What is the application process like?",
        answer: "The application process includes submitting an online application, a short coding challenge (no experience needed), and an interview. We evaluate your problem-solving abilities and motivation to join the program."
      },
      {
        question: "When is the application deadline?",
        answer: "We accept applications on a rolling basis for multiple cohorts throughout the year. We recommend applying at least 4 weeks before your desired start date as spots fill up quickly."
      }
    ]
  },
  {
    id: "curriculum",
    name: "Curriculum",
    questions: [
      {
        question: "What will I learn in the bootcamp?",
        answer: "Our curriculum covers full-stack web development including HTML, CSS, JavaScript, React, Node.js, Express, databases, and more. You'll also learn about version control, deployment, and industry best practices."
      },
      {
        question: "How much time should I expect to spend on the bootcamp?",
        answer: "This is an intensive full-time program requiring 60-80 hours per week. The program is designed to be immersive, with daily lectures, coding exercises, projects, and collaboration with peers."
      },
      {
        question: "Will I receive a certificate?",
        answer: "Yes, you'll receive a certificate of completion after successfully finishing the program. More importantly, you'll have a portfolio of projects to showcase to potential employers."
      }
    ]
  },
  {
    id: "tuition",
    name: "Tuition & Financing",
    questions: [
      {
        question: "How much does the bootcamp cost?",
        answer: "Our program is competitively priced at $9,900. This includes all learning materials, career services, and access to our alumni network. We offer various payment plans and financing options to make the program accessible."
      },
      {
        question: "Are there any scholarships available?",
        answer: "Yes, we offer need-based scholarships and diversity scholarships. We're committed to making tech education accessible to everyone regardless of their financial situation."
      },
      {
        question: "Do you offer an income share agreement (ISA)?",
        answer: "Yes, we offer ISAs where you pay tuition only after you secure a job earning above a certain threshold. This aligns our success with yours."
      }
    ]
  },
  {
    id: "career",
    name: "Career Support",
    questions: [
      {
        question: "What kind of career support do you provide?",
        answer: "Our career services include resume and LinkedIn profile reviews, technical interview preparation, portfolio building, networking opportunities, and access to our employer network. We also host hiring days and demo days with potential employers."
      },
      {
        question: "What is the job placement rate?",
        answer: "Our graduates have an 85% job placement rate within 6 months of graduation, with an average starting salary of $75,000. Many secure positions as Junior Developers, Frontend Developers, Full-Stack Developers, and more."
      },
      {
        question: "Can I work while attending the bootcamp?",
        answer: "Due to the intensive nature of the program, we don't recommend working during the bootcamp. The curriculum is designed to be full-time and immersive to maximize your learning and outcomes."
      }
    ]
  }
]

export default function FAQPage() {
  return (
    <div className="py-12 md:py-20">
      {/* Hero Section */}
      <div className="container mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground">
          Find answers to common questions about our bootcamp, admissions, curriculum, and more.
        </p>
        
        {/* Search Bar */}
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="relative">
            <Icons.search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search questions..."
              className="w-full rounded-full bg-background pl-10 pr-4 py-6 text-base"
            />
          </div>
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="container">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            All Questions
          </button>
          {faqCategories.map((category) => (
            <button
              key={category.id}
              className="rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* FAQ Content */}
        <div className="mx-auto max-w-4xl space-y-12">
          {faqCategories.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-24">
              <h2 className="mb-6 text-2xl font-bold tracking-tight">{category.name}</h2>
              <div className="space-y-4">
                {category.questions.map((item, index) => (
                  <div
                    key={index}
                    className="group rounded-lg border p-6 transition-all hover:shadow-sm"
                  >
                    <h3 className="flex items-center justify-between font-medium">
                      {item.question}
                      <Plus className="h-5 w-5 text-muted-foreground transition-transform group-hover:rotate-45" />
                    </h3>
                    <p className="mt-2 text-muted-foreground">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Still have questions? */}
          <div className="rounded-xl bg-muted/50 p-8 text-center">
            <HelpCircle className="mx-auto h-12 w-12 text-primary" />
            <h3 className="mt-4 text-xl font-semibold">Still have questions?</h3>
            <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
              Can't find the answer you're looking for? Our team is happy to help.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button   >
                <Link href="/contact">
                  Contact Us
                  <Mail className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline"   >
                <Link href="/apply">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Popular Articles */}
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">Popular Articles</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                "How to Prepare for a Coding Bootcamp",
                "What to Expect in Your First Week at Code Commando",
                "The Complete Guide to Landing Your First Tech Job"
              ].map((title, index) => (
                <Link
                  key={index}
                  href="#"
                  className="group block rounded-lg border p-6 transition-all hover:shadow-sm"
                >
                  <h3 className="font-medium group-hover:text-primary">{title}</h3>
                  <div className="mt-2 flex items-center text-sm text-muted-foreground">
                    <span>5 min read</span>
                    <span className="mx-2">•</span>
                    <span>Read more</span>
                    <Icons.arrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-20 bg-gradient-to-r from-primary to-primary/90 py-16 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Start Your Coding Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90">
            Join our next cohort and become a job-ready developer in just 30 days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" >
              <Link href="/apply">
                Apply Now
                <Icons.arrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10"  >
              <Link href="/curriculum">
                View Curriculum
                <Icons.bookOpen className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
