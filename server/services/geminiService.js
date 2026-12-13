
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const analyzeResume = async (resumeText, jobRole) => {
  const prompt = `
You are an expert resume analyzer and career advisor.

Analyze the following resume for the target job role: ${jobRole}.

RESUME:
${resumeText}

Return your analysis as valid JSON with these fields:

{
  "score": 0,
  "summary": "",
  "skills": [],
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "suggestions": []
}

Rules:
- Score must be between 0 and 100.
- Evaluate relevance to the target job role.
- Only identify skills supported by the resume.
- Give practical and specific improvement suggestions.
- Do not invent qualifications or experience.
- Return JSON only, without Markdown formatting.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.2,
    },
  });

  return JSON.parse(response.text);
};

module.exports = { analyzeResume };
