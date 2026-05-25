const API_KEY =
  import.meta.env
    .VITE_OPENROUTER_API_KEY;

export async function askAI(message) {

  try {

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {

          "Authorization":
            `Bearer ${API_KEY}`,

          "Content-Type":
            "application/json",

          "HTTP-Referer":
            "http://localhost:5173",

          "X-Title":
            "AI Medical Bot",
        },

        body: JSON.stringify({

          model:
            "openrouter/auto",

          messages: [
            {
              role: "user",
              content: message,
            },
          ],

          max_tokens: 300,
        }),
      }
    );

    const data =
      await response.json();

    console.log(
      "AI RESPONSE:",
      data
    );

    // HANDLE ERRORS
    if (data.error) {

      return (
        "AI Error: " +
        data.error.message
      );
    }

    // HANDLE EMPTY RESPONSE
    if (
      !data.choices ||
      !data.choices[0]
    ) {

      return (
        "No AI response received"
      );
    }

    return data
      .choices[0]
      .message
      .content;

  } catch (error) {

    console.log(error);

    return (
      "Failed to connect AI"
    );
  }
}