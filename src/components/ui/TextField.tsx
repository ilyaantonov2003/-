interface TextFieldProps {
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  placeholder?: string
}

export function TextField({ label, hint, value, onChange, multiline, placeholder }: TextFieldProps) {
  const base = 'w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-gray-500 transition-colors'

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-800">{label}</label>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
    </div>
  )
}
