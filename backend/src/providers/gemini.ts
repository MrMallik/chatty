import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from .env.development in development mode
const env = process.env.NODE_ENV || "development";
if (env === "development") {
    dotenv.config({ path: join(__dirname, "../../.env.development") });
} else {
    dotenv.config();
}

const apiKey = process.env.GEMINI_KEY;

if (!apiKey) {
    throw new Error("GEMINI_KEY environment variable is not set");
}

const genAI = new GoogleGenAI({ apiKey });

const serveUserQuery = async (query: string) => {
    const res = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: query,
        config: {
            responseMimeType: "application/json"
        }
    });
    return res.text;  
}

export default {
    serveUserQuery
}