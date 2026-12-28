import test from 'node:test'
import assert from 'node:assert/strict'
import { mapLinks, remaining, shareLink } from '../src/details.ts'
import { events } from '../src/content/wedding.ts'

test('countdown uses the event offset and stops at the Nikah', () => {
  const start = '2027-12-18T11:00:00+05:30'
  const instant = Date.UTC(2027, 11, 18, 5, 30)
  assert.deepEqual(remaining(start, instant - 93784000), [1, 2, 3, 4])
  assert.deepEqual(remaining(start, instant - 1), [0, 0, 0, 1])
  assert.equal(remaining(start, instant), null)
  assert.equal(remaining(start, instant + 5000), null)
})

test('each event has a valid instant and matching map and route', () => {
  for (const event of Object.values(events)) {
    assert.ok(Number.isFinite(Date.parse(event.start)))
    const { preview, route } = mapLinks(event)
    assert.equal(new URL(preview).searchParams.get('q'), event.mapQuery)
    if (!event.directions) assert.equal(new URL(route).searchParams.get('destination'), event.mapQuery)
  }
  const custom = 'https://maps.app.goo.gl/example'
  assert.equal(mapLinks({ ...events.walima, directions: custom }).route, custom)
})

test('WhatsApp only shares the root invitation URL, including a hosting subpath', () => {
  const share = new URL(shareLink('https://example.com/wedding/?tracking=123#nikah'))
  assert.equal(share.host, 'wa.me')
  assert.deepEqual([...share.searchParams], [['text', 'https://example.com/wedding/']])
})
