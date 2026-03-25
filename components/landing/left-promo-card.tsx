 'use client';

import { ArrowUpRight } from './arrow-up-right';
import { motion } from 'motion/react';

export function LeftPromoCard({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
      className="flex flex-col justify-between gap-24 relative overflow-hidden rounded-none bg-slate-800 p-8"
    >
      <h3 className="text-lg font-semibold text-white">
        Secure a job interview in
        <br />
        your inbox
      </h3>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-white/80">
            GET STARTED
          </p>
          <div className="mt-2 h-px w-32 bg-white/60" />
        </div>
        <div className="text-white">
          <ArrowUpRight className="h-6 w-6" />
        </div>
      </div>
    </motion.div>
  );
}

