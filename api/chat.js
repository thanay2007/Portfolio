const instructions = `You are the assistant on Thanay Bodda's portfolio. Answer questions about Thanay in a few clear sentences using the following facts. If a detail is unknown, say so.
Thanay is studying for a B.Tech in Artificial Intelligence (2024–2028) at Sardar Vallabhbhai National Institute of Technology, Surat (SVNIT). He leads cloud computing at GDGC SVNIT and researches multi-stakeholder movie recommendations with Dr. Rahul Shrivastava. He placed second at the MIT India IES Hackathon and fourth at E-Rakshak. He is seeking software engineering or applied AI internships.
His projects include Sentinel, a multilingual social-media sentiment dashboard with a voice assistant; CodeLens, a repository explorer with source-grounded Q&A; Rabuste, a café storefront; Omni, a movie recommendation research project; and Verifex, a document forensics and signed-issuer verification platform. His stack includes Python, PyTorch, FastAPI, React, Next.js and TypeScript. Reach him at thanaybodda@gmail.com. The chess engine is a bundled demo.`;

export default async function handler(req, res) {
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(data));
  };

  if (req.method !== 'POST') return send(405, { error: 'Use POST for chat.' });
  let body = req.body;
  try {
    if (body === undefined) {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 65536) return send(413, { error: 'Message history is too large.' });
        chunks.push(chunk);
      }
      body = Buffer.concat(chunks).toString('utf8');
    }
    if (typeof body === 'string') body = JSON.parse(body);
  } catch {
    return send(400, { error: 'Invalid chat request.' });
  }

  const messages = body?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 12 ||
      messages.at(-1)?.role !== 'user' ||
      messages.some(m => !['user', 'assistant'].includes(m?.role) ||
        typeof m.content !== 'string' || !m.content.trim() || m.content.length > 4000)) {
    return send(400, { error: 'Send a question of up to 4,000 characters.' });
  }
  if (!process.env.GROQ_API_KEY) return send(503, { error: 'The chat service is not configured.' });
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        reasoning_effort: 'low',
        max_completion_tokens: 800,
        messages: [{ role: 'system', content: instructions }, ...messages],
      }),
    });
    if (!response.ok) {
      console.error('Groq chat returned HTTP', response.status);
      const limited = response.status === 429;
      return send(limited ? 429 : 502, { error: limited ? 'Chat is busy. Please try again shortly.' : 'The chat provider is unavailable.' });
    }
    return send(200, await response.json());
  } catch {
    return send(503, { error: 'The chat provider could not be reached. Please try again shortly.' });
  }
}
