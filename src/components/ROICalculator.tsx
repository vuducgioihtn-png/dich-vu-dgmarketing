import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { BarChart3, TrendingUp, Lightbulb, PieChart } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
import { ROIInput, ROIResult } from "../types";

export default function ROICalculator() {
  const [inputs, setInputs] = useState<ROIInput>({
    monthlyBudget: 30, // in Millions VND
    avgCPC: 3500, // in VND
    conversionRate: 2.0, // in %
    avgOrderValue: 600000, // in VND
  });

  const [results, setResults] = useState<ROIResult>({
    expectedClicks: 0,
    expectedLeads: 0,
    expectedSales: 0,
    expectedRevenue: 0,
    netProfit: 0,
    expectedROI: 0,
  });

  // Calculate standard marketing results
  useEffect(() => {
    const budgetInVND = inputs.monthlyBudget * 1000000;
    const clicks = Math.round(budgetInVND / inputs.avgCPC);
    const leads = Math.round((clicks * inputs.conversionRate) / 100);
    // Assume a highly realistic lead-to-sale close rate of 25% for digital leads
    const closeRate = 0.25;
    const sales = Math.round(leads * closeRate);
    const revenue = sales * inputs.avgOrderValue;
    const profit = revenue - budgetInVND;
    const roi = budgetInVND > 0 ? (profit / budgetInVND) * 100 : 0;

    setResults({
      expectedClicks: clicks,
      expectedLeads: leads,
      expectedSales: sales,
      expectedRevenue: revenue,
      netProfit: profit,
      expectedROI: roi,
    });
  }, [inputs]);

  const handleSliderChange = (key: keyof ROIInput, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  // Helper to format currency in Vietnamese Dong (VND)
  const formatVND = (value: number) => {
    if (value >= 1000000000) {
      return (value / 1000000000).toFixed(2) + " tỷ VNĐ";
    }
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + " triệu VNĐ";
    }
    return value.toLocaleString("vi-VN") + " VNĐ";
  };

  // Calculate optimized scenario metrics with DG Marketing impact
  // Optimized: CPC decreases by 20%, Conversion Rate increases by 1.5%
  const optCPC = Math.round(inputs.avgCPC * 0.8);
  const optConvRate = inputs.conversionRate + 1.5;
  const budgetInVND = inputs.monthlyBudget * 1000000;
  const optClicks = Math.round(budgetInVND / optCPC);
  const optLeads = Math.round((optClicks * optConvRate) / 100);
  const optSales = Math.round(optLeads * 0.28); // slightly higher close rate 28% due to CRO & trust optimization
  const optRevenue = optSales * inputs.avgOrderValue;
  const optProfit = optRevenue - budgetInVND;
  const optROI = budgetInVND > 0 ? (optProfit / budgetInVND) * 100 : 0;

  // State for Chart View Mode
  const [chartTab, setChartTab] = useState<"financials" | "funnel" | "roi">("financials");

  // Recharts Data Formats
  const financialChartData = [
    {
      metric: "Doanh Thu Dự Kiến",
      "Tự Vận Hành": Math.round(results.expectedRevenue / 1000000),
      "DG Marketing Tối Ưu": Math.round(optRevenue / 1000000),
      unit: " triệu VNĐ",
    },
    {
      metric: "Lợi Nhuận Gộp Ads",
      "Tự Vận Hành": Math.max(0, Math.round(results.netProfit / 1000000)),
      "DG Marketing Tối Ưu": Math.max(0, Math.round(optProfit / 1000000)),
      unit: " triệu VNĐ",
    },
  ];

  const funnelChartData = [
    {
      metric: "Khách Hàng Tiềm Năng (Leads)",
      "Tự Vận Hành": results.expectedLeads,
      "DG Marketing Tối Ưu": optLeads,
      unit: " khách",
    },
    {
      metric: "Số Lượng Đơn Hàng Chốt",
      "Tự Vận Hành": results.expectedSales,
      "DG Marketing Tối Ưu": optSales,
      unit: " đơn",
    },
  ];

  const roiChartData = [
    {
      metric: "Hiệu Suất Đầu Tư (ROI)",
      "Tự Vận Hành": Number(results.expectedROI.toFixed(1)),
      "DG Marketing Tối Ưu": Number(optROI.toFixed(1)),
      unit: "%",
    },
  ];

  const activeChartData =
    chartTab === "financials"
      ? financialChartData
      : chartTab === "funnel"
      ? funnelChartData
      : roiChartData;

  return (
    <section id="roi-calculator" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-300/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
            Công Cụ Dự Toán Minh Bạch
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Tính Toán Hiệu Suất & ROI Quảng Cáo Đa Kênh
          </h2>
          <p className="text-base text-slate-600 font-light">
            Nhập ngân sách và các chỉ số hiện tại để ước tính số lượng đơn hàng và tỷ lệ lợi nhuận. Xem sức mạnh của việc tối ưu hóa tỷ lệ chuyển đổi thay đổi doanh nghiệp của bạn thế nào.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sliders Area - Left 7 Cols */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 space-y-8">
            <h3 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-5.5 h-5.5 text-blue-600" /> Cấu Hình Chỉ Số Chiến Dịch
            </h3>

            {/* Slider 1: Monthly Budget */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label className="text-slate-700">Ngân sách quảng cáo hàng tháng</label>
                <span className="text-blue-600 font-mono text-base">{inputs.monthlyBudget} triệu VNĐ</span>
              </div>
              <input
                id="slider-budget"
                type="range"
                min="10"
                max="500"
                step="5"
                value={inputs.monthlyBudget}
                onChange={(e) => handleSliderChange("monthlyBudget", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>10 triệu</span>
                <span>250 triệu</span>
                <span>500 triệu</span>
              </div>
            </div>

            {/* Slider 2: Average CPC */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label className="text-slate-700">Chi phí mỗi click ước tính (CPC)</label>
                <span className="text-blue-600 font-mono text-base">{inputs.avgCPC.toLocaleString("vi-VN")} đ</span>
              </div>
              <input
                id="slider-cpc"
                type="range"
                min="1000"
                max="1500"
                step="200"
                value={inputs.avgCPC}
                onChange={(e) => handleSliderChange("avgCPC", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>1,000 đ</span>
                <span>8,000 đ</span>
                <span>15,000 đ</span>
              </div>
            </div>

            {/* Slider 3: Conversion Rate */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label className="text-slate-700">Tỷ lệ chuyển đổi trang đích (CVR)</label>
                <span className="text-blue-600 font-mono text-base">{inputs.conversionRate.toFixed(1)}%</span>
              </div>
              <input
                id="slider-cvr"
                type="range"
                min="0.5"
                max="10.0"
                step="0.1"
                value={inputs.conversionRate}
                onChange={(e) => handleSliderChange("conversionRate", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>0.5% (Thấp)</span>
                <span>5.0% (Khá)</span>
                <span>10.0% (Rất cao)</span>
              </div>
            </div>

            {/* Slider 4: Average Order Value */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label className="text-slate-700">Giá trị đơn hàng trung bình (AOV)</label>
                <span className="text-blue-600 font-mono text-base">{inputs.avgOrderValue.toLocaleString("vi-VN")} đ</span>
              </div>
              <input
                id="slider-aov"
                type="range"
                min="100000"
                max="5000000"
                step="50000"
                value={inputs.avgOrderValue}
                onChange={(e) => handleSliderChange("avgOrderValue", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>100,000đ</span>
                <span>2,500,000đ</span>
                <span>5,000,000đ</span>
              </div>
            </div>

            {/* Industry Benchmark tip */}
            <div className="bg-blue-50 border border-blue-200/50 p-4 rounded-2xl flex items-start space-x-3 text-xs text-blue-700 leading-relaxed">
              <Lightbulb className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <strong>Mẹo hữu ích:</strong> Ở thị trường Việt Nam, tỷ lệ chuyển đổi website/landing page bán lẻ trung bình dao động từ <strong>1.5% đến 3.0%</strong>. Đạt mức chuyển đổi trên <strong>4.0%</strong> được coi là xuất sắc và đòi hỏi cấu trúc nội dung, tốc độ tải trang, và tâm lý học thuyết phục được tối ưu cực kỳ khắt khe.
              </div>
            </div>
          </div>

          {/* Results Display Area - Right 5 Cols */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Current Scenario Result Card */}
            <div className="bg-slate-900 text-slate-200 rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
              
              <h4 className="font-display font-bold text-lg text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" /> Kết Quả Ước Tính Hiện Tại
              </h4>

              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/30 text-center">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Clicks nhận</span>
                  <span className="text-sm font-bold text-white font-mono">{results.expectedClicks.toLocaleString()}</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/30 text-center">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Leads (C3S)</span>
                  <span className="text-sm font-bold text-white font-mono">{results.expectedLeads.toLocaleString()}</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/30 text-center">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Số Đơn Hàng</span>
                  <span className="text-sm font-bold text-white font-mono">{results.expectedSales.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-4 border-t border-slate-800 pt-5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Doanh thu dự kiến:</span>
                  <span className="font-bold text-white font-mono text-base">{formatVND(results.expectedRevenue)}</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Lợi nhuận gộp quảng cáo:</span>
                  <span className={`font-bold font-mono text-base ${results.netProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {results.netProfit >= 0 ? "+" : ""}{formatVND(results.netProfit)}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-800/80">
                  <span className="text-sm font-semibold text-slate-300">Tỷ lệ ROI chiến dịch:</span>
                  <span className={`text-xl font-extrabold font-mono ${results.expectedROI >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {results.expectedROI.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Optimized comparison Card - Direct selling impact */}
            <div className="bg-gradient-to-br from-blue-950 to-indigo-950 text-slate-200 rounded-3xl p-6 shadow-xl border border-blue-800/40 relative overflow-hidden">
              {/* Highlight badge */}
              <div className="absolute top-4 right-4 bg-blue-500 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                Ưu việt hơn
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

              <h4 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
                🚀 Khi Tối Ưu Với DG Marketing
              </h4>
              <p className="text-xs text-blue-300 font-light mb-5">
                Nhờ tối ưu hóa trang đích (CRO), thông điệp sáng tạo và kỹ thuật đấu thầu Ads thông minh của DG Marketing, chúng tôi giúp bạn <strong>giảm 20% CPC</strong> và <strong>tăng +1.5% CVR</strong>.
              </p>

              <div className="space-y-3 bg-slate-900/60 p-4 rounded-2xl border border-blue-900/40">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Tỷ lệ CVR mới:</span>
                  <span className="font-bold text-blue-400 font-mono">{(optConvRate).toFixed(1)}% (Tăng {optConvRate - inputs.conversionRate === 0 ? "0" : `+1.5%`})</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Chi phí CPC mới:</span>
                  <span className="font-bold text-blue-400 font-mono">{optCPC.toLocaleString("vi-VN")}đ (Giảm 20%)</span>
                </div>
                <div className="flex justify-between text-xs border-t border-blue-900/40 pt-2.5">
                  <span className="text-slate-400">Số đơn thu về:</span>
                  <span className="font-bold text-white font-mono text-sm">{optSales} đơn (Gấp {results.expectedSales > 0 ? (optSales / results.expectedSales).toFixed(1) : "N"} lần)</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Doanh thu đạt:</span>
                  <span className="font-bold text-emerald-400 font-mono text-sm">{formatVND(optRevenue)}</span>
                </div>
                <div className="flex justify-between text-xs border-t border-blue-900/40 pt-2.5">
                  <span className="text-slate-300 font-semibold">Tỷ lệ ROI mới:</span>
                  <span className="font-extrabold text-emerald-400 font-mono text-base">{optROI.toFixed(1)}%</span>
                </div>
              </div>

              <div className="mt-4 text-center">
                <button
                  id="roi-calculator-cta-consult"
                  onClick={() => {
                    const contactSection = document.getElementById("contact");
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  Áp Dụng Chiến Lược Tối Ưu Này Ngay
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Visual Recharts Bar Chart Comparison Section */}
        <div className="mt-16 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Chart Header & Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-800 pb-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/40 inline-flex items-center gap-1.5 mb-2">
                <PieChart className="w-3.5 h-3.5" /> Biểu Đồ Trực Quan Recharts
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                Mô Phỏng Tăng Trưởng Doanh Thu & ROI
              </h3>
              <p className="text-xs text-slate-400 font-light mt-1">
                So sánh trực quan giữa mô hình tự vận hành thông thường và giải pháp tối ưu bởi DG Marketing.
              </p>
            </div>

            {/* Metric Tab Selector Buttons */}
            <div className="flex bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700/60 self-start md:self-auto shrink-0">
              <button
                id="chart-tab-financials"
                onClick={() => setChartTab("financials")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  chartTab === "financials"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Doanh Thu & Lợi Nhuận
              </button>
              <button
                id="chart-tab-funnel"
                onClick={() => setChartTab("funnel")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  chartTab === "funnel"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Phễu Đơn Hàng
              </button>
              <button
                id="chart-tab-roi"
                onClick={() => setChartTab("roi")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  chartTab === "roi"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Tỷ Lệ ROI %
              </button>
            </div>
          </div>

          {/* Recharts Bar Chart Render */}
          <div className="h-72 sm:h-80 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeChartData}
                margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
                barGap={8}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis
                  dataKey="metric"
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#475569' }}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#475569' }}
                />
                <Tooltip
                  content={({ active, payload, label }: any) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-950 border border-slate-700 text-white p-3.5 rounded-2xl shadow-2xl text-xs space-y-2">
                          <p className="font-bold text-slate-300 border-b border-slate-800 pb-1.5">{label}</p>
                          {payload.map((entry: any, index: number) => (
                            <div key={`item-${index}`} className="flex items-center justify-between gap-6 my-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-2.5 h-2.5 rounded-full"
                                  style={{ backgroundColor: entry.color }}
                                />
                                <span className="text-slate-400">{entry.name}:</span>
                              </div>
                              <span className="font-bold font-mono text-white">
                                {entry.value.toLocaleString("vi-VN")}
                                {entry.payload?.unit || ""}
                              </span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "15px", fontSize: "12px", color: "#cbd5e1" }}
                />
                <Bar
                  dataKey="Tự Vận Hành"
                  fill="#64748b"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={55}
                />
                <Bar
                  dataKey="DG Marketing Tối Ưu"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={55}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart Summary Badge */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Dữ liệu biểu đồ phản ánh sự thay đổi trực tiếp khi điều chỉnh các slider tham số ngân sách & CVR phía trên.</span>
            </div>
            <span className="font-mono text-[11px] text-blue-400 font-semibold bg-blue-950/80 px-3 py-1 rounded-lg border border-blue-900/60">
              DG Marketing: Tối ưu chi phí CPA & Tăng ROI vượt trội
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
