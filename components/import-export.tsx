'use client'

import { useRef } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download, Upload } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'

interface ImportExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  devices: TasmotaDevice[]
  onImport: (devices: TasmotaDevice[]) => void
}

export function ImportExportDialog({ 
  open, 
  onOpenChange, 
  devices, 
  onImport 
}: ImportExportDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const dataStr = JSON.stringify(devices, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `tasmota-devices-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedDevices = JSON.parse(e.target?.result as string)
        if (Array.isArray(importedDevices)) {
          onImport(importedDevices)
          onOpenChange(false)
        }
      } catch (error) {
        alert('Failed to import devices. Please check the file format.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Import / Export</DialogTitle>
          <DialogDescription>
            Backup your devices or import a previous backup
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2"
            variant="default"
          >
            <Download className="h-4 w-4" />
            Export as JSON
          </Button>
          <Button
            onClick={handleImportClick}
            className="w-full flex items-center justify-center gap-2"
            variant="outline"
          >
            <Upload className="h-4 w-4" />
            Import from JSON
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
