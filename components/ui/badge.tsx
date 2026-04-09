import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', {
  variants: {
    variant: {
      default: 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
      secondary: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
      easy: 'bg-success-100 text-success-700',
      medium: 'bg-warning-100 text-warning-700',
      hard: 'bg-error-100 text-error-700'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

type BadgeProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>

const Badge = ({ className, variant, ...props }: BadgeProps) => <div className={cn(badgeVariants({ variant }), className)} {...props} />

export { Badge, badgeVariants }
