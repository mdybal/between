import { getSessionsEn } from '../src/data/sessions_en.js'
import { errorResponse, handleOptions, jsonResponse, parseUrl } from './_shared.js'

export const runtime = 'edge'

export function GET(request: Request): Response {
  try {
    const sessions = getSessionsEn()
    const id = parseUrl(request).searchParams.get('id')

    if (id) {
      const session = sessions.find((s) => s.id === id)
      if (!session) {
        return errorResponse(`Session not found: ${id}`, 404)
      }
      return jsonResponse({
        generatedAt: new Date().toISOString(),
        session,
      })
    }

    return jsonResponse({
      generatedAt: new Date().toISOString(),
      count: sessions.length,
      sessions,
    })
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : 'Internal error', 500)
  }
}

export const OPTIONS = handleOptions
