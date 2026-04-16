export default async function handler(req, res) {
  try {
const body = typeof req.body === "string" 
  ? JSON.parse(req.body) 
  : req.body || {};

const ingredients = body.ingredients;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are a professional chef and recipe creator.

Rules:
- Only create real, practical recipes
- No nonsense ingredients
- Keep meals family-friendly
- Keep instructions simple and clear
`
          },
          {
            role: "user",
            content: `Create 3 recipes using these ingredients: ${ingredients}`
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    res.status(200).json({
      result: data.choices?.[0]?.message?.content || "No response"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
