type Props = {
  passed: number
  total: number
}

export const TestResults = ({ passed, total }: Props) => (
  <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
    <p className="text-sm font-medium text-neutral-900 dark:text-white">
      {passed}/{total} tests passed
    </p>
    <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">Run code to update this result</p>
  </div>
)
