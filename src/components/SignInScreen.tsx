import React, { useState } from "react";
import { Info } from "lucide-react";

interface SignInScreenProps {
  initialEmail?: string;
  onSignInSuccess: (email: string) => void;
  onBackToIntro: () => void;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({ initialEmail = "", onSignInSuccess, onBackToIntro }) => {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  
  // Handlers for authentic warning states
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const validateEmail = (val: string) => {
    if (!val) {
      return "Please enter a valid email or phone number.";
    }
    if (!val.includes("@") || val.length < 5) {
      return "Please enter a valid email.";
    }
    return "";
  };

  const validatePassword = (val: string) => {
    if (!val) {
      return "Your password must contain between 4 and 60 characters.";
    }
    if (val.length < 4) {
      return "Your password must contain between 4 and 60 characters.";
    }
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    
    if (eErr || pErr) {
      setEmailError(eErr);
      setPasswordError(pErr);
      setTouched({ email: true, password: true });
      return;
    }

    // Success! Log the user in
    onSignInSuccess(email);
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    setEmailError(validateEmail(email));
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({ ...prev, password: true }));
    setPasswordError(validatePassword(password));
  };

  return (
    <div id="signin-screen-root" className="min-h-screen bg-black text-white relative flex flex-col justify-between">
      {/* Absolute high-resolution wallpaper, similar to authentic intro */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50 scrim-background pointer-events-none"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-9KXc-eVqygGLMxweXN862-u26UbXwTXBThx5xcRIhsTzEyikNO_MSPcevCyG3jrs84iZWMGNVpMr8u0ypVu-6u-Hw1vzG6clmDW4gJQK-H3GAZOHfN_c7Xi30q0BPzUlwA30mbWkceMtT-U15XCeIWwmRsCBHhX2-412C_hI44dnivETxtda5Kjmm8kyZKLAOprIQg6h1PfpGsRqbGmANccgSQ0tctU9NFE2wKTngKveYCcsiVQmSX7OSh_RJXYcEPUaAkh8fhtV')`
        }}
      />
      <div className="absolute inset-0 bg-black/40 point-events-none" />

      {/* Header with simple Logo */}
      <header className="relative z-10 flex items-center px-6 md:px-16 py-6 max-w-7xl mx-auto w-full">
        <span 
          onClick={onBackToIntro}
          className="text-[#E50914] font-black text-2xl md:text-4xl tracking-tighter uppercase select-none cursor-pointer"
        >
          NETFLIX
        </span>
      </header>

      {/* Glass sign-in card */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div id="signin-card" className="w-full max-w-[450px] bg-black/75 md:bg-black/80 rounded-lg p-8 md:p-16 flex flex-col min-h-[500px] border border-zinc-800/40">
          <h1 className="text-3xl font-bold mb-7">Sign In</h1>
          
          <form id="form-signin" onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field Container */}
            <div className="relative">
              <input
                id="input-signin-email"
                type="text"
                placeholder="Email or mobile number"
                value={email}
                onBlur={handleEmailBlur}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched.email) setEmailError(validateEmail(e.target.value));
                }}
                className={`w-full bg-[#333] border-b-2 ${emailError ? 'border-orange-500' : 'border-transparent'} rounded px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545] transition text-sm`}
              />
              {emailError && (
                <div className="flex items-center gap-1.5 text-orange-500 text-xs mt-1">
                  <span className="w-1 h-1 rounded-full bg-orange-500" />
                  <span>{emailError}</span>
                </div>
              )}
            </div>

            {/* Password Field Container */}
            <div className="relative">
              <input
                id="input-signin-password"
                type="password"
                placeholder="Password"
                value={password}
                onBlur={handlePasswordBlur}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (touched.password) setPasswordError(validatePassword(e.target.value));
                }}
                className={`w-full bg-[#333] border-b-2 ${passwordError ? 'border-orange-500' : 'border-transparent'} rounded px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545] transition text-sm`}
              />
              {passwordError && (
                <div className="flex items-center gap-1.5 text-orange-500 text-xs mt-1">
                  <span className="w-1 h-1 rounded-full bg-orange-500" />
                  <span>{passwordError}</span>
                </div>
              )}
            </div>

            <button
              id="btn-signin-submit"
              type="submit"
              className="w-full bg-[#E50914] hover:bg-[#c10712] text-white font-bold py-3.5 rounded transition mt-4 select-none active:scale-98"
            >
              Sign In
            </button>
          </form>

          <div className="flex items-center justify-between text-xs text-gray-400 mt-3">
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-red-600 bg-zinc-800 border-zinc-700 focus:ring-red-500"
              />
              <span>Remember me</span>
            </label>
            <span className="hover:underline cursor-pointer select-none">Need help?</span>
          </div>

          <div className="mt-10 space-y-4">
            <p className="text-gray-400 text-sm">
              New to Netflix?{" "}
              <span 
                onClick={onBackToIntro}
                className="text-white hover:underline cursor-pointer font-medium"
              >
                Sign up now
              </span>
              .
            </p>
            <p className="text-gray-500 text-[11px] leading-relaxed">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
              <span className="text-blue-500 hover:underline cursor-pointer">Learn more</span>.
            </p>
          </div>
        </div>
      </main>

      {/* Footer backing info */}
      <footer className="relative z-10 bg-black/80 text-gray-400 py-8 px-6 md:px-16 mt-12 border-t border-zinc-800/40 text-xs leading-relaxed max-w-5xl mx-auto w-full">
        <p className="mb-4 hover:underline cursor-pointer">Questions? Call 1-800-892-0000</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <ul className="space-y-1.5">
            <li className="hover:underline cursor-pointer">FAQ</li>
            <li className="hover:underline cursor-pointer">Cookie Preferences</li>
          </ul>
          <ul className="space-y-1.5">
            <li className="hover:underline cursor-pointer">Help Center</li>
            <li className="hover:underline cursor-pointer">Corporate Information</li>
          </ul>
          <ul className="space-y-1.5">
            <li className="hover:underline cursor-pointer">Terms of Use</li>
          </ul>
          <ul className="space-y-1.5">
            <li className="hover:underline cursor-pointer">Privacy</li>
          </ul>
        </div>
      </footer>
    </div>
  );
};
