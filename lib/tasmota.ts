export interface TasmotaDevice {
  id: string
  name: string
  ip: string
  isOn: boolean
  lastSeen: string | null
  type: 'switch' | 'light' | 'plug'
  icon?: string
  isOnline?: boolean
  halfWidth?: boolean
  order?: number
}

export async function sendTasmotaCommand(ip: string, command: string): Promise<boolean> {
  try {
    const response = await fetch(`http://${ip}/cm?cmnd=${encodeURIComponent(command)}`, {
      method: 'GET',
      mode: 'cors',
    })
    if (!response.ok) throw new Error('Failed to send command')
    return true
  } catch (error) {
    console.error(`Failed to send command to ${ip}:`, error)
    return false
  }
}

export async function toggleDevice(device: TasmotaDevice, state: boolean): Promise<boolean> {
  const command = state ? 'Power On' : 'Power Off'
  return sendTasmotaCommand(device.ip, command)
}

export async function getDeviceStatus(ip: string): Promise<{ power: boolean } | null> {
  try {
    const response = await fetch(`http://${ip}/cm?cmnd=Power`, {
      method: 'GET',
      mode: 'cors',
    })
    if (!response.ok) throw new Error('Failed to get status')
    const data = await response.json()
    return { power: data.POWER === 'ON' || data.POWER1 === 'ON' }
  } catch (error) {
    console.error(`Failed to get status from ${ip}:`, error)
    return null
  }
}

export async function checkDeviceHealth(ip: string): Promise<boolean> {
  try {
    const response = await fetch(`http://${ip}/cm?cmnd=Status`, {
      method: 'GET',
      mode: 'cors',
      signal: AbortSignal.timeout(3000),
    })
    return response.ok
  } catch {
    return false
  }
}
