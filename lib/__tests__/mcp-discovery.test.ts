import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { expect, it } from 'vitest'
import { GET, POST } from '@/app/api/[transport]/route'

it('advertises read-only hints for the six lookup tools', async () => {
  const client = new Client({ name: 'hop-test', version: '1' })
  const transport = new StreamableHTTPClientTransport(new URL('http://localhost/api/mcp'), {
    fetch: (url, init) => {
      const request = new Request(url, init)
      return request.method === 'GET' ? GET(request) : POST(request)
    },
  })

  try {
    await client.connect(transport)
    const { tools } = await client.listTools()
    expect(tools.filter(t => t.annotations?.readOnlyHint).map(t => t.name).sort()).toEqual([
      'best_card_for_program', 'compare_programs', 'price_trip',
      'sweet_spots', 'transfer_paths', 'verdict',
    ])
  } finally {
    await client.close()
  }
})
