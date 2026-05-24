import React, { useState } from "react";
import { ChevronRight, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "../data";

interface IntroScreenProps {
  onGetStarted: (email: string) => void;
  onSignInClick: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onGetStarted, onSignInClick }) => {
  const [email, setEmail] = useState("");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onGetStarted(email);
    }
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div id="intro-screen-root" className="min-h-screen bg-black text-white relative">
      {/* Hero Header Backing Grid */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 scrim-background pointer-events-none"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-9KXc-eVqygGLMxweXN862-u26UbXwTXBThx5xcRIhsTzEyikNO_MSPcevCyG3jrs84iZWMGNVpMr8u0ypVu-6u-Hw1vzG6clmDW4gJQK-H3GAZOHfN_c7Xi30q0BPzUlwA30mbWkceMtT-U15XCeIWwmRsCBHhX2-412C_hI44dnivETxtda5Kjmm8kyZKLAOprIQg6h1PfpGsRqbGmANccgSQ0tctU9NFE2wKTngKveYCcsiVQmSX7OSh_RJXYcEPUaAkh8fhtV')`
        }}
      />
      {/* Dark overlay gradients */}
      <div className="absolute inset-0 hero-scrim pointer-events-none" />

      {/* Primary Top Bar */}
      <header id="intro-header" className="relative z-10 flex items-center justify-between px-6 md:px-16 py-6 max-w-7xl mx-auto">
        <div className="flex items-center">
          {/* Authentic-looking Netflix Red Logo */}
          <span className="text-[#E50914] font-black text-2xl md:text-4xl tracking-tighter uppercase select-none font-sans">
            NETFLIX
          </span>
        </div>
        <button
          id="btn-intro-signin"
          onClick={onSignInClick}
          className="bg-[#E50914] text-white hover:bg-[#c10712] px-4 py-1.5 rounded text-sm font-semibold transition"
        >
          Sign In
        </button>
      </header>

      {/* Main CTA Section */}
      <main id="intro-hero" className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 max-w-4xl mx-auto">
        <motion.h1 
          className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Unlimited movies, TV shows, and more
        </motion.h1>
        <motion.p 
          className="text-lg md:text-2xl mt-4 font-normal text-gray-200"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Starts at $6.99. Cancel anytime.
        </motion.p>
        <motion.p 
          className="text-base md:text-lg mt-6 text-gray-300 px-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Ready to watch? Enter your email to create or restart your membership.
        </motion.p>

        <motion.form 
          id="form-intro-cta"
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col sm:flex-row items-center w-full max-w-2xl px-4 gap-2 sm:gap-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <input
            id="input-intro-email"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/60 border border-gray-500/80 rounded px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] sm:rounded-r-none transition"
            required
          />
          <button
            id="btn-intro-submit"
            type="submit"
            className="w-full sm:w-auto bg-[#E50914] hover:bg-[#c10712] text-white font-bold text-lg md:text-xl px-6 py-3.5 flex items-center justify-center gap-1 rounded sm:rounded-l-none transition whitespace-nowrap active:scale-95 duration-100"
          >
            Get Started
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </motion.form>
      </main>

      {/* Horizontal Divider Line */}
      <div className="h-2 w-full bg-[#232323]" />

      {/* Feature 1: Enjoy on TV */}
      <section id="features-tv" className="bg-black py-16 md:py-24 px-6 md:px-16 border-b-8 border-[#232323]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Enjoy on your TV</h2>
            <p className="text-lg md:text-xl text-gray-300">
              Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
            </p>
          </div>
          <div className="relative flex justify-center">
            {/* Real Hotlinked Widescreen TV image */}
            <img
              id="img-tv-feature"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0iZ4sZ_Dd89E8ReQXe2BFqH4y55WJc_xKeRYZQjEO1dfxOnSNwZHP1kG4AsX4PpBKyBGzCgayhJ2q-3CQWwrJiDwZXnsb8f8sL0S9Z9OX1dWi5d-9NPAKUIRT5jpuj-7ppDMU50Dfa5ffzrSYTFs2ofYIOjxYJV65XvvFMtOQNlyOPZV9o7MR58qazwUrlus2GC638Ni3S1XniC4J0dgupF3yoq64748pYHp6Sn2BmDS7LfYk3VoLc9UM6J1Q0Z4dWxipVAi00aZp"
              alt="Enjoy on your TV"
              className="max-h-72 md:max-h-96 object-contain rounded"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 2: Offline Downloads */}
      <section id="features-offline" className="bg-black py-16 md:py-24 px-6 md:px-16 border-b-8 border-[#232323]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Order column swaps on larger screens so phone is left */}
          <div className="relative flex justify-center order-2 md:order-1">
            <div className="relative max-w-80 leading-none">
              <img
                id="img-phone-feature"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqs7Y0N1Inw4bcoMDqqw1xR750s9_ZzCOMQbqOYdZENub7KbDGHEva1uCsG6hKeMx8bYxZsEmaqsI71znisDbTeNElr2Ny5sf_694EraWoUjScyJj7oqqogUi5mybLktHNDbI3XCgT0fADafdGzkQQCPlBb7-ixEXVv9z69p7brPz3IdPfueRG9xkYMX-AMO-a_yIGk3tTQCtyo77ZrgH_OvGrOs2r7fIhK58oL_fIlPaGGFEe7a6gwZfTjSl_uETyXH4Kil1uJRXB"
                alt="Download to phone"
                className="w-full object-contain"
                referrerPolicy="no-referrer"
              />
              {/* Overlay download indicator mockup mimicking Netflix exact visuals */}
              <div id="download-progress-box" className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black border-2 border-[#333] px-3 py-2.5 rounded-xl flex items-center gap-3 w-[84%] shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBie81cy8eTq-4I3BrGZvia10I4ds95_Bo9MRfumhLQM8gUkbY-6xdI0QXPjuQWFRjGJU49NR0I_Yh8banDgyuy5gdwp-k3yJNPpjQJocTzZcV3hbUC0CtLesOpEGPXSgBI2I_HjHWaV2cZa5M6cTQOL5eDMozcodk4JGKpewAkSkUxgW5JOn2LJX3x8Ic5XArgptWZcj_C4F6URmao9S0E_IeVV2GVZjYOBIaGkeIPNI1PCV67HP_M4RkgigbJg7-rD0ijw1WHUbfQ"
                  alt="Stranger Things Cover"
                  className="h-12 w-9 rounded object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-bold truncate">Stranger Things</p>
                  <p className="text-[#0071eb] text-xs font-semibold">Downloading...</p>
                </div>
                {/* Simulated downloading spinner icon */}
                <div className="w-10 h-10 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-transparent border-t-[#0071eb] border-r-[#0071eb] rounded-full animate-spin" />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 text-center md:text-left order-1 md:order-2">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">Download your shows to watch offline</h2>
            <p className="text-lg md:text-xl text-gray-300">
              Only available on ad-free plans. Save your favorites easily and always have something to watch.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: FAQS Accordion */}
      <section id="intro-faqs" className="bg-black py-16 md:py-24 px-6 md:px-16 border-b-8 border-[#232323]">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="text-3xl md:text-5xl font-black text-center tracking-tight">Frequently Asked Questions</h2>
          
          <div className="space-y-2.5">
            {FAQS.map((faq) => (
              <div key={faq.id} className="bg-[#2D2D2D] hover:bg-[#414141] transition duration-150">
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-lg md:text-2xl font-medium select-none">{faq.question}</span>
                  {activeFaq === faq.id ? (
                    <X className="w-7 h-7 shrink-0 text-white transition-transform" />
                  ) : (
                    <Plus className="w-7 h-7 shrink-0 text-white transition-transform" />
                  )}
                </button>
                
                <AnimatePresence initial={false}>
                  {activeFaq === faq.id && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-[#1e1e1e]"
                    >
                      <div className="px-6 py-6 text-gray-200 text-base md:text-xl leading-relaxed space-y-4">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Repeat Email Subscr */}
          <div className="text-center pt-4 space-y-6">
            <p className="text-base md:text-lg text-gray-200">
              Ready to watch? Enter your email to create or restart your membership.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center w-full max-w-2xl mx-auto gap-2 sm:gap-0">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/60 border border-gray-500/80 rounded px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914] sm:rounded-r-none transition"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#E50914] hover:bg-[#c10712] text-white font-bold text-lg md:text-xl px-6 py-3.5 flex items-center justify-center gap-1 rounded sm:rounded-l-none transition whitespace-nowrap active:scale-95 duration-100"
              >
                Get Started
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer minimal credentials */}
      <footer id="intro-footer" className="bg-black text-gray-400 py-16 px-6 md:px-16 max-w-6xl mx-auto text-sm leading-relaxed space-y-6">
        <p className="hover:underline cursor-pointer">Questions? Call 1-800-892-0000</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer">FAQ</li>
            <li className="hover:underline cursor-pointer">Investor Relations</li>
            <li className="hover:underline cursor-pointer">Buy Gift Cards</li>
            <li className="hover:underline cursor-pointer">Cookie Preferences</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer">Help Center</li>
            <li className="hover:underline cursor-pointer">Jobs</li>
            <li className="hover:underline cursor-pointer">Ways to Watch</li>
            <li className="hover:underline cursor-pointer">Corporate Information</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer font-medium">Account</li>
            <li className="hover:underline cursor-pointer font-medium">Redeem Gift Cards</li>
            <li className="hover:underline cursor-pointer font-medium">Terms of Use</li>
            <li className="hover:underline cursor-pointer font-medium">Contact Us</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:underline cursor-pointer">Media Center</li>
            <li className="hover:underline cursor-pointer">Privacy</li>
            <li className="hover:underline cursor-pointer">Speed Test</li>
            <li className="hover:underline cursor-pointer">Legal Notices</li>
          </ul>
        </div>
        <div className="pt-6 text-gray-500 flex justify-between items-center text-xs">
          <p>Netflix Cinematic USA</p>
          <p>This clone showcases original styling and high fidelity assets.</p>
        </div>
      </footer>
    </div>
  );
};
