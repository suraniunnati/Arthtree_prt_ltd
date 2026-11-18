
import { motion } from "framer-motion";

export default function GlobalCoinBackground() {
  return (
    <div className="global-coin-wrapper">
      {/* Golden Glow */}
      <div className="global-coin-glow" />

      {/* Rotating Coin */}
      <motion.div
        className="global-coin"
        animate={{
          rotateY: [0, 180, 360],
          rotateX: [0, 10, 0, -10, 0],
        }}
        transition={{
          rotateY: {
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          },
          rotateX: {
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <img src="/coin.png" alt="" />
      </motion.div>
    </div>
  );
}
