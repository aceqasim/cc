import { Metadata } from "next"
import { siteConfig } from "@/config/site"
import { AlumniGrid } from "@/components/alumni/alumni-grid"

export const metadata: Metadata = {
  title: "Alumni Network | " + siteConfig.name,
  description: "Meet our successful graduates and join our growing network of Code Commando alumni.",
}

export default function AlumniPage() {
  return <AlumniGrid />
}
