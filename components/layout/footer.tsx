import Link from 'next/link'

export const Footer = () => (
  <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
    <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
      <p className="text-sm text-neutral-600 dark:text-neutral-400">Build real skills with interactive practice</p>
      <div className="flex gap-6 text-sm">
        <Link className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white" href="/about">
          About
        </Link>
        <Link className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white" href="/pricing">
          Pricing
        </Link>
        <Link className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white" href="/practice">
          Practice
        </Link>
      </div>
    </div>
  </footer>
)
