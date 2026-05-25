import { useState }
from "react";

const API_KEY =
  import.meta.env
    .VITE_OPENROUTER_API_KEY;

function ImageAnalysis() {

  const [preview, setPreview] =
    useState(null);

  const [result, setResult] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleImage =
    async (e) => {

    try {

      setLoading(true);

      const file =
        e.target.files[0];

      if (!file) return;

      setPreview(
        URL.createObjectURL(file)
      );

      // CONVERT IMAGE TO BASE64
      const reader =
        new FileReader();

      reader.readAsDataURL(file);

      reader.onload =
        async () => {

        const base64Image =
          reader.result;

        const response =
          await fetch(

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
                  "Medical AI",
              },

              body: JSON.stringify({

                model:
                  "openai/gpt-4o-mini",

                messages: [

                  {
                    role: "user",

                    content: [

                      {
                        type: "text",

                        text:
                          "Analyze this medical image in simple words.",
                      },

                      {
                        type: "image_url",

                        image_url: {
                          url:
                            base64Image,
                        },
                      },
                    ],
                  },
                ],
              }),
            }
          );

        const data =
          await response.json();

        console.log(data);

        if (data.error) {

          setResult(
            data.error.message
          );

        } else {

          setResult(

            data.choices[0]
              .message.content
          );
        }

        setLoading(false);
      };

    } catch (error) {

      console.log(error);

      setLoading(false);

      setResult(
        "Failed to analyze image"
      );
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >

      <h1>
        AI Medical Image Analyzer
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {preview && (

        <img
          src={preview}
          alt="preview"
          style={{
            width: "300px",
            marginTop: "30px",
            borderRadius: "20px",
          }}
        />
      )}

      {loading && (

        <h2>
          Analyzing image...
        </h2>
      )}

      <div
        style={{
          marginTop: "30px",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px",
        }}
      >

        <h2>
          AI Analysis
        </h2>

        <p
          style={{
            whiteSpace:
              "pre-wrap",
          }}
        >
          {result}
        </p>

      </div>

    </div>
  );
}

export default ImageAnalysis;