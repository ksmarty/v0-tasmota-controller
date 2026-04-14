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
import {
  Search,
  Lightbulb, LightbulbOff, Lamp, LampDesk, LampFloor, LampWallDown,
  Plug, Plug2, Power, PowerOff, PowerCircle,
  Fan, Wind, Tornado, AirVent,
  Droplets, Droplet, Waves, CloudRain, ShowerHead,
  Thermometer, ThermometerSun, Flame, Snowflake, HeaterIcon,
  Lock, LockOpen, KeyRound, DoorOpen, DoorClosed,
  Eye, Camera, Cctv, ScanEye,
  Music, Speaker, Volume2, Radio, Headphones,
  Tv, Tv2, Monitor, MonitorPlay,
  Sofa, BedDouble, BedSingle, ArmchairIcon,
  Coffee, UtensilsCrossed, ChefHat, Refrigerator,
  Bath, Toilet, Brush,
  Microwave, CookingPot, Soup,
  Car, Garage, CarFront,
  Sun, Moon, Sunset, Sunrise,
  Wifi, Router, Network,
  Zap, ZapOff, Battery, BatteryCharging,
  Bell, BellOff, BellRing,
  Home, Building, Building2, Hotel,
  Star, Heart, Bookmark,
  Briefcase, Package, Box,
  TreePine, Flower2, Leaf, Sprout,
  Wrench, Settings, Gauge, SlidersHorizontal,
  Shield, ShieldCheck, ShieldAlert,
  Shirt, Layers, Grid3x3,
  Trash2, Archive, DatabaseZap,
  Globe, Satellite, Signal,
  Clock, Timer, AlarmClock,
  Cat, Dog, Bird,
  Dumbbell, Bike, Activity,
  GlassWater, Martini, Wine, Beer, Milk,
} from 'lucide-react'

