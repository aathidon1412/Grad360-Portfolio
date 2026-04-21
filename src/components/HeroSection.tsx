
import { Play, Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function HeroSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div className="relative bg-gradient-to-r from-[#e62002] to-[#b30005] overflow-hidden min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <header className="pt-5 px-4 md:px-8 lg:px-16 max-w-[1440px] mx-auto w-full relative z-10">
        <nav className="bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-600 rounded-bl-xl rounded-tr-xl flex items-center justify-center">
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1"></div>
            </div>
            <span className="text-lg font-bold text-[#e62002] tracking-tight">SpeakUp</span>
          </div>

          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-700">
            {['Home', 'Sobre', 'Cursos', 'Plataforma', 'Blog'].map(link => (
              <li key={link}><a href="#" className="hover:text-[#e62002] transition-colors">{link}</a></li>
            ))}
          </ul>

          <div className="flex items-center gap-4 text-sm font-semibold">
            <a href="#" className="text-[#e62002] hover:text-[#b30005] transition-colors hidden sm:block">Sign up</a>
            <button className="border border-gray-400 text-gray-800 rounded-full px-5 py-2 hover:border-[#e62002] hover:text-[#e62002] transition-all">Log In</button>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <main ref={ref} className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-8 lg:px-16 py-12 flex items-center relative z-10 pb-[100px] md:pb-[140px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

          {/* Left */}
          <div data-reveal className="reveal space-y-6 max-w-xl order-2 lg:order-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-[3.5rem] font-black text-white leading-[1.1] tracking-tight">
              Embarque em uma jornada online rumo à fluência no inglês!
            </h1>
            <p className="text-white/90 text-base md:text-lg leading-relaxed">
              Explore uma didática e ferramentas inovadoras que impulsionarão seu avanço linguístico. Descubra o poder transformador da SpeakUp!
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 pt-2">
              <button className="w-full sm:w-auto bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 hover:scale-105 transition-all shadow-xl">
                Pré-Matrícula
              </button>
              <button className="group flex items-center justify-center gap-3 w-full sm:w-auto text-white font-bold hover:opacity-80 transition-opacity">
                <div className="relative w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-white animate-ring"></div>
                  <Play className="w-4 h-4 text-[#e62002] ml-0.5 fill-current relative z-10" />
                </div>
                <span>Veja como funciona</span>
              </button>
            </div>

            <div className="flex items-center gap-7 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {['1534528741775-53994a69daeb','1506794778202-cad84cf45f1d','1531746020798-e6953c6e8e04'].map((id, i) => (
                    <img key={i} className="w-11 h-11 border-[3px] border-[#da1807] rounded-full object-cover" src={`https://images.unsplash.com/photo-${id}?w=80&h=80&fit=crop`} alt="Student" />
                  ))}
                </div>
                <div className="pl-1">
                  <div className="text-white font-bold text-xl leading-none">4,359</div>
                  <div className="text-white/80 text-xs mt-1">Estudantes conectados</div>
                </div>
              </div>
              <div className="w-px h-10 bg-white/25"></div>
              <div>
                <span className="text-white font-bold text-xl leading-none">4.8/5</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4].map(n => <Star key={n} className="w-3.5 h-3.5 fill-current" />)}
                    <Star className="w-3.5 h-3.5 fill-current opacity-40" />
                  </div>
                  <span className="text-white/75 text-xs">Avaliações</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div data-reveal className="reveal delay-300 relative flex justify-center items-end mb-6 lg:mb-0 order-1 lg:order-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-white/10 rounded-full blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
              alt="Happy Students"
              className="relative z-10 w-full max-w-[560px] object-cover rounded-[2.5rem] shadow-2xl hover:scale-[1.02] transition-transform duration-500 border-4 border-white/10 animate-float"
            />
          </div>
        </div>
      </main>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20">
        <svg className="block w-full h-[60px] md:h-[90px] lg:h-[130px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,80 C200,140 400,0 720,60 C1040,120 1240,10 1440,50 L1440,120 L0,120 Z" fill="white" />
        </svg>
      </div>
    </div>
  );
}
