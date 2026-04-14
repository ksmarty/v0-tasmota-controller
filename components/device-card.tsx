'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, Plug, Power, Settings, Loader2, Fan, Droplets, Thermometer, Lock, Eye, Music, Tv, Sofa, Coffee, Bath, Microwave, Washer, Wind, Flame } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { toggleDevice, checkDeviceHealth } from '@/lib/tasmota'

interface DeviceCardProps {
  device: TasmotaDevice
  onToggle: (id: string, isOn: boolean) => void
  onEdit: (device: TasmotaDevice) => void
}

const deviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  lightbulb: Lightbulb,
  plug: Plug,
  power: Power,
  fan: Fan,
  droplets: Droplets,
  thermometer: Thermometer,
  lock: Lock,
  eye: Eye,
  music: Music,
  tv: Tv,
  sofa: Sofa,
  coffee: Coffee,
  bath: Bath,
  microwave: Microwave,
  washer: Washer,
  wind: Wind,
  flame: Flame,
}

const typeIcons = {
  switch: Power,
  light: Lightbulb,
  plug: Plug,
}

export function DeviceCard({ device, onToggle, onEdit }: DeviceCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  
  const customIcon = device.icon ? deviceIcons[device.icon] : null
  const Icon = customIcon || typeIcons[device.type]

  useEffect(() => {
    const checkHealth = async () => {
      const online = await checkDeviceHealth(device.ip)
      setIsOnline(online)
    }
    
    checkHealth()
    const interval = setInterval(checkHealth, 30000)
    return () => clearInterval(interval)
  }, [device.ip])

  const handleToggle = async () => {
    if (isLoading || !isOnline) return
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
      className={`relative overflow-hidden transition-all duration-200 ${
        !isOnline 
          ? 'opacity-50 border-destructive/30 cursor-not-allowed' 
          : 'cursor-pointer active:scale-[0.98]'
      } ${
        device.isOn && isOnline
          ? 'border-primary/50 bg-primary/5' 
          : 'bg-card hover:bg-muted/30'
      }`}
      onClick={isOnline ? handleToggle : undefined}
    >
      <div className="p-3 flex items-center gap-3">
        <div className={`p-2 rounded-lg flex-shrink-0 relative ${
          device.isOn && isOnline
            ? 'bg-primary text-primary-foreground' 
            : 'bg-muted text-muted-foreground'
        }`}>
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Icon className="h-5 w-5" />
          )}
          {!isOnline && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full"></div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-foreground truncate text-sm">{device.name}</h3>
          <p className="text-xs text-muted-foreground">{device.ip}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            !isOnline
              ? 'bg-destructive/20 text-destructive'
              : device.isOn 
                ? 'bg-primary/20 text-primary' 
                : 'bg-muted text-muted-foreground'
          }`}>
            {!isOnline ? 'Offline' : device.isOn ? 'On' : 'Off'}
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
