import { Target, ArrowUp, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-12">
          
          {/* Logo & Intro - Span 4 */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={scrollToTop}>
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Target className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-white">
                DG <span className="text-blue-500">MARKETING</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-sm">
              Đơn vị tiên phong tại Việt Nam cung cấp giải pháp Phòng Marketing Thuê Ngoài trọn gói cam kết chỉ số KPI chuyển đổi, thiết lập hệ thống đo lường dữ liệu chuẩn xác và tối ưu hóa tối đa tỷ lệ doanh thu (ROI).
            </p>

            <div className="flex items-center space-x-2.5 text-xs text-blue-400 font-semibold bg-blue-950/40 w-fit px-3.5 py-1.5 rounded-xl border border-blue-800/30">
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <span>Đối tác tin cậy của 150+ SMEs Việt</span>
            </div>
          </div>

          {/* Quick Links - Span 3 */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Đường dẫn nhanh</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  id="footer-link-services"
                  onClick={() => onScrollTo("services")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Dịch Vụ Mũi Nhọn
                </button>
              </li>
              <li>
                <button
                  id="footer-link-roi"
                  onClick={() => onScrollTo("roi-calculator")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Công Cụ Dự Toán ROI
                </button>
              </li>
              <li>
                <button
                  id="footer-link-audit"
                  onClick={() => onScrollTo("ai-audit")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Chẩn Đoán Chiến Dịch AI
                </button>
              </li>
              <li>
                <button
                  id="footer-link-process"
                  onClick={() => onScrollTo("process")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Quy Trình 5 Bước
                </button>
              </li>
              <li>
                <button
                  id="footer-link-testimonials"
                  onClick={() => onScrollTo("testimonials")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Đánh Giá Khách Hàng
                </button>
              </li>
            </ul>
          </div>

          {/* Working Hours & Contact - Span 4 */}
          <div className="md:col-span-4 space-y-4 text-xs sm:text-sm">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Liên hệ hợp tác</h4>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-wider">Hotline Tư Vấn:</span>
                  <a href="tel:0982635870" className="text-white hover:text-blue-400 font-bold font-mono">0982.635.870</a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-wider">Email liên hệ:</span>
                  <a href="mailto:contact@dgmarketing.vn" className="text-white hover:text-blue-400">contact@dgmarketing.vn</a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-wider">Giờ làm việc:</span>
                  <span className="text-slate-300">Thứ 2 — Thứ 7: 08:30 – 18:00</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span>© {new Date().getFullYear()} DG Marketing Việt Nam. Bảo lưu mọi quyền.</span>
            <span className="block sm:inline sm:ml-4 text-[10px] text-slate-500 block sm:inline">Phát triển cho đối tác tối ưu hóa marketing.</span>
          </div>

          {/* Back to top button */}
          <button
            id="footer-back-to-top"
            onClick={scrollToTop}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer flex items-center space-x-1 shadow-inner border border-slate-700/50"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="font-semibold text-[10px]">Lên đầu trang</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
