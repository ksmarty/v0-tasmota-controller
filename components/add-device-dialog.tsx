'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { IconPicker } from '@/components/icon-picker'

interface AddDeviceDialogProps {
  onAdd: (device: Omit<TasmotaDevice, 'id' | 'isOn' | 'lastSeen'>) => void
  variant?: 'default' | 'compact' | 'empty'
}

export function AddDeviceDialog({ onAdd, variant = 'default' }: AddDeviceDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [ip, setIp] = useState('')
  const [type, setType] = useState<TasmotaDevice['type']>('switch')
  const [icon, setIcon] = useState<string | undefined>()
  const [iconPickerOpen, setIconPickerOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !ip.trim()) return
    
    onAdd({ name: name.trim(), ip: ip.trim(), type, icon })
    setName('')
    setIp('')
    setType('switch')
    setIcon(undefined)
    setOpen(false)
  }

  const triggerButton = () => {
    if (variant === 'compact') {
      return (
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Plus className="h-5 w-5" />
        </Button>
      )
    }
    if (variant === 'empty') {
      return (
        <Button size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          Add Your First Device
        </Button>
      )
    }
    return (
      <Button className="gap-2">
        <Plus className="h-4 w-4" />
        Add Device
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerButton()}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Tasmota Device</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Device Name</Label>
            <Input
              id="name"
              placeholder="Living Room Light"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ip">IP Address</Label>
            <Input
              id="ip"
              placeholder="192.168.1.100"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Device Type</Label>
            <Select value={type} onValueChange={(v) => setType(v as TasmotaDevice['type'])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="switch">Switch</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="plug">Plug</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Icon (optional)</Label>
            <button
              type="button"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-md border border-input bg-transparent text-sm hover:bg-muted/40 transition-colors text-left"
              onClick={() => setIconPickerOpen(true)}
            >
              <span className="text-muted-foreground">{icon ? `Selected: ${icon}` : 'Choose an icon...'}</span>
            </button>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim() || !ip.trim()}>
              Add Device
            </Button>
          </div>
        </form>
      </DialogContent>

      <IconPicker
        value={icon}
        onChange={setIcon}
        open={iconPickerOpen}
        onOpenChange={setIconPickerOpen}
      />
    </Dialog>
  )
}
