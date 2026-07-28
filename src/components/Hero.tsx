import { motion } from "motion/react";
import { ArrowRight, Brain, Calculator, ShieldCheck, Zap, Sparkles, TrendingUp, Users, Target } from "lucide-react";

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-slate-50"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
        {/* Fine grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content - Left Side */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide border border-blue-100/50 self-center lg:self-start"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin-slow" />
              <span>GIẢI PHÁP MARKETING HIỆU SUẤT CAO CHO SMEs</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight"
            >
              Phòng Marketing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Thuê Ngoài Thực Chiến
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Đập tan nỗi lo lãng phí ngân sách quảng cáo. <strong>DG Marketing</strong> cung cấp hệ thống vận hành hoàn chỉnh: Thiết lập đo lường chuẩn xác, tối ưu hóa điểm chuyển đổi (CRO), và phân bổ ngân sách tối ưu giúp tối đa hóa chỉ số ROI thực tế.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                id="hero-cta-audit"
                onClick={() => onScrollTo("ai-audit")}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-2xl transition-all shadow-md shadow-blue-500/15 hover:shadow-blue-500/25 cursor-pointer hover:-translate-y-0.5 group"
              >
                <Brain className="w-4 h-4 text-blue-200" />
                <span>Audit Chiến Dịch AI Miễn Phí</span>
                <ArrowRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-cta-roi"
                onClick={() => onScrollTo("roi-calculator")}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 hover:text-slate-900 rounded-2xl border border-slate-200 transition-all cursor-pointer shadow-sm"
              >
                <Calculator className="w-4 h-4 text-slate-400" />
                <span>Tính Thử ROI Quảng Cáo</span>
              </button>
            </motion.div>

            {/* Core Commitments */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 text-left max-w-lg sm:max-w-none mx-auto lg:mx-0"
            >
              <div className="flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Cam kết KPI thật</h4>
                  <p className="text-xs text-slate-500">Chỉ số chuyển đổi & C3S rõ ràng</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <Zap className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Tối ưu chi phí</h4>
                  <p className="text-xs text-slate-500">Tiết kiệm 65% so với xây dựng in-house</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <TrendingUp className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Công nghệ AI</h4>
                  <p className="text-xs text-slate-500">Dùng AI tối ưu phân khúc & thông điệp</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Graphics - Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Interactive Dashboard Preview Card */}
            <div
              id="hero-dashboard-preview"
              className="dark-glass-card rounded-3xl p-6 shadow-2xl relative overflow-hidden text-slate-200 border-slate-700/50 max-w-md mx-auto"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs font-mono text-slate-500 ml-2">dg_performance_live_v2.0</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-[10px] font-mono text-emerald-400 font-bold tracking-wide">
                  ● ACTIVE
                </span>
              </div>

              {/* Main KPI Figures */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block mb-1">Doanh Số Tháng</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-lg font-bold text-white font-mono">1.82B</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">+34.2%</span>
                  </div>
                </div>
                <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block mb-1">Chỉ số ROAS</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-lg font-bold text-white font-mono">4.8x</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">+18.5%</span>
                  </div>
                </div>
              </div>

              {/* Graphical representation */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                    Hiệu suất Chuyển đổi (CVR)
                  </span>
                  <span className="font-mono text-blue-400 font-bold">4.21%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "78%" }} />
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    Chi phí mỗi Lead (CPL)
                  </span>
                  <span className="font-mono text-emerald-400 font-bold">85,000đ</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "38%" }} />
                </div>
              </div>

              {/* Conversion Funnel graphic */}
              <div className="bg-slate-900/30 p-3.5 rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-2">Phễu Chuyển Đổi Thực Tế</span>
                <div className="space-y-1.5 text-[11px] font-mono">
                  <div className="flex items-center">
                    <span className="w-16 text-slate-400">Traffic:</span>
                    <div className="flex-1 bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded text-right font-bold border border-blue-500/20" style={{ maxWidth: "100%" }}>154,200</div>
                  </div>
                  <div className="flex items-center">
                    <span className="w-16 text-slate-400">Leads:</span>
                    <div className="flex-1 bg-indigo-500/15 text-indigo-300 px-2 py-0.5 rounded text-right font-bold border border-indigo-500/20" style={{ maxWidth: "60%" }}>6,490</div>
                  </div>
                  <div className="flex items-center">
                    <span className="w-16 text-slate-400">Sales:</span>
                    <div className="flex-1 bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded text-right font-bold border border-emerald-500/20" style={{ maxWidth: "35%" }}>1,210</div>
                  </div>
                </div>
              </div>

              {/* Floating success popup */}
              <div className="absolute -bottom-2 -right-2 bg-emerald-900/90 text-emerald-300 px-3 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 border border-emerald-500/40 shadow-xl">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target ROI Đã Đạt: 350%</span>
              </div>
            </div>

            {/* Backdrop decoration elements */}
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 shadow-md">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-3 rounded-2xl border border-slate-200 shadow-lg flex items-center space-x-2 text-xs font-bold text-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Đang tư vấn cho 14 doanh nghiệp</span>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
