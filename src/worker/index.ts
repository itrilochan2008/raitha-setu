type Env = { ASSETS: Fetcher }

// Static SPA worker: the app keeps all its data in the browser, so the only
// server route is a health check.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/health') {
      return Response.json({ ok: true, app: 'raitha-setu' })
    }
    return env.ASSETS.fetch(request)
  },
}
