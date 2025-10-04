"use client"

import Link from "next/link"
import { ShoppingCart, User, Menu, Clock, Star, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AddressInput } from "@/components/ui/address-input"
import { cn } from "@/lib/utils"
import { useState } from "react"
import Image from "next/image"

interface NavbarProps {
  cartItemCount?: number
  currentAddress?: string
  className?: string
}

const discoverItems = [
  {
    title: "Top Near You",
    href: "/discover/top-rated",
    icon: Star,
    description: "Highest rated restaurants in your area",
  },
  { title: "Under 30 Minutes", href: "/discover/fast-delivery", icon: Clock, description: "Quick delivery options" },
  { title: "New on EatzHub", href: "/discover/new", icon: Utensils, description: "Recently joined restaurants" },
  { title: "Deals", href: "/discover/deals", icon: Badge, description: "Special offers and promotions" },
  { title: "Group Orders", href: "/discover/group-orders", icon: User, description: "Perfect for teams and families" },
]

const cuisineItems = [
  { name: "Italian", slug: "italian", icon: "🍝" },
  { name: "Chinese", slug: "chinese", icon: "🥡" },
  { name: "Mexican", slug: "mexican", icon: "🌮" },
  { name: "Japanese", slug: "japanese", icon: "🍣" },
  { name: "Indian", slug: "indian", icon: "🍛" },
  { name: "Thai", slug: "thai", icon: "🍜" },
  { name: "American", slug: "american", icon: "🍔" },
  { name: "Mediterranean", slug: "mediterranean", icon: "🥙" },
  { name: "Korean", slug: "korean", icon: "🍲" },
  { name: "Vietnamese", slug: "vietnamese", icon: "🍲" },
  { name: "Greek", slug: "greek", icon: "🥗" },
  { name: "French", slug: "french", icon: "🥐" },
  { name: "Spanish", slug: "spanish", icon: "🥘" },
  { name: "Lebanese", slug: "lebanese", icon: "🧆" },
  { name: "Turkish", slug: "turkish", icon: "🥙" },
  { name: "Ethiopian", slug: "ethiopian", icon: "🍛" },
  { name: "Moroccan", slug: "moroccan", icon: "🍲" },
  { name: "Brazilian", slug: "brazilian", icon: "🥩" },
  { name: "Peruvian", slug: "peruvian", icon: "🐟" },
  { name: "Caribbean", slug: "caribbean", icon: "🍖" },
]

const cityItems = [
  { name: "San Francisco", slug: "san-francisco", state: "CA" },
  { name: "New York", slug: "new-york", state: "NY" },
  { name: "Los Angeles", slug: "los-angeles", state: "CA" },
  { name: "Chicago", slug: "chicago", state: "IL" },
  { name: "Seattle", slug: "seattle", state: "WA" },
  { name: "Austin", slug: "austin", state: "TX" },
  { name: "Denver", slug: "denver", state: "CO" },
  { name: "Portland", slug: "portland", state: "OR" },
  { name: "Miami", slug: "miami", state: "FL" },
  { name: "Boston", slug: "boston", state: "MA" },
]

const restaurantItems = [
  { title: "Why Keep 100%", href: "/merchant/why-100-percent", description: "Learn about our zero-commission model" },
  { title: "Pricing", href: "/merchant/pricing", description: "Transparent pricing with no hidden fees" },
  { title: "Onboard Now", href: "/merchant/onboard", description: "Start your journey with EatzHub" },
  { title: "FAQ", href: "/merchant/faq", description: "Common questions answered" },
]

