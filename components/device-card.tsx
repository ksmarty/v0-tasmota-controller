'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, Plug, Power, Settings, Loader2 } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { toggleDevice } from '@/lib/tasmota'

interface DeviceCardProps {
  device: TasmotaDevice
  onToggle: (id: string, isOn: boolean) => void
  onEdit: (device: TasmotaDevice) => void
}

const deviceIcons = {
  switch: Power,
  light: Lightbulb,
  plug: Plug,
}

export function DeviceCard({ device, onToggle, onEdit }: DeviceCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const Icon = deviceIcons[device.type]

  const handleToggle = async () => {
    if (isLoading) return
    setIsLoading(true)
    const newState = !device.isOn
    const success = await toggleDevice(device, newState)
    if (success) {
      onToggle(device.id, newState)
    }
    setIsLoading(false)
  }

  return (
    <Card 
      className={`relative overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98] ${
        device.isOn 
          ? 'border-primary/50 bg-primary/5' 
          : 'bg-card hover:bg-muted/30'
      }`}
      onClick={handleToggle}
    >
      <div className="p-3 flex items-center gap-3">
        <div className={`p-2 rounded-lg flex-shrink-0 ${
          device.isOn 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-muted text-muted-foreground'
        }`}>
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Icon className="h-5 w-5" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-foreground truncate text-sm">{device.name}</h3>
          <p className="text-xs text-muted-foreground">{device.ip}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            device.isOn 
              ? 'bg-primary/20 text-primary' 
              : 'bg-muted text-muted-foreground'
          }`}>
            {device.isOn ? 'On' : 'Off'}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={(e) => {
              e.stopPropagation()
              onEdit(device)
            }}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
