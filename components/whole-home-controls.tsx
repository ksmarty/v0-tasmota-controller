'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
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
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
            <Home className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Whole Home</h2>
            <p className="text-sm text-muted-foreground">
              {totalCount === 0 
                ? 'No devices' 
                : `${activeCount} of ${totalCount} devices on`
              }
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1 gap-2"
            onClick={handleAllOn}
            disabled={totalCount === 0 || isLoading !== null}
          >
            {isLoading === 'on' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Power className="h-4 w-4" />
            )}
            All On
          </Button>
          <Button
            variant="outline"
            className="flex-1 gap-2"
            onClick={handleAllOff}
            disabled={totalCount === 0 || isLoading !== null}
          >
            {isLoading === 'off' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <PowerOff className="h-4 w-4" />
            )}
            All Off
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
