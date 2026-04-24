import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Load .env.local first (Vite uses .env.local for local secrets), then fall back to .env
const tryLoad = (filename: string) => {
  const p = path.resolve(process.cwd(), filename);
  if (fs.existsSync(p)) {
    dotenv.config({ path: p });
    console.log(`Loaded environment variables from ${filename}`);
    return true;
  }
  return false;
};

if (!tryLoad('.env.local')) {
  if (!tryLoad('.env')) {
    console.log('No .env.local or .env file found — relying on inherited environment variables');
  }
}

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 5280;

app.use(cors());
app.use(bodyParser.json());

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.info('GEMINI_API_KEY not found in environment — running in mock mode (server will return sample data).');
}

app.post('/api/genai/generate', async (req, res) => {
  const { model = 'gemini-2.5-flash', prompt, responseSchema } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Missing prompt in request body' });

  // If API key is not set, return a mocked sample response so developers can test UI without a real key.
  if (!apiKey) {
    console.log('GEMINI_API_KEY not found — returning mocked response for prompt preview.');
    const mock = {
      colleges: [
        {
          collegeName: 'Sample Institute of Technology',
          address: '123 Sample Road, Sample City, State',
          availableCourses: [
            { name: 'Computer Science', annualFee: '₹150,000' },
            { name: 'Electronics', annualFee: '₹140,000' }
          ],
          nirfRanking: '45',
          scholarshipStatus: 'Merit-based scholarships available'
        }
      ]
    };
    return res.json({ text: JSON.stringify(mock) });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema || { type: Type.STRING }
      }
    });

    // response.text is expected to be JSON string
    return res.json({ text: response.text });
  } catch (err: any) {
    console.error('GenAI server error:', err);
    return res.status(500).json({ error: err?.message || 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`GenAI proxy server listening on http://localhost:${port}`);
});
