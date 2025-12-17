import "dotenv/config";

const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error("GEMINI_API_KEY is missing");
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

const res = await fetch(url);
const json = await res.json();

if (!res.ok) {
  console.error("ListModels failed:", res.status, json);
  process.exit(1);
}

const models = json.models ?? [];
for (const m of models) {
  const methods = (m.supportedGenerationMethods ?? []).join(", ");
  console.log(`${m.name}  |  ${methods}`);
}
