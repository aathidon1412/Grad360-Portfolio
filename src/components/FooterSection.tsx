import { MapPin, Phone, Mail } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

// Inline SVG social icons (lucide-react dropped social icons in v0.29+)
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className || "w-3.5 h-3.5"}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.632L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className || "w-3.5 h-3.5"}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.532-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
  </svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className || "w-3.5 h-3.5"}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
  </svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className || "w-3.5 h-3.5"}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);


const supportLinks = ["About Us", "FAQ's", "Events", "Gallery", "Blog", "Contact"];
const usefulLinks = ['Online Courses', 'Photography', 'Web Design', 'SpeakUp Pro', 'Education Fair', 'UK Education'];
const socials = [TwitterIcon, FacebookIcon, InstagramIcon, LinkedinIcon];

export default function FooterSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <footer className="bg-[#111111] font-sans">
      <div ref={ref} className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Contact */}
          <div data-reveal className="reveal">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-7 h-7 bg-gradient-to-br from-orange-400 to-red-600 rounded-bl-lg rounded-tr-lg flex items-center justify-center">
                <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div>
              </div>
              <span className="text-lg font-black text-white tracking-tight">SpeakUp</span>
            </div>
            <h3 className="text-white font-bold text-base mb-5 relative inline-block after:absolute after:-bottom-2 after:left-0 after:w-7 after:h-0.5 after:bg-[#e62002]">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-gray-400 text-sm mt-6">
              <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-[#e62002] shrink-0 mt-0.5" /><span>2750 Quadra Street Victoria Road, New York, Canada</span></li>
              <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-[#e62002] shrink-0" /><span>+1 (123) 456 7890</span></li>
              <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-[#e62002] shrink-0" /><span>hello@speakup.com</span></li>
            </ul>
            <div className="flex items-center gap-2 mt-6">
              {socials.map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 flex items-center justify-center bg-[#1e1e1e] text-gray-300 rounded-md hover:bg-[#e62002] hover:text-white transition-all duration-300">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div data-reveal className="reveal delay-100">
            <h3 className="text-white font-bold text-base mb-5 relative inline-block after:absolute after:-bottom-2 after:left-0 after:w-7 after:h-0.5 after:bg-[#e62002]">
              Support
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm mt-6">
              {supportLinks.map(link => (
                <li key={link} className="flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-[#e62002] rounded-full group-hover:scale-150 transition-transform shrink-0"></span>
                  <a href="#" className="hover:text-[#e62002] transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div data-reveal className="reveal delay-200">
            <h3 className="text-white font-bold text-base mb-5 relative inline-block after:absolute after:-bottom-2 after:left-0 after:w-7 after:h-0.5 after:bg-[#e62002]">
              Useful Links
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm mt-6">
              {usefulLinks.map(link => (
                <li key={link} className="flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-[#e62002] rounded-full group-hover:scale-150 transition-transform shrink-0"></span>
                  <a href="#" className="hover:text-[#e62002] transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div data-reveal className="reveal delay-300">
            <h3 className="text-white font-bold text-base mb-5 relative inline-block after:absolute after:-bottom-2 after:left-0 after:w-7 after:h-0.5 after:bg-[#e62002]">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed mt-6">
              To get the latest news and latest updates from us.
            </p>
            <form onSubmit={e => e.preventDefault()} className="space-y-3">
              <label className="text-gray-400 text-xs font-medium block">Your e-mail address:</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#e62002] placeholder:text-gray-600 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-[#e62002] text-white font-bold text-xs tracking-wider py-3 rounded hover:bg-[#b30005] transition-colors uppercase"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#0a0a0a] border-t border-[#1e1e1e] py-5">
        <p className="text-center text-gray-500 text-sm">
          Copyright 2026 <strong className="text-white/70">SpeakUp</strong> Designed By <strong className="text-white/70">Grad360</strong> · All rights reserved.
        </p>
      </div>
    </footer>
  );
}
