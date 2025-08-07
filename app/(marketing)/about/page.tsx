import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Award, BookOpen, Eye, Github, Globe, Linkedin, Mail, Play, Target, Twitter, Users, Lightbulb, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "About Us | " + siteConfig.name,
  description: "Learn about our mission, vision, and the team behind Code Commando's innovative coding bootcamp.",
}

const team = [
  {
    name: "Alex Johnson",
    role: "Founder & Lead Instructor",
    bio: "Former Senior Software Engineer at TechCorp with 10+ years of experience in full-stack development and education.",
    image: "/placeholder-avatar.jpg",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Jamie Smith",
    role: "Head of Curriculum",
    bio: "Education specialist with a passion for creating accessible and engaging learning experiences in technology.",
    image: "/placeholder-avatar.jpg",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Taylor Wilson",
    role: "Career Coach",
    bio: "Helped 500+ students land their dream tech jobs with expertise in technical interviewing and career development.",
    image: "/placeholder-avatar.jpg",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Casey Lee",
    role: "Lead Mentor",
    bio: "Full-stack developer with a passion for mentorship and creating inclusive learning environments.",
    image: "/placeholder-avatar.jpg",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
]

const stats = [
  { label: "Students Trained", value: "1000+" },
  { label: "Job Placement Rate", value: "85%" },
  { label: "Average Salary Increase", value: "$35K" },
  { label: "Alumni Network", value: "800+" },
]

const values = [
  {
    name: "Excellence",
    description: "We strive for the highest standards in everything we do, from curriculum development to student support.",
    icon: <Award className="h-8 w-8 text-primary" />,
  },
  {
    name: "Community",
    description: "We believe in the power of community and collaboration to drive learning and career success.",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    name: "Innovation",
    description: "We continuously update our curriculum to reflect the latest industry trends and technologies.",
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
  },
  {
    name: "Accessibility",
    description: "We're committed to making tech education accessible to everyone, regardless of background.",
    icon: <Globe className="h-8 w-8 text-primary" />,
  },
]

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20">
      {/* Hero Section */}
      <div className="container mb-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Empowering the Next Generation of Developers
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">
            At {siteConfig.name}, we're on a mission to transform beginners into job-ready developers through our
            intensive, hands-on bootcamp experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button   >
              <Link href="/apply">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" >
              <Link href="/curriculum">
                Explore Curriculum
                <BookOpen className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-muted/50 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Story</h2>
                <div className="mt-6 space-y-6 text-muted-foreground">
                  <p>
                    Founded in 2022, Code Commando was born out of a simple idea: to create a more effective and accessible
                    path to a career in technology. Our founder, Alex Johnson, spent years in the tech industry and saw
                    firsthand the gap between traditional education and the skills needed in the workforce.
                  </p>
                  <p>
                    Frustrated by the limitations of existing coding education, we set out to build a program that would
                    not only teach technical skills but also provide the support, mentorship, and career guidance needed to
                    succeed in the tech industry.
                  </p>
                  <p>
                    Today, we've helped hundreds of students from diverse backgrounds launch rewarding careers in tech, and
                    we're just getting started.
                  </p>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-xl shadow-lg">
                <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                  <Play className="h-16 w-16 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Mission & Vision */}
      <div className="container py-16">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
              <p className="text-muted-foreground text-lg">
                To empower individuals from all walks of life with the skills, knowledge, and confidence to build
                meaningful careers in technology, while fostering a diverse and inclusive tech community.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Our Vision</h2>
              <p className="text-muted-foreground text-lg">
                A world where anyone, regardless of their background, has access to high-quality tech education and the
                opportunity to thrive in the digital economy.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-primary/5 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Impact in Numbers
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We measure our success by the success of our students.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="container py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            These principles guide everything we do at {siteConfig.name}.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {values.map((value, index) => (
              <div key={index} className="rounded-lg border p-6 text-left">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold">{value.name}</h3>
                <p className="mt-2 text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Team */}
      <div className="bg-muted/50 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Passionate educators and industry professionals dedicated to your success.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {team.map((member) => (
                <div key={member.name} className="overflow-hidden rounded-xl border bg-card">
                  <div className="relative h-64 bg-muted">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-primary">{member.role}</p>
                    <p className="mt-3 text-muted-foreground">{member.bio}</p>
                    <div className="mt-4 flex space-x-4">
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <span className="sr-only">Twitter</span>
                          <Twitter className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <span className="sr-only">LinkedIn</span>
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.github && (
                        <a
                          href={member.social.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <span className="sr-only">GitHub</span>
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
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
            Join our next cohort and become part of the Code Commando community.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90"  >
              <Link href="/apply">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10"  >
              <Link href="/contact">
                Contact Us
                <Mail className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
