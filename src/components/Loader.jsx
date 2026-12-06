import { GemMark } from './icons/BrandIcons'

export default function Loader({ label = 'Loading' }) {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[60vh] place-items-center">
      <div className="flex flex-col items-center gap-4 text-gold">
        <GemMark size={34} className="animate-pulse" />
        <span className="eyebrow text-subtle">{label}</span>
      </div>
    </div>
  )
}
