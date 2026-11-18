
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function ArthtreeLoader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="arthtree-loader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <video
        src="/arthtree-logo.mp4"
        autoPlay
        muted
        playsInline
        className="arthtree-loader-video"
        onEnded={onComplete}
      />
    </motion.div>
  );
}
