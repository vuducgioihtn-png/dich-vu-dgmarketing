import { useState } from "react";
import { motion } from "motion/react";
import { Search, LayoutDashboard, Target, ActivitySquare, TrendingUp, ChevronRight, Check } from "lucide-react";

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      title: "Khảo Sát & Nghiên Cứu Sâu (Audit)",
      icon: Search,
      shortDesc: "Đo lường sức khỏe kênh hiện tại và phân tích đối thủ cạnh tranh.",
      fullDesc:
        "Trước khi chi một đồng quảng cáo, DG Marketing nghiên cứu kỹ lưỡng tệp khách hàng tiềm năng, hành vi tìm kiếm của họ, đồng thời phân tích chi tiết các chiến dịch mẫu, thông điệp truyền thông của đối thủ mạnh nhất trong ngành để định vị ưu thế cạnh tranh của bạn.",
      deliverables: [
        "Báo cáo phân tích đối thủ cạnh tranh chính trong ngành",
        "Danh sách từ khóa chuyển đổi (Transaction Keywords) tối ưu nhất",
        "Đánh giá điểm nghẽn kỹ thuật và nội dung trên Website/Landing Page hiện tại",
      ],
      wasteMitigated: "Hạn chế tối đa việc chạy sai đối tượng, lãng phí ngân sách thử nghiệm mù quáng.",
    },
    {
      step: "02",
      title: "Tối Ưu Điểm Chuyển Đổi (CRO)",
      icon: LayoutDashboard,
      shortDesc: "Tái thiết kế phễu thuyết phục và tăng tốc độ trang đích.",
      fullDesc:
        "Quảng cáo chỉ mang khách tới cửa hàng, trang đích (Website/Landing Page) mới là nơi chốt đơn. Chúng tôi tối ưu hóa cấu trúc UX/UI, viết lại nội dung thuyết phục (Copywriting), tăng tốc độ tải trang cực đỉnh và đặt các điểm kêu gọi hành động (CTA) kích thích tương tác.",
      deliverables: [
        "Thiết kế Landing Page chuẩn CRO, tối ưu tỷ lệ điền form/mua hàng",
        "Tối ưu tốc độ tải trang di động dưới 1.5s",
        "Xây dựng kịch bản nội dung thuyết phục, giải quyết nỗi sợ hãi của khách hàng",
      ],
      wasteMitigated: "Tránh lãng phí click chuột (Click-and-Bounce) do web load chậm hoặc nội dung sáo rỗng.",
    },
    {
      step: "03",
      title: "Cài Đặt Hệ Thống Đo Lường Chuẩn",
      icon: Target,
      shortDesc: "Cài đặt đo lường chính xác nguồn gốc từng đơn hàng.",
      fullDesc:
        "Vận hành marketing dựa trên dữ liệu thật, không cảm tính. Chúng tôi tích hợp hệ thống tracking chuyển đổi chuyên sâu gồm Google Analytics (GA4), Facebook Pixel, TikTok Pixel và Google Tag Manager để theo dõi chính xác từng lượt nhấp, lượt điền form hoặc đơn hàng phát sinh từ chiến dịch nào.",
      deliverables: [
        "Tích hợp và phân quyền tài khoản đo lường (GA4, GTM, Pixel, API Chuyển đổi)",
        "Thiết lập mục tiêu đo lường chuẩn xác (Leads, Purchase, Call, Zalo Chat)",
        "Bảng báo cáo Real-time kết quả hàng ngày (Dashboards trực quan)",
      ],
      wasteMitigated: "Loại bỏ hoàn toàn mù mờ thông tin, biết rõ kênh nào sinh lời, kênh nào lãng phí ngân sách.",
    },
    {
      step: "04",
      title: "Vận Hành Quảng Cáo Phễu Đa Kênh",
      icon: ActivitySquare,
      shortDesc: "Phối hợp kéo phễu mạng xã hội và hứng phễu tìm kiếm.",
      fullDesc:
        "Chúng tôi vận hành chiến dịch kết hợp đa nền tảng: Sử dụng Facebook & TikTok Ads sáng tạo (Content, Video ngắn viral) để khơi gợi nhu cầu (Kéo phễu); đồng thời cài đặt Google Search & Shopping Ads hứng trọn nhu cầu chủ động (Hứng phễu). Tích hợp phễu bám đuổi (Retargeting) liên tục.",
      deliverables: [
        "Vận hành quảng cáo chuyên sâu: Google, Facebook, TikTok",
        "Sản xuất kịch bản và dựng video ngắn Reels/TikTok thực chiến hàng tuần",
        "Liên tục mở rộng phễu đối tượng tùy chỉnh (Custom Audiences)",
      ],
      wasteMitigated: "Khắc phục tình trạng chạy đơn kênh bị bão hòa, bám đuổi khách hàng bền bỉ nâng cao tỷ lệ chốt đơn.",
    },
    {
      step: "05",
      title: "A/B Testing & Tối Ưu Tăng Trưởng",
      icon: TrendingUp,
      shortDesc: "Kiểm thử mẫu mã liên tục, nâng cao ROI an toàn.",
      fullDesc:
        "Tối ưu hóa là quá trình không ngừng nghỉ. DG Marketing liên tục kiểm thử (A/B Testing) các mẫu content khác nhau, thay đổi vị trí kêu gọi hành động, thử nghiệm tệp đối tượng mới, tối ưu hóa giá thầu để ép chi phí chuyển đổi (CPA) xuống thấp nhất, từ đó nhân rộng quy mô (Scale-up) an toàn.",
      deliverables: [
        "Tối ưu hóa điểm chất lượng quảng cáo định kỳ",
        "A/B Testing tiêu đề, hình ảnh và kịch bản video sáng tạo",
        "Đề xuất kế hoạch phân bổ ngân sách tăng trưởng doanh thu vượt bậc",
      ],
      wasteMitigated: "Ngăn ngừa hiện tượng bão hòa quảng cáo (Ad fatigue), đảm bảo chi phí chuyển đổi ổn định khi tăng ngân sách.",
    },
  ];

  const activeStepDetails = steps[activeStep];

  return (
    <section id="process" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-300/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Quy Trình Vận Hành Chuyên Nghiệp
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Quy Trình 5 Bước Tối Ưu Hiệu Suất Tối Đa
          </h2>
          <p className="text-base text-slate-600 font-light">
            Chúng tôi áp dụng phương pháp luận khoa học, đo lường khắt khe qua 5 bước nghiêm ngặt để đảm bảo từng đồng ngân sách marketing của bạn đều sinh ra giá trị thực tế.
          </p>
        </div>

        {/* Dynamic Stepper Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Timeline Buttons Column - Left 5 Cols */}
          <div className="lg:col-span-5 flex flex-col space-y-4 justify-center">
            {steps.map((s, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  id={`process-step-btn-${idx}`}
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center text-left p-4.5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? "bg-white border-blue-500 shadow-md translate-x-1.5"
                      : "bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-100/50"
                  }`}
                >
                  {/* Step bubble */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 mr-4 transition-all ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {s.step}
                  </div>

                  <div className="flex-1 pr-2">
                    <h4
                      className={`text-sm font-bold tracking-tight transition-colors ${
                        isActive ? "text-slate-900 font-extrabold" : "text-slate-700 font-semibold"
                      }`}
                    >
                      {s.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{s.shortDesc}</p>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform shrink-0 ${
                      isActive ? "text-blue-600 translate-x-1" : "text-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Details Content Box - Right 7 Cols */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex-1 bg-white border border-slate-200 shadow-lg rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center space-x-4 border-b border-slate-100 pb-5 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-sm">
                    <activeStepDetails.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-widest">BƯỚC VẬN HÀNH {activeStepDetails.step}</span>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">{activeStepDetails.title}</h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-light">
                  {activeStepDetails.fullDesc}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-4 mb-6">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">HẠNG MỤC BÀN GIAO & CAM KẾT:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeStepDetails.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-600" />
                        </div>
                        <span className="text-xs text-slate-700 leading-normal font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Waste Avoided Warning box */}
              <div className="bg-amber-50/50 border border-amber-500/10 p-4.5 rounded-2xl">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block font-mono">ĐIỂM NGHẼN ĐƯỢC GIẢI QUYẾT:</span>
                <p className="text-xs text-amber-800 font-medium mt-1 leading-relaxed">{activeStepDetails.wasteMitigated}</p>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
