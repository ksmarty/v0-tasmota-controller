'use client'

import { useDevices } from '@/hooks/use-devices'
import { DeviceCard } from '@/components/device-card'
import { AddDeviceDialog } from '@/components/add-device-dialog'
import { WholeHomeControls } from '@/components/whole-home-controls'
import { Zap } from 'lucide-react'

export function TasmotaDashboard() {
  const { devices, isLoaded, addDevice, removeDevice, updateDevice, setAllDevicesState } = useDevices()

  const handleToggle = (id: string, isOn: boolean) => {
    updateDevice(id, { isOn, lastSeen: new Date().toISOString() })
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10 safe-top">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Tasmota Controller</h1>
              <p className="text-xs text-muted-foreground">Local smart home control</p>
            </div>
          </div>
          <AddDeviceDialog onAdd={addDevice} />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6 safe-bottom">
        <WholeHomeControls 
          devices={devices} 
          onAllToggle={setAllDevicesState}
        />

        {devices.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Zap className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-medium text-foreground mb-2">No devices yet</h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              Add your first Tasmota device to start controlling your smart home
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {devices.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={handleToggle}
                onRemove={removeDevice}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
