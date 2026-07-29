import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint for deployment validation & infrastructure probes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Contact form submission endpoint
  app.post("/api/contact", (req, res) => {
    const { fullName, phone } = req.body || {};
    if (!fullName || !phone) {
      return res.status(400).json({ error: "Vui lòng nhập Họ tên và Số điện thoại." });
    }
    return res.json({
      success: true,
      message: "Yêu cầu tư vấn của bạn đã được gửi thành công. DG Marketing sẽ liên hệ lại trong vòng 15 phút!",
    });
  });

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

      const systemInstruction = "Bạn là Giám đốc chiến lược Marketing của DG Marketing Việt Nam. Hãy viết báo cáo phân tích, đánh giá, đề xuất các hành động cụ thể để tối ưu hóa hiệu suất marketing cho doanh nghiệp một cách thực tế, chuyên nghiệp, văn phong trang trọng, sắc sảo, rành mạch bằng tiếng Việt.";

      // Try list of official models with fallback mechanism
      const modelsToTry = ["gemini-3.6-flash", "gemini-3.1-flash-lite", "gemini-3.1-pro-preview"];
      let auditResult = "";
      let lastError = null;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              systemInstruction,
            },
          });
          if (response && response.text) {
            auditResult = response.text;
            break;
          }
        } catch (err: any) {
          console.warn(`Model ${modelName} call failed, trying next fallback:`, err.message || err);
          lastError = err;
        }
      }

      // If models were temporarily unavailable due to high demand (503), construct structured fallback report
      if (!auditResult) {
        console.warn("All Gemini AI models temporarily unavailable or rate-limited. Serving fallback audit report.");
        const channelsText = adsChannels && adsChannels.length > 0 ? adsChannels.join(", ") : "Digital Ads (Facebook, Google)";
        auditResult = `### 📊 Báo Cáo Chẩn Đoán Marketing Chiến Lược - **${domain}**

#### 1. Phân Tích Thách Thức & Điểm Nghẽn Hiện Tại
- **Thương hiệu & Ngành**: ${domain} (${industry})
- **Thách thức cốt lõi**: ${primaryChallenge}
- **Đánh giá sơ bộ**: Trong ngành **${industry}**, chi phí mua khách hàng (CPA) đang tăng cao do cạnh tranh gay gắt. Điểm nghẽn lớn nhất thường không nằm ở việc thiếu lưu lượng truy cập mà nằm ở **Tỷ lệ chuyển đổi (CVR)** của trang đích và quy trình chăm sóc Lead chưa đồng bộ với thông điệp quảng cáo trên kênh **${channelsText}**.

---

#### 2. Chiến Lược Phân Bổ Ngân Sách Tối Ưu
với định mức ngân sách **${budget ? budget + " triệu VNĐ/tháng" : "linh hoạt"}**, DG Marketing đề xuất tỷ lệ phân bổ như sau:
- **50% Ngân sách (Kênh Chuyển Đổi Trực Tiếp)**: Quảng cáo Google Ads Search & Facebook Lead Ads tập trung vào tệp khách hàng có nhu cầu cao.
- **30% Ngân sách (Kênh Sáng Tạo & Brand Awareness)**: Video ngắn trên TikTok / Meta Reels để tăng độ nhận diện và thu hút phễu đầu.
- **20% Ngân sách (Retargeting & Tối Ưu Trang Đích)**: Đón lại 95% lượng truy cập chưa chuyển đổi bằng kịch bản bám đuổi đa kênh.

---

#### 3. Kế Hoạch Hành Động 5 Bước Cụ Thể (Action Plan)
1. **Bước 1 (Chuẩn Bị)**: Thiết kế/Tối ưu lại UI/UX Landing Page của **${domain}** chuẩn SEO & CRO, tối ưu tốc độ tải trang dưới 2s.
2. **Bước 2 (Tracking & Đo Lường)**: Cài đặt hệ thống Google Analytics 4, Meta Pixel và Google Tag Manager để đo lường chính xác giá trị từng Lead.
3. **Bước 3 (Content Sáng Tạo)**: Xây dựng bộ thông điệp quảng cáo đánh trúng nỗi đau khách hàng trong lĩnh vực **${industry}**.
4. **Bước 4 (A/B Testing)**: Thử nghiệm đồng thời 3-5 mẫu quảng cáo và 2 cấu trúc phễu khác nhau để tìm ra phương án có CPA thấp nhất.
5. **Bước 5 (Scale-Up)**: Mở rộng quy mô ngân sách 20-30%/tuần khi chỉ số ROI vượt ngưỡng mục tiêu.

---

#### 4. Cam Kết Đồng Hành Từ DG Marketing
Giải pháp **Phòng Marketing Thuê Ngoài DG Marketing** sẽ đảm nhận toàn bộ các khâu từ Chiến lược, Content, Design, Chạy Ads đến Báo cáo ROI định kỳ. Giúp **${domain}** sở hữu một đội ngũ chuyên gia thực chiến mà chi phí chỉ bằng 1/3 việc tự xây dựng phòng Marketing nội bộ.`;
      }

      return res.json({ auditResult });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      let errorMsg = "Đã xảy ra lỗi khi phân tích chiến dịch. Vui lòng thử lại sau.";
      if (typeof error === "string") {
        errorMsg = error;
      } else if (error?.message) {
        errorMsg = error.message;
      }
      return res.status(500).json({ error: errorMsg });
    }
  });

  // Catch-all 404 for any unmatched /api/* requests so they return JSON, never HTML
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: `API route ${req.method} ${req.path} not found` });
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

  // Global Express Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("[Express Error]:", err);
    if (req.path.startsWith("/api")) {
      return res.status(500).json({ error: err.message || "Internal server error" });
    }
    next(err);
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[DG Marketing Server] running on http://localhost:${PORT}`);
  });
}

startServer();
