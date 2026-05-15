import { Header } from './Header'
import { Hero } from './Hero'
import { SceneCanvas } from '../scene/SceneCanvas'
import { InfoPanel } from '../panels/InfoPanel'

export function AppShell() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <Hero />
      <main className="px-6 pb-8">
        <div className="mx-auto grid h-[calc(100vh-220px)] min-h-[520px] w-full max-w-7xl gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="h-full">
            <SceneCanvas />
          </section>
          <section className="h-full">
            <InfoPanel />
          </section>
        </div>
      </main>
    </div>
  )
}
