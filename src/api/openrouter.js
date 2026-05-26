const API_KEY =
  import.meta.env.VITE_OPENROUTER_API_KEY;

export async function askAI(message) {

  try {

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",

          "HTTP-Referer":
            window.location.origin,

          "X-Title":
            "AI Medical Bot",
        },

        body: JSON.stringify({
          model: "openai/gpt-5-nano",

          messages: [
            {
              role: "system",
              content:
                "You are a helpful AI medical assistant. Explain medical concepts clearly but do not diagnose serious conditions."
            },
            {
              role: "user",
              content: message
            }
          ],

          max_tokens: 500,
        }),
      }
    );

    const data =
      await response.json();

    console.log(
      "FULL AI RESPONSE:",
      data
    );

    if (!response.ok) {

      return (
        "API Error: " +
        (data.error?.message ||
         "Unknown error")
      );
    }

    const aiText =
      data?.choices?.[0]?.message?.content ||
      data?.choices?.[0]?.text ||
      data?.choices?.[0]?.content ||
      "No response received";

    return aiText;

  } catch (error) {

    console.error(error);

    return "Failed to connect AI";
  }
}