import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // Initialize the Gemini client lazily
  let ai: GoogleGenAI | null = null;
  const getAiClient = () => {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables.");
        return null;
      }
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  };

  // API route for Free Fire AI Esports Coach guidance
  app.post("/api/coach-guidance", async (req, res) => {
    try {
      const { topic, customQuery } = req.body;
      const client = getAiClient();

      if (!client) {
        return res.status(500).json({
          error: "ระบบปัญญาประดิษฐ์ไม่ได้ถูกเชื่อมต่ออย่างถูกต้อง (Missing GEMINI_API_KEY) แต่ท่านยังคงสามารถศึกษาบทความและแผนงานในส่วนอื่นได้ร่วมกัน!",
        });
      }

      let prompt = "";
      if (topic) {
        prompt = `คุณคือโค้ชระดับโปรลีกลีกสูงสุดของเกม Garena Free Fire (ทีมผู้สร้างเว็บไซต์ "รวมทัวร์โดดร่ม")
กรุณาเขียนแนวทางแนะนำเชิงลึกอย่างเป็นรูปธรรม ละเอียด และมีความพรีเมียม (Modern Esports Luxury UI) สรุปเป็นหัวข้อย่อยและขั้นตอนที่ปฏิบัติได้จริง (Actionable insights) สำหรับเรื่อง: "${topic}"

กรุณาเขียนผลลัพธ์เป็นภาษาไทย และใช้รูปแบบโครงสร้างที่เหมาะสม เช่น:
1. บทนำสั้นๆ ที่สร้างแรงบันดาลใจ
2. 4-5 ลำดับขั้นตอนหลัก (ด้วยคำอธิบายที่คมคาย มีคำศัพท์เฉพาะในเกม Free Fire เช่น การคุมวง, สลิง, การหาพื้นที่จังหวะสอง, ไฟต์หลัก, ตำแหน่งบทบาท เช่น IGL, Rusher, Support, Sniper)
3. เคล็ดลับจากโปรเพลเยอร์ในชีวิตจริง (Pro Tip)

กรุณาใช้ Markdown ในการจัดรูปแบบ เช่น หัวข้อหนา ป้ายรายการ และตารางถ้าจำเป็น หลีกเลี่ยงโค้ดแปลกๆ ให้ดูเป็นทางการ ทรงคุณค่า และปลุกไฟความคิดนักแข่ง`;
      } else if (customQuery) {
        prompt = `คุณคือโค้ชระดับโปรลีกสูงสุดของเกม Free Fire กรุณาตอบข้อซักถามหรือวิเคราะห์ปัญหาของนักแข่ง Free Fire ดังต่อไปนี้:
"${customQuery}"

กรุณาตอบเป็นภาษาไทยอย่างละเอียด สุภาพ สร้างแรงบันดาลใจ และให้แนวทางการซ้อมในเกม Free Fire ที่ชัดเจน มีเทคนิคขั้นสูง (เป้าค้าง, จังหวะเคาะ, การวางระเบิดเวลา, การใช้แดชชิ่ง, ระบบสกิลตัวละคร เช่น อัลวาร์โร่ อะล็อก โฮเมอร์ หรือทัตสึยะ และสไตล์การเล่น) เป็นขั้นเป็นตอนด้วยรูปแบบ Markdown ที่สวยงาม`;
      } else {
        return res.status(400).json({ error: "กรุณาส่งหัวข้อหรือคำถามที่ต้องการให้ประเมิน" });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.7,
        },
      });

      const text = response.text || "ขออภัย ไม่สามารถสร้างแนวทางในขณะนี้ได้ กรุณาลองใหม่อีกครั้ง";
      res.json({ text });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({
        error: "เกิดข้อผิดพลาดในการเชื่อมต่อข้อมูลกับ AI โค้ช: " + (error.message || error),
      });
    }
  });

  // Serve static assets in production, otherwise mount Vite server in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[READY] Server booting up in ${process.env.NODE_ENV || "development"} mode on http://0.0.0.0:${PORT}`);
  });
}

startServer();
