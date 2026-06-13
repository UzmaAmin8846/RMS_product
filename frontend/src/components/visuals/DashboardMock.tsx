/**
 * Themed mock of the RMS Traffic Analysis Dashboard (from the brochure):
 * donut of vehicle categories, class-density pie, vehicle-count bars,
 * and a detection feed tile. Pure SVG/CSS — decorative.
 */
export const DashboardMock = () => (
  <div className="card overflow-hidden p-3 shadow-glass-lg" aria-hidden="true">
    {/* Title bar */}
    <div className="mb-3 flex items-center justify-between rounded-lg bg-navy px-4 py-2">
      <span className="text-sm font-semibold text-white">Traffic Analysis Dashboard</span>
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-pink-soft" />
        <span className="h-2.5 w-2.5 rounded-full bg-pink-soft/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-pink-soft/30" />
      </span>
    </div>

    <div className="grid grid-cols-2 gap-3">
      {/* Donut: categories of vehicles */}
      <div className="rounded-xl bg-mist p-3">
        <p className="mb-2 text-xs font-semibold text-ink">Average Categories of Vehicles</p>
        <div className="flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="h-24 w-24">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#F8FAFC" strokeWidth="14" />
            <circle
              cx="50" cy="50" r="38" fill="none" stroke="#0B1F3A" strokeWidth="14"
              strokeDasharray="178 60" strokeDashoffset="0" transform="rotate(-90 50 50)"
            />
            <circle
              cx="50" cy="50" r="38" fill="none" stroke="#F9A8D4" strokeWidth="14"
              strokeDasharray="44 194" strokeDashoffset="-178" transform="rotate(-90 50 50)"
            />
            <text x="50" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1F3A">75%</text>
          </svg>
        </div>
      </div>

      {/* Pie: class density */}
      <div className="rounded-xl bg-mist p-3">
        <p className="mb-2 text-xs font-semibold text-ink">Vehicles Class Density</p>
        <div className="flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="h-24 w-24">
            <circle cx="50" cy="50" r="40" fill="#F9A8D4" />
            <path d="M50 50 L50 10 A40 40 0 0 1 86 64 Z" fill="#0B1F3A" />
            <path d="M50 50 L86 64 A40 40 0 0 1 64 86 Z" fill="#F472B6" />
          </svg>
        </div>
      </div>

      {/* Bars: vehicle counts */}
      <div className="rounded-xl bg-mist p-3">
        <p className="mb-2 text-xs font-semibold text-ink">Vehicle Counts</p>
        <div className="flex h-20 items-end gap-2">
          {[40, 78, 30, 60, 48].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t bg-navy"
              style={{ height: `${h}%`, opacity: 0.6 + i * 0.08 }}
            />
          ))}
        </div>
      </div>

      {/* Detection feed tile */}
      <div className="relative overflow-hidden rounded-xl bg-navy p-3">
        <p className="mb-2 text-xs font-semibold text-white">Vehicle Detection</p>
        <div className="relative h-20 rounded-lg bg-navy-900">
          {[
            { l: '12%', t: '30%' },
            { l: '48%', t: '55%' },
            { l: '70%', t: '25%' },
          ].map((b, i) => (
            <span
              key={i}
              className="absolute h-5 w-7 rounded border border-pink-soft"
              style={{ left: b.l, top: b.t }}
            />
          ))}
          <span className="absolute bottom-1 right-2 text-[9px] font-mono text-pink-soft">LIVE ●</span>
        </div>
      </div>
    </div>
  </div>
);
