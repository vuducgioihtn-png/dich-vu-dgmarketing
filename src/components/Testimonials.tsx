import { useState } from "react";
import { motion } from "motion/react";
import { Star, Quote, ChevronDown, ChevronUp, CheckCircle2, Award } from "lucide-react";
import { Testimonial, FAQItem } from "../types";

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: "test-1",
      name: "Anh Hoàng Hải",
      role: "CEO & Founder",
      company: "Đồ Da Cao Cấp Lavita",
      content:
        "Trước đây Lavita tự chạy Ads, chi phí mỗi đơn hàng lên tới 180Kđ, hầu như không có lời. Khi bàn giao cho DG Marketing vận hành trọn gói, các bạn đã làm lại toàn bộ Landing Page và tối ưu tệp Custom Audiences. Kết quả chi phí đơn giảm còn 75Kđ, doanh thu tháng tăng trưởng vượt 2.5 lần sau chỉ 3 tháng.",
      rating: 5,
      growthMetric: "+250% Doanh Thu",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
    {
      id: "test-2",
      name: "Chị Minh Thư",
      role: "Giám Đốc Vận Hành",
      company: "Hệ Thống Thẩm Mỹ Viện Aura",
      content:
        "Cái hay của DG Marketing là hệ thống đo lường cực kỳ chuẩn xác. Chúng tôi biết rõ lead đổ về từ bài viết nào, video ngắn nào và chi phí thực tế trên mỗi khách đến spa là bao nhiêu. Không còn hiện tượng lãng phí ngân sách như lúc trước, đội ngũ hỗ trợ nhiệt tình 24/7.",
      rating: 5,
      growthMetric: "-40% Chi phí Lead",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      id: "test-3",
      name: "Anh Quốc Bảo",
      role: "Trưởng phòng Kinh doanh",
      company: "Bất Động Sản An Gia",
      content:
        "Chạy Ads bất động sản cực kỳ khó cạnh tranh, thế nhưng giải pháp phễu đo lường và kịch bản video ngắn TikTok của DG Marketing đã đem lại hiệu quả bất ngờ. Lượng khách gọi điện trực tiếp tăng đột biến, tỷ lệ chốt cọc cải thiện rõ rệt nhờ tệp khách hàng chất lượng.",
      rating: 5,
      growthMetric: "3.5x ROI Đạt Được",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: "Phòng Marketing thuê ngoài gồm những nhân sự nào?",
      answer:
        "Khi hợp tác với DG Marketing, bạn sẽ được bàn giao một đội ngũ hoàn chỉnh vận hành chiến dịch gồm: 1 Giám sát Chiến lược (Account Manager), 1 Chuyên viên Tối ưu quảng cáo Ads (Media Buyer), 1 Sáng tạo nội dung (Content Writer), và 1 Thiết kế đồ họa (Designer). Tất cả đều có chuyên môn sâu, hoạt động ăn khớp thay vì bạn phải tuyển dụng và quản lý từng cá nhân riêng lẻ.",
    },
    {
      question: "Chúng tôi có được cam kết doanh số hay chỉ số nào không?",
      answer:
        "Có. DG Marketing luôn cam kết KPI minh bạch trước khi ký hợp đồng. Tùy thuộc vào sản phẩm và giai đoạn, chúng tôi cam kết các chỉ số đo lường hiệu quả cốt lõi (C3S) như: Số lượng truy cập (Traffic), số lượng khách liên hệ/điền form chất lượng (Leads/CPL) và chi phí giới hạn tối đa trên mỗi chuyển đổi, nhằm mục đích bảo toàn hiệu số ROI tốt nhất cho doanh nghiệp.",
    },
    {
      question: "Ngân sách nhỏ dưới 20 triệu/tháng có hợp tác được không?",
      answer:
        "Chúng tôi có các gói giải pháp linh hoạt được thiết kế tối ưu riêng cho hộ kinh doanh cá thể hoặc doanh nghiệp siêu nhỏ (SMEs) mới khởi nghiệp. Đội ngũ DG Marketing sẽ tư vấn phân bổ ngân sách tập trung vào 1-2 kênh hiệu quả nhất (ví dụ: tối ưu SEO từ khóa ngách hoặc chạy quảng cáo Facebook phễu hẹp) để sinh đơn ngay lập tức trước khi mở rộng quy mô.",
    },
    {
      question: "DG Marketing có hỗ trợ làm hình ảnh và quay video ngắn không?",
      answer:
        "Hoàn toàn có. Trong dịch vụ Phòng Marketing Thuê Ngoài, chúng tôi phụ trách 100% khâu thiết kế banner quảng cáo, chăm sóc giao diện Fanpage và sản xuất kịch bản, dựng video ngắn (Reels, TikTok, Shorts) thực chiến. Bạn chỉ cần cung cấp tư liệu sản phẩm gốc, đội ngũ sáng tạo của chúng tôi sẽ biến chúng thành các thông điệp bán hàng thu hút nhất.",
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-300/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 w-fit mx-auto flex items-center gap-1.5">
            <Award className="w-4 h-4 text-blue-600" /> Uy Tín Kiểm Chứng
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Thành Công Thực Tế Từ Khách Hàng Đồng Hành
          </h2>
          <p className="text-base text-slate-600 font-light">
            Sự phát triển doanh số vượt bậc của khách hàng chính là thước đo năng lực chuẩn xác nhất của DG Marketing. Xem các doanh nghiệp SMEs nói gì về chúng tôi.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-slate-200/80 rounded-3xl p-6.5 shadow-sm relative flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Quote icon watermark */}
              <div className="absolute top-6 right-6 text-slate-100">
                <Quote className="w-10 h-10 text-blue-50" />
              </div>

              <div>
                {/* Stars and Growth Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex space-x-0.5">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[10px] font-bold text-emerald-700 font-mono border border-emerald-100">
                    {test.growthMetric}
                  </span>
                </div>

                {/* Content */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-light italic">
                  "{test.content}"
                </p>
              </div>

              {/* User Bio */}
              <div className="border-t border-slate-100 pt-4 flex items-center space-x-3.5">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{test.name}</h4>
                  <p className="text-[10px] text-slate-500">{test.role} — <span className="font-semibold text-slate-600">{test.company}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Credentials / Metrics Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-24">
          <div className="space-y-1">
            <span className="block font-display font-black text-3xl sm:text-4xl text-blue-400 font-mono">150+</span>
            <span className="block text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider">Doanh nghiệp đồng hành</span>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <span className="block font-display font-black text-3xl sm:text-4xl text-emerald-400 font-mono">3.5x</span>
            <span className="block text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider">ROI chiến dịch trung bình</span>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <span className="block font-display font-black text-3xl sm:text-4xl text-indigo-400 font-mono">15M+</span>
            <span className="block text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider">Khách hàng tiếp cận</span>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <span className="block font-display font-black text-3xl sm:text-4xl text-amber-400 font-mono">24/7</span>
            <span className="block text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider">Đồng hành & Báo cáo</span>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="max-w-4xl mx-auto space-y-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="text-center md:text-left space-y-2 border-b border-slate-100 pb-5">
            <h3 className="font-display font-extrabold text-xl text-slate-900">Giải Đáp Thắc Mắc Thường Gặp (FAQs)</h3>
            <p className="text-xs text-slate-500">Mọi thông tin bạn cần hiểu rõ về quy trình hợp tác và bàn giao KPI</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <button
                    id={`faq-toggle-btn-${idx}`}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left py-2 focus:outline-none cursor-pointer group"
                  >
                    <span className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                    )}
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.2 }}
                      className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed pt-2 pl-1"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
