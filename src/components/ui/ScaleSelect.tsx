interface ScaleOption {
  value: number
  label: string
}

interface ScaleSelectProps {
  options: readonly ScaleOption[]
  value: number
  onChange: (value: number) => void
}

export function ScaleSelect({ options, value, onChange }: ScaleSelectProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`
            px-4 py-2 rounded-full border text-sm transition-colors cursor-pointer
            ${value === opt.value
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
