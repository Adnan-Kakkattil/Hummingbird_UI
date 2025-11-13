import { LuActivity, LuBell, LuCalendar, LuCloudLightning, LuDatabase, LuGauge, LuGlobe, LuLayoutDashboard, LuServer, LuSettings } from 'react-icons/lu'
import { PiBirdBold } from 'react-icons/pi'

const sidebarItems = [
  { icon: LuLayoutDashboard, label: 'Dashboard', active: true },
  { icon: LuServer, label: 'Infrastructure' },
  { icon: LuDatabase, label: 'Databases' },
  { icon: LuCloudLightning, label: 'Alerts' },
  { icon: LuActivity, label: 'SLOs' },
  { icon: LuGauge, label: 'Metrics' },
  { icon: LuCalendar, label: 'Runbooks' },
  { icon: LuSettings, label: 'Settings' },
]

const highlightCards = [
  {
    title: 'Operational Health',
    value: '99.98%',
    trend: '+0.4%',
    status: 'Stable',
    accent: 'from-primary-400 to-accent-400',
  },
  {
    title: 'Active Incidents',
    value: '02',
    trend: '1 new',
    status: 'Responding',
    accent: 'from-accent-500 to-primary-500',
  },
  {
    title: 'Change Success Rate',
    value: '94%',
    trend: '+6%',
    status: 'On track',
    accent: 'from-primary-300 to-primary-600',
  },
]

const services = [
  { name: 'API Gateway', status: 'Operational', latency: '112ms', sla: '99.96%' },
  { name: 'Auth Service', status: 'Degraded', latency: '389ms', sla: '98.21%' },
  { name: 'Notification', status: 'Operational', latency: '86ms', sla: '99.89%' },
  { name: 'Analytics', status: 'Maintenance', latency: '—', sla: '99.12%' },
]

const incidents = [
  { id: 'INC-2487', severity: 'P1', title: 'Elevated error rates - API Gateway', owner: 'Owen Stone', eta: '17m' },
  { id: 'INC-2482', severity: 'P2', title: 'Auth latency regression', owner: 'Priya Patel', eta: '42m' },
  { id: 'INC-2475', severity: 'P3', title: 'Stale metrics ingestion window', owner: 'Segment Team', eta: '2h' },
]

