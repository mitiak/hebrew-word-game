const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;

// ── LLM: validate Hebrew word + generate image prompt ────────────────────────
// Uses HuggingFace's OpenAI-compatible router endpoint.
// Model: Qwen/Qwen2.5-7B-Instruct (free tier, supports structured JSON output)

async function InvokeLLM({ prompt, response_json_schema }) {
  const response = await fetch(
    'https://router.huggingface.co/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'Qwen/Qwen2.5-7B-Instruct',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 256,
        temperature: 0.1,
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'word_validation',
            schema: response_json_schema,
            strict: true,
          },
        },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`HF LLM error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content;

  // Strip any markdown code fences some models wrap around JSON
  const cleaned = content
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

// ── Image generation: text → base64 data URL ─────────────────────────────────
// Uses HuggingFace Inference API with FLUX.1-schnell (Apache-2.0, free tier).
// Response is raw binary PNG — converted to base64 data URL for use in <img>.
// Includes retry logic for 503 model-warmup responses.

async function GenerateImage({ prompt }, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            num_inference_steps: 4,
            width: 512,
            height: 512,
          },
        }),
      }
    );

    if (response.status === 503) {
      const body = await response.json().catch(() => ({}));
      const waitMs = Math.min((body.estimated_time ?? 20) * 1000, 30000);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`HF image error ${response.status}: ${err}`);
    }

    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve({ url: reader.result });
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  throw new Error('Image generation failed after retries');
}

// ── Exported surface — matches the shape used in Game.jsx ────────────────────
export const base44 = {
  integrations: {
    Core: {
      InvokeLLM,
      GenerateImage,
    },
  },
};
