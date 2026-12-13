import type { MapElementState, PoiCategory } from '@/types'

// Shape of a CampaignMap image-map export (`format: "campaignmap-image"`),
// as loaded by the `imagemap` Vite plugin (background/fog/grids stripped).

export interface ImageMapPoint {
  x: number
  y: number
}

export interface ImageMapSession {
  id: string
  title: string
  description: string | null
  createdAt: string
}

export interface ImageMapPoi {
  localId: string
  sessionId: string
  name: string
  category: PoiCategory
  description: string | null
  coords: ImageMapPoint
  state: MapElementState
  visibility: 'players' | 'gm'
}

export interface ImageMapZone {
  localId: string
  sessionId: string
  name: string
  description: string | null
  color: string | null
  polygon: ImageMapPoint[]
  state: MapElementState
  visibility: 'players' | 'gm'
}

export interface ImageMapExport {
  format: 'campaignmap-image'
  version: number
  map: {
    sessions: ImageMapSession[]
    pois: ImageMapPoi[]
    zones: ImageMapZone[]
  }
}
