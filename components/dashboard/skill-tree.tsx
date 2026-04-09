const patterns = [
  { label: 'Two Pointers', progress: 80 },
  { label: 'Sliding Window', progress: 55 },
  { label: 'Binary Search', progress: 70 }
]

export const SkillTree = () => (
  <div className="space-y-3">
    {patterns.map((pattern) => (
      <div key={pattern.label}>
        <div className="mb-1 flex items-center justify-between text-sm">
          <span>{pattern.label}</span>
          <span className="text-neutral-500">{pattern.progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800">
          <div className="h-full rounded-full bg-primary-600" style={{ width: `${pattern.progress}%` }} />
        </div>
      </div>
    ))}
  </div>
)
