type Props = {
  timeComplexity: string
  spaceComplexity: string
}

export const MetricsDashboard = ({ timeComplexity, spaceComplexity }: Props) => (
  <div className="grid gap-3 sm:grid-cols-2">
    <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <p className="text-xs text-neutral-500">Time complexity</p>
      <p className="mt-1 text-sm font-semibold">{timeComplexity}</p>
    </div>
    <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
      <p className="text-xs text-neutral-500">Space complexity</p>
      <p className="mt-1 text-sm font-semibold">{spaceComplexity}</p>
    </div>
  </div>
)
