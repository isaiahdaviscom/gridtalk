import { infrastructureItems } from '../data/infrastructureData'
import { useInfrastructureStore } from '../store/useInfrastructureStore'

export function InfoPanel() {
  const selectedId = useInfrastructureStore((state) => state.selectedInfrastructureId)
  const clearSelection = useInfrastructureStore((state) => state.clearSelection)
  const selectedInfrastructure = infrastructureItems.find((item) => item.id === selectedId) ?? null

  if (!selectedInfrastructure) {
    return (
      <aside className="h-full rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Infrastructure Panel</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">Select an infrastructure object in the 3D scene.</p>
      </aside>
    )
  }

  return (
    <aside className="h-full rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Infrastructure Panel</h2>
        <button
          type="button"
          onClick={clearSelection}
          className="rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200"
        >
          Clear
        </button>
      </div>

      <h3 className="mt-4 text-xl font-semibold text-slate-100">{selectedInfrastructure.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedInfrastructure.description}</p>

      <h4 className="mt-4 text-sm font-medium uppercase tracking-[0.14em] text-slate-400">Key Learning Points</h4>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
        {selectedInfrastructure.learningNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </aside>
  )
}
