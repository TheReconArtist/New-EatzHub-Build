"use client"

import type React from "react"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { forwardRef, useState } from "react"

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void
  showClearButton?: boolean
  onSearch?: (value: string) => void
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onClear, showClearButton = true, onSearch, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState(props.defaultValue?.toString() || "")
    const hasValue =
      (props.value !== undefined ? props.value : internalValue) &&
      String(props.value !== undefined ? props.value : internalValue).length > 0

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && onSearch) {
        onSearch((e.target as HTMLInputElement).value)
      }
      props.onKeyDown?.(e)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInternalValue(e.target.value)
      props.onChange?.(e)
    }

    const handleClear = () => {
      setInternalValue("")
      if (onClear) {
        onClear()
      }
      if (onSearch) {
        onSearch("")
      }
    }

    return (
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={ref}
          className={cn("pl-10 pr-10", className)}
          {...props}
          value={props.value !== undefined ? props.value : internalValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        {showClearButton && hasValue && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
            onClick={handleClear}
          >
            <X className="h-3 w-3" />
            <span className="sr-only">Clear search</span>
          </Button>
        )}
      </div>
    )
  },
)

SearchInput.displayName = "SearchInput"
