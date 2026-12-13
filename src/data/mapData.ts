import type { PointOfInterest, MapZone, MapSession } from '@/types'
import exported from './Between-v2.imagemap'

// Source: CampaignMap image-map export (`Between-v2.imagemap`).
// Image dimensions: 6000 × 4145 px. Export coords are {x, y} in image pixels;
// the site uses [y, x] (Leaflet [lat, lng]).
//
// Data model notes:
//   - Each (id, sessionId) pair is unique.
//   - Multiple entries with the same id but different sessionId represent
//     how that element evolves across sessions (e.g. a location changes state).
//   - Sessions are ordered chronologically (array order = session order).
//   - GM-only entries (visibility "gm") are not published.

const { sessions, pois, zones } = exported.map

export const mapSessions: MapSession[] = [...sessions]
  .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  .map((s) => ({ id: s.id, title: s.title, description: s.description ?? '' }))

// The export gives every per-session POI copy its own localId, while zones keep
// one localId across sessions. Re-link POIs by name so a POI's later state
// (moved, disabled) supersedes its earlier entries instead of stacking markers.
const poiIdByName = new Map<string, string>()
const byIdAndSession = new Map<string, PointOfInterest>()
for (const p of pois) {
  if (p.visibility !== 'players') continue
  const id = poiIdByName.get(p.name) ?? p.localId
  poiIdByName.set(p.name, id)
  byIdAndSession.set(`${id}|${p.sessionId}`, {
    id,
    name: p.name,
    category: p.category,
    description: p.description ?? '',
    coords: [p.coords.y, p.coords.x],
    sessionId: p.sessionId,
    state: p.state,
  })
}
export const pointsOfInterest: PointOfInterest[] = [...byIdAndSession.values()]

export const mapZones: MapZone[] = zones
  .filter((z) => z.visibility === 'players')
  .map((z) => ({
    id: z.localId,
    name: z.name,
    description: z.description ?? '',
    color: z.color ?? '#888888',
    polygon: z.polygon.map(({ x, y }) => [y, x] as [number, number]),
    sessionId: z.sessionId,
    state: z.state,
  }))
