"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Search } from "lucide-react"
import { ImageIcon } from "lucide-react"

interface MenuManagementProps {
  restaurantId: string
  menuItems: any[]
}

export function MenuManagement({ restaurantId, menuItems }: MenuManagementProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddItemOpen, setIsAddItemOpen] = useState(false)

  const filteredItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.menu_categories?.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Menu Management</CardTitle>
              <CardDescription>Manage your restaurant's menu items</CardDescription>
            </div>
            <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Menu Item</DialogTitle>
                  <DialogDescription>Create a new item for your menu</DialogDescription>
                </DialogHeader>
                <AddItemForm restaurantId={restaurantId} onClose={() => setIsAddItemOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Menu Items */}
          {filteredItems.length > 0 ? (
            <div className="space-y-4">
              {filteredItems.map((item: any) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                    {item.image_url ? (
                      <img
                        src={item.image_url || "/placeholder.svg"}
                        alt={item.name}
                        className="h-full w-full object-cover rounded-lg"
                      />
                    ) : (
                      <ImageIcon className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {item.menu_categories?.name}
                      </Badge>
                      {!item.is_available && (
                        <Badge variant="secondary" className="text-xs">
                          Unavailable
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                    <p className="text-lg font-bold text-primary mt-1">${Number.parseFloat(item.price).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={item.is_available} />
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No menu items found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function AddItemForm({ restaurantId, onClose }: { restaurantId: string; onClose: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Item Name *</label>
          <Input placeholder="Enter item name" />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Price *</label>
          <Input type="number" step="0.01" placeholder="0.00" />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-2 block">Description</label>
        <Textarea placeholder="Describe your menu item..." rows={3} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Category</label>
          <Input placeholder="e.g., Appetizers" />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Calories (optional)</label>
          <Input type="number" placeholder="0" />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Switch id="vegetarian" />
          <label htmlFor="vegetarian" className="text-sm">
            Vegetarian
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="vegan" />
          <label htmlFor="vegan" className="text-sm">
            Vegan
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="gluten-free" />
          <label htmlFor="gluten-free" className="text-sm">
            Gluten Free
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onClose}>Add Item</Button>
      </div>
    </div>
  )
}
