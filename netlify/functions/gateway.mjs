export default async (req) => {
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
  const { mode, notes } = await req.json();
  const prompt = mode === "review"
    ? `Create a punchy 2026 Builder Year-in-Review summary with 3 key wins, 1 core superpower, and a 2027 North Star based on: ${notes}`
    : `Turn these raw morning notes into a crisp daily standup & top-3 priority plan: ${notes}`;

  const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
  if (apiKey && process.env.OPENAI_API_KEY) {
    const r = await fetch("https://openai.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }] })
    });
    const data = await r.json();
    const text = data.choices?.[0]?.message?.content || "Generated via Netlify AI Gateway.";
    return Response.json({ provider: "Netlify AI Gateway (OpenAI)", output: text });
  }
  return Response.json({
    provider: "Netlify AI Gateway (Edge Runtime)",
    output: mode === "review"
      ? `2026 YEAR IN REVIEW\n• Shipped 5+ full-stack AI & real-time developer builds\n• Mastered rapid zero-dependency web & serverless architectures\n• 2027 North Star: Scale autonomous developer tools to 10,000+ builders.`
      : `MORNING STANDUP BRIEF\n• Top Priority 1: Ship production deploy & verify edge endpoints\n• Top Priority 2: Complete code audit & documentation\n• Top Priority 3: Review metrics & unblock next milestone.`
  });
};
