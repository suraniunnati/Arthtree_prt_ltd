import { useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";

export default function GlobalCoin() {
  const [introDone, setIntroDone] = useState(false);

  const { scrollYProgress } = useScroll();

  // Coin movement through sections
  const left = useTransform(
    scrollYProgress,
    [0, 0.12, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
    ["83vw", "83vw", "15vw", "80vw", "15vw", "80vw", "15vw", "45vw"]
  );

  const top = useTransform(
    scrollYProgress,
    [0, 0.12, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
    ["57vh", "57vh", "78vh", "25vh", "78vh", "25vh", "78vh", "50vh"]
  );

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 2160]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.12, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
    [1, 1, 0.8, 1.1, 0.8, 1.1, 0.8, 1]
  );

  // Hide coin during the gap between Hero and next section
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.14, 0.18, 0.2, 1],
    [1, 1, 0, 0, 1, 1]
  );

  return (
    <motion.div
      className="global-journey-coin"
      initial={{
        left: "-6%",
        top: "80%",
        rotateY: 0,
        rotateZ: 0,
        scale: 3,
        opacity: 0,
      }}
      animate={
        introDone
          ? {}
          : {
              left: ["-6%", "20%", "45%", "65%", "83%"],
              top: ["80%", "60%", "35%", "25%", "57%"],
              rotateY: [0, 360, 720, 1080, 1440],
              rotateZ: [0, 180, 360, 540, 720],
              scale: [3, 2.5, 1.8, 1.2, 1],
              opacity: [0, 1, 1, 1, 1],
            }
      }
      transition={{
        duration: 5,
        ease: "easeInOut",
      }}
      onAnimationComplete={() => setIntroDone(true)}
      style={
        introDone
          ? {
              left,
              top,
              rotate,
              scale,
              opacity,
            }
          : {}
      }
    >
      <img src="/coin.png" alt="Journey Coin" />
    </motion.div>
  );
}