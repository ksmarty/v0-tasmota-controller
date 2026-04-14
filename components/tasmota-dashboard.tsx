'use client'

import { useState, useCallback } from 'react'
import { useDevices } from '@/hooks/use-devices'
import { DeviceCard } from '@/components/device-card'
import { AddDeviceDialog } from '@/components/add-device-dialog'
import { EditDeviceDialog } from '@/components/edit-device-dialog'
import { WholeHomeControls } from '@/components/whole-home-controls'
import { AppSidebar } from '@/components/app-sidebar'
import { Zap } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { checkDeviceHealth } from '@/lib/tasmota'
import { useCallback } from 'react'

interface LogEntry {
  timestamp: string
  message: string
  type: 'info' | 'success' | 'error'
}

export function TasmotaDashboard() {
  const { devices, isLoaded, addDevice, removeDevice, updateDevice, setAllDevicesState } = useDevices()
  const [editingDevice, setEditingDevice] = useState<TasmotaDevice | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])

  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info') => {
    const timestamp = new Date().toLocaleTimeString()
    setLogs((prev) => [{ timestamp, message, type }, ...prev].slice(0, 50))
  }, [])

  const handleToggle = async (id: string, isOn: boolean) => {
    const device = devices.find((d) => d.id === id)
    const isOnline = await checkDeviceHealth(device?.ip || '')
    
    if (device) {
      if (isOnline) {
        updateDevice(id, { isOn, lastSeen: new Date().toISOString(), isOnline: true })
        addLog(`${device.name} turned ${isOn ? 'on' : 'off'}`, 'success')
      } else {
        addLog(`Unable to connect to ${device.name}`, 'error')
        updateDevice(id, { isOnline: false })
      }
    }
  }

  const handleAddDevice = (device: Omit<TasmotaDevice, 'id' | 'isOn' | 'lastSeen'>) => {
    addDevice(device)
    addLog(`Added device: ${device.name}`, 'info')
  }

  const handleEditSave = (id: string, updates: Partial<TasmotaDevice>) => {
    updateDevice(id, updates)
    addLog(`Updated device: ${updates.name || 'Unknown'}`, 'info')
  }

  const handleDelete = (id: string) => {
    const device = devices.find((d) => d.id === id)
    removeDevice(id)
    if (device) {
      addLog(`Deleted device: ${device.name}`, 'info')
    }
  }

  const handleAllToggle = (isOn: boolean) => {
    setAllDevicesState(isOn)
    addLog(`All devices turned ${isOn ? 'on' : 'off'}`, 'success')
  }

  const handleImportDevices = useCallback((importedDevices: TasmotaDevice[]) => {
    // Clear existing devices and add imported ones
    devices.forEach((d) => removeDevice(d.id))
    importedDevices.forEach((device) => {
      addDevice({
        name: device.name,
        ip: device.ip,
        type: device.type,
        icon: device.icon,
      })
    })
    addLog(`Imported ${importedDevices.length} devices`, 'success')
  }, [devices, removeDevice, addDevice, addLog])

  const activeCount = devices.filter((d) => d.isOn).length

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
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AppSidebar 
              logs={logs} 
              onClearLogs={() => setLogs([])}
              deviceCount={devices.length}
              activeCount={activeCount}
              devices={devices}
              onImportDevices={handleImportDevices}
            />
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary text-primary-foreground">
                <Zap className="h-4 w-4" />
              </div>
              <h1 className="font-semibold text-foreground text-sm">Tasmota Controller</h1>
            </div>
          </div>
          {devices.length > 0 && (
            <AddDeviceDialog onAdd={handleAddDevice} variant="compact" />
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4 space-y-4 safe-bottom">
        {devices.length > 0 && (
          <WholeHomeControls 
            devices={devices} 
            onAllToggle={handleAllToggle}
          />
        )}

        {devices.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Zap className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-medium text-foreground mb-2">No devices yet</h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
              Add your first Tasmota device to start controlling your smart home
            </p>
            <AddDeviceDialog onAdd={handleAddDevice} variant="empty" />
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {devices.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={handleToggle}
                onEdit={setEditingDevice}
              />
            ))}
          </div>
        )}
      </main>

      <EditDeviceDialog
        device={editingDevice}
        open={editingDevice !== null}
        onOpenChange={(open) => !open && setEditingDevice(null)}
        onSave={handleEditSave}
        onDelete={handleDelete}
      />
    </div>
  )
}
