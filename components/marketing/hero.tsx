'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

export const Hero = () => (
  <section className="bg-gradient-to-b from-neutral-50 to-white py-24 dark:from-neutral-950 dark:to-neutral-900 sm:py-32">
    <div className="container mx-auto px-4 text-center">
      <motion.h1
        className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Master technical skills through interactive sandboxes
      </motion.h1>
      <motion.p
        className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Stop passively watching tutorials. Solve challenges, visualize algorithms, and get guided hints as you build confidence.
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-10">
        <Link href="/practice" className={buttonVariants({ size: 'xl' })}>
          Start practicing
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </div>
  </section>
)
