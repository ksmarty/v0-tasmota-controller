'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Lightbulb, LightbulbOff, Lamp, LampDesk, LampFloor, LampWallDown,
  Plug, Plug2, Power, PowerOff, PowerCircle,
  Fan, Wind, Tornado, AirVent,
  Droplets, Droplet, Waves, CloudRain, ShowerHead,
  Thermometer, ThermometerSun, Flame, Snowflake,
  Lock, LockOpen, KeyRound, DoorOpen, DoorClosed,
  Eye, Camera, Cctv, ScanEye,
  Music, Speaker, Volume2, Radio, Headphones,
  Tv, Tv2, Monitor, MonitorPlay,
  Sofa, BedDouble, BedSingle, ArmchairIcon,
  Coffee, UtensilsCrossed, ChefHat, Refrigerator,
  Bath, Toilet, Brush,
  Microwave, CookingPot, Soup,
  Car, CarFront,
  Sun, Moon, Sunset, Sunrise,
  Wifi, Router, Network, Satellite,
  Zap, ZapOff, Battery, BatteryCharging,
  Bell, BellOff, BellRing,
  Home, Building,
  TreePine, Flower2, Leaf, Sprout,
  Wrench, Gauge, SlidersHorizontal,
  Shield, ShieldCheck, ShieldAlert,
  Shirt, Package,
  AlarmClock, Timer,
  Cat, Dog,
  Dumbbell,
  GlassWater,
  Settings, Loader2,
} from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { toggleDevice, checkDeviceHealth } from '@/lib/tasmota'

interface DeviceCardProps {
  device: TasmotaDevice
  onToggle: (id: string, isOn: boolean) => void
  onEdit: (device: TasmotaDevice) => void
}

const deviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  // Lighting
  lightbulb: Lightbulb, 'lightbulb-off': LightbulbOff, lamp: Lamp, 'lamp-desk': LampDesk,
  'lamp-floor': LampFloor, 'lamp-wall': LampWallDown, sun: Sun, moon: Moon, sunrise: Sunrise, sunset: Sunset,
  // Power
  plug: Plug, plug2: Plug2, power: Power, 'power-off': PowerOff, 'power-circle': PowerCircle,
  zap: Zap, 'zap-off': ZapOff, battery: Battery, 'battery-charging': BatteryCharging,
  // Climate
  fan: Fan, wind: Wind, 'air-vent': AirVent, thermometer: Thermometer,
  'thermometer-sun': ThermometerSun, flame: Flame, snowflake: Snowflake, tornado: Tornado,
  // Water
  droplets: Droplets, droplet: Droplet, waves: Waves, 'shower-head': ShowerHead, 'cloud-rain': CloudRain,
  // Security
  lock: Lock, 'lock-open': LockOpen, key: KeyRound, 'door-open': DoorOpen, 'door-closed': DoorClosed,
  shield: Shield, 'shield-check': ShieldCheck, 'shield-alert': ShieldAlert,
  // Cameras
  eye: Eye, camera: Camera, cctv: Cctv, 'scan-eye': ScanEye, gauge: Gauge,
  // Audio/Entertainment
  music: Music, speaker: Speaker, volume: Volume2, radio: Radio, headphones: Headphones,
  tv: Tv, tv2: Tv2, monitor: Monitor, 'monitor-play': MonitorPlay,
  // Rooms
  sofa: Sofa, 'bed-double': BedDouble, 'bed-single': BedSingle, armchair: ArmchairIcon,
  // Kitchen
  coffee: Coffee, 'cooking-pot': CookingPot, utensils: UtensilsCrossed, 'chef-hat': ChefHat,
  refrigerator: Refrigerator, microwave: Microwave, soup: Soup,
  // Bathroom
  bath: Bath, toilet: Toilet, brush: Brush,
  // Garage/Outdoor
  car: Car, 'car-front': CarFront, home: Home, building: Building,
  'tree-pine': TreePine, flower: Flower2, leaf: Leaf, sprout: Sprout,
  // Networking
  wifi: Wifi, router: Router, network: Network, satellite: Satellite,
  // Notifications
  bell: Bell, 'bell-off': BellOff, 'bell-ring': BellRing,
  // Misc
  'alarm-clock': AlarmClock, timer: Timer, sliders: SlidersHorizontal,
  wrench: Wrench, package: Package, dumbbell: Dumbbell, shirt: Shirt,
  cat: Cat, dog: Dog, 'glass-water': GlassWater,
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
