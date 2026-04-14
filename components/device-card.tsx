'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Lightbulb, Plug, Power, Trash2, Loader2 } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { toggleDevice } from '@/lib/tasmota'

interface DeviceCardProps {
  device: TasmotaDevice
  onToggle: (id: string, isOn: boolean) => void
  onRemove: (id: string) => void
}

const deviceIcons = {
  switch: Power,
  light: Lightbulb,
  plug: Plug,
}

export function DeviceCard({ device, onToggle, onRemove }: DeviceCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const Icon = deviceIcons[device.type]

  const handleToggle = async (checked: boolean) => {
    setIsLoading(true)
    const success = await toggleDevice(device, checked)
    if (success) {
      onToggle(device.id, checked)
    }
    setIsLoading(false)
  }

  return (
    <Card className={`transition-all duration-200 ${device.isOn ? 'border-primary/50 bg-primary/5' : 'bg-card'}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${device.isOn ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-medium text-foreground truncate">{device.name}</h3>
              <p className="text-sm text-muted-foreground">{device.ip}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            ) : (
              <Switch
                checked={device.isOn}
                onCheckedChange={handleToggle}
                disabled={isLoading}
              />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <span className={`text-xs font-medium ${device.isOn ? 'text-primary' : 'text-muted-foreground'}`}>
            {device.isOn ? 'On' : 'Off'}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-muted-foreground hover:text-destructive"
            onClick={() => onRemove(device.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
