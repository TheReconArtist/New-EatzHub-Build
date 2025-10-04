"use client"

import type React from "react"

import { MapPin, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

interface AddressInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onLocationDetect?: () => void
  isDetecting?: boolean
}

export const AddressInput = forwardRef<HTMLInputElement, AddressInputProps>(
  ({ className, onLocationDetect, isDetecting = false, ...props }, ref) => {
    return (
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input ref={ref} className={cn("pl-10 pr-12", className)} placeholder="Enter delivery address" {...props} />
        {onLocationDetect && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 p-0"
            onClick={onLocationDetect}
            disabled={isDetecting}
          >
            {isDetecting ? <Loader2 className="h-3 w-3 animate-spin" /> : <MapPin className="h-3 w-3" />}
            <span className="sr-only">Detect current location</span>
          </Button>
        )}
      </div>
    )
  },
)

AddressInput.displayName = "AddressInput"
