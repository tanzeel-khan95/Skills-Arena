const activity = ['Solved Two Sum', 'Completed Sliding Window lesson', 'Maintained 7-day streak']

export const ActivityFeed = () => (
  <ul className="space-y-3">
    {activity.map((item) => (
      <li key={item} className="rounded-lg border border-neutral-200 p-3 text-sm dark:border-neutral-800">
        {item}
      </li>
    ))}
  </ul>
)
