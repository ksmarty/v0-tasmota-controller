'use client'

import { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Search, Lightbulb, Plug, Power, Fan, Droplets, Thermometer, Lock, Eye, Music, Tv, Sofa, Coffee, Bath, Microwave, Washer, Wind, Flame } from 'lucide-react'

// Material icon names with keywords for fuzzy search
const MATERIAL_ICONS = [
  { name: 'lightbulb', label: 'Light', icon: Lightbulb, keywords: ['light', 'lamp', 'bulb', 'brightness'] },
  { name: 'plug', label: 'Plug', icon: Plug, keywords: ['plug', 'outlet', 'socket', 'power'] },
  { name: 'power', label: 'Power', icon: Power, keywords: ['power', 'switch', 'toggle'] },
  { name: 'fan', label: 'Fan', icon: Fan, keywords: ['fan', 'air', 'ventilation', 'breeze'] },
  { name: 'droplets', label: 'Water', icon: Droplets, keywords: ['water', 'pump', 'leak', 'humidity'] },
  { name: 'thermometer', label: 'Temperature', icon: Thermometer, keywords: ['temperature', 'heat', 'cold', 'thermostat'] },
  { name: 'lock', label: 'Lock', icon: Lock, keywords: ['lock', 'door', 'security', 'gate'] },
  { name: 'eye', label: 'Camera', icon: Eye, keywords: ['camera', 'eye', 'vision', 'monitor'] },
  { name: 'music', label: 'Speaker', icon: Music, keywords: ['music', 'audio', 'speaker', 'sound'] },
  { name: 'tv', label: 'TV', icon: Tv, keywords: ['tv', 'screen', 'display', 'monitor'] },
  { name: 'sofa', label: 'Living Room', icon: Sofa, keywords: ['living', 'room', 'sofa', 'couch'] },
  { name: 'coffee', label: 'Kitchen', icon: Coffee, keywords: ['kitchen', 'coffee', 'appliance', 'food'] },
  { name: 'bath', label: 'Bathroom', icon: Bath, keywords: ['bath', 'bathroom', 'shower', 'water'] },
  { name: 'microwave', label: 'Microwave', icon: Microwave, keywords: ['microwave', 'oven', 'cooking', 'kitchen'] },
  { name: 'washer', label: 'Washer', icon: Washer, keywords: ['washer', 'laundry', 'washing', 'dryer'] },
  { name: 'wind', label: 'AC', icon: Wind, keywords: ['air', 'conditioning', 'cool', 'wind'] },
  { name: 'flame', label: 'Heater', icon: Flame, keywords: ['heater', 'heat', 'flame', 'fire'] },
]

function fuzzyMatch(query: string, text: string): boolean {
  const queryLower = query.toLowerCase()
  const textLower = text.toLowerCase()
  
  let queryIdx = 0
  for (let i = 0; i < textLower.length; i++) {
    if (queryLower[queryIdx] === textLower[i]) {
      queryIdx++
      if (queryIdx === queryLower.length) return true
    }
  }
  return false
}

interface IconPickerProps {
  value: string | undefined
  onChange: (iconName: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function IconPicker({ value, onChange, open, onOpenChange }: IconPickerProps) {
  const [search, setSearch] = useState('')

  const filteredIcons = useMemo(() => {
    if (!search.trim()) return MATERIAL_ICONS

    const query = search.toLowerCase()
    return MATERIAL_ICONS.filter((icon) => 
      fuzzyMatch(search, icon.label) ||
      fuzzyMatch(search, icon.name) ||
      icon.keywords.some((kw) => fuzzyMatch(search, kw))
    )
  }, [search])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Choose Icon</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search icons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
              autoComplete="off"
            />
          </div>
          <ScrollArea className="h-64 border border-border rounded-lg p-4">
            <div className="grid grid-cols-4 gap-2">
              {filteredIcons.map(({ name, icon: Icon, label }) => (
                <Button
                  key={name}
                  variant={value === name ? 'default' : 'ghost'}
                  size="icon"
                  className="h-12 w-12"
                  onClick={() => {
                    onChange(name)
                    onOpenChange(false)
                  }}
                  title={label}
                >
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
            {filteredIcons.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                No icons found
              </p>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}
