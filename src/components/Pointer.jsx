import { Pointer } from "@/components/ui/pointer";
import { Pointer as PointerIcon } from "lucide-react";
import { motion } from "motion/react"

export default function PointerComp() {
  return (
    <Pointer>
      <motion.div
        animate={{
          scale: [0.8, 1, 0.8],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <PointerIcon />
      </motion.div>
    </Pointer>
  );
}
