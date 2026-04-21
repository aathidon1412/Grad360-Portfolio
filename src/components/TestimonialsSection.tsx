

import { useReveal } from '../hooks/useReveal';

const testimonials = [
  {
    name: 'Oberon Shaw, MCH',
    role: 'Head of Talent Acquisition, North America',
    text: 'SpeakUp is designed as a collaboration tool for learners that is a full language management solution for businesses.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    primary: false,
  },
  {
    name: 'Marcus Reed',
    role: 'Head of Talent Acquisition, North America',
    text: 'SpeakUp is designed as a collaboration tool for learners that is a full language management solution for businesses.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    primary: true,
  },
  {
    name: 'Sofia Mendez',
    role: 'Head of Talent Acquisition, North America',
    text: 'SpeakUp is designed as a collaboration tool for learners that is a full language management solution for businesses.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    primary: true,
  },
];

export default function TestimonialsSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-[#fcfbfc] py-16 lg:py-24 font-sans">
      <div ref={ref} className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">

        <div data-reveal className="reveal text-center mb-14">
          <span className="text-[#e62002] font-semibold tracking-widest uppercase text-xs block mb-4">Testimonials</span>
          <h2 className="text-2xl md:text-4xl lg:text-[2.6rem] font-black text-[#1b1236] inline-block relative">
            What Our Clients{' '}
            <span className="relative inline-block">
              Says
              <svg className="absolute -bottom-1 left-0 w-full h-[10px] text-red-400/40" viewBox="0 0 100 14" preserveAspectRatio="none">
                <path d="M0,10 Q50,0 100,8 L100,14 Q50,6 0,14 Z" fill="currentColor" />
              </svg>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, text, image, primary }, i) => (
            <div
              key={name}
              data-reveal
              className={`reveal delay-${(i + 1) * 150} flex flex-col justify-between rounded-xl p-7 hover:-translate-y-2 transition-all duration-400 ${
                primary
                  ? 'bg-[#e62002] text-white shadow-xl shadow-red-500/25'
                  : 'bg-white text-gray-800 shadow-lg shadow-gray-100'
              }`}
            >
              <div>
                <svg className={`w-12 h-12 mb-6 ${primary ? 'text-white' : 'text-[#e62002]'}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className={`text-sm leading-relaxed mb-7 ${primary ? 'text-white' : 'text-gray-600'}`}>{text}</p>
              </div>
              <div>
                <div className={`w-full h-px mb-6 ${primary ? 'bg-white/25' : 'bg-gray-100'}`}></div>
                <div className="flex items-center gap-3">
                  <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className={`font-bold text-sm ${primary ? 'text-white' : 'text-gray-900'}`}>{name}</h4>
                    <p className={`text-xs mt-0.5 ${primary ? 'text-white/75' : 'text-gray-400'}`}>{role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2.5 h-2.5 bg-[#e62002] rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-[#e62002]/30 rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-[#e62002]/30 rounded-full"></div>
        </div>

      </div>
    </section>
  );
}
