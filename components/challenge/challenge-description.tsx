type Props = {
  title: string
  description: string
  complexity: {
    time: string
    space: string
  }
}

export const ChallengeDescription = ({ title, description, complexity }: Props) => (
  <div>
    <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">{title}</h2>
    <p className="mt-3 text-neutral-700 dark:text-neutral-300">{description}</p>
    <div className="mt-6 rounded-lg border border-neutral-200 p-4 text-sm dark:border-neutral-800">
      <p>
        <span className="font-medium">Target time:</span> {complexity.time}
      </p>
      <p className="mt-2">
        <span className="font-medium">Target space:</span> {complexity.space}
      </p>
    </div>
  </div>
)
