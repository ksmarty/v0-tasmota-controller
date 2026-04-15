'use client'

import { useCallback, useEffect, useState } from 'react'
import type { TasmotaDevice } from '@/lib/tasmota'

const STORAGE_KEY = 'tasmota-devices'

export function useDevices() {
  const [devices, setDevices] = useState<TasmotaDevice[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setDevices(JSON.parse(stored))
      } catch {
        setDevices([])
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devices))
    }
  }, [devices, isLoaded])

  const addDevice = useCallback((device: Omit<TasmotaDevice, 'id' | 'isOn' | 'lastSeen'>) => {
    const newDevice: TasmotaDevice = {
      ...device,
      id: crypto.randomUUID(),
      isOn: false,
      lastSeen: null,
    }
    setDevices((prev) => [...prev, newDevice])
  }, [])

  const removeDevice = useCallback((id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id))
  }, [])

  const updateDevice = useCallback((id: string, updates: Partial<TasmotaDevice>) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    )
  }, [])

  const setAllDevicesState = useCallback((isOn: boolean) => {
    setDevices((prev) => prev.map((d) => ({ ...d, isOn })))
  }, [])

  const reorderDevices = useCallback((newOrder: TasmotaDevice[]) => {
    setDevices(newOrder)
  }, [])

  const loadDemoDevices = useCallback(() => {
    const demo: TasmotaDevice[] = [
      { id: crypto.randomUUID(), name: 'Living Room Light', ip: '192.168.1.101', type: 'light', icon: 'sofa', isOn: true,  lastSeen: new Date().toISOString() },
      { id: crypto.randomUUID(), name: 'Kitchen Light',    ip: '192.168.1.102', type: 'light', icon: 'lightbulb', isOn: false, lastSeen: null },
      { id: crypto.randomUUID(), name: 'Bedroom Light',    ip: '192.168.1.103', type: 'light', icon: 'bed-double', isOn: false, lastSeen: null },
      { id: crypto.randomUUID(), name: 'Office Lamp',      ip: '192.168.1.104', type: 'light', icon: 'lamp-desk',  isOn: true,  lastSeen: new Date().toISOString() },
      { id: crypto.randomUUID(), name: 'TV Plug',          ip: '192.168.1.105', type: 'plug',  icon: 'tv',         isOn: true,  lastSeen: new Date().toISOString() },
      { id: crypto.randomUUID(), name: 'Coffee Maker',     ip: '192.168.1.106', type: 'plug',  icon: 'coffee',     isOn: false, lastSeen: null },
      { id: crypto.randomUUID(), name: 'Fan',              ip: '192.168.1.107', type: 'switch',icon: 'fan',        isOn: false, lastSeen: null },
      { id: crypto.randomUUID(), name: 'Garage Door',      ip: '192.168.1.108', type: 'switch',icon: 'car-front',  isOn: false, lastSeen: null, halfWidth: true },
      { id: crypto.randomUUID(), name: 'Front Door Lock',  ip: '192.168.1.109', type: 'switch',icon: 'lock',       isOn: true,  lastSeen: new Date().toISOString(), halfWidth: true },
    ]
    setDevices(demo)
  }, [])

  return {
    devices,
    isLoaded,
    addDevice,
    removeDevice,
    updateDevice,
    setAllDevicesState,
    reorderDevices,
    loadDemoDevices,
  }
}
