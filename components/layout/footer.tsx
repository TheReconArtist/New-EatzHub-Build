import Link from "next/link"
import { Facebook, Twitter, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const companyLinks = [
    { title: "About Us", href: "/about" },
    { title: "Careers", href: "/careers" },
    { title: "Press", href: "/press" },
    { title: "Blog", href: "/blog" },
  ]

  const supportLinks = [
    { title: "Help Center", href: "/support" },
    { title: "Order Issues", href: "/support/orders" },
    { title: "Contact Us", href: "/support/contact" },
    { title: "Safety", href: "/support/safety" },
  ]

  const restaurantLinks = [
    { title: "Partner With Us", href: "/merchant" },
    { title: "Growth Partners", href: "/growth-partners" },
    { title: "Restaurant Hub", href: "/merchant/hub" },
    { title: "API Documentation", href: "/docs" },
    { title: "Marketing Tools", href: "/merchant/marketing" },
  ]

  const legalLinks = [
    { title: "Terms of Service", href: "/terms" },
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Cookie Policy", href: "/cookies" },
    { title: "Accessibility", href: "/accessibility" },
  ]

  const popularCities = [
    "San Francisco",
    "New York",
    "Los Angeles",
    "Chicago",
    "Seattle",
    "Austin",
    "Denver",
    "Portland",
    "Miami",
    "Boston",
  ]

  const popularCuisines = [
    "Italian",
    "Chinese",
    "Mexican",
    "Japanese",
    "Indian",
    "Thai",
    "American",
    "Mediterranean",
    "Korean",
    "Vietnamese",
  ]

  return (
    <footer className="relative border-t overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/images/footer-bg.jpg" alt="Restaurant Background" fill className="object-cover opacity-5" />
      </div>
      <div className="relative z-10 bg-muted/80 backdrop-blur">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative h-12 w-12">
                  <Image
                    src="/images/eatzhub-icon-teal.png"
                    alt="EatzHub Logo"
                    fill
                    className="object-contain drop-shadow-sm"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold">EatzHub</span>
                  <span className="text-xs text-muted-foreground font-medium">Food Delivery</span>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground">
                The food delivery platform where restaurants keep 100% of order value.
              </p>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="#" aria-label="Facebook">
                    <Facebook className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="#" aria-label="Twitter">
                    <Twitter className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="#" aria-label="Instagram">
                    <Instagram className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h3 className="font-semibold">Company</h3>
              <ul className="space-y-2 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h3 className="font-semibold">Support</h3>
              <ul className="space-y-2 text-sm">
                {supportLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Restaurants */}
            <div className="space-y-4">
              <h3 className="font-semibold">For Restaurants</h3>
              <ul className="space-y-2 text-sm">
                {restaurantLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 space-y-6">
            {/* Popular Cities */}
            <div>
              <h4 className="font-medium mb-3 text-sm">Popular Cities</h4>
              <div className="flex flex-wrap gap-2">
                {popularCities.map((city) => (
                  <Link
                    key={city}
                    href={`/city/${city.toLowerCase().replace(" ", "-")}`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Cuisines */}
            <div>
              <h4 className="font-medium mb-3 text-sm">Popular Cuisines</h4>
              <div className="flex flex-wrap gap-2">
                {popularCuisines.map((cuisine) => (
                  <Link
                    key={cuisine}
                    href={`/cuisine/${cuisine.toLowerCase()}`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
                  >
                    {cuisine}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div className="border-t mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
              <p className="text-sm text-muted-foreground">© {currentYear} EatzHub. All rights reserved.</p>
              <div className="flex flex-wrap gap-4">
                {legalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
