
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  IndianRupee,
} from "lucide-react";

function Hero() {
  const [screen, setScreen] = useState("laptop");

  // RESPONSIVE SCREEN DETECTION
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setScreen("mobile");
      } else if (width < 1024) {
        setScreen("tablet");
      } else {
        setScreen("laptop");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // RESPONSIVE COIN ANIMATION
  const coinAnimations = {
    mobile: {
      left: ["-15%", "0%", "15%", "30%", "45%"],
      top: ["5%", "18%", "28%", "40%", "50%"],
      rotateY: [0, 180, 360, 540, 720],
      rotateZ: [0, 90, 180, 270, 360],
      scale: [1.5, 1.3, 1.1, 0.9, 0.7],
      opacity: [0, 1, 1, 1, 0],
    },

    tablet: {
      left: ["-10%", "5%", "22%", "40%", "65%"],
      top: ["0%", "15%", "28%", "42%", "50%"],
      rotateY: [0, 180, 360, 540, 720],
      rotateZ: [0, 90, 180, 270, 360],
      scale: [2, 1.7, 1.4, 1.2, 0.9],
      opacity: [0, 1, 1, 1, 0],
    },

    laptop: {
      left: ["-6%", "12%", "30%", "49%", "80%"],
      top: ["0%", "22%", "35%", "49%", "50%"],
      rotateY: [0, 360, 720, 1080, 1440],
      rotateZ: [0, 360, 720, 1080, 1440],
      scale: [3, 2.5, 1.8, 1.3, 1],
      opacity: [0, 1, 1, 1, 0],
    },
  };

  const coinTransition = {
    mobile: {
      duration: 5,
      times: [0, 0.2, 0.45, 0.7, 1],
      ease: "easeInOut",
      delay: 0.3,
    },

    tablet: {
      duration: 5.5,
      times: [0, 0.2, 0.45, 0.7, 1],
      ease: "easeInOut",
      delay: 0.4,
    },

    laptop: {
      duration: 8,
      times: [0, 0.2, 0.45, 0.7, 1],
      ease: "easeInOut",
      delay: 0.8,
    },
  };

  return (
    <section className="hero-section relative flex w-full items-center justify-center overflow-hidden max-md:flex-col z-5">

      {/* 3D FLIPPING COIN JOURNEY */}
      <motion.div
        className="journey-coin absolute z-20"
        initial={{
          left: "-6%",
          top: "80%",
          rotateY: 0,
          rotateZ: 0,
          scale: 3,
          opacity: 0,
        }}
        animate={coinAnimations[screen]}
        transition={coinTransition[screen]}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        <img
          src="/coin.png"
          alt="Golden Rupee Coin"
          className="h-full w-full object-contain"
        />
      </motion.div>

      {/* LEFT CONTENT */}
      <div className="hero-content relative z-10 w-1/2 max-md:w-full">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-tagline">
            <span></span>
            YOUR GROWTH, OUR SUPPORT
          </div>

          <h1 className="hero-heading">
            Financial clarity
            <br />
            for a <span>better</span>
            <br />
            <span>tomorrow.</span>
          </h1>

          <p className="hero-description">
            From loans and taxation to insurance and business
            registration, we help you navigate financial decisions
            with confidence.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="hero-primary-btn">
              Explore Services
              <ArrowRight size={20} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Talk to Our Team
            </a>
          </div>
        </motion.div>
      </div>

      {/* RIGHT VISUAL */}
      <div className="hero-visual relative w-1/2 max-md:w-full">

        {/* Background Circles */}
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>

        <div className="visual-label">
          <span></span>
          FINANCIAL GROWTH
        </div>

        {/* Main Illustration */}
        <motion.div
          className="growth-illustration"
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox="0 0 500 440"
            className="growth-svg"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="goldCoin" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#F8D77C" />
                <stop offset="1" stopColor="#B88728" />
              </linearGradient>

              <linearGradient id="leafColor" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#A9C77E" />
                <stop offset="1" stopColor="#4C7955" />
              </linearGradient>

              <linearGradient id="platform" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#294B5C" />
                <stop offset="1" stopColor="#102D40" />
              </linearGradient>
            </defs>

            {/* Plant Stem */}
            <path d="M250 315 L250 120" stroke="#86A96A" strokeWidth="5" />

            {/* Leaves */}
            <path d="M250 145 C205 130 185 115 190 95 C219 95 243 116 250 145Z" fill="url(#leafColor)" />
            <path d="M250 115 C252 78 269 53 295 42 C310 72 283 99 250 115Z" fill="url(#leafColor)" />
            <path d="M250 183 C275 150 302 140 320 150 C306 180 279 191 250 183Z" fill="url(#leafColor)" />
            <path d="M250 220 C211 207 199 194 207 180 C231 183 246 198 250 220Z" fill="url(#leafColor)" />
            <path d="M250 250 C277 222 300 214 316 224 C300 251 276 260 250 250Z" fill="url(#leafColor)" />

            {/* Left Coin */}
            <circle cx="110" cy="300" r="49" fill="url(#goldCoin)" />
            <circle cx="110" cy="300" r="42" stroke="#FCE6A2" strokeWidth="3" />
            <text x="110" y="313" textAnchor="middle" fill="#75501D" fontSize="40" fontWeight="bold">₹</text>

            {/* Right Coin */}
            <circle cx="390" cy="285" r="58" fill="url(#goldCoin)" />
            <circle cx="390" cy="285" r="50" stroke="#FCE6A2" strokeWidth="3" />
            <text x="390" y="302" textAnchor="middle" fill="#75501D" fontSize="44" fontWeight="bold">₹</text>

            {/* Left Coin Stacks */}
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx="170" cy={345 - i * 15} rx="65" ry="11" fill="url(#goldCoin)" stroke="#F2D17C" strokeWidth="2" />
            ))}

            {/* Center Coin Stacks */}
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cx="250" cy={345 - i * 15} rx="55" ry="10" fill="url(#goldCoin)" stroke="#F2D17C" strokeWidth="2" />
            ))}

            {/* Right Coin Stacks */}
            {[0, 1].map((i) => (
              <ellipse key={i} cx="390" cy={350 - i * 15} rx="48" ry="10" fill="url(#goldCoin)" stroke="#F2D17C" strokeWidth="2" />
            ))}

            {/* Base Platform */}
            <ellipse cx="250" cy="380" rx="205" ry="30" fill="url(#platform)" stroke="#38576A" strokeWidth="1.5" />
          </svg>
        </motion.div>

        {/* Floating Card 1 */}
        <motion.div
          className="floating-card card-top"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="card-icon">
            <TrendingUp size={21} />
          </div>

          <div>
            <small>Plan with purpose</small>
            <h4>Grow with confidence</h4>
          </div>
        </motion.div>

        {/* Floating Card 2 */}
        <motion.div
          className="floating-card card-bottom"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="card-icon gold-icon">
            <IndianRupee size={21} />
          </div>

          <div>
            <small>Smart decisions</small>
            <h4>Stronger foundations</h4>
          </div>
        </motion.div>

        <div className="visual-footer">
          PLAN <span>•</span> GROW <span>•</span> SUCCEED
        </div>
      </div>
    </section>
  );
}

export default Hero;
