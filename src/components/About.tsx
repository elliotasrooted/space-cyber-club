import { Clock3, MapPin, Phone, Star } from 'lucide-react'
import { branches } from '../data/branches'
import { club } from '../data/club'
import { branchGalleries } from '../data/gallery'
import { useBranch } from './BranchContext'
import { Button, Reveal, Section } from './ui'

export function About() {
  const { branch, branchIndex, setBranchId } = useBranch()
  const branchPhotos = branchGalleries[branch.id] ?? []
  const stats = [
    { icon: Star, value: branch.rating ?? '—', label: `${branch.reviews ?? '—'} оценок в 2ГИС` },
    { icon: MapPin, value: `${branchIndex + 1} / ${branches.length}`, label: 'филиал сети' },
    { icon: Clock3, value: '24/7', label: 'работаем круглосуточно' },
    { icon: Phone, value: branch.phone, label: 'телефон филиала' },
  ]

  return (
    <Section id="about" title="Клуб, где всё для игры" lead="Выберите филиал, чтобы увидеть его адрес, телефон и ссылку на карту.">
      <Reveal>
        <div className="mb-8 grid gap-3 sm:grid-cols-3" role="group" aria-label="Выбор филиала">
          {branches.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={item.id === branch.id} onClick={() => setBranchId(item.id)}
              className={`rounded-2xl border p-4 text-left transition ${item.id === branch.id ? 'border-accent bg-accent/15 shadow-glow' : 'border-white/10 bg-panel hover:border-accent/50'}`}>
              <span className="block text-xs text-white/45">Филиал {i + 1}</span>
              <span className="mt-1 block font-semibold">{item.name}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="group relative overflow-hidden rounded-3xl border border-white/10">
            <img src={branchPhotos[0].src} alt={branchPhotos[0].alt} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-xs text-white/80">{branch.name}</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="text-lg leading-relaxed text-white/70">
            <p>{club.name} — сеть компьютерных клубов в Алматы. Выбран филиал: <span className="font-semibold text-white">{branch.name}</span>.</p>
            <p className="mt-3 text-base">{branch.address}</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="min-w-0 rounded-2xl border border-white/10 bg-panel p-4 transition hover:border-accent/50">
                <Icon size={18} className="text-accent-soft" />
                <div className="mt-3 truncate font-display text-xl font-semibold">{value}</div>
                <div className="mt-1 text-sm text-white/55">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {club.payments.map((payment) => <span key={payment} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65">{payment}</span>)}
          </div>
          <Button href={branch.map} className="mt-6"><MapPin size={16} />Открыть филиал на карте</Button>
        </Reveal>
      </div>
    </Section>
  )
}
