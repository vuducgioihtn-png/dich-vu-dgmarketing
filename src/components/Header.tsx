import { useState, useEffect } from "react";
import { Menu, X, Target, BarChart2, Brain, ChevronRight, PhoneCall } from "lucide-react";

interface HeaderProps {
  onScrollTo: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollTo, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "services", label: "Dịch Vụ", icon: Target },
    { id: "roi-calculator", label: "Công Cụ ROI", icon: BarChart2 },
    { id: "ai-audit", label: "Chẩn Đoán AI", icon: Brain },
    { id: "process", label: "Quy Trình 5 Bước", icon: Target },
    { id: "testimonials", label: "Khách Hàng", icon: Target },
    { id: "contact", label: "Liên Hệ", icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-header shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="header-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleNavClick("hero")}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Target className="w-5.5 h-5.5 animate-pulse-slow" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 flex items-center">
                DG <span className="text-blue-600 ml-1">MARKETING</span>
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">
                Tối Ưu Chuyển Đổi • Thực Chiến
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                    isActive
                      ? "text-blue-600 font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call To Action */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              id="header-phone-cta"
              href="tel:0982635870"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 flex items-center space-x-1.5 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-blue-600" />
              <span>0982.635.870</span>
            </a>
            <button
              id="header-audit-cta"
              onClick={() => handleNavClick("ai-audit")}
              className="inline-flex items-center space-x-1 px-4 py-2 text-xs font-semibold tracking-wide text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-sm cursor-pointer hover:shadow-blue-600/10 hover:-translate-y-0.5"
            >
              <span>Audit Chiến Dịch AI</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-slate-200 shadow-xl py-4 px-6 z-40 transition-all duration-300 animate-in fade-in slide-in-from-top-5"
        >
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`text-base font-medium py-2 text-left flex items-center space-x-3 cursor-pointer ${
                  activeSection === item.id
                    ? "text-blue-600 border-l-2 border-blue-600 pl-2 font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <item.icon className={`w-4 h-4 ${activeSection === item.id ? "text-blue-600" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
              <a
                id="mobile-phone-cta"
                href="tel:0982635870"
                className="flex items-center justify-center space-x-2 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm"
              >
                <PhoneCall className="w-4 h-4 text-blue-600" />
                <span>0982.635.870 (Tư vấn)</span>
              </a>
              <button
                id="mobile-audit-cta"
                onClick={() => handleNavClick("ai-audit")}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-sm"
              >
                <Brain className="w-4 h-4" />
                <span>Chẩn Đoán Chiến Dịch AI</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
