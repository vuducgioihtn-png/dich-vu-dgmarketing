import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Brain, Sparkles, Send, Loader2, RefreshCw, FileText, Check, AlertCircle } from "lucide-react";
import Markdown from "react-markdown";
import { AuditInput } from "../types";

export default function AIAuditTool() {
  const [inputs, setInputs] = useState<AuditInput>({
    domain: "",
    industry: "",
    budget: "30",
    primaryChallenge: "Chi phí quảng cáo (Facebook/Google Ads) quá cao, ít khách liên hệ.",
    adsChannels: ["Facebook Ads", "Google Search Ads"],
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [auditResult, setAuditResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const challengesList = [
    "Chi phí quảng cáo (Facebook/Google Ads) quá cao, ít khách liên hệ.",
    "Website/Landing page có lượng truy cập nhưng tỷ lệ mua hàng (conversion) thấp.",
    "Không có đội ngũ chuyên môn vận hành, thiếu người lên chiến lược và content.",
    "Thiếu hệ thống đo lường hiệu quả quảng cáo (không biết đơn hàng đến từ đâu).",
    "Thương hiệu mờ nhạt, cạnh tranh khốc liệt với các đối thủ trong ngành.",
    "Kênh TikTok, Fanpage bị bóp tương tác, không lên được xu hướng tự nhiên.",
  ];

  const channelsList = ["Google Search Ads", "Facebook Ads", "TikTok Ads", "SEO Website", "Sàn TMĐT (Shopee/Lazada)"];

  const loadingMessages = [
    "Đang kết nối với Chuyên gia Chiến lược AI của DG Marketing...",
    "Đang phân tích thách thức và điểm nghẽn chuyển đổi ngành hàng...",
    "Đang tính toán ma trận ngân sách và đề xuất phân bổ tối ưu...",
    "Đang thiết lập Kế hoạch hành động 5 bước thực chiến...",
    "Đang xuất báo cáo chẩn đoán định dạng chuẩn CRO...",
  ];

  // Rotate loading messages while fetching
  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 3500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleCheckboxChange = (channel: string) => {
    setInputs((prev) => {
      const isChecked = prev.adsChannels.includes(channel);
      const newChannels = isChecked
        ? prev.adsChannels.filter((c) => c !== channel)
        : [...prev.adsChannels, channel];
      return { ...prev, adsChannels: newChannels };
    });
  };

  const handleInputChange = (key: keyof AuditInput, value: any) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleChallengeSelect = (challenge: string) => {
    setInputs((prev) => ({ ...prev, primaryChallenge: challenge }));
  };

  const runAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.domain.trim() || !inputs.industry.trim()) {
      setError("Vui lòng điền đầy đủ thông tin: Thương hiệu/Website và Ngành nghề.");
      return;
    }

    setLoading(true);
    setError(null);
    setAuditResult(null);

    try {
      const response = await fetch("/api/marketing/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });

      const contentType = response.headers.get("content-type");
      let data: any = {};
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        throw new Error(`Máy chủ phản hồi không đúng định dạng (${response.status})`);
      }

      if (!response.ok) {
        let errText = "Không thể thực hiện chẩn đoán.";
        if (typeof data.error === "string") {
          errText = data.error;
        } else if (data.error && typeof data.error === "object") {
          errText = data.error.message || JSON.stringify(data.error);
        }
        throw new Error(errText);
      }

      setAuditResult(data.auditResult);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Đã xảy ra lỗi không xác định. Vui lòng kiểm tra kết nối mạng.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-audit" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 flex items-center gap-1.5 w-fit mx-auto">
            <Brain className="w-3.5 h-3.5 animate-bounce" /> Công Nghệ Độc Quyền
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Chẩn Đoán Sức Khỏe Marketing & Đề Xuất Chiến Lược AI
          </h2>
          <p className="text-base text-slate-600 font-light">
            Nhận ngay phân tích chiến lược, điểm nghẽn phễu chuyển đổi và kế hoạch hành động 5 bước thực chiến được thiết lập riêng cho doanh nghiệp bạn bởi Trí Tuệ Nhân Tạo được huấn luyện chuyên sâu.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Audit Request Form - Left 5 Cols */}
          <div className="lg:col-span-5 bg-white border border-slate-200 shadow-md rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 text-blue-600">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900">Thông Tin Doanh Nghiệp</h3>
                <p className="text-xs text-slate-500">Mọi dữ liệu phân tích đều được bảo mật tuyệt đối</p>
              </div>
            </div>

            <form onSubmit={runAudit} className="space-y-5">
              {/* Domain / Brand */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Website hoặc Tên Thương Hiệu</label>
                <input
                  id="audit-domain"
                  type="text"
                  placeholder="Ví dụ: myfashion.vn hoặc Cửa hàng Đồ da MyFashion"
                  value={inputs.domain}
                  onChange={(e) => handleInputChange("domain", e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                  required
                />
              </div>

              {/* Industry / Sector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Ngành Nghề / Lĩnh Vực Kinh Doanh</label>
                <input
                  id="audit-industry"
                  type="text"
                  placeholder="Ví dụ: Thời trang công sở, Nội thất nhập khẩu, Spa..."
                  value={inputs.industry}
                  onChange={(e) => handleInputChange("industry", e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                  required
                />
              </div>

              {/* Monthly Budget */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Ngân sách dự kiến hàng tháng (triệu VNĐ)</label>
                <input
                  id="audit-budget"
                  type="number"
                  placeholder="Ví dụ: 30"
                  value={inputs.budget}
                  onChange={(e) => handleInputChange("budget", e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 rounded-xl text-sm transition-all outline-none font-mono"
                />
              </div>

              {/* Primary Challenge with quick select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Thách thức Marketing lớn nhất</label>
                <textarea
                  id="audit-challenge"
                  rows={3}
                  placeholder="Mô tả cụ thể thách thức của bạn..."
                  value={inputs.primaryChallenge}
                  onChange={(e) => handleInputChange("primaryChallenge", e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 rounded-xl text-sm transition-all outline-none resize-none leading-relaxed"
                  required
                />
                
                {/* Quick Select Challenges list */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Chọn mẫu nhanh:</span>
                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                    {challengesList.map((challenge, idx) => (
                      <button
                        key={idx}
                        id={`quick-challenge-${idx}`}
                        type="button"
                        onClick={() => handleChallengeSelect(challenge)}
                        className={`text-[10.5px] px-2.5 py-1.5 rounded-lg text-left border transition-all cursor-pointer ${
                          inputs.primaryChallenge === challenge
                            ? "bg-blue-50 text-blue-700 border-blue-200 font-medium"
                            : "bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100"
                        }`}
                      >
                        {challenge.slice(0, 48)}...
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preferred Channels */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Các kênh đang triển khai hoặc quan tâm</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {channelsList.map((channel, idx) => {
                    const isChecked = inputs.adsChannels.includes(channel);
                    return (
                      <label
                        key={idx}
                        className={`flex items-center space-x-2.5 p-2 rounded-xl border cursor-pointer select-none transition-colors ${
                          isChecked ? "bg-blue-50/50 border-blue-200 text-blue-900" : "bg-slate-50/50 border-slate-200 text-slate-600"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleCheckboxChange(channel)}
                          className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500/20 border-slate-300 accent-blue-600"
                        />
                        <span className="text-xs font-medium">{channel}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="audit-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full py-4 px-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-2xl font-semibold text-sm shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4.5 h-4.5 animate-spin" />
                    <span>Đang chẩn đoán hiệu quả...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-blue-200" />
                    <span>Chẩn Đoán Sức Khỏe AI (Miễn Phí)</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Report Results - Right 7 Cols */}
          <div className="lg:col-span-7 min-h-[500px] flex flex-col">
            {/* 1. Initial State Placeholder */}
            {!loading && !auditResult && !error && (
              <div className="flex-1 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 text-blue-500">
                  <FileText className="w-8 h-8 text-blue-600 animate-pulse" />
                </div>
                <div className="max-w-md space-y-2">
                  <h4 className="font-display font-bold text-lg text-slate-800">Báo Cáo Chiến Lược Chưa Được Khởi Tạo</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    Hãy điền đầy đủ thông tin doanh nghiệp của bạn ở biểu mẫu bên trái, nhấp nút <strong>"Chẩn Đoán Sức Khỏe AI"</strong> và nhận báo cáo kiểm thử chuyên sâu được cá nhân hóa hoàn toàn tự động.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 max-w-sm pt-4 w-full">
                  <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-[11px] font-semibold text-slate-600">Đề xuất kênh tối ưu</span>
                  </div>
                  <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-[11px] font-semibold text-slate-600">Kế hoạch 5 bước thực chiến</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Loading State */}
            {loading && (
              <div className="flex-1 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
                  <Brain className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="max-w-md space-y-3">
                  <h4 className="font-display font-bold text-lg text-slate-800 animate-pulse">Trí Tuệ Nhân Tạo Đang Phân Tích</h4>
                  {/* Rotating step message */}
                  <motion.p
                    key={loadingStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm text-blue-600 font-medium h-6"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.p>
                  <p className="text-xs text-slate-400">Thời gian xử lý trung bình từ 5-10 giây...</p>
                </div>
              </div>
            )}

            {/* 3. Error State */}
            {error && (
              <div className="flex-1 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center border border-red-100 text-red-500">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="max-w-md space-y-2">
                  <h4 className="font-display font-bold text-base text-slate-800">Không thể tạo báo cáo chẩn đoán</h4>
                  <p className="text-sm text-red-600 leading-relaxed font-light bg-red-50/50 p-3 rounded-xl border border-red-100/50">
                    {error}
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    Gợi ý: Hãy thiết lập key trong tab **Secrets** trong menu AI Studio hoặc kiểm tra lại thông tin.
                  </p>
                </div>
                <button
                  id="audit-retry-btn"
                  onClick={runAudit}
                  className="px-5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer inline-flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Thử lại</span>
                </button>
              </div>
            )}

            {/* 4. Display Report Results */}
            {auditResult && !loading && (
              <div
                id="audit-report-container"
                className="flex-1 bg-white border border-slate-200 shadow-lg rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Report Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Check className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-base text-slate-900 uppercase">Báo Cáo Kiểm Thử Chiến Dịch</h4>
                        <span className="text-[10px] text-slate-400 font-mono tracking-wider">CÁ NHÂN HÓA • THỰC CHIẾN</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 self-start sm:self-center">
                      <button
                        id="audit-re-diagnose-btn"
                        onClick={() => {
                          setAuditResult(null);
                        }}
                        className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Chẩn Đoán Lại</span>
                      </button>
                    </div>
                  </div>

                  {/* Rendered Markdown report */}
                  <div className="markdown-body select-text max-h-[500px] overflow-y-auto pr-1">
                    <Markdown>{auditResult}</Markdown>
                  </div>
                </div>

                {/* Report Footer Call To Action */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50/50 p-4 rounded-2xl border border-blue-500/10">
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block font-mono">Giải Pháp Toàn Diện:</span>
                    <p className="text-xs text-slate-600 mt-0.5">Chúng tôi hỗ trợ triển khai thực tế toàn bộ Kế hoạch hành động này.</p>
                  </div>
                  <button
                    id="audit-cta-callback"
                    onClick={() => {
                      const contactSection = document.getElementById("contact");
                      if (contactSection) {
                        contactSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer transition-colors"
                  >
                    Đăng Ký Tư Vấn Triển Khai
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
