'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import type { TasmotaDevice } from '@/lib/tasmota'

interface EditDeviceDialogProps {
  device: TasmotaDevice | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (id: string, updates: Partial<TasmotaDevice>) => void
  onDelete: (id: string) => void
}

export function EditDeviceDialog({ 
  device, 
  open, 
  onOpenChange, 
  onSave, 
  onDelete 
}: EditDeviceDialogProps) {
  const [name, setName] = useState('')
  const [ip, setIp] = useState('')
  const [type, setType] = useState<TasmotaDevice['type']>('switch')

  useEffect(() => {
    if (device) {
      setName(device.name)
      setIp(device.ip)
      setType(device.type)
    }
  }, [device])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!device || !name.trim() || !ip.trim()) return
    
    onSave(device.id, { name: name.trim(), ip: ip.trim(), type })
    onOpenChange(false)
  }

  const handleDelete = () => {
    if (!device) return
    onDelete(device.id)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Device Settings</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-name">Device Name</Label>
            <Input
              id="edit-name"
              placeholder="Living Room Light"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-ip">IP Address</Label>
            <Input
              id="edit-ip"
              placeholder="192.168.1.100"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-type">Device Type</Label>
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
          <div className="flex justify-between pt-2">
            <Button 
              type="button" 
              variant="destructive" 
              onClick={handleDelete}
            >
              Delete Device
            </Button>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!name.trim() || !ip.trim()}>
                Save
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