function App() {
  return (
    <div className="relative flex min-h-screen w-full bg-[#050614]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.22),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(236,72,153,0.18),transparent_50%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/92 to-[#090d1f] opacity-95" />
      </div>

      <aside className="flex w-20 flex-col items-center gap-6 py-8">
        <div className="glass-surface flex h-14 w-14 items-center justify-center text-3xl text-primary-200 shadow-glass">
          <PiBirdBold />
        </div>

        <nav className="flex flex-1 flex-col items-center gap-4">
          {sidebarItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              type="button"
              className={`glass-surface flex h-12 w-12 items-center justify-center text-xl transition-all hover:text-primary-200 ${
                active ? 'border-primary-500/50 text-primary-100 shadow-lg shadow-primary-500/30' : 'text-slate-400'
              }`}
              aria-label={label}
            >
              <Icon />
            </button>
          ))}
        </nav>

        <div className="glass-surface flex h-12 w-12 items-center justify-center text-slate-400 hover:text-primary-200">
          <LuBell />
        </div>
      </aside>

      <div className="flex flex-1 flex-col gap-8 rounded-tl-[2.75rem] bg-white/5 p-10 backdrop-blur-3xl">
        <header className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">SRE Command Center</p>
            <h1 className="text-3xl font-semibold text-slate-100">Hummingbird Monitoring Dashboard</h1>
            <p className="text-sm text-slate-400">Real-time visibility across infrastructure, services, and on-call operations</p>
          </div>

          <div className="glass-surface ml-auto flex w-full max-w-sm items-center gap-4 border-transparent bg-white/10 px-5 py-4 text-left sm:w-auto">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400/80 to-accent-500/80 text-lg font-semibold text-white">
              AS
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-white">Alex Summers</span>
              <span className="text-xs text-slate-300">Site Reliability Lead</span>
            </div>
            <span className="ml-auto rounded-full bg-primary-500/20 px-3 py-1 text-xs font-medium text-primary-200">
              On Call
            </span>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {highlightCards.map((card) => (
            <div key={card.title} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-20`} />
              <div className="relative flex flex-col gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-300">{card.title}</p>
                  <p className="mt-2 text-4xl font-semibold text-white">{card.value}</p>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-primary-100">{card.status}</span>
                  <span className="text-accent-200">{card.trend}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="glass-surface flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Service Health Overview</h2>
              <button
                type="button"
                className="rounded-full border border-white/15 px-4 py-1 text-xs font-medium text-slate-300 transition hover:border-primary-400/60 hover:text-primary-100"
              >
                View All
              </button>
            </div>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name} className="glass-surface flex items-center justify-between border-white/10 bg-white/5 px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{service.name}</p>
                    <p className="text-xs text-slate-400">Latency {service.latency === '—' ? 'pending' : service.latency}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        service.status === 'Operational'
                          ? 'bg-primary-500/10 text-primary-200'
                          : service.status === 'Degraded'
                            ? 'bg-accent-500/10 text-accent-200'
                            : 'bg-slate-500/10 text-slate-200'
                      }`}
                    >
                      {service.status}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">SLA {service.sla}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-surface flex flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Active Incidents</h2>
              <button
                type="button"
                className="rounded-full border border-white/15 px-4 py-1 text-xs font-medium text-slate-300 transition hover:border-primary-400/60 hover:text-primary-100"
              >
                Incident Log
              </button>
            </div>

            <ul className="space-y-4">
              {incidents.map((incident) => (
                <li key={incident.id} className="glass-surface flex flex-col gap-2 border-white/10 bg-white/5 px-5 py-4">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold tracking-widest text-primary-100">{incident.id}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                        incident.severity === 'P1'
                          ? 'bg-accent-500/20 text-accent-100'
                          : incident.severity === 'P2'
                            ? 'bg-primary-500/20 text-primary-100'
                            : 'bg-slate-500/20 text-slate-100'
                      }`}
                    >
                      {incident.severity}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">{incident.title}</p>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Owner {incident.owner}</span>
                    <span className="text-primary-100">ETA {incident.eta}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="glass-surface grid gap-6 p-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Reliability Score</h2>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <LuGlobe />
                Global
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
              <div className="flex items-end justify-between">
                {[70, 82, 76, 88, 92, 90, 96].map((score, index) => (
                  <div key={score} className="flex flex-col items-center gap-2">
                    <div className="flex h-28 w-8 items-end overflow-hidden rounded-full bg-white/10">
                      <div
                        className="w-full rounded-full bg-gradient-to-t from-primary-500 to-accent-400"
                        style={{ height: `${score}%` }}
                      />
                    </div>
                    <span className="text-[10px] uppercase text-slate-400">W{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Change Calendar</h2>
              <span className="rounded-full bg-primary-500/15 px-4 py-1 text-xs font-medium text-primary-100">This Week</span>
            </div>

            <div className="grid gap-3 text-sm text-slate-300">
              {[
                { day: 'Mon', change: 'Deploy auth service patch', owner: 'Priya Patel', time: '08:30 UTC' },
                { day: 'Wed', change: 'K8s node rotation', owner: 'Ops Team', time: '19:00 UTC' },
                { day: 'Thu', change: 'Analytics schema migration', owner: 'Data Eng', time: '22:00 UTC' },
                { day: 'Sat', change: 'Scheduled DR runbook', owner: 'SRE Guild', time: '04:00 UTC' },
              ].map((event) => (
                <div key={event.change} className="glass-surface flex items-center justify-between border-white/10 bg-white/5 px-5 py-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{event.day}</p>
                    <p className="font-medium text-white">{event.change}</p>
                  </div>
                  <div className="text-right">
                    <p>{event.owner}</p>
                    <p className="text-xs text-primary-100">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App

