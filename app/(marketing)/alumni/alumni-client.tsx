"use client"

import Image from "next/image"
import Link from "next/link"
import { Icons } from "@/components/shared/icons"
import { Star } from "lucide-react"

// Alumni statistics data
const stats = [
  { label: 'Total Alumni', value: '1200+' },
  { label: 'Hiring Partners', value: '200+' },
  { label: 'Average Salary', value: '$85,000' },
  { label: 'Job Placement', value: '92%' },
]

// Alumni status type
type AlumniStatus = 'active' | 'hired' | 'seeking' | 'freelance'

// Alumni record type
type AlumniRecord = {
  id: number
  name: string
  role: string
  company: string
  batch: string
  status: AlumniStatus
  skills: string[]
  image: string
  testimonial: string
  linkedin?: string
  github?: string
  portfolio?: string
}

// Alumni data
const alumni: AlumniRecord[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frontend Developer",
    company: "TechCorp",
    batch: "Spring 2023",
    status: "hired",
    skills: ["React", "TypeScript", "UI/UX"],
    image: "/placeholder-avatar.jpg",
    testimonial: "Code Commando transformed my career. I went from zero coding experience to landing my dream job in just 6 months!",
    linkedin: "https://linkedin.com/in/sarahjohnson",
    github: "https://github.com/sarahjohnson",
    portfolio: "https://sarahjohnson.dev"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Full Stack Developer",
    company: "StartUpX",
    batch: "Winter 2023",
    status: "hired",
    skills: ["Node.js", "React", "MongoDB"],
    image: "/placeholder-avatar.jpg",
    testimonial: "The hands-on projects and career support were game-changers for me. I built a portfolio that got me multiple job offers.",
    linkedin: "https://linkedin.com/in/michaelchen",
    github: "https://github.com/michaelchen"
  },
  {
    id: 3,
    name: "Alex Rodriguez",
    role: "Software Engineer",
    company: "DigitalAgency",
    batch: "Fall 2022",
    status: "freelance",
    skills: ["JavaScript", "React", "GraphQL"],
    image: "/placeholder-avatar.jpg",
    testimonial: "The best decision I ever made. The curriculum is intense but absolutely worth it. The skills I learned are directly applicable to my job.",
    linkedin: "https://linkedin.com/in/alexrodriguez"
  },
  {
    id: 4,
    name: "Jamie Smith",
    role: "Backend Developer",
    company: "CloudScale",
    batch: "Summer 2023",
    status: "hired",
    skills: ["Python", "Django", "AWS"],
    image: "/placeholder-avatar.jpg",
    testimonial: "The instructors are industry experts who genuinely care about your success. The alumni network has been incredibly supportive.",
    linkedin: "https://linkedin.com/in/jamiesmith",
    github: "https://github.com/jamiesmith"
  },
  {
    id: 5,
    name: "Taylor Wilson",
    role: "Mobile App Developer",
    company: "AppVenture",
    batch: "Spring 2023",
    status: "seeking",
    skills: ["React Native", "TypeScript", "Redux"],
    image: "/placeholder-avatar.jpg",
    testimonial: "I transitioned from a completely different field, and the career services team helped me every step of the way.",
    linkedin: "https://linkedin.com/in/taylorwilson",
    github: "https://github.com/taylorwilson",
    portfolio: "https://taylorwilson.dev"
  },
  {
    id: 6,
    name: "Jordan Lee",
    role: "DevOps Engineer",
    company: "CloudNative",
    batch: "Winter 2022",
    status: "hired",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
    image: "/placeholder-avatar.jpg",
    testimonial: "The real-world projects gave me the confidence to tackle complex problems. I still use the portfolio I built during the bootcamp.",
    linkedin: "https://linkedin.com/in/jordanlee",
    github: "https://github.com/jordanlee"
  },
]

