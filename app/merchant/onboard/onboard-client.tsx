"use client"

import { useState } from "react"

import type React from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CheckCircle, MapPin, Clock, UtensilsCrossed, CreditCard } from "lucide-react"
import {
  createRestaurant,
  updateRestaurant,
  createMenuCategory,
  addMenuItem,
  activateRestaurant,
} from "@/lib/actions/merchant"
import { useToast } from "@/hooks/use-toast"

export default function OnboardClientPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [restaurantId, setRestaurantId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [step1Data, setStep1Data] = useState({
    restaurantName: "",
    phoneNumber: "",
    description: "",
    cuisineType: "",
    priceRange: "",
    address: "",
    deliveryTimeMin: "",
    deliveryTimeMax: "",
    deliveryFee: "",
    minimumOrder: "",
    termsAccepted: false,
  })

  const [step2Data, setStep2Data] = useState({
    operatingHours: {
      monday: { open: true, start: "09:00", end: "22:00" },
      tuesday: { open: true, start: "09:00", end: "22:00" },
      wednesday: { open: true, start: "09:00", end: "22:00" },
      thursday: { open: true, start: "09:00", end: "22:00" },
      friday: { open: true, start: "09:00", end: "22:00" },
      saturday: { open: true, start: "09:00", end: "22:00" },
      sunday: { open: true, start: "09:00", end: "22:00" },
    },
    deliveryRadius: "5",
    acceptsCash: true,
    acceptsCard: true,
  })

  const [step3Data, setStep3Data] = useState({
    categories: [{ name: "", description: "" }],
    menuItems: [{ name: "", description: "", price: "", category: "" }],
  })

  const cuisineTypes = [
    "American",
    "Chinese",
    "Italian",
    "Mexican",
    "Japanese",
    "Thai",
    "Indian",
    "Mediterranean",
    "Korean",
    "Vietnamese",
    "Greek",
    "French",
    "Spanish",
  ]

  const steps = [
    { title: "Restaurant Details", completed: currentStep > 1, current: currentStep === 1 },
    { title: "Business Hours", completed: currentStep > 2, current: currentStep === 2 },
    { title: "Menu Setup", completed: currentStep > 3, current: currentStep === 3 },
    { title: "Go Live", completed: currentStep > 4, current: currentStep === 4 },
  ]

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await createRestaurant({
        name: step1Data.restaurantName,
        phone: step1Data.phoneNumber,
        description: step1Data.description,
        cuisine_type: step1Data.cuisineType,
        price_range: Number.parseInt(step1Data.priceRange),
        address: step1Data.address,
        delivery_time_min: Number.parseInt(step1Data.deliveryTimeMin),
        delivery_time_max: Number.parseInt(step1Data.deliveryTimeMax),
        delivery_fee: Number.parseFloat(step1Data.deliveryFee) || 0,
        minimum_order: Number.parseFloat(step1Data.minimumOrder) || 0,
      })

      if (result.success && result.restaurant) {
        setRestaurantId(result.restaurant.id)
        setCurrentStep(2)
        toast({
          title: "Success!",
          description: "Restaurant details saved. Let's set up your business hours.",
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to save restaurant details",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!restaurantId) return

    setIsSubmitting(true)

    try {
      const result = await updateRestaurant(restaurantId, {
        operating_hours: step2Data.operatingHours,
        delivery_radius: Number.parseFloat(step2Data.deliveryRadius),
        accepts_cash: step2Data.acceptsCash,
        accepts_card: step2Data.acceptsCard,
      })

      if (result.success) {
        setCurrentStep(3)
        toast({
          title: "Success!",
          description: "Business hours saved. Now let's add your menu.",
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to save business hours",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!restaurantId) return

    setIsSubmitting(true)

    try {
      // Create categories first
      const categoryMap: Record<string, string> = {}
      for (const cat of step3Data.categories) {
        if (cat.name) {
          const result = await createMenuCategory(restaurantId, {
            name: cat.name,
            description: cat.description,
          })
          if (result.success && result.category) {
            categoryMap[cat.name] = result.category.id
          }
        }
      }

      // Add menu items
      for (const item of step3Data.menuItems) {
        if (item.name && item.price && item.category) {
          await addMenuItem(restaurantId, {
            name: item.name,
            description: item.description,
            price: Number.parseFloat(item.price),
            category_id: categoryMap[item.category] || "",
          })
        }
      }

      setCurrentStep(4)
      toast({
        title: "Success!",
        description: "Menu items added. One final step!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add menu items",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoLive = async () => {
    if (!restaurantId) return

    setIsSubmitting(true)

    try {
      const result = await activateRestaurant(restaurantId)

      if (result.success) {
        toast({
          title: "Congratulations!",
          description: "Your restaurant is now live on EatzHub!",
        })
        router.push("/dashboard/merchant")
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to activate restaurant",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="py-16">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                Restaurant Onboarding
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">Welcome to EatzHub</h1>
              <p className="text-muted-foreground">
                Let's get your restaurant set up to start keeping 100% of your order value
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-center mb-12 overflow-x-auto">
              <div className="flex items-center space-x-4">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        step.completed
                          ? "bg-green-500 text-white"
                          : step.current
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.completed ? <CheckCircle className="h-4 w-4" /> : index + 1}
                    </div>
                    <span className="ml-2 text-sm font-medium whitespace-nowrap">{step.title}</span>
                    {index < steps.length - 1 && <div className="w-8 h-px bg-muted mx-4" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 1: Restaurant Details */}
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Restaurant Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleStep1Submit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Restaurant Name *</label>
                        <Input
                          placeholder="Your restaurant name"
                          value={step1Data.restaurantName}
                          onChange={(e) => setStep1Data({ ...step1Data, restaurantName: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                        <Input
                          placeholder="(555) 123-4567"
                          value={step1Data.phoneNumber}
                          onChange={(e) => setStep1Data({ ...step1Data, phoneNumber: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Textarea
                        placeholder="Tell customers about your restaurant..."
                        rows={3}
                        value={step1Data.description}
                        onChange={(e) => setStep1Data({ ...step1Data, description: e.target.value })}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Cuisine Type *</label>
                        <Select
                          value={step1Data.cuisineType}
                          onValueChange={(value) => setStep1Data({ ...step1Data, cuisineType: value })}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select cuisine type" />
                          </SelectTrigger>
                          <SelectContent>
                            {cuisineTypes.map((cuisine) => (
                              <SelectItem key={cuisine} value={cuisine.toLowerCase()}>
                                {cuisine}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Price Range *</label>
                        <Select
                          value={step1Data.priceRange}
                          onValueChange={(value) => setStep1Data({ ...step1Data, priceRange: value })}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select price range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">$ - Budget Friendly</SelectItem>
                            <SelectItem value="2">$$ - Moderate</SelectItem>
                            <SelectItem value="3">$$$ - Expensive</SelectItem>
                            <SelectItem value="4">$$$$ - Very Expensive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Address *</label>
                      <Input
                        placeholder="123 Main Street, City, State, ZIP"
                        value={step1Data.address}
                        onChange={(e) => setStep1Data({ ...step1Data, address: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Delivery Time (Min) *</label>
                        <Input
                          type="number"
                          placeholder="20"
                          value={step1Data.deliveryTimeMin}
                          onChange={(e) => setStep1Data({ ...step1Data, deliveryTimeMin: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Delivery Time (Max) *</label>
                        <Input
                          type="number"
                          placeholder="40"
                          value={step1Data.deliveryTimeMax}
                          onChange={(e) => setStep1Data({ ...step1Data, deliveryTimeMax: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Delivery Fee</label>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="2.99"
                          value={step1Data.deliveryFee}
                          onChange={(e) => setStep1Data({ ...step1Data, deliveryFee: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Minimum Order</label>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="15.00"
                          value={step1Data.minimumOrder}
                          onChange={(e) => setStep1Data({ ...step1Data, minimumOrder: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="terms"
                        checked={step1Data.termsAccepted}
                        onCheckedChange={(checked) => setStep1Data({ ...step1Data, termsAccepted: checked as boolean })}
                      />
                      <label htmlFor="terms" className="text-sm">
                        I agree to the{" "}
                        <a href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </a>
                      </label>
                    </div>

                    <div className="flex justify-end pt-6">
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Continue to Business Hours"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Business Hours */}
            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleStep2Submit} className="space-y-6">
                    <div className="space-y-2">
                      {Object.entries(step2Data.operatingHours).map(([day, hours]) => (
                        <div key={day} className="flex items-center space-x-4">
                          <div className="w-24 text-sm capitalize">{day}</div>
                          <Checkbox
                            checked={hours.open}
                            onCheckedChange={(checked) =>
                              setStep2Data({
                                ...step2Data,
                                operatingHours: {
                                  ...step2Data.operatingHours,
                                  [day]: { ...hours, open: checked as boolean },
                                },
                              })
                            }
                          />
                          <span className="text-sm text-muted-foreground">Open</span>
                          <Input
                            className="w-32"
                            type="time"
                            value={hours.start}
                            onChange={(e) =>
                              setStep2Data({
                                ...step2Data,
                                operatingHours: {
                                  ...step2Data.operatingHours,
                                  [day]: { ...hours, start: e.target.value },
                                },
                              })
                            }
                            disabled={!hours.open}
                          />
                          <span className="text-sm text-muted-foreground">to</span>
                          <Input
                            className="w-32"
                            type="time"
                            value={hours.end}
                            onChange={(e) =>
                              setStep2Data({
                                ...step2Data,
                                operatingHours: {
                                  ...step2Data.operatingHours,
                                  [day]: { ...hours, end: e.target.value },
                                },
                              })
                            }
                            disabled={!hours.open}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Delivery Radius (miles)</label>
                      <Input
                        type="number"
                        step="0.5"
                        value={step2Data.deliveryRadius}
                        onChange={(e) => setStep2Data({ ...step2Data, deliveryRadius: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="cash"
                          checked={step2Data.acceptsCash}
                          onCheckedChange={(checked) => setStep2Data({ ...step2Data, acceptsCash: checked as boolean })}
                        />
                        <label htmlFor="cash" className="text-sm">
                          Accept Cash Payments
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="card"
                          checked={step2Data.acceptsCard}
                          onCheckedChange={(checked) => setStep2Data({ ...step2Data, acceptsCard: checked as boolean })}
                        />
                        <label htmlFor="card" className="text-sm">
                          Accept Card Payments
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-between pt-6">
                      <Button type="button" variant="outline" onClick={() => setCurrentStep(1)}>
                        Back
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Continue to Menu Setup"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Menu Setup */}
            {currentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <UtensilsCrossed className="h-5 w-5 mr-2" />
                    Menu Setup
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleStep3Submit} className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Menu Categories</h3>
                      {step3Data.categories.map((cat, index) => (
                        <div key={index} className="grid md:grid-cols-2 gap-4 mb-4">
                          <Input
                            placeholder="Category name (e.g., Appetizers)"
                            value={cat.name}
                            onChange={(e) => {
                              const newCategories = [...step3Data.categories]
                              newCategories[index].name = e.target.value
                              setStep3Data({ ...step3Data, categories: newCategories })
                            }}
                          />
                          <Input
                            placeholder="Description (optional)"
                            value={cat.description}
                            onChange={(e) => {
                              const newCategories = [...step3Data.categories]
                              newCategories[index].description = e.target.value
                              setStep3Data({ ...step3Data, categories: newCategories })
                            }}
                          />
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setStep3Data({
                            ...step3Data,
                            categories: [...step3Data.categories, { name: "", description: "" }],
                          })
                        }
                      >
                        Add Category
                      </Button>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Menu Items</h3>
                      {step3Data.menuItems.map((item, index) => (
                        <div key={index} className="grid md:grid-cols-4 gap-4 mb-4">
                          <Input
                            placeholder="Item name"
                            value={item.name}
                            onChange={(e) => {
                              const newItems = [...step3Data.menuItems]
                              newItems[index].name = e.target.value
                              setStep3Data({ ...step3Data, menuItems: newItems })
                            }}
                          />
                          <Input
                            placeholder="Description"
                            value={item.description}
                            onChange={(e) => {
                              const newItems = [...step3Data.menuItems]
                              newItems[index].description = e.target.value
                              setStep3Data({ ...step3Data, menuItems: newItems })
                            }}
                          />
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="Price"
                            value={item.price}
                            onChange={(e) => {
                              const newItems = [...step3Data.menuItems]
                              newItems[index].price = e.target.value
                              setStep3Data({ ...step3Data, menuItems: newItems })
                            }}
                          />
                          <Select
                            value={item.category}
                            onValueChange={(value) => {
                              const newItems = [...step3Data.menuItems]
                              newItems[index].category = value
                              setStep3Data({ ...step3Data, menuItems: newItems })
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                              {step3Data.categories.map((cat) => (
                                <SelectItem key={cat.name} value={cat.name}>
                                  {cat.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setStep3Data({
                            ...step3Data,
                            menuItems: [...step3Data.menuItems, { name: "", description: "", price: "", category: "" }],
                          })
                        }
                      >
                        Add Menu Item
                      </Button>
                    </div>

                    <div className="flex justify-between pt-6">
                      <Button type="button" variant="outline" onClick={() => setCurrentStep(2)}>
                        Back
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Continue to Final Step"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Go Live */}
            {currentStep === 4 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Ready to Go Live!
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">You're All Set!</h3>
                    <p className="text-muted-foreground mb-6">
                      Your restaurant is ready to start accepting orders on EatzHub.
                    </p>
                    <div className="bg-muted p-4 rounded-lg mb-6">
                      <p className="text-sm font-medium mb-2">What happens next:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 text-left max-w-md mx-auto">
                        <li>✓ Your restaurant will be visible to customers</li>
                        <li>✓ You'll receive orders in your merchant dashboard</li>
                        <li>✓ You keep 100% of your order value</li>
                        <li>✓ Payments are processed securely through Stripe</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-between pt-6">
                    <Button type="button" variant="outline" onClick={() => setCurrentStep(3)}>
                      Back
                    </Button>
                    <Button onClick={handleGoLive} disabled={isSubmitting}>
                      {isSubmitting ? "Activating..." : "Activate Restaurant"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
