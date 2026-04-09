'use client'

type Props = {
  code: string
  onChange: (value: string) => void
}

export const CodeEditor = ({ code, onChange }: Props) => (
  <textarea
    aria-label="Code editor"
    value={code}
    onChange={(event) => onChange(event.target.value)}
    className="h-full w-full resize-none bg-neutral-950 p-4 font-mono text-sm leading-6 text-neutral-100 outline-none"
  />
)
