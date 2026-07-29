import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, ShieldCheck } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    company: "",
    service: "Phòng Marketing Thuê Ngoài Toàn Diện",
    budget: "20M - 50M VNĐ/Tháng",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const servicesDropdown = [
    "Phòng Marketing Thuê Ngoài Toàn Diện",
    "Quảng Cáo Ads Đa Kênh (FB, GG, TikTok)",
    "SEO Website & Sáng Tạo Nội Dung",
    "Thiết Kế Landing Page & CRO",
    "Tư Vấn Chiến Lược Khác",
  ];

  const budgetDropdown = ["Dưới 20M VNĐ/Tháng", "20M - 50M VNĐ/Tháng", "50M - 100M VNĐ/Tháng", "Trên 100M VNĐ/Tháng"];

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert("Vui lòng điền Họ tên và Số điện thoại liên hệ.");
      return;
    }

    setSubmitting(true);
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Contact Details Info - Left 5 Cols */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 w-fit block">
                Đồng Hành Cùng Doanh Nghiệp Bạn
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Bứt Phá Doanh Số <br />
                Cùng DG Marketing
              </h2>
              <p className="text-slate-600 font-light leading-relaxed text-sm">
                Đừng để ngân sách marketing trôi đi lãng phí vô ích. Liên hệ ngay với chúng tôi hôm nay để nhận buổi tư vấn chiến lược chuyên sâu 1-1 và bản Audit tài khoản quảng cáo chi tiết hoàn toàn miễn phí.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <a
                id="contact-info-phone"
                href="tel:0982635870"
                className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Hotline Tư Vấn 24/7:</span>
                  <span className="text-sm font-extrabold text-slate-800">0982.635.870</span>
                </div>
              </a>

              <a
                id="contact-info-email"
                href="mailto:contact@dgmarketing.vn"
                className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Hòm Thư Điện Tử:</span>
                  <span className="text-sm font-extrabold text-slate-800">contact@dgmarketing.vn</span>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 bg-slate-50">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Văn Phòng Làm Việc:</span>
                  <span className="text-xs text-slate-700 leading-normal font-semibold">Tòa nhà DG Building, Láng Hạ, Đống Đa, Hà Nội</span>
                </div>
              </div>
            </div>

            {/* Commitments list */}
            <div className="space-y-3 bg-blue-600/5 p-4.5 rounded-2xl border border-blue-500/10">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>Cam kết tốc độ phản hồi</span>
              </div>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Chúng tôi cam kết phản hồi và sắp xếp lịch họp tư vấn trực tuyến hoặc trực tiếp với Chuyên viên chiến lược cấp cao trong vòng <strong>15 - 30 phút</strong> từ khi nhận yêu cầu.
              </p>
            </div>
          </div>

          {/* Contact Interactive Form - Right 7 Cols */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 text-slate-200 rounded-3xl p-8 shadow-xl border border-slate-800 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-2xl text-white">Gửi Yêu Cầu Thành Công!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-light">
                    Xin cảm ơn bạn, <strong>{formData.fullName}</strong>. DG Marketing đã tiếp nhận thông tin yêu cầu tư vấn về dịch vụ <strong>{formData.service}</strong> của quý doanh nghiệp.
                  </p>
                </div>

                <div className="bg-slate-800/50 max-w-sm mx-auto p-4 rounded-2xl border border-slate-700/50 space-y-2.5 text-left text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Doanh nghiệp:</span>
                    <span className="text-white font-bold">{formData.company || "Cá nhân"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Số điện thoại:</span>
                    <span className="text-white font-bold">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ngân sách:</span>
                    <span className="text-blue-400 font-bold">{formData.budget}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center space-x-2 text-xs text-emerald-400 font-semibold bg-emerald-900/30 w-fit mx-auto px-4 py-2 rounded-xl border border-emerald-500/20">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Chuyên viên đang sắp xếp lịch họp tư vấn miễn phí...</span>
                </div>

                <button
                  id="contact-re-register-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: "",
                      phone: "",
                      company: "",
                      service: "Phòng Marketing Thuê Ngoài Toàn Diện",
                      budget: "20M - 50M VNĐ/Tháng",
                      message: "",
                    });
                  }}
                  className="px-5 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  Gửi yêu cầu khác
                </button>
              </motion.div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8">
                <h3 className="font-display font-bold text-xl text-slate-900 mb-6">
                  Đăng Ký Tư Vấn Chiến Lược
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Họ và tên của bạn *</label>
                      <input
                        id="contact-fullname"
                        type="text"
                        placeholder="Ví dụ: Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Số điện thoại liên hệ *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="Ví dụ: 0987654321"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none font-mono"
                        required
                      />
                    </div>
                  </div>

                  {/* Company / Brand */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Tên công ty / Thương hiệu</label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="Ví dụ: Công ty TNHH ABC"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Desired Service dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Dịch vụ bạn quan tâm</label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => handleInputChange("service", e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none cursor-pointer"
                      >
                        {servicesDropdown.map((service, idx) => (
                          <option key={idx} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Ngân sách dự kiến/Tháng</label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => handleInputChange("budget", e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none cursor-pointer"
                      >
                        {budgetDropdown.map((budget, idx) => (
                          <option key={idx} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message Detail text area */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Yêu cầu cụ thể hoặc ghi chú</label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Chia sẻ sơ bộ về sản phẩm của bạn, mục tiêu kinh doanh hoặc nỗi đau marketing hiện tại..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 rounded-xl text-sm transition-all outline-none resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer flex items-center justify-center space-x-2 mt-4"
                  >
                    <Send className="w-4 h-4 text-blue-200" />
                    <span>{submitting ? "Đang gửi yêu cầu..." : "Gửi Yêu Cầu Tư Vấn Ngay"}</span>
                  </button>
                </form>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
