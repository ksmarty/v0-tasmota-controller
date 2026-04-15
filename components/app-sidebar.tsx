'use client'

import { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Menu, ScrollText, Info, Wifi, Trash2, FileJson, FlaskConical } from 'lucide-react'
import { ImportExportDialog } from '@/components/import-export'
import type { TasmotaDevice } from '@/lib/tasmota'

interface LogEntry {
  timestamp: string
  message: string
  type: 'info' | 'success' | 'error'
}

interface AppSidebarProps {
  logs: LogEntry[]
  onClearLogs: () => void
  deviceCount: number
  activeCount: number
  devices: TasmotaDevice[]
  onImportDevices: (devices: TasmotaDevice[]) => void
  onLoadDemo: () => void
}

export function AppSidebar({ logs, onClearLogs, deviceCount, activeCount, devices, onImportDevices, onLoadDemo }: AppSidebarProps) {
  const [open, setOpen] = useState(false)
  const [importExportOpen, setImportExportOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0 flex flex-col safe-top">
        <SheetHeader className="p-4 border-b border-border">
          <SheetTitle className="text-left">Menu</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 flex flex-col">
          {/* Status Section */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Info className="h-4 w-4" />
              <span>Status</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Devices</span>
                <span className="text-foreground font-medium">{deviceCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Active</span>
                <span className="text-primary font-medium">{activeCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Network</span>
                <span className="flex items-center gap-1.5 text-primary font-medium">
                  <Wifi className="h-3.5 w-3.5" />
                  Local
                </span>
              </div>
            </div>
          </div>

          {/* Import/Export + Demo Section */}
          <div className="p-4 border-b border-border space-y-2">
            <Button
              onClick={() => {
                setImportExportOpen(true)
                setOpen(false)
              }}
              className="w-full justify-center gap-2"
              variant="outline"
              size="sm"
            >
              <FileJson className="h-4 w-4" />
              Import / Export
            </Button>
            <Button
              onClick={() => {
                onLoadDemo()
                setOpen(false)
              }}
              className="w-full justify-center gap-2"
              variant="outline"
              size="sm"
            >
              <FlaskConical className="h-4 w-4" />
              Load Demo Devices
            </Button>
          </div>

          {/* Logs Section */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="p-4 pb-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ScrollText className="h-4 w-4" />
                <span>Activity Log</span>
              </div>
              {logs.length > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 px-2 text-xs text-muted-foreground"
                  onClick={onClearLogs}
                >
                  <Trash2 className="h-3 w-3 mr-1" />
                  Clear
                </Button>
              )}
            </div>
            <ScrollArea className="flex-1 px-4 pb-4">
              {logs.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No activity yet
                </p>
              ) : (
                <div className="space-y-2">
                  {logs.map((log, i) => (
                    <div 
                      key={i} 
                      className="text-xs p-2 rounded-md bg-muted/50"
                    >
                      <div className={`font-medium ${
                        log.type === 'error' ? 'text-destructive' : 
                        log.type === 'success' ? 'text-primary' : 
                        'text-foreground'
                      }`}>
                        {log.message}
                      </div>
                      <div className="text-muted-foreground mt-0.5">
                        {log.timestamp}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </SheetContent>

      <ImportExportDialog
        open={importExportOpen}
        onOpenChange={setImportExportOpen}
        devices={devices}
        onImport={onImportDevices}
      />
    </Sheet>
  )
}
