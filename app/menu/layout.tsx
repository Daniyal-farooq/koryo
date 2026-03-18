import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Koryo's menu featuring authentic Korean ramen, soups, appetizers, continental dishes, and refreshing beverages. Fresh ingredients and traditional recipes.",
  keywords: ["Korean menu", "ramen menu", "Korean food prices", "appetizers", "Korean restaurant menu"],
  openGraph: {
    title: "Menu | Koryo Restaurant",
    description: "Explore our authentic Korean menu featuring ramen, soups, appetizers, and more.",
  },
}

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
