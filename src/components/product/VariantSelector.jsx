import { optionLabel, optionObj } from '../../utils/variants'
import { cn } from '../../utils/cn'

export default function VariantSelector({ variants = [], selection, onChange }) {
  if (!variants.length) return null
  return (
    <div className="space-y-5">
      {variants.map((v) => (
        <fieldset key={v.name}>
          <legend className="field-label">
            {v.name}: <span className="font-normal normal-case tracking-normal text-muted">{selection[v.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {v.options.map((o) => {
              const opt = optionObj(o)
              const label = optionLabel(o)
              const active = selection[v.name] === label
              const disabled = opt.available === false
              return (
                <button
                  key={label}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => onChange({ ...selection, [v.name]: label })}
                  className={cn(
                    'min-h-11 min-w-11 border px-4 text-[13px] transition',
                    active ? 'border-ink bg-ink text-ivory' : 'border-line text-charcoal hover:border-ink',
                    disabled && 'line-through opacity-40',
                  )}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
