
import { useReveal } from '../hooks/useReveal';

export default function AboutSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="bg-[#fafafa] py-16 lg:py-24 font-sans">
      <div ref={ref} className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        {/* Left */}
        <div data-reveal className="reveal-left w-full lg:w-1/2 space-y-5">
          <span className="text-[#e62002] font-semibold tracking-widest uppercase text-xs">About us</span>
          <h2 className="text-2xl md:text-4xl lg:text-[2.6rem] font-bold text-[#1b1236] leading-[1.2]">
            E-Learning Platform for Digital Skills
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-lg">
            Empower yourself with the knowledge and skills gained through online education! The key to your future! Empower yourself with the knowledge and skills gained through online education! The key to your future!
          </p>
          <div className="pt-3">
            <button className="bg-[#e62002] text-white font-bold px-8 py-3.5 rounded-lg shadow-lg shadow-red-500/30 hover:bg-[#b30005] hover:scale-105 transition-all duration-300">
              Learn more
            </button>
          </div>
        </div>

        {/* Right */}
        <div data-reveal className="reveal-right delay-200 w-full lg:w-1/2 relative group">
          <div className="relative rounded-[20px] overflow-hidden shadow-2xl shadow-gray-200/60">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop"
              alt="Students learning together"
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-red-100 rounded-full blur-2xl opacity-60 -z-10"></div>
          <div className="absolute -top-5 -right-5 w-28 h-28 bg-orange-100 rounded-full blur-2xl opacity-60 -z-10"></div>
        </div>

      </div>
    </section>
  );
}
