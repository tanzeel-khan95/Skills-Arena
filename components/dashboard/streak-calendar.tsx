export const StreakCalendar = () => (
  <div className="grid grid-cols-7 gap-1">
    {Array.from({ length: 28 }).map((_, index) => (
      <div key={index} className={`h-5 rounded ${index % 3 === 0 ? 'bg-primary-500/70' : 'bg-neutral-200 dark:bg-neutral-800'}`} />
    ))}
  </div>
)