// Status badge component
const StatusBadge = ({ status }: { status: AlumniStatus }) => {
  const statusMap = {
    active: { label: 'Active', color: 'bg-blue-100 text-blue-800' },
    hired: { label: 'Hired', color: 'bg-green-100 text-green-800' },
    seeking: { label: 'Seeking', color: 'bg-yellow-100 text-yellow-800' },
    freelance: { label: 'Freelance', color: 'bg-purple-100 text-purple-800' },
  }
  
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusMap[status].color}`}>
      {statusMap[status].label}
    </span>
  )
}

export function AlumniClient() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Hero Section */}
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Our Alumni Network
          </h1>
          <p className="text-muted-foreground text-xl">
            Join {alumni.length * 100}+ successful graduates who transformed their careers
          </p>
        </div>

        {/* Alumni Statistics */}
        <div className="rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 p-8">
          <h2 className="mb-8 text-center text-2xl font-bold">Alumni Statistics</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="rounded-lg bg-background p-6 text-center shadow-sm">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Status Tabs */}
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="relative w-full sm:max-w-xs">
              <Icons.search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search alumni..."
                className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex w-full items-center gap-2 overflow-x-auto sm:w-auto">
              <button className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                All
              </button>
              <button className="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
                Web Development
              </button>
              <button className="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
                Mobile Development
              </button>
              <button className="whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
                Data Science
              </button>
            </div>
          </div>
          
          {/* Status Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {['all', 'hired', 'seeking', 'freelance', 'active'].map((status) => (
              <button
                key={status}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  status === 'all' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'border hover:bg-muted/50'
                }`}
              >
                {status === 'all' ? 'All Status' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Alumni Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alumni.map((alumnus) => (
            <div key={alumnus.id} className="group overflow-hidden rounded-xl border bg-card transition-all hover:shadow-md">
              <div className="relative h-48 bg-muted">
                <Image
                  src={alumnus.image}
                  alt={alumnus.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{alumnus.name}</p>
                    <StatusBadge status={alumnus.status as AlumniStatus} />
                  </div>
                  <p className="text-sm text-muted-foreground">{alumnus.role} @ {alumnus.company}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {alumnus.batch}
                  </span>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground">"{alumnus.testimonial}"</p>
                <div className="mt-4 flex items-center justify-between">
                  <Link href="#" className="text-sm font-medium text-primary hover:underline">
                    View Full Profile
                  </Link>
                  <div className="flex space-x-2">
                    {alumnus.linkedin && (
                      <a href={alumnus.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                        <Icons.linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {alumnus.github && (
                      <a href={alumnus.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                        <Icons.github className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alumni Form Section */}
        <div className="rounded-xl border bg-card p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">Join Our Alumni Network</h2>
          <p className="mb-8 text-muted-foreground">
            Are you a Code Commando graduate? Update your information to stay connected with our community.
          </p>
          
          <form className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="batch" className="mb-2 block text-sm font-medium">Graduation Batch</label>
                <select
                  id="batch"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                >
                  <option value="">Select your batch</option>
                  <option value="winter-2023">Winter 2023</option>
                  <option value="spring-2023">Spring 2023</option>
                  <option value="summer-2023">Summer 2023</option>
                  <option value="fall-2023">Fall 2023</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium">Current Status</label>
                <select
                  id="status"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                >
                  <option value="">Select your status</option>
                  <option value="hired">Hired</option>
                  <option value="seeking">Seeking Opportunities</option>
                  <option value="freelance">Freelance/Contracting</option>
                  <option value="active">Actively Learning</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="role" className="mb-2 block text-sm font-medium">Current Role</label>
                <input
                  type="text"
                  id="role"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                  placeholder="e.g. Frontend Developer"
                />
              </div>
              
              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-medium">Company (if applicable)</label>
                <input
                  type="text"
                  id="company"
                  className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:ring-primary"
                  placeholder="Company name"
                />
              </div>
              
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Update My Profile
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* CTA Section */}
        <div className="mt-12 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold">Become Our Next Success Story</h2>
          <p className="mb-6 text-muted-foreground max-w-2xl mx-auto">
            Join our intensive 30-day bootcamp and launch your tech career with the support of our global alumni network.
          </p>
          <Link
            href="/apply"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Apply Now
            <Icons.arrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
