import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it in Settings > Secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// Server Config Status
app.get("/api/config", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY;
  res.json({ hasApiKey: hasKey });
});

/**
 * End-point: Generate a completely new professional resume from raw input details.
 */
app.post("/api/cv/create", async (req, res) => {
  try {
    const { fullName, targetRole, field, initialExperience, language } = req.body;
    const ai = getAI();

    const systemPrompt = `You are an expert AI Resume Builder and Career Consultant. Your task is to generate a fully fleshed out, professionally structured, high-quality CV/Resume matching elite modern standards.
The CV must be written entirely in ${language === "pt" ? "Portuguese" : "English"}.
Use active verbs (e.g., "Gerenciei", "Liderei", "Desenvolvi", "Otimizei"), quantify achievements where applicable, and structure experience into logical bullet points.
Ensure all generated content is highly professional, realistic, and acceptable in today's competitive job market.`;

    const userPrompt = `Please generate a structured CV for:
Name: ${fullName || "User"}
Desired Role: ${targetRole || "Professional"}
Field of Expertise: ${field || "General Business"}
Initial/Brief Bio or rough experience to incorporate: ${initialExperience || "N/A"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            headline: { type: Type.STRING, description: "E.g. 'Senior Software Engineer | Cloud Solutions Specialist'" },
            summary: { type: Type.STRING, description: "A highly compelling 3-4 sentence professional summary focusing on key value propositions." },
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "8-12 highly relevant hard and soft skills appropriate for this role."
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  role: { type: Type.STRING },
                  company: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING, description: "E.g. 'Nov 2021 - Present' or '2019 - 2021'" },
                  description: { type: Type.STRING, description: "3 structured professional bullet points describing achievements and responsibilities, separated by linebreaks or bullet marks." }
                },
                required: ["role", "company", "location", "period", "description"]
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  degree: { type: Type.STRING },
                  school: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING }
                },
                required: ["degree", "school", "location", "period"]
              }
            },
            certifications: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Standard industry-relevant certifications, e.g. 'AWS Certified Solutions Architect'."
            }
          },
          required: ["fullName", "headline", "summary", "skills", "experience", "education", "certifications"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response received from Gemini.");
    res.json(JSON.parse(resultText.trim()));
  } catch (err: any) {
    console.error("Error creating CV:", err);
    res.status(500).json({ error: err.message || "Failed to generate resume." });
  }
});

/**
 * End-point: Tailor and optimize an existing CV for a specific job vacancy (Vaga de emprego).
 */
app.post("/api/cv/tailor", async (req, res) => {
  try {
    const { cvData, targetVacancy, language } = req.body;
    const ai = getAI();

    if (!cvData) {
      return res.status(400).json({ error: "Missing source CV data." });
    }
    if (!targetVacancy) {
      return res.status(400).json({ error: "Missing target job listing." });
    }

    const systemPrompt = `You are an elite ATS (Applicant Tracking System) Specialist and executive CV writer. Your task is to review the candidate's existing Resume/CV, analyze the target job description (vaga de emprego), and perform a comprehensive optimization.
Your goals:
1. Tailor the professional headline and summary/bio to incorporate crucial terms from the vacancy.
2. Align the professional experience descriptions. Modify words and bullet points to emphasize relevant projects and achievements that match the requirements of the job.
3. Optimize the Skills list to ensure essential tech or soft skills required by the employer are highlighted.
4. Align certifications if any match.
5. Provide a constructive set of 'Optimization Notes' in ${language === "pt" ? "Portuguese" : "English"} detailing what changes were made (e.g., 'Incorporei as palavras-chave X e Y no resumo...').
Save the candidate's core background, degrees, and work history, but rewrite the text parts to be extremely persuasive and relevant for this specific job application.
The output language must match ${language === "pt" ? "Portuguese" : "English"}.`;

    const userPrompt = `Here is the candidate's current CV data:
${JSON.stringify(cvData, null, 2)}

Here is the Target Job Vacancy (vaga de emprego):
${targetVacancy}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            headline: { type: Type.STRING, description: "Optimized professional headline tailored for the job" },
            summary: { type: Type.STRING, description: "Highly aligned executive summary incorporating main keywords from the target vacancy" },
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Aligned hard & soft skills, prioritized matching keywords found in the job posting"
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  role: { type: Type.STRING },
                  company: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING },
                  description: { type: Type.STRING, description: "Rewritten achievements designed to hit the vacancy requirements using active verbs and metrics." }
                },
                required: ["role", "company", "location", "period", "description"]
              }
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  degree: { type: Type.STRING },
                  school: { type: Type.STRING },
                  location: { type: Type.STRING },
                  period: { type: Type.STRING }
                },
                required: ["degree", "school", "location", "period"]
              }
            },
            certifications: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            optimizationNotes: { type: Type.STRING, description: "Constructive advisor summary, explaining how the resume was adjusted to pass the ATS parser and charm the recruiter." }
          },
          required: ["fullName", "headline", "summary", "skills", "experience", "education", "certifications", "optimizationNotes"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("Failed to tailor CV.");
    res.json(JSON.parse(resultText.trim()));
  } catch (err: any) {
    console.error("Error tailoring CV:", err);
    res.status(500).json({ error: err.message || "Failed to tailor resume." });
  }
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api/")) {
        return next();
      }
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Professional CV AI Builder Server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
