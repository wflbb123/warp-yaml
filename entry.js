export default {
  async fetch(request, env, ctx) {
    try {
      const mod = await import("./_worker.js");
      return await mod.default.fetch(request, env, ctx);
    } catch (e) {
      return new Response("Worker error: " + String((e && e.stack) || e), { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  },
  async scheduled(event, env, ctx) {
    const mod = await import("./_worker.js");
    if (mod.default.scheduled) return mod.default.scheduled(event, env, ctx);
  }
};
