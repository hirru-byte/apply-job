'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

import { ArrowUpRight } from './arrow-up-right';

export function HeroVisual({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="relative "
    >
      <motion.div initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, ease: 'easeOut' }} className="absolute inset-0 bg-primary/20" />

      <motion.div initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }} className="absolute inset-0 ">
        <Image
          src="/person.png"
          alt="Hero Visual"
          width={360}
          height={340}
          className="absolute right-0 z-20"
          style={{ width: 'auto', height: 'auto' }}
          loading="eager"
        />
      </motion.div>

      <div className="grid grid-cols-2 w-fit relative">
        {/* Magenta “GetHired” square */}
        <motion.div initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }} className="flex aspect-square w-[100px] sm:w-[160px] items-center justify-center bg-slate-800">
          <span className="text-base font-semibold text-white">#GetHired</span>
        </motion.div>

        <div className="flex aspect-square w-[100px] sm:w-[160px] items-center justify-center bg-transparent" />
        <div className="flex aspect-square w-[100px] sm:w-[160px] items-center justify-center bg-transparent" />

        {/* Black block with arrow */}
        <motion.div
          initial={{ opacity: 0, y: 12, boxShadow: '0px 0px 0px 0px oklch(0.67 0.13 61.29)' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 1 }}
          whileHover={{ boxShadow: '10px 10px 0px 0px oklch(0.67 0.13 61.29)' }}

          className="cursor-pointer aspect-square w-[100px] sm:w-[160px] rounded-none bg-secondary/70 flex items-center justify-center">
          <ArrowUpRight className="size-10 text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
}