export function Navbar({ cartItemCount = 0, currentAddress, className }: NavbarProps) {
  const [isLocationDetecting, setIsLocationDetecting] = useState(false)
  const [address, setAddress] = useState(currentAddress || "")

  const handleLocationDetect = async () => {
    setIsLocationDetecting(true)
    // Simulate location detection
    setTimeout(() => {
      setAddress("123 Main St, San Francisco, CA")
      setIsLocationDetecting(false)
    }, 2000)
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className,
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative h-12 w-12 md:h-14 md:w-14">
            <Image src="/images/eatzhub-icon-teal.png" alt="EatzHub" fill className="object-contain" priority />
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-bold text-foreground tracking-tight">EatzHub</span>
            <span className="text-xs text-muted-foreground font-medium hidden md:block">Food Delivery</span>
          </div>
        </Link>

        {/* Address Input - Hidden on mobile */}
        <div className="hidden lg:flex flex-1 max-w-md mx-8">
          <AddressInput
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onLocationDetect={handleLocationDetect}
            isDetecting={isLocationDetecting}
            className="w-full"
          />
        </div>

        <div className="hidden lg:flex items-center space-x-1">
          <NavigationMenu>
            <NavigationMenuList>
              {/* Discover Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9">Discover</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    {discoverItems.map((item) => (
                      <NavigationMenuLink key={item.href} asChild>
                        <Link
                          href={item.href}
                          className="flex items-start space-x-3 rounded-md p-3 hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <item.icon className="h-5 w-5 mt-0.5 text-primary" />
                          <div>
                            <div className="font-medium">{item.title}</div>
                            <div className="text-sm text-muted-foreground">{item.description}</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Cuisines Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9">Cuisines</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid grid-cols-4 gap-2 p-6 w-[600px]">
                    {cuisineItems.map((cuisine) => (
                      <NavigationMenuLink key={cuisine.slug} asChild>
                        <Link
                          href={`/cuisine/${cuisine.slug}`}
                          className="flex items-center space-x-2 rounded-md p-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <span className="text-lg">{cuisine.icon}</span>
                          <span className="text-sm font-medium">{cuisine.name}</span>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Cities Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9">Cities</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid grid-cols-2 gap-2 p-6 w-[400px]">
                    {cityItems.map((city) => (
                      <NavigationMenuLink key={city.slug} asChild>
                        <Link
                          href={`/city/${city.slug}`}
                          className="flex items-center justify-between rounded-md p-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <span className="font-medium">{city.name}</span>
                          <span className="text-sm text-muted-foreground">{city.state}</span>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* For Restaurants Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9">For Restaurants</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <div className="mb-2">
                      <div className="font-semibold text-primary">Restaurants Keep 100%</div>
                      <div className="text-sm text-muted-foreground">Zero commission fees, maximum profits</div>
                    </div>
                    {restaurantItems.map((item) => (
                      <NavigationMenuLink key={item.href} asChild>
                        <Link
                          href={item.href}
                          className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-muted-foreground">{item.description}</div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Cart and User Actions */}
          <div className="flex items-center space-x-2 ml-4">
            <Button variant="ghost" size="sm" className="relative" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs">{cartItemCount}</Badge>
                )}
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/auth/login">Sign In</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/auth/signup">Sign Up</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders">Order History</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center space-x-2">
          <Button variant="ghost" size="sm" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs">{cartItemCount}</Badge>
              )}
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Delivery Address</label>
                  <AddressInput
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    onLocationDetect={handleLocationDetect}
                    isDetecting={isLocationDetecting}
                  />
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="font-medium text-sm text-muted-foreground mb-2">DISCOVER</div>
                  {discoverItems.map((item) => (
                    <Button key={item.href} variant="ghost" className="w-full justify-start" asChild>
                      <Link href={item.href}>
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.title}
                      </Link>
                    </Button>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="font-medium text-sm text-muted-foreground mb-2">ACCOUNT</div>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/auth/login">Sign In</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/auth/signup">Sign Up</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/profile">Account</Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/orders">Order History</Link>
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <div className="font-medium text-sm text-muted-foreground mb-2">FOR RESTAURANTS</div>
                  {restaurantItems.map((item) => (
                    <Button key={item.href} variant="ghost" className="w-full justify-start" asChild>
                      <Link href={item.href}>{item.title}</Link>
                    </Button>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
