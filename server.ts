import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Lazy-initialized Gemini API Endpoint
  app.post("/api/marketing/audit", async (req, res) => {
    try {
      const { domain, industry, budget, primaryChallenge, adsChannels } = req.body;

      if (!domain || !industry || !primaryChallenge) {
        return res.status(400).json({
          error: "Vui lòng cung cấp đầy đủ thông tin: Tên miền/Doanh nghiệp, Ngành nghề và Thách thức chính.",
        });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.status(400).json({
          error: "API Key chưa được cấu hình. Vui lòng thiết lập GEMINI_API_KEY trong tab Settings > Secrets.",
        });
      }

      // Initialize GoogleGenAI client with official header
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Construct a precise, high-value prompt for the optimized marketing agency
      const prompt = `
Bạn là chuyên gia tư vấn chiến lược marketing cao cấp tại DG Marketing (https://dgmarketing.vn/) - Agency chuyên tối ưu hóa chuyển đổi và cung cấp giải pháp Phòng Marketing Thuê Ngoài hàng đầu Việt Nam.

Hãy lập một báo cáo Đánh giá Sức khỏe Chiến dịch & Đề xuất Giải pháp Tối ưu (Audit Report) cụ thể cho doanh nghiệp sau:
- Tên miền/Thương hiệu: ${domain}
- Lĩnh vực kinh doanh: ${industry}
- Ngân sách dự kiến/tháng: ${budget || "Chưa xác định"} triệu VNĐ
- Thách thức lớn nhất hiện tại: ${primaryChallenge}
- Các kênh quảng cáo đang quan tâm hoặc triển khai: ${adsChannels ? adsChannels.join(", ") : "Chưa rõ"}

Hãy cung cấp báo cáo phân tích sâu sắc bằng tiếng Việt với định dạng Markdown chuyên nghiệp gồm các phần sau:
1. **Phân Tích Thách Thức & Điểm Nghẽn Hiện Tại**: Nhận định trực diện về thách thức doanh nghiệp gặp phải trong ngành của họ.
2. **Đề Xuất Kênh & Chiến Lược Phân Bổ Ngân Sách Tối Ưu**: Đề xuất cụ thể kênh nào cần ưu tiên (Google Ads, Facebook, TikTok, SEO) và tỷ lệ phân bổ ngân sách tối ưu nhất dựa trên ngân sách ${budget || "X"} triệu/tháng.
3. **Kế Hoạch Hành Động 5 Bước Cụ Thể (Action Plan)**:
   - Bước 1: Chuẩn bị & Tối ưu chuyển đổi trang đích (Landing Page/Website UI/UX).
   - Bước 2: Thiết lập phễu đo lường & tracking chính xác (Tránh lãng phí ngân sách).
   - Bước 3: Chiến lược Content & Sáng tạo thông điệp hút khách.
   - Bước 4: Chạy thử nghiệm A/B Testing & Tối ưu hóa phễu quảng cáo.
   - Bước 5: Đo lường ROI & Mở rộng quy mô (Scale-up).
4. **Cam Kết Đồng Hành Từ DG Marketing**: Giới thiệu cách mà giải pháp "Phòng Marketing Thuê Ngoài" của DG Marketing giúp họ giải quyết bài toán này trực tiếp mà không cần nuôi bộ máy cồng kềnh.

Lưu ý: Viết với văn phong thực chiến, sắc bén, chuyên nghiệp, tràn đầy tính thuyết phục và định hướng giải pháp hiệu quả. Không sử dụng các từ ngữ sáo rỗng hoặc lý thuyết suông.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "Bạn là Giám đốc chiến lược Marketing của DG Marketing Việt Nam. Hãy viết báo cáo phân tích, đánh giá, đề xuất các hành động cụ thể để tối ưu hóa hiệu suất marketing cho doanh nghiệp một cách thực tế, chuyên nghiệp, văn phong trang trọng, sắc sảo, rành mạch bằng tiếng Việt.",
        },
      });

      const auditResult = response.text;
      return res.json({ auditResult });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return res.status(500).json({
        error: "Đã xảy ra lỗi khi phân tích chiến dịch. Chi tiết: " + (error.message || error),
      });
    }
  });

  // 2. Vite Dev Server Middleware or Static Production Build Serving
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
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
    console.log(`[DG Marketing Server] running on http://localhost:${PORT}`);
  });
}

startServer();
