
import { ShieldCheck, Settings, CreditCard, BellRing } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function CtaSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-white py-16 lg:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <div
          ref={ref}
          className="relative bg-gradient-to-r from-[#e62002] to-[#b30005] rounded-[32px] shadow-2xl shadow-red-500/30 overflow-hidden"
        >
          {/* BG Decoration */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full translate-y-1/2 -translate-x-1/4"></div>

          <div className="flex flex-col lg:flex-row items-center justify-between px-8 md:px-14 py-14 lg:py-0 gap-10 lg:gap-0">

            {/* Left: Text */}
            <div data-reveal className="reveal-left w-full lg:w-1/2 text-white lg:py-20 z-10">
              <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold leading-tight mb-5">
                Why You Are Waiting For,<br className="hidden sm:block" /> Let's Register Now
              </h2>
              <p className="text-white/80 text-base mb-8 max-w-md leading-relaxed">
                Vero homero perfecto mei ut, sonet aperiam an nec. Ni nec dict altera legimu. Me vita de lege ndos expet end is ad.
              </p>
              <button className="bg-white text-[#e62002] font-bold px-9 py-3.5 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.15)] hover:scale-105 hover:bg-gray-50 transition-all duration-300">
                Register Now
              </button>
            </div>

            {/* Right: Phone (hidden on mobile) */}
            <div data-reveal className="reveal-right delay-300 hidden lg:block w-full lg:w-auto relative z-10 mt-6 lg:mt-0 flex-shrink-0">
              {/* Phone frame */}
              <div className="relative w-[260px] h-[530px] bg-white rounded-[40px] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.4)] border-[10px] border-[#1a1a1a] overflow-hidden mx-auto translate-y-10 group hover:-translate-y-0 hover:scale-[1.03] transition-transform duration-700">

                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[22px] bg-[#1a1a1a] rounded-b-[14px] z-50"></div>

                {/* Screen Content */}
                <div className="w-full h-full bg-[#f4f6f8] flex flex-col p-4 pt-9 overflow-hidden">

                  {/* Status bar time */}
                  <div className="flex justify-between items-center mb-4 px-1">
                    <span className="text-[9px] font-bold text-gray-700">9:27</span>
                    <div className="flex gap-1 items-center">
                      <div className="w-3 h-1.5 rounded-sm bg-gray-600"></div>
                      <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                      <div className="w-3 h-1.5 rounded-sm bg-gray-600"></div>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="flex justify-between items-center mb-5 bg-white rounded-xl p-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop" className="w-8 h-8 rounded-full" alt="User" />
                      <div>
                        <div className="text-[8px] text-gray-400">Total Balance</div>
                        <div className="text-xs font-black text-gray-800">$219.78</div>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                        <BellRing className="w-3 h-3 text-gray-500" />
                      </div>
                    </div>
                  </div>

                  {/* Card label */}
                  <div className="flex justify-between mb-2 px-0.5">
                    <span className="text-[10px] font-bold text-gray-700">Cards</span>
                    <span className="text-[10px] text-[#e62002]">→</span>
                  </div>

                  {/* Debit Card */}
                  <div className="w-full h-[120px] bg-gradient-to-br from-[#e62002] to-[#b30005] rounded-[16px] p-4 relative overflow-hidden shadow-md shadow-red-500/30 mb-4">
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                    <div className="text-white/75 text-[8px] mb-1">Education</div>
                    <div className="text-white text-base font-bold mb-3">$943.65</div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-white/60 text-[7px]">Card Number</div>
                        <div className="text-white/90 text-[9px] tracking-widest font-medium">XXXX 7251</div>
                      </div>
                      <div className="flex -space-x-1.5">
                        <div className="w-5 h-5 rounded-full bg-white/40"></div>
                        <div className="w-5 h-5 rounded-full bg-white/30"></div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { icon: ShieldCheck, label: 'Lock Card' },
                      { icon: Settings, label: 'Change PIN' },
                      { icon: CreditCard, label: 'Top Up' },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="flex flex-col items-center gap-1 bg-white py-2.5 rounded-xl shadow-sm">
                        <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                          <Icon className="w-3 h-3 text-red-500" />
                        </div>
                        <span className="text-[7px] font-semibold text-gray-500 text-center">{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Settings Toggles */}
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <h4 className="text-[9px] font-bold text-gray-800 mb-3">Settings</h4>
                    {[
                      { label: 'Set card limit', sub: 'Budget for 3 categories', on: true },
                      { label: 'Freeze card', sub: 'Temporarily block card', on: false },
                    ].map(({ label, sub, on }) => (
                      <div key={label} className="flex justify-between items-center mb-2 last:mb-0">
                        <div>
                          <div className="text-[8.5px] font-bold text-gray-700">{label}</div>
                          <div className="text-[7px] text-gray-400">{sub}</div>
                        </div>
                        <div className={`w-8 h-4 ${on ? 'bg-[#e62002]' : 'bg-gray-200'} rounded-full flex items-center px-0.5`}>
                          <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform ${on ? 'translate-x-4' : ''}`}></div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
