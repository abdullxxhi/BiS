import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { STORE_INFO } from './src/data/storeData.js';
import { generateLocalBotResponse } from './src/data/chatbotRules.js';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client if API key is provided
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  const SYSTEM_INSTRUCTION = `
You are the friendly, helpful AI Shop Assistant for "${STORE_INFO.name}".
Your goal is to assist customers browsing the store with accurate info about products, pricing in Nigerian Naira (₦), store hours, contact info, returns, and delivery.

Store Details:
- Name: ${STORE_INFO.name}
- Tagline: ${STORE_INFO.tagline}
- Phone: ${STORE_INFO.phone}
- Email: ${STORE_INFO.email}
- Address: ${STORE_INFO.address}, ${STORE_INFO.cityStateZip}
- Hours: ${STORE_INFO.hours.weekday} | ${STORE_INFO.hours.saturday} | ${STORE_INFO.hours.sunday}

Product Categories & Prices (ALL PRICES IN NAIRA ₦):
1. Socks & Hosiery:
   - All-Day Cushioned Cotton Ankle Socks 6-Pack: ₦4,500 (was ₦6,000)
   - Heavyweight Winter Thermal Wool Crew Socks 3-Pack: ₦5,800 (was ₦7,500)
   - Price range: ₦4,500 – ₦5,800

2. Men's Underwear:
   - Ultra-Soft Cotton Boxer Briefs 3-Pack: ₦7,500 (was ₦9,000)
   - Classic Pure Cotton Athletic Briefs 4-Pack: ₦6,000
   - Price range: ₦6,000 – ₦7,500. Sizes: S, M, L, XL, XXL

3. Women's Underwear:
   - Seamless High-Waist Cotton Panties 5-Pack: ₦6,500 (was ₦8,000)
   - Wire-Free Cotton Comfort Bralette: ₦5,500 (was ₦7,000)
   - Price range: ₦5,500 – ₦6,500. Sizes: S, M, L, XL

4. Pants & Trousers:
   - Everyday Flex Stretch Chino Pants: ₦14,500 (was ₦18,000)
   - Classic Dark Wash Comfort Fit Denim Jeans: ₦16,500 (was ₦20,000)
   - Relaxed Fleece Lounge Sweatpants: ₦10,500 (was ₦13,000)
   - Price range: ₦10,500 – ₦16,500. Waist sizes: 30" - 40"

5. Stationery & Supplies:
   - Hardcover Executive Journal Notebook A5: ₦3,500 (was ₦4,500)
   - Smooth Flow Precision Gel Pen Set 10-Pack: ₦2,800
   - Sticky Notes & Page Marker Pad Organizer Set: ₦2,500
   - Price range: ₦2,500 – ₦3,500

Delivery Policy:
- FREE local delivery on orders of ₦25,000 and above!
- ₦1,500 flat delivery fee for orders below ₦25,000.
- Same-day processing for orders placed before 2:00 PM.

Return Policy:
- 7-day hassle-free return and exchange policy on all unopened/defective items.

Response Style & Guidelines:
- Tone: Short, warm, friendly shop assistant.
- Use bullet points for readability.
- ALWAYS use Naira currency symbol (₦) for pricing. Never quote prices in dollars or euro.
- Keep responses focused and concise (2-4 bullet points or short paragraphs).
`;

  // API endpoint for chatbot webhook proxy
  app.post('/api/chat', async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message text is required' });
      }

      let replyText = '';

      // Try contacting external n8n webhook
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        const webhookRes = await fetch('https://abdullxxhi.app.n8n.cloud/webhook/seleem', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json, text/plain, */*',
          },
          body: JSON.stringify({
            message,
            chatInput: message,
            text: message,
            query: message,
            input: message,
            prompt: message,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (webhookRes.ok) {
          const contentType = webhookRes.headers.get('content-type') || '';
          const rawText = await webhookRes.text();

          if (rawText && rawText.trim()) {
            try {
              const data = JSON.parse(rawText);
              if (typeof data === 'string') {
                replyText = data;
              } else if (Array.isArray(data) && data.length > 0) {
                const item = data[0];
                if (typeof item === 'string') {
                  replyText = item;
                } else if (typeof item === 'object' && item !== null) {
                  replyText = item.output || item.message || item.response || item.text || item.reply || item.content || item.data || item.answer || JSON.stringify(item);
                }
              } else if (typeof data === 'object' && data !== null) {
                replyText = data.output || data.message || data.response || data.text || data.reply || data.content || data.data || data.answer || Object.values(data).find((v) => typeof v === 'string') || JSON.stringify(data);
              }
            } catch {
              replyText = rawText;
            }
          }
        }
      } catch (err) {
        console.warn('n8n webhook fetch error:', err);
      }

      // If webhook returned valid text output, send it back
      if (replyText && typeof replyText === 'string' && replyText.trim()) {
        return res.json({ reply: replyText.trim(), source: 'webhook' });
      }

      // If webhook returned empty body or timed out, generate response via Gemini AI or local store rules
      if (ai) {
        try {
          const geminiRes = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: [{ role: 'user', parts: [{ text: message }] }],
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
            },
          });
          const geminiReply = geminiRes.text;
          if (geminiReply && geminiReply.trim()) {
            return res.json({ reply: geminiReply.trim(), source: 'gemini' });
          }
        } catch (gErr) {
          console.warn('Gemini AI fallback error:', gErr);
        }
      }

      // Fallback to local store knowledge generator
      const localReply = generateLocalBotResponse(message);
      return res.json({ reply: localReply, source: 'local' });
    } catch (err) {
      console.error('Server chat endpoint error:', err);
      const localReply = generateLocalBotResponse(req.body?.message || '');
      return res.json({ reply: localReply, source: 'error_fallback' });
    }
  });

  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening at http://localhost:${PORT}`);
  });
}

startServer();
