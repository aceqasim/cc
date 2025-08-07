'use client'

import Image from "next/image"
import { Icons } from "@/components/shared/icons"
import { Star } from "lucide-react"
import { useState } from "react"

type AlumniRecord = {
  id: number
  name: string
  role: string
  company: string
  batch: string
  status: string
  skills: string[]
  image: string
  testimonial: string
  linkedin?: string
  github?: string
  portfolio?: string
}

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

const stats = [
  { label: 'Total Alumni', value: '1200+' },
  { label: 'Hiring Partners', value: '200+' },
  { label: 'Average Salary', value: '$85,000' },
  { label: 'Job Placement', value: '92%' },
]

const StatusBadge = ({ status }: { status: string }) => {
  const statusMap: Record<string, { label: string; color: string }> = {
    active: { label: 'Active', color: 'bg-blue-100 text-blue-800' },
    hired: { label: 'Hired', color: 'bg-green-100 text-green-800' },
    seeking: { label: 'Seeking', color: 'bg-yellow-100 text-yellow-800' },
    freelance: { label: 'Freelance', color: 'bg-purple-100 text-purple-800' },
  }
  
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
      statusMap[status]?.color || 'bg-gray-100 text-gray-800'
    }`}>
      {statusMap[status]?.label || status}
    </span>
  )
}

export function AlumniGrid() {
  return (
    <div className="container py-12">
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

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="rounded-lg border p-6 text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="space-y-4">
          <div className="relative">
            <Icons.search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search alumni..."
              className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['All', 'Hired', 'Seeking', 'Freelance', 'Active'].map((status) => (
              <button
                key={status}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  status === 'All'
                    ? 'bg-primary text-primary-foreground'
                    : 'border hover:bg-muted/50'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Alumni Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alumni.map((alumnus) => (
            <div key={alumnus.id} className="overflow-hidden rounded-lg border bg-card">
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
                    <StatusBadge status={alumnus.status} />
                  </div>
                  <p className="text-sm">{alumnus.role} @ {alumnus.company}</p>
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
                  <button className="text-sm font-medium text-primary hover:underline">
                    View Profile
                  </button>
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
      </div>
    </div>
  )
}
