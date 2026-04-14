'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Home, Power, PowerOff, Loader2 } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { toggleDevice } from '@/lib/tasmota'

interface WholeHomeControlsProps {
  devices: TasmotaDevice[]
  onAllToggle: (isOn: boolean) => void
}

export function WholeHomeControls({ devices, onAllToggle }: WholeHomeControlsProps) {
  const [isLoading, setIsLoading] = useState<'on' | 'off' | null>(null)
  
  const activeCount = devices.filter((d) => d.isOn).length
  const totalCount = devices.length

  const handleAllOn = async () => {
    if (devices.length === 0) return
    setIsLoading('on')
    await Promise.all(devices.map((d) => toggleDevice(d, true)))
    onAllToggle(true)
    setIsLoading(null)
  }

  const handleAllOff = async () => {
    if (devices.length === 0) return
    setIsLoading('off')
    await Promise.all(devices.map((d) => toggleDevice(d, false)))
    onAllToggle(false)
    setIsLoading(null)
  }

  return (
    <Card className="bg-card border-border">
      <div className="p-3 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary flex-shrink-0">
          <Home className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-medium text-foreground text-sm">Whole Home</h2>
          <p className="text-xs text-muted-foreground">
            {activeCount} of {totalCount} on
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 h-8"
            onClick={handleAllOn}
            disabled={totalCount === 0 || isLoading !== null}
          >
            {isLoading === 'on' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Power className="h-3.5 w-3.5" />
            )}
            All On
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 h-8"
            onClick={handleAllOff}
            disabled={totalCount === 0 || isLoading !== null}
          >
            {isLoading === 'off' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <PowerOff className="h-3.5 w-3.5" />
            )}
            All Off
          </Button>
        </div>
      </div>
    </Card>
  )
}
