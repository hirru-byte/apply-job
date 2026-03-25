'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

import { ArrowUpRight } from './arrow-up-right';

export function HeroVisual({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="relative"
    >
      <motion.div initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, ease: 'easeOut' }} className="absolute inset-0 bg-amber-200" />

      <Image
        src="/person.png"
        alt="Hero Visual"
        width={360}
        height={340}
        style={{ objectFit: 'contain' }}
        className="absolute right-0"
      />

      <div className="grid grid-cols-2 w-fit relative">
        {/* Magenta “GetHired” square */}
        <motion.div initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }} className="flex aspect-square w-[160px] items-center justify-center bg-black">
          <span className="text-sm font-semibold text-white">#GetHired</span>
        </motion.div>

        <div className="flex aspect-square w-[160px] items-center justify-center bg-transparent" />
        <div className="flex aspect-square w-[160px] items-center justify-center bg-transparent" />

        {/* Black block with arrow */}
        <motion.div initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }} className="aspect-square w-[160px] rounded-none bg-accent flex items-center justify-center">
          <ArrowUpRight className="size-10 text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
}

