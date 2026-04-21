
import { User, List, Users, Zap } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const stats = [
  { icon: User,  number: '50',   label: 'Expert Instructors' },
  { icon: List,  number: '1754', label: 'Total Courses' },
  { icon: Users, number: '8190', label: 'Happy Students' },
  { icon: Zap,   number: '654',  label: 'Creative Events' },
];

export default function StatsSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-white py-10 lg:py-14 relative z-30">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <div ref={ref} className="reveal bg-[#e62002] rounded-[20px] shadow-2xl shadow-red-500/20 grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ icon: Icon, number, label }, i) => (
            <div
              key={label}
              data-reveal
              className={`reveal flex flex-col items-center justify-center py-10 gap-3 group hover:bg-white/10 transition-colors rounded-[20px] delay-${i * 100 + 100} ${i < stats.length - 1 ? 'border-r border-white/20' : ''}`}
            >
              <Icon className="w-9 h-9 text-white group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
              <div className="text-white text-4xl font-bold tracking-tight">{number}</div>
              <div className="text-white/80 font-semibold text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
