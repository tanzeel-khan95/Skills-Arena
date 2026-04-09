const stats = [
  { label: 'Active learners', value: '50K+' },
  { label: 'Challenges', value: '300+' },
  { label: 'Pattern tracks', value: '12' },
  { label: 'Average rating', value: '4.9/5' }
]

export const Stats = () => (
  <section className="border-y border-neutral-200 py-14 dark:border-neutral-800">
    <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4">
      {stats.map((item) => (
        <div key={item.label} className="text-center">
          <p className="text-3xl font-bold text-neutral-900 dark:text-white">{item.value}</p>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{item.label}</p>
        </div>
      ))}
    </div>
  </section>
)
