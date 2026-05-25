import axios from "axios";

const API_KEY =
  import.meta.env.VITE_OPENROUTER_API_KEY;

export const analyzeMedicalImage = async (
  base64Image
) => {

  try {

    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "openai/gpt-4o-mini",

        messages: [

          {
            role: "user",

            content: [

              {
                type: "text",

                text:
                  `Analyze this medical image carefully.
                   Detect possible abnormalities.
                   Explain findings simply.
                   Mention precautions.
                   Keep response short and professional.`,
              },

              {
                type: "image_url",

                image_url: {
                  url:
                    `data:image/jpeg;base64,${base64Image}`,
                },
              },
            ],
          },
        ],
      },

      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",

          "HTTP-Referer":
            "http://localhost:5173",

          "X-Title": "MedAI",
        },
      }
    );

    return response.data
      .choices[0]
      .message.content;

  } catch (error) {

    console.log(
      "VISION ERROR:",
      error.response?.data || error
    );

    return JSON.stringify(
      error.response?.data || error.message
    );
  }
};