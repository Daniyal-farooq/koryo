import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore our gallery showcasing the beautiful dishes, ambiance, and culinary artistry at Koryo Korean Restaurant. A visual feast of Korean cuisine.",
  keywords: ["Korean food gallery", "restaurant photos", "Korean cuisine images", "food photography"],
  openGraph: {
    title: "Gallery | Koryo Restaurant",
    description: "A visual journey through the artistry and flavors of Koryo Korean Restaurant.",
  },
}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
