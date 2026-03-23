interface Option {
  value: string
  label: string
}

interface PillSelectProps {
  options: readonly Option[]
  value: string | string[]
  onChange: (value: string) => void
  multiple?: boolean
}

export function PillSelect({ options, value, onChange, multiple }: PillSelectProps) {
  const isSelected = (v: string) =>
    multiple ? (value as string[]).includes(v) : value === v

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`
            px-4 py-2 rounded-full border text-sm transition-colors cursor-pointer
            ${isSelected(opt.value)
              ? 'border-gray-900 bg-gray-900 text-white'
              : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            }
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
