import { Metadata } from "next"
import Link from "next/link"
import { Icons } from "@/components/shared/icons"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { ArrowRight, BarChart2, Briefcase, Check, CheckCheck, Clock, Code, Download, Layout, Package, Phone, Rocket, Server } from "lucide-react"

export const metadata: Metadata = {
  title: "Course Curriculum | " + siteConfig.name,
  description: "Explore our comprehensive 30-day coding bootcamp curriculum designed to transform beginners into job-ready developers.",
}

const courses = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    duration: "Weeks 1-2",
    level: "Beginner",
    description: "Master the building blocks of web development with HTML5, CSS3, and modern JavaScript (ES6+).",
    topics: [
      "HTML5 & Semantic Web",
      "CSS3 & Flexbox/Grid",
      "JavaScript Fundamentals",
      "DOM Manipulation",
      "Responsive Design",
      "Git & GitHub"
    ],
    icon: <Code className="h-6 w-6" />,
    color: "text-blue-500"
  },
  {
    id: 2,
    title: "Frontend Development",
    duration: "Weeks 3-4",
    level: "Intermediate",
    description: "Build dynamic user interfaces with React.js and modern frontend frameworks.",
    topics: [
      "React.js Fundamentals",
      "Component Architecture",
      "State Management",
      "React Hooks",
      "API Integration",
      "UI/UX Principles"
    ],
    icon: <Layout className="h-6 w-6" />,
    color: "text-purple-500"
  },
  {
    id: 3,
    title: "Backend Development",
    duration: "Weeks 5-6",
    level: "Intermediate",
    description: "Develop robust server-side applications with Node.js, Express, and databases.",
    topics: [
      "Node.js & Express",
      "RESTful APIs",
      "Authentication & Authorization",
      "SQL & NoSQL Databases",
      "API Security",
      "Deployment"
    ],
    icon: <Server className="h-6 w-6" />,
    color: "text-green-500"
  },
  {
    id: 4,
    title: "Full-Stack Integration",
    duration: "Weeks 7-8",
    level: "Advanced",
    description: "Connect frontend and backend to build complete, production-ready applications.",
    topics: [
      "Full-Stack Architecture",
      "State Management",
      "Authentication Flows",
      "WebSockets",
      "Testing",
      "Performance Optimization"
    ],
    icon: <Package className="h-6 w-6" />,
    color: "text-yellow-500"
  },
  {
    id: 5,
    title: "Project Phase",
    duration: "Weeks 9-12",
    level: "Advanced",
    description: "Build and deploy a full-stack application with mentorship from industry experts.",
    topics: [
      "Project Planning",
      "Agile Development",
      "Code Reviews",
      "Deployment",
      "Technical Interviews",
      "Portfolio Development"
    ],
    icon: <Rocket className="h-6 w-6" />,
    color: "text-red-500"
  }
]

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "No prior experience is required. Our bootcamp is designed to take you from beginner to job-ready in 30 days."
  },
  {
    question: "What will I be able to build after completing the bootcamp?",
    answer: "You'll be able to build full-stack web applications, from simple websites to complex web applications with user authentication, databases, and APIs."
  },
  {
    question: "What kind of support do you offer after graduation?",
    answer: "We offer career services, interview preparation, and access to our alumni network to help you land your first tech job."
  }
]

export default function CurriculumPage() {
  return (
    <div className="py-12 md:py-20">
      {/* Hero Section */}
      <div className="container mb-16 space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Our 30-Day Bootcamp Curriculum
        </h1>
        <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
          A comprehensive, project-based curriculum designed to take you from beginner to job-ready full-stack developer in just 30 days.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button  >
            <Link href="/apply">
              Apply Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline"  >
            <Link href="#download-curriculum">
              <Download className="mr-2 h-4 w-4" />
              Download Full Curriculum
            </Link>
          </Button>
        </div>
      </div>

      {/* Curriculum Overview */}
      <div className="bg-muted/50 py-12">
        <div className="container">
          <div className="mx-auto max-w-4xl space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Curriculum Overview</h2>
            <p className="text-muted-foreground">
              Our 30-day intensive program is divided into 5 key modules, each building on the previous one.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div key={course.id} className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${course.color} bg-opacity-10`}>
                  {course.icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold">{course.title}</h3>
                <div className="mb-3 flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <Clock className="mr-1 h-4 w-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center">
                    <BarChart2 className="mr-1 h-4 w-4" />
                    {course.level}
                  </span>
                </div>
                <p className="mb-4 text-muted-foreground">{course.description}</p>
                <ul className="space-y-2">
                  {course.topics.map((topic, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-green-500" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Career Services Card */}
            <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 p-6 shadow-sm">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10" />
              <div className="relative">
                <Briefcase className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 text-xl font-semibold">Career Services</h3>
                <p className="mb-4 text-muted-foreground">
                  Get job-ready with our comprehensive career support, including resume reviews, mock interviews, and job placement assistance.
                </p>
                <ul className="mb-6 space-y-2">
                  {["Resume & LinkedIn Review", "Technical Interview Prep", "Job Search Strategy", "Salary Negotiation"].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCheck className="mr-2 mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" >
                  <Link href="/career-services">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Schedule */}
      <div className="container py-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">A Typical Day at Code Commando</h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              Our intensive 30-day program is designed to maximize learning through a structured daily schedule.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {[
              { time: "9:00 AM - 10:00 AM", title: "Morning Standup", description: "Review previous day's work and set goals for the day." },
              { time: "10:00 AM - 12:30 PM", title: "Morning Session", description: "Interactive coding lessons and workshops." },
              { time: "12:30 PM - 1:30 PM", title: "Lunch Break", description: "Time to recharge and network with fellow students." },
              { time: "1:30 PM - 4:00 PM", title: "Afternoon Session", description: "Hands-on project work with instructor support." },
              { time: "4:00 PM - 5:00 PM", title: "Q&A & Review", description: "Get your questions answered and review key concepts." },
              { time: "5:00 PM - 7:00 PM", title: "Evening Study (Optional)", description: "Self-paced learning and project work with TA support." },
            ].map((item, index) => (
              <div key={index} className="flex items-start rounded-lg border p-6 transition-all hover:shadow-sm">
                <div className="mr-6 min-w-[120px] font-medium">{item.time}</div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq" className="bg-muted/50 py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              <p className="mt-2 text-muted-foreground">
                Everything you need to know about our bootcamp curriculum.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="rounded-lg border p-6">
                  <h3 className="font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">Still have questions?</p>
              <Button variant="link" className="mt-2"  >
                <Link href="/contact">
                  Contact our admissions team
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container py-16">
        <div className="rounded-xl bg-gradient-to-r from-primary to-primary/90 px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Start Your Coding Journey?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90">
            Join our next cohort and become a job-ready developer in just 30 days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" >
              <Link href="/apply">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" >
              <Link href="/contact">
                Schedule a Call
                <Phone className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
