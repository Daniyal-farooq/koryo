import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Koryo's story, our passion for authentic Korean cuisine, our values, and the team behind the exceptional dining experience.",
  keywords: ["about Koryo", "Korean restaurant story", "restaurant history", "our team"],
  openGraph: {
    title: "About Us | Koryo Restaurant",
    description: "Discover the story and passion behind Koryo Korean Restaurant.",
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
