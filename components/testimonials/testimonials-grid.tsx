'use client'

import Image from "next/image"
import { Icons } from "@/components/shared/icons"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Play, Star } from "lucide-react"

type Testimonial = {
  id: number
  name: string
  role: string
  image: string
  batch: string
  rating: number
  quote: string
  videoThumbnail?: string
  videoUrl?: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frontend Developer @ TechCorp",
    image: "/placeholder-avatar.jpg",
    batch: "Spring 2023",
    rating: 5,
    quote: "Code Commando transformed my career. I went from zero coding experience to landing my dream job in just 6 months!",
    videoThumbnail: "/placeholder-avatar.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Full Stack Developer @ StartUpX",
    image: "/placeholder-avatar.jpg",
    batch: "Winter 2023",
    rating: 5,
    quote: "The hands-on projects and career support were game-changers for me. I built a portfolio that got me multiple job offers.",
    videoThumbnail: "/placeholder-avatar.jpg"
  },
  {
    id: 3,
    name: "Alex Rodriguez",
    role: "Software Engineer @ DigitalAgency",
    image: "/placeholder-avatar.jpg",
    batch: "Fall 2022",
    rating: 5,
    quote: "The best decision I ever made. The curriculum is intense but absolutely worth it.",
    videoThumbnail: "/placeholder-avatar.jpg"
  }
]

const featuredTestimonial = {
  name: "Alex Rodriguez",
  role: "Software Engineer @ DigitalAgency",
  image: "/placeholder-avatar.jpg",
  quote: "After just 30 days at Code Commando, I went from knowing nothing about coding to building full-stack applications. The curriculum is perfectly structured, and the instructors are incredibly supportive. I got hired within a month of graduating with a salary that changed my life.",
  stats: [
    { label: 'Salary Increase', value: '$45,000' },
    { label: 'Job Placement', value: '2 weeks' },
    { label: 'Job Offers', value: '3' },
  ]
}

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-5 w-5 flex-shrink-0 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function TestimonialsGrid() {
  return (
    <div className="py-12 md:py-20">
      {/* Hero Section */}
      <div className="container mb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Success Stories
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground">
          Don't just take our word for it. Hear what our graduates have to say about their Code Commando experience.
        </p>
      </div>

      {/* Featured Testimonial */}
      <div className="bg-primary/5 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                Featured Graduate
              </h2>
              <p className="mt-2 text-muted-foreground">
                Meet {featuredTestimonial.name}, who transformed their career with Code Commando
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl bg-background shadow-lg">
              <div className="grid gap-8 p-8 md:grid-cols-3">
                <div className="md:col-span-2">
                  <blockquote className="text-lg leading-relaxed text-muted-foreground">
                    <p className="relative text-xl font-medium text-foreground sm:text-3xl">
                      <span className="absolute -left-6 -top-4 text-xl text-primary/20">"</span>
                      {featuredTestimonial.quote}
                    </p>
                  </blockquote>
                  <div className="mt-8 flex items-center">
                    <div className="relative h-16 w-16 overflow-hidden rounded-full bg-muted">
                      <Image
                        src={featuredTestimonial.image}
                        alt={featuredTestimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="ml-4">
                      <p className="text-lg font-medium">{featuredTestimonial.name}</p>
                      <p className="text-primary">{featuredTestimonial.role}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6 border-l border-border pl-8 md:pl-12">
                  {featuredTestimonial.stats.map((stat, index) => (
                    <div key={index}>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="mt-1 text-2xl font-semibold">{stat.value}</p>
                    </div>
                  ))}
                  <Button variant="outline" className="mt-4 w-full"  >
                    <Link href="/alumni">
                      View Full Story
                      <Icons.arrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Testimonials */}
      <div className="container py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">
            Video Testimonials
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials
              .filter((t) => t.videoThumbnail)
              .map((testimonial) => (
                <div key={testimonial.id} className="group overflow-hidden rounded-xl border bg-card">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={testimonial.videoThumbnail || ''}
                      alt={`${testimonial.name} testimonial`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-all group-hover:bg-black/40">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition-transform group-hover:scale-110">
                        <Play className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <StarRating rating={testimonial.rating} />
                    </div>
                    <p className="mb-4 line-clamp-3 text-muted-foreground">"{testimonial.quote}"</p>
                    <div className="flex items-center">
                      <div className="relative mr-4 h-10 w-10 overflow-hidden rounded-full bg-muted">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Written Testimonials */}
      <div className="bg-muted/50 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">
              More Success Stories
            </h2>
            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="overflow-hidden rounded-xl border bg-card p-6 shadow-sm">
                  <div className="flex flex-col justify-between sm:flex-row sm:items-center">
                    <div className="flex items-center">
                      <div className="relative mr-4 h-12 w-12 overflow-hidden rounded-full bg-muted">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:text-right">
                      <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        {testimonial.batch}
                      </div>
                      <div className="mt-2">
                        <StarRating rating={testimonial.rating} />
                      </div>
                    </div>
                  </div>
                  <blockquote className="mt-4 pl-2 text-muted-foreground">
                    <p className="relative pl-4 italic before:absolute before:left-0 before:top-0 before:h-full before:w-0.5 before:bg-primary">
                      {testimonial.quote}
                    </p>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 py-16 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90">
            Join hundreds of successful graduates who transformed their careers with Code Commando.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90"  >
              <Link href="/apply">
                Apply Now
                <Icons.arrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10"  >
              <Link href="/curriculum">
                Explore Curriculum
                <Icons.bookOpen className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
