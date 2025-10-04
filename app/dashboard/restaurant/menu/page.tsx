import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Edit, Trash2, DollarSign } from "lucide-react"
import Link from "next/link"

export default async function MenuManagement() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Get restaurant
  const { data: restaurants } = await supabase.from("restaurants").select("*").eq("owner_id", user.id)

  const restaurant = restaurants?.[0]
  if (!restaurant) {
    redirect("/dashboard/restaurant/setup")
  }

  // Get menu categories and items
  const { data: categories } = await supabase
    .from("menu_categories")
    .select(`
      *,
      menu_items(*)
    `)
    .eq("restaurant_id", restaurant.id)
    .order("display_order")

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/dashboard/restaurant"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-foreground">Menu Management</h1>
              <p className="text-muted-foreground">Manage your restaurant's menu items and categories</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" asChild>
                <Link href="/dashboard/restaurant/menu/category/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard/restaurant/menu/item/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {categories && categories.length > 0 ? (
          <div className="space-y-8">
            {categories.map((category: any) => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {category.name}
                        <Badge variant={category.is_active ? "default" : "secondary"}>
                          {category.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </CardTitle>
                      {category.description && <CardDescription>{category.description}</CardDescription>}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {category.menu_items && category.menu_items.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.menu_items.map((item: any) => (
                        <Card key={item.id} className="border-muted">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold">{item.name}</h4>
                              <div className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4 text-primary" />
                                <span className="font-bold text-primary">
                                  {Number.parseFloat(item.price).toFixed(2)}
                                </span>
                              </div>
                            </div>

                            {item.description && (
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant={item.is_available ? "default" : "secondary"} className="text-xs">
                                  {item.is_available ? "Available" : "Unavailable"}
                                </Badge>
                                {item.is_vegetarian && (
                                  <Badge variant="outline" className="text-xs">
                                    Vegetarian
                                  </Badge>
                                )}
                                {item.is_vegan && (
                                  <Badge variant="outline" className="text-xs">
                                    Vegan
                                  </Badge>
                                )}
                              </div>

                              <div className="flex items-center gap-1">
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No items in this category yet.</p>
                      <Button variant="outline" className="mt-2 bg-transparent" asChild>
                        <Link href="/dashboard/restaurant/menu/item/new">
                          <Plus className="h-4 w-4 mr-2" />
                          Add First Item
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>No Menu Categories</CardTitle>
              <CardDescription>Start by creating your first menu category to organize your items.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Button asChild>
                  <Link href="/dashboard/restaurant/menu/category/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Category
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
