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

  return {
    devices,
    isLoaded,
    addDevice,
    removeDevice,
    updateDevice,
    setAllDevicesState,
    reorderDevices,
  }
}
