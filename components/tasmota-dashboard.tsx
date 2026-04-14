'use client'

import { useState, useCallback, useRef } from 'react'
import { useDevices } from '@/hooks/use-devices'
import { DeviceCard } from '@/components/device-card'
import { AddDeviceDialog } from '@/components/add-device-dialog'
import { EditDeviceDialog } from '@/components/edit-device-dialog'
import { WholeHomeControls } from '@/components/whole-home-controls'
import { AppSidebar } from '@/components/app-sidebar'
import { Button } from '@/components/ui/button'
import { Zap, LayoutGrid, Check } from 'lucide-react'
import type { TasmotaDevice } from '@/lib/tasmota'
import { checkDeviceHealth } from '@/lib/tasmota'

interface LogEntry {
  timestamp: string
  message: string
  type: 'info' | 'success' | 'error'
}

export function TasmotaDashboard() {
  const { devices, isLoaded, addDevice, removeDevice, updateDevice, setAllDevicesState, reorderDevices, loadDemoDevices } = useDevices()
  const [editingDevice, setEditingDevice] = useState<TasmotaDevice | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [editMode, setEditMode] = useState(false)

  // Drag state
  const dragIndex = useRef<number | null>(null)
  const dragOverIndex = useRef<number | null>(null)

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
    if (device) addLog(`Deleted device: ${device.name}`, 'info')
  }

  const handleAllToggle = (isOn: boolean) => {
    setAllDevicesState(isOn)
    addLog(`All devices turned ${isOn ? 'on' : 'off'}`, 'success')
  }

  const handleImportDevices = useCallback((importedDevices: TasmotaDevice[]) => {
    devices.forEach((d) => removeDevice(d.id))
    importedDevices.forEach((device) => {
      addDevice({ name: device.name, ip: device.ip, type: device.type, icon: device.icon })
    })
    addLog(`Imported ${importedDevices.length} devices`, 'success')
  }, [devices, removeDevice, addDevice, addLog])

  const handleToggleHalfWidth = (id: string) => {
    const device = devices.find((d) => d.id === id)
    if (device) updateDevice(id, { halfWidth: !device.halfWidth })
  }

  // Drag handlers
  const handleDragStart = (index: number) => {
    dragIndex.current = index
  }

  const handleDragEnter = (index: number) => {
    dragOverIndex.current = index
  }

  const handleDragEnd = () => {
    if (dragIndex.current === null || dragOverIndex.current === null) return
    if (dragIndex.current === dragOverIndex.current) return

    const reordered = [...devices]
    const [moved] = reordered.splice(dragIndex.current, 1)
    reordered.splice(dragOverIndex.current, 0, moved)
    reorderDevices(reordered)
    dragIndex.current = null
    dragOverIndex.current = null
  }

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
              onLoadDemo={() => { loadDemoDevices(); addLog('Demo devices loaded', 'info') }}
            />
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary text-primary-foreground">
                <Zap className="h-4 w-4" />
              </div>
              <h1 className="font-semibold text-foreground text-sm">Tasmota Controller</h1>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {devices.length > 0 && (
              <Button
                variant={editMode ? 'default' : 'ghost'}
                size="icon"
                className="h-8 w-8"
                onClick={() => setEditMode((v) => !v)}
                title={editMode ? 'Done' : 'Edit layout'}
              >
                {editMode ? <Check className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
              </Button>
            )}
            {devices.length > 0 && !editMode && (
              <AddDeviceDialog onAdd={handleAddDevice} variant="compact" />
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4 space-y-4 safe-bottom">
        {devices.length > 0 && !editMode && (
          <WholeHomeControls devices={devices} onAllToggle={handleAllToggle} />
        )}

        {editMode && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg px-3 py-2">
            <LayoutGrid className="h-3.5 w-3.5 flex-shrink-0" />
            <span>Drag cards to reorder. Tap <strong className="text-foreground">columns</strong> icon to toggle half-width.</span>
          </div>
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
          <div className="grid grid-cols-2 gap-2">
            {devices.map((device, index) => (
              <div
                key={device.id}
                draggable={editMode}
                onDragStart={() => handleDragStart(index)}
                onDragEnter={() => handleDragEnter(index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => e.preventDefault()}
                className={`${device.halfWidth ? 'col-span-1' : 'col-span-2'} transition-opacity ${
                  editMode ? 'opacity-100' : ''
                }`}
              >
                <DeviceCard
                  device={device}
                  onToggle={handleToggle}
                  onEdit={setEditingDevice}
                  editMode={editMode}
                  onToggleHalfWidth={handleToggleHalfWidth}
                  dragHandleProps={{}}
                />
              </div>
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