const ICONS = [
  // Lighting
  { name: 'lightbulb', label: 'Bulb', icon: Lightbulb, keywords: ['light', 'lamp', 'bulb', 'brightness', 'ceiling'] },
  { name: 'lightbulb-off', label: 'Bulb Off', icon: LightbulbOff, keywords: ['light', 'off', 'dark', 'disabled'] },
  { name: 'lamp', label: 'Lamp', icon: Lamp, keywords: ['lamp', 'light', 'floor', 'desk'] },
  { name: 'lamp-desk', label: 'Desk Lamp', icon: LampDesk, keywords: ['desk', 'lamp', 'study', 'office', 'work'] },
  { name: 'lamp-floor', label: 'Floor Lamp', icon: LampFloor, keywords: ['floor', 'lamp', 'standing', 'living'] },
  { name: 'lamp-wall', label: 'Wall Light', icon: LampWallDown, keywords: ['wall', 'sconce', 'light', 'hallway'] },
  { name: 'sun', label: 'Sun', icon: Sun, keywords: ['sun', 'bright', 'outdoor', 'daylight', 'exterior'] },
  { name: 'moon', label: 'Night', icon: Moon, keywords: ['moon', 'night', 'sleep', 'dim', 'dark'] },
  { name: 'sunrise', label: 'Sunrise', icon: Sunrise, keywords: ['sunrise', 'morning', 'dawn', 'schedule'] },
  { name: 'sunset', label: 'Sunset', icon: Sunset, keywords: ['sunset', 'evening', 'dusk', 'schedule'] },
  // Power & Switches
  { name: 'plug', label: 'Plug', icon: Plug, keywords: ['plug', 'outlet', 'socket', 'power', 'smart plug'] },
  { name: 'plug2', label: 'Plug 2', icon: Plug2, keywords: ['plug', 'outlet', 'socket', 'power'] },
  { name: 'power', label: 'Power', icon: Power, keywords: ['power', 'switch', 'toggle', 'on', 'off'] },
  { name: 'power-off', label: 'Power Off', icon: PowerOff, keywords: ['power', 'off', 'switch', 'shutdown'] },
  { name: 'power-circle', label: 'Power Circle', icon: PowerCircle, keywords: ['power', 'circle', 'button', 'switch'] },
  { name: 'zap', label: 'Zap', icon: Zap, keywords: ['electricity', 'energy', 'zap', 'lightning', 'fast'] },
  { name: 'zap-off', label: 'Zap Off', icon: ZapOff, keywords: ['electricity', 'off', 'disabled', 'no power'] },
  { name: 'battery', label: 'Battery', icon: Battery, keywords: ['battery', 'charge', 'power', 'energy'] },
  { name: 'battery-charging', label: 'Charging', icon: BatteryCharging, keywords: ['battery', 'charging', 'charge', 'power'] },
  // Climate
  { name: 'fan', label: 'Fan', icon: Fan, keywords: ['fan', 'air', 'ventilation', 'breeze', 'cooling'] },
  { name: 'wind', label: 'AC', icon: Wind, keywords: ['air', 'conditioning', 'ac', 'cool', 'wind', 'hvac'] },
  { name: 'air-vent', label: 'Vent', icon: AirVent, keywords: ['vent', 'hvac', 'air', 'duct', 'register'] },
  { name: 'thermometer', label: 'Thermostat', icon: Thermometer, keywords: ['temperature', 'heat', 'cold', 'thermostat', 'climate'] },
  { name: 'thermometer-sun', label: 'Heat', icon: ThermometerSun, keywords: ['heat', 'warm', 'temperature', 'hot'] },
  { name: 'flame', label: 'Heater', icon: Flame, keywords: ['heater', 'heat', 'flame', 'fire', 'boiler'] },
  { name: 'snowflake', label: 'AC Cool', icon: Snowflake, keywords: ['cold', 'cool', 'snow', 'freeze', 'ac', 'air con'] },
  { name: 'tornado', label: 'Extractor', icon: Tornado, keywords: ['extractor', 'exhaust', 'kitchen', 'bathroom', 'fan'] },
  // Water
  { name: 'droplets', label: 'Water', icon: Droplets, keywords: ['water', 'pump', 'leak', 'humidity', 'moisture'] },
  { name: 'droplet', label: 'Drip', icon: Droplet, keywords: ['drip', 'water', 'drop', 'irrigation', 'valve'] },
  { name: 'waves', label: 'Pool', icon: Waves, keywords: ['pool', 'water', 'waves', 'spa', 'hot tub'] },
  { name: 'shower-head', label: 'Shower', icon: ShowerHead, keywords: ['shower', 'bathroom', 'water', 'bath'] },
  { name: 'cloud-rain', label: 'Irrigation', icon: CloudRain, keywords: ['irrigation', 'sprinkler', 'garden', 'rain', 'water'] },
  // Security
  { name: 'lock', label: 'Lock', icon: Lock, keywords: ['lock', 'door', 'security', 'gate', 'deadbolt'] },
  { name: 'lock-open', label: 'Unlock', icon: LockOpen, keywords: ['unlock', 'open', 'access', 'door'] },
  { name: 'key', label: 'Key', icon: KeyRound, keywords: ['key', 'lock', 'access', 'door', 'entry'] },
  { name: 'door-open', label: 'Door Open', icon: DoorOpen, keywords: ['door', 'open', 'entry', 'exit', 'garage'] },
  { name: 'door-closed', label: 'Door Closed', icon: DoorClosed, keywords: ['door', 'closed', 'entry', 'locked'] },
  { name: 'shield', label: 'Shield', icon: Shield, keywords: ['security', 'alarm', 'protection', 'shield'] },
  { name: 'shield-check', label: 'Armed', icon: ShieldCheck, keywords: ['alarm', 'armed', 'security', 'safe'] },
  { name: 'shield-alert', label: 'Alert', icon: ShieldAlert, keywords: ['alert', 'alarm', 'warning', 'security'] },
  // Cameras & Monitoring
  { name: 'eye', label: 'Eye', icon: Eye, keywords: ['camera', 'eye', 'watch', 'monitor', 'view'] },
  { name: 'camera', label: 'Camera', icon: Camera, keywords: ['camera', 'photo', 'video', 'security'] },
  { name: 'cctv', label: 'CCTV', icon: Cctv, keywords: ['cctv', 'security', 'surveillance', 'camera'] },
  { name: 'scan-eye', label: 'Scan', icon: ScanEye, keywords: ['scan', 'sensor', 'motion', 'detect'] },
  { name: 'gauge', label: 'Gauge', icon: Gauge, keywords: ['gauge', 'meter', 'sensor', 'reading', 'pressure'] },
  // Audio / Entertainment
  { name: 'music', label: 'Music', icon: Music, keywords: ['music', 'audio', 'speaker', 'sound', 'media'] },
  { name: 'speaker', label: 'Speaker', icon: Speaker, keywords: ['speaker', 'audio', 'sound', 'music', 'smart'] },
  { name: 'volume', label: 'Volume', icon: Volume2, keywords: ['volume', 'sound', 'audio', 'speaker'] },
  { name: 'radio', label: 'Radio', icon: Radio, keywords: ['radio', 'broadcast', 'music', 'audio', 'fm'] },
  { name: 'headphones', label: 'Headphones', icon: Headphones, keywords: ['headphones', 'audio', 'music', 'listen'] },
  { name: 'tv', label: 'TV', icon: Tv, keywords: ['tv', 'television', 'screen', 'display', 'watch'] },
  { name: 'tv2', label: 'Smart TV', icon: Tv2, keywords: ['smart tv', 'display', 'screen', 'media'] },
  { name: 'monitor', label: 'Monitor', icon: Monitor, keywords: ['monitor', 'screen', 'display', 'computer'] },
  { name: 'monitor-play', label: 'Media Player', icon: MonitorPlay, keywords: ['media', 'player', 'stream', 'display'] },
  // Rooms / Furniture
  { name: 'sofa', label: 'Living Room', icon: Sofa, keywords: ['living', 'room', 'sofa', 'couch', 'lounge'] },
  { name: 'bed-double', label: 'Bedroom', icon: BedDouble, keywords: ['bedroom', 'bed', 'sleep', 'master'] },
  { name: 'bed-single', label: 'Single Bed', icon: BedSingle, keywords: ['bedroom', 'bed', 'single', 'kids', 'room'] },
  { name: 'armchair', label: 'Armchair', icon: ArmchairIcon, keywords: ['armchair', 'chair', 'seat', 'study', 'office'] },
  // Kitchen
  { name: 'coffee', label: 'Coffee', icon: Coffee, keywords: ['coffee', 'maker', 'kitchen', 'brew', 'morning'] },
  { name: 'cooking-pot', label: 'Stove', icon: CookingPot, keywords: ['stove', 'pot', 'cooking', 'kitchen', 'oven'] },
  { name: 'utensils', label: 'Kitchen', icon: UtensilsCrossed, keywords: ['kitchen', 'cooking', 'food', 'dining'] },
  { name: 'chef-hat', label: 'Cooking', icon: ChefHat, keywords: ['cooking', 'chef', 'kitchen', 'food'] },
  { name: 'refrigerator', label: 'Fridge', icon: Refrigerator, keywords: ['fridge', 'refrigerator', 'cold', 'kitchen', 'food'] },
  { name: 'microwave', label: 'Microwave', icon: Microwave, keywords: ['microwave', 'oven', 'cooking', 'kitchen', 'heat'] },
  { name: 'soup', label: 'Slow Cooker', icon: Soup, keywords: ['slow cooker', 'soup', 'crockpot', 'kitchen'] },
  // Bathroom
  { name: 'bath', label: 'Bath', icon: Bath, keywords: ['bath', 'bathroom', 'tub', 'bathtub'] },
  { name: 'toilet', label: 'Toilet', icon: Toilet, keywords: ['toilet', 'bathroom', 'restroom', 'wc'] },
  { name: 'brush', label: 'Brush', icon: Brush, keywords: ['brush', 'clean', 'bathroom', 'grooming'] },
  // Garage / Outdoor
  { name: 'car', label: 'Car', icon: Car, keywords: ['car', 'garage', 'vehicle', 'auto'] },
  { name: 'car-front', label: 'Garage', icon: CarFront, keywords: ['garage', 'car', 'door', 'driveway'] },
  { name: 'home', label: 'Home', icon: Home, keywords: ['home', 'house', 'main', 'indoor', 'general'] },
  { name: 'building', label: 'Building', icon: Building, keywords: ['building', 'office', 'commercial', 'exterior'] },
  { name: 'tree-pine', label: 'Garden', icon: TreePine, keywords: ['garden', 'outdoor', 'tree', 'landscape', 'yard'] },
  { name: 'flower', label: 'Plants', icon: Flower2, keywords: ['plant', 'garden', 'flower', 'greenhouse'] },
  { name: 'leaf', label: 'Leaf', icon: Leaf, keywords: ['plant', 'eco', 'garden', 'nature', 'green'] },
  { name: 'sprout', label: 'Sprout', icon: Sprout, keywords: ['sprout', 'plant', 'garden', 'grow', 'irrigation'] },
  // Networking
  { name: 'wifi', label: 'WiFi', icon: Wifi, keywords: ['wifi', 'wireless', 'network', 'internet', 'router'] },
  { name: 'router', label: 'Router', icon: Router, keywords: ['router', 'network', 'internet', 'modem', 'wifi'] },
  { name: 'network', label: 'Network', icon: Network, keywords: ['network', 'hub', 'switch', 'server', 'mesh'] },
  { name: 'satellite', label: 'Satellite', icon: Satellite, keywords: ['satellite', 'dish', 'antenna', 'tv', 'signal'] },
  // Notifications
  { name: 'bell', label: 'Bell', icon: Bell, keywords: ['bell', 'doorbell', 'alert', 'notify', 'alarm'] },
  { name: 'bell-off', label: 'Bell Off', icon: BellOff, keywords: ['bell', 'off', 'silent', 'mute', 'quiet'] },
  { name: 'bell-ring', label: 'Doorbell', icon: BellRing, keywords: ['doorbell', 'bell', 'ring', 'entry', 'visitor'] },
  // Misc
  { name: 'alarm-clock', label: 'Alarm', icon: AlarmClock, keywords: ['alarm', 'clock', 'timer', 'schedule', 'wake'] },
  { name: 'timer', label: 'Timer', icon: Timer, keywords: ['timer', 'schedule', 'time', 'delay', 'countdown'] },
  { name: 'sliders', label: 'Dimmer', icon: SlidersHorizontal, keywords: ['dimmer', 'slider', 'adjust', 'level', 'control'] },
  { name: 'wrench', label: 'Device', icon: Wrench, keywords: ['device', 'tool', 'repair', 'maintenance', 'generic'] },
  { name: 'package', label: 'Package', icon: Package, keywords: ['package', 'box', 'device', 'generic'] },
  { name: 'dumbbell', label: 'Gym', icon: Dumbbell, keywords: ['gym', 'fitness', 'workout', 'exercise', 'garage'] },
  { name: 'shirt', label: 'Laundry', icon: Shirt, keywords: ['laundry', 'washing', 'dryer', 'clothes', 'washer'] },
  { name: 'cat', label: 'Pet', icon: Cat, keywords: ['pet', 'cat', 'feeder', 'animal'] },
  { name: 'dog', label: 'Dog', icon: Dog, keywords: ['pet', 'dog', 'feeder', 'animal'] },
  { name: 'glass-water', label: 'Water Dispenser', icon: GlassWater, keywords: ['water', 'dispenser', 'drink', 'fridge'] },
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
    if (!search.trim()) return ICONS
    return ICONS.filter((icon) =>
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
          <ScrollArea className="h-72 border border-border rounded-lg p-3">
            <div className="grid grid-cols-5 gap-1.5">
              {filteredIcons.map(({ name, icon: Icon, label }) => (
                <button
                  key={name}
                  type="button"
                  className={`flex flex-col items-center gap-1 p-2 rounded-md transition-colors text-center ${
                    value === name
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => {
                    onChange(name)
                    onOpenChange(false)
                  }}
                  title={label}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="text-[10px] leading-tight truncate w-full">{label}</span>
                </button>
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
