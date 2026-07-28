import { motion } from "motion/react";
import {
  Users,
  Search,
  MessageSquare,
  Layout,
  Share2,
  TrendingUp,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { MarketingService } from "../types";

interface ServicesProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Services({ onScrollTo }: ServicesProps) {
  const services: MarketingService[] = [
    {
      id: "outsourced-marketing",
      title: "Phòng Marketing Thuê Ngoài Toàn Diện",
      iconName: "users",
      description:
        "Giải pháp thay thế hoàn hảo cho việc xây dựng đội ngũ in-house cồng kềnh. Chúng tôi quản lý từ hoạch định chiến lược, sáng tạo content, thiết kế đồ họa đến thực thi và tối ưu hóa quảng cáo đa kênh.",
      details: [
        "Hoạch định chiến lược Marketing tổng thể theo năm/quý",
        "Đội ngũ chuyên nghiệp phụ trách: Leader, Content Writer, Designer, Ad Optimizer",
        "Tiết kiệm đến 65% chi phí vận hành bộ máy in-house",
        "Báo cáo hiệu suất định kỳ minh bạch, cam kết KPI rõ ràng",
      ],
      metric: "ROI tối thiểu 3.2x",
      badge: "Phổ Biến Nhất",
    },
    {
      id: "google-seo",
      title: "Quảng Cáo Google Ads & SEO Tổng Thể",
      iconName: "search",
      description:
        "Tiếp cận khách hàng chủ động khi họ đang tìm kiếm giải pháp. Chúng tôi tối ưu hóa điểm chất lượng trang đích (Quality Score) để hạ thấp tối đa chi phí mỗi click (CPC).",
      details: [
        "Quảng cáo Google Search, Shopping, GDN, Youtube Ads",
        "SEO tổng thể bền vững phủ hàng ngàn từ khóa ngành",
        "Tập trung từ khóa mua sắm (Transaction Keywords) tỷ lệ chuyển đổi cao",
        "Liên tục A/B Testing mẫu quảng cáo để tăng tỷ lệ click (CTR)",
      ],
      metric: "Giảm 35% chi phí CPC",
    },
    {
      id: "social-ads",
      title: "Quảng Cáo Đa Kênh Facebook, TikTok & Reels",
      iconName: "share2",
      description:
        "Tạo phễu thu hút khách hàng tiềm năng qua các nền tảng mạng xã hội lớn. Xây dựng chiến dịch sáng tạo thông điệp, video ngắn cuốn hút và nhắm mục tiêu chính xác.",
      details: [
        "Thiết lập tệp đối tượng tùy chỉnh (Custom) & tương tự (Lookalike)",
        "Sáng tạo kịch bản và sản xuất video ngắn TikTok, Reels xu hướng",
        "Tối ưu chi phí trên mỗi Lead chất lượng (CPL)",
        "Chiến dịch Retargeting (bám đuổi) thông minh khép kín",
      ],
      metric: "Tăng 2.5x tỷ lệ tương tác",
    },
    {
      id: "cro-web",
      title: "Thiết Kế Website & Landing Page Tối Ưu CRO",
      iconName: "layout",
      description:
        "Trang đích chính là phễu lọc chuyển đổi. Chúng tôi thiết kế website, landing page chuẩn UI/UX, tối ưu hóa tốc độ tải trang cực nhanh và các nút kêu gọi hành động (CTA) kích thích mua hàng.",
      details: [
        "Giao diện chuẩn UI/UX sang trọng, chuyên nghiệp, tương thích 100% mobile",
        "Tối ưu hóa tốc độ tải trang dưới 1.5 giây",
        "Xây dựng bố cục phễu thu thập thông tin khách hàng (Lead Capture)",
        "Tích hợp các công cụ tracking chuyển đổi chuyên sâu (Pixel, GA4, GTM)",
      ],
      metric: "Tăng 45% tỷ lệ chuyển đổi (CRO)",
      badge: "Đặc Biệt",
    },
    {
      id: "content-branding",
      title: "Quản Trị Fanpage & Sáng Tạo Content Marketing",
      iconName: "message",
      description:
        "Xây dựng giá trị cốt lõi bền vững từ nội dung chạm tới cảm xúc người dùng. Chăm sóc kênh mạng xã hội chuyên nghiệp giúp nâng tầm uy tín thương hiệu.",
      details: [
        "Lên kế hoạch nội dung tuần/tháng sáng tạo, không trùng lặp",
        "Thiết kế hình ảnh, banner thương hiệu đẳng cấp, đồng nhất nhận diện",
        "Phát triển các dạng nội dung giải quyết trực tiếp nỗi đau khách hàng",
        "Chăm sóc và tương tác khách hàng tự nhiên, tăng độ tin cậy",
      ],
      metric: "+150% tăng trưởng organic traffic",
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case "users":
        return <Users className="w-6 h-6 text-blue-600" />;
      case "search":
        return <Search className="w-6 h-6 text-blue-600" />;
      case "share2":
        return <Share2 className="w-6 h-6 text-blue-600" />;
      case "layout":
        return <Layout className="w-6 h-6 text-blue-600" />;
      case "message":
        return <MessageSquare className="w-6 h-6 text-blue-600" />;
      default:
        return <TrendingUp className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-300/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Dịch Vụ Mũi Nhọn Của Chúng Tôi
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Giải Pháp Tiếp Thị Số Tối Ưu Hóa Hiệu Suất
          </h2>
          <p className="text-base text-slate-600 font-light">
            Chúng tôi không chỉ triển khai quảng cáo đơn thuần. DG Marketing tập trung cải thiện từng mắt xích trong hành trình mua hàng của khách hàng để tối đa hóa doanh số của bạn.
          </p>
        </div>

        {/* Bento Grid Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Hero Service Box - Span 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 glass-card rounded-3xl p-8 shadow-sm border border-slate-200/80 relative overflow-hidden flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/10 to-indigo-500/0 rounded-full blur-2xl" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm">
                  {getIcon(services[0].iconName)}
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-600 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                  {services[0].badge}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                {services[0].title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {services[0].description}
              </p>

              {/* Action checklist with bullets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {services[0].details.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <CheckCircle className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">KPI Cam kết:</span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700 font-mono border border-emerald-100">
                  {services[0].metric}
                </span>
              </div>
              <button
                id="service-cta-outsourced"
                onClick={() => onScrollTo("contact")}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-5 py-3 rounded-xl transition-colors cursor-pointer"
              >
                <span>Nhận Tư Vấn Gói Toàn Diện</span>
              </button>
            </div>
          </motion.div>

          {/* Regular Bento Box - SEO & Quality */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-8 shadow-sm border border-slate-200/80 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm mb-6">
                {getIcon(services[1].iconName)}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                {services[1].title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-6">
                {services[1].description}
              </p>
              <div className="space-y-3 mb-6">
                {services[1].details.slice(0, 3).map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 font-mono bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                {services[1].metric}
              </span>
            </div>
          </motion.div>

          {/* Social Ads */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-8 shadow-sm border border-slate-200/80 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm mb-6">
                {getIcon(services[2].iconName)}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                {services[2].title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-6">
                {services[2].description}
              </p>
              <div className="space-y-3 mb-6">
                {services[2].details.slice(0, 3).map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 font-mono bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                {services[2].metric}
              </span>
            </div>
          </motion.div>

          {/* CRO Web */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-8 shadow-sm border border-slate-200/80 relative overflow-hidden flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-xl" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm">
                  {getIcon(services[3].iconName)}
                </div>
                {services[3].badge && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-[9px] font-bold text-amber-700 uppercase tracking-wider border border-amber-500/20">
                    {services[3].badge}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                {services[3].title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-6">
                {services[3].description}
              </p>
              <div className="space-y-3 mb-6">
                {services[3].details.slice(0, 3).map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 font-mono bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                {services[3].metric}
              </span>
            </div>
          </motion.div>

          {/* Content & Social Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 shadow-sm border border-slate-200/80 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm mb-6">
                {getIcon(services[4].iconName)}
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                {services[4].title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-6">
                {services[4].description}
              </p>
              <div className="space-y-3 mb-6">
                {services[4].details.slice(0, 3).map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-700 font-mono bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                {services[4].metric}
              </span>
            </div>
          </motion.div>

        </div>

        {/* Dynamic bottom message */}
        <div className="mt-16 text-center bg-blue-600/5 rounded-2xl p-6 border border-blue-500/10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <span className="text-xs font-semibold text-blue-600 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Bạn không biết chiến dịch của mình đang gặp điểm nghẽn ở đâu?
            </span>
            <p className="text-slate-600 text-sm mt-1">Sử dụng ngay công cụ chẩn đoán AI của chúng tôi để nhận báo cáo kiểm thử hoàn toàn miễn phí.</p>
          </div>
          <button
            id="services-bottom-cta"
            onClick={() => onScrollTo("ai-audit")}
            className="w-full sm:w-auto px-5 py-3 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
          >
            Chẩn Đoán Với AI Ngay
          </button>
        </div>

      </div>
    </section>
  );
}
