
import { CalendarCheck, BellRing, ClipboardList } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const features = [
  {
    title: 'Preset List of Task',
    subtitle: 'Make bill payments easily using the wallet app',
    bg: 'from-[#e62002] to-[#b30005]',
    icon: <CalendarCheck className="w-7 h-7 text-[#e62002]" strokeWidth={2.5} />,
  },
  {
    title: 'Reminder of Task',
    subtitle: 'Make bill payments easily using the wallet app',
    bg: 'from-[#e62002] to-[#b30005]',
    icon: <BellRing className="w-7 h-7 text-[#e62002]" strokeWidth={2.5} />,
  },
  {
    title: 'Completion Report',
    subtitle: 'Make bill payments easily using the wallet app',
    bg: 'from-[#e62002] to-[#b30005]',
    icon: <ClipboardList className="w-7 h-7 text-[#e62002]" strokeWidth={2.5} />,
  },
];

export default function FeaturesSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-white py-16 lg:py-24 font-sans overflow-hidden">
      <div ref={ref} className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">

        {/* Header */}
        <div data-reveal className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#e62002] font-semibold tracking-widest uppercase text-xs block mb-4">Core Features</span>
          <h2 className="text-2xl md:text-4xl lg:text-[2.6rem] font-black text-[#1b1236] mb-5 relative inline-block group">
            Some Excellent{' '}
            <span className="relative text-[#e62002]">
              Features
              <svg className="absolute -bottom-1.5 left-0 w-full h-[10px] text-[#e62002]/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,8 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>{' '}
            For You
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed px-2">
            An enim nullam tempor sapien gravida donec enim ipsum porta justo congue magna at pretium purus pretium ligula
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {features.map(({ title, subtitle, bg, icon }, i) => (
            <div
              key={title}
              data-reveal
              className={`reveal delay-${(i + 1) * 100} group relative overflow-hidden bg-gradient-to-br ${bg} rounded-[28px] p-8 text-white shadow-[0_15px_40px_-10px_rgba(230,32,2,0.35)] hover:-translate-y-4 hover:shadow-[0_35px_60px_-15px_rgba(230,32,2,0.55)] transition-all duration-500 cursor-default`}
            >
              {/* Shine sweep */}
              <div className="absolute inset-0 z-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full skew-x-[-20deg] transition-transform duration-700 group-hover:translate-x-[200%] pointer-events-none"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white rounded-[18px] flex items-center justify-center mb-7 shadow-md group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-500">
                  {icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-white/85 text-sm leading-relaxed">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
