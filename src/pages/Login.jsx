import { Link } from "react-router-dom";
import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  TrendingUp,
  Handshake,
} from "lucide-react";

 const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  // MOUSE MOVEMENT
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 45,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 45,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x * 18);
    mouseY.set(y * 18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // LOGIN SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setMessage(
      "Login interface is ready. Connect your authentication service to enable sign-in."
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#06172D] px-0 sm:px-5 py-0 sm:py-8"
    >

      {/* ==================================
          FULL PAGE BACKGROUND IMAGE
      ================================== */}

      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        className="absolute inset-[-18px] pointer-events-none"
      >
        <img
          src="/login-bg.png"
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#04172D]/15 pointer-events-none" />

      {/* ==================================
          MAIN LOGIN CARD
      ================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 35,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
        className="relative z-10 rounded-none sm:rounded-[30px] overflow-hidden border border-[#D6B56F]/50 bg-[#071B33]/75 shadow-[0_20px_80px_rgba(0,0,0,0.5)] m-2!"
      >

        {/* GOLD BORDER */}
        <div className="absolute inset-0 rounded-[30px] border border-[#E8C273]/30 pointer-events-none z-30" />

        <div className="grid grid-cols-1 lg:grid-cols-2 ">

          {/* ==================================
              LEFT SECTION
          ================================== */}

          <div className="relative flex flex-col justify-between overflow-hidden p-7! sm:p-12! lg:p-10!">

            {/* LEFT SECTION BACKGROUND */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B2948]/90 via-[#09213C]/75 to-[#06172D]/90" />

            {/* BUILDING IMAGE - SECOND IMAGE */}
            <motion.img
              src="/login-part-bg.png"
              alt="Modern Glass Building"
              style={{
                x: smoothX,
                y: smoothY,
              }}
              initial={{
                opacity: 0,
                scale: 1.08,
              }}
              animate={{
                opacity: 0.95,
                scale: 1,
              }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
              className="absolute right-0 bottom-0 w-[72%] h-full object-cover object-bottom pointer-events-none z-[1]"
            />

            {/* TEXT READABILITY OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#071B33]/95 via-[#071B33]/75 to-transparent pointer-events-none z-[2]" />

            {/* LOGO */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative z-10 flex items-center gap-4"
            >

              <div className="w-full flex justify-center lg:justify-start">
                <Link to="/" onClick={closeMobile} >
                  <img src="/logo.png" alt="Arthtree Logo" className="h-auto w-50 object-contain md:w-60" />
                </Link>
              </div>

            </motion.div>

            {/* WELCOME CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative z-10 max-w-[570px] my-5! lg:my-0! text-center lg:text-left"
            >

              <div className="flex items-center gap-3 mb-5! justify-center lg:justify-start">
                <span className="w-8 h-[1px] bg-[#E7C477]" />

                <p className="text-[#E7C477] tracking-[5px] text-xs font-semibold">
                  WELCOME BACK
                </p>
              </div>

              <h1 className="text-white text-3xl sm:text-4xl lg:text-[60px] leading-[1.13] font-bold">
                Your financial journey,

                <span className="block text-[#E8C273] mt-2!">
                  all in one place.
                </span>
              </h1>

              <p className="text-gray-200 text-base sm:text-lg leading-8 mt-5! max-w-[440px]">
                Sign in to continue exploring your services and stay
                connected with Arthtree.
              </p>

              {/* BENEFITS */}
              <div className="flex justify-center lg:justify-start gap-7 sm:gap-12 mt-5!">

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border border-[#D6B56F] flex items-center justify-center mx-auto mb-3! text-[#E8C273]">
                    <TrendingUp size={29} />
                  </div>

                  <p className="text-white text-sm font-medium">
                    Grow Smarter
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border border-[#D6B56F] flex items-center justify-center mx-auto mb-3! text-[#E8C273]">
                    <ShieldCheck size={29} />
                  </div>

                  <p className="text-white text-sm font-medium">
                    Stay Secure
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border border-[#D6B56F] flex items-center justify-center mx-auto mb-3! text-[#E8C273]">
                    <Handshake size={29} />
                  </div>

                  <p className="text-white text-sm font-medium">
                    Achieve More
                  </p>
                </div>

              </div>

            </motion.div>

            {/* COPYRIGHT */}
            <div className="relative z-10 text-gray-300 text-sm mt-2! text-center lg:text-left">
              © 2026 Arthtree Advisor Private Ltd.
            </div>

          </div>

          {/* ==================================
              RIGHT SECTION - LOGIN FORM
          ================================== */}

          <div className="relative flex items-center justify-center p-7! sm:p-12! lg:p-10! bg-[#071B33]/90 border-t lg:border-t-0 lg:border-l border-[#D6B56F]/80 rounded-2xl ">

            <motion.div
              initial={{
                opacity: 0,
                x: 35,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.3,
              }}
              className="relative z-10 w-full max-w-[540px]"
            >

              {/* FORM HEADING */}
              <div className="text-center mb-10!">

                <div className="flex items-center justify-center gap-4 mb-6!">

                  <span className="h-px w-12 bg-[#D6B56F]/70" />

                  <div className="flex items-center gap-2 text-[#E8C273]">
                    <LockKeyhole size={16} />

                    <span className="font-bold  text-[10px] lg:text-sm">
                      ACCOUNT ACCESS
                    </span>
                  </div>

                  <span className="h-px w-12 bg-[#D6B56F]/70" />

                </div>

                <h2 className="text-white text-3xl sm:text-4xl font-bold">
                  Log in
                </h2>

                <p className="text-gray-300 mt-5! leading-7">
                  Enter your registered email and password to access
                  your account.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                {/* EMAIL FIELD */}
                <div className="mb-7!">

                  <label className="block text-white text-sm font-semibold mb-3!">
                    Email Address
                  </label>

                  <div className="relative group">

                    <Mail
                      size={22}
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#E8C273] transition"
                    />

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-[50px] rounded-2xl bg-[#061629]/90 border border-[#54708C]/50 text-white pl-16! pr-5! outline-none transition-all duration-300 focus:border-[#E8C273] focus:shadow-[0_0_20px_rgba(214,181,111,0.15)] placeholder:text-gray-500"
                    />

                  </div>

                </div>

                {/* PASSWORD FIELD */}
                <div className="mb-7!">

                  <label className="block text-white text-sm font-semibold mb-3!">
                    Password
                  </label>

                  <div className="relative group">

                    <LockKeyhole
                      size={22}
                      className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#E8C273] transition"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full h-[50px] rounded-2xl bg-[#061629]/90 border border-[#54708C]/50 text-white pl-16! pr-16! outline-none transition-all duration-300 focus:border-[#E8C273] focus:shadow-[0_0_20px_rgba(214,181,111,0.15)] placeholder:text-gray-500"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#E8C273] transition"
                    >
                      {showPassword ? (
                        <EyeOff size={22} />
                      ) : (
                        <Eye size={22} />
                      )}
                    </button>

                  </div>

                </div>

                {/* REMEMBER AND FORGOT */}
                <div className="flex items-center justify-between gap-3 mb-8!">

                  <label className="flex items-center lg:gap-3 gap-0 text-gray-300 text-sm cursor-pointer">

                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 accent-[#D6B56F]"
                    />

                    Remember me

                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setMessage(
                        "Please contact support to reset your password."
                      )
                    }
                    className="text-[#E8C273] text-sm font-semibold hover:text-white transition"
                  >
                    Forgot password?
                  </button>

                </div>

                {/* LOGIN BUTTON */}
                <motion.button
                  type="submit"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(214,181,111,0.35)",
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="relative overflow-hidden w-full h-[50px] rounded-2xl bg-gradient-to-r from-[#E8C273] via-[#F5D68E] to-[#C89C4C] text-[#061629] font-bold text-xl flex items-center justify-center gap-4 shadow-[0_0_25px_rgba(214,181,111,0.15)]"
                >

                  <span>Log In</span>

                  <ArrowRight size={23} />

                </motion.button>

                {/* MESSAGE */}
                {message && (
                  <motion.p
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="mt-5! p-4! rounded-xl border border-[#D6B56F]/30 bg-[#D6B56F]/10 text-[#E8C273] text-sm text-center"
                  >
                    {message}
                  </motion.p>
                )}

              </form>

              {/* CONTACT SUPPORT */}
              <div className="mt-10! pt-6! border-t border-white/10 text-center">

                <p className="text-gray-300 text-sm">
                  Need help?{" "}

                  <a
                    href="mailto:s.dholakiya@mail.ca.in"
                    className="text-[#E8C273] font-bold hover:text-white transition"
                  >
                    Contact Support
                  </a>
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </motion.div>

    </div>
  );
}
