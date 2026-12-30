const MODEL = process.env.GEMINI_MODEL;

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return respond(405, { error: "Method not allowed." }, { Allow: "POST" });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return respond(400, { error: "Request body must be valid JSON." });
  }

  const prompt = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
  if (!prompt || prompt.length > 12000) {
    return respond(400, { error: "Provide a prompt between 1 and 12000 characters." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !MODEL) {
    return respond(503, {
      error: "AI service is not configured. Set GEMINI_API_KEY and GEMINI_MODEL in Netlify environment variables."
    });
  }

  try {
    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(MODEL) +
        ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("Gemini request failed with status", upstream.status);
      return respond(502, { error: "The AI provider could not complete this request." });
    }

    const text = (data.candidates || [])
      .flatMap(function (candidate) {
        return (candidate.content && candidate.content.parts) || [];
      })
      .map(function (part) { return part.text || ""; })
      .join("")
      .trim();

    if (!text) {
      return respond(502, { error: "The AI provider returned no text." });
    }

    return respond(200, { text: text });
  } catch (error) {
    console.error("Gemini connection error:", error.message);
    return respond(502, { error: "Could not reach the AI provider." });
  }
};

function respond(statusCode, body, extraHeaders) {
  return {
    statusCode: statusCode,
    headers: Object.assign({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }, extraHeaders || {}),
    body: JSON.stringify(body)
  };
}
