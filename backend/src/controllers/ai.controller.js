import { askHF } from "../services/hf.service.js";

export async function askQuestion(req, res) {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ message: "question required" });
  }

  try {
    const answer = await askHF(question);
    res.json({ answer });
  } catch (err) {
    console.error("🔥 HF Error:", err.message);
    res.status(500).json({ message: "HF error" });
  }
}
