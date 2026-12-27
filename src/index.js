export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("OK");
    const u = await request.json();
    const m = u.message || u.edited_message;
    if (!m?.text) return new Response("OK");
    const text = m.text === "/start" ? "Bot OK!" : "Echo: " + m.text;
    await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: m.chat.id, text }),
    });
    return new Response("OK");
  },
};
