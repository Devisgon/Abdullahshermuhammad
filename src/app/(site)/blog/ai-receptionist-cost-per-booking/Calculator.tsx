'use client';
import { useState } from 'react';
const fields = [
  ['Incoming calls', 300],
  ['AI-handled calls', 200],
  ['Average call minutes', 3],
  ['Phone charges ($)', 35],
  ['AI and voice ($)', 65],
  ['Automation and CRM ($)', 20],
  ['Hosting and monitoring ($)', 30],
  ['Callbacks', 60],
  ['Minutes per callback', 5],
  ['Labor per hour ($)', 30],
  ['Maintenance ($)', 50],
  ['Confirmed bookings', 70],
  ['Completed jobs', 56],
  ['Contribution per job ($)', 120],
  ['One-time setup ($)', 2400],
  ['Setup allocation (months)', 24],
] as const;
const initial = fields.map(([, value]) => String(value));
const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
export default function Calculator() {
  const [values, set] = useState(initial);
  const nums = values.map(Number);
  const [
    incoming,
    calls,
    minutes,
    phone,
    voice,
    workflow,
    hosting,
    callbacks,
    duration,
    wage,
    maintenance,
    booked,
    jobs,
    contribution,
    setup,
    months,
  ] = nums;
  const labor = (callbacks * duration * wage) / 60;
  const total = phone + voice + workflow + hosting + maintenance + labor;
  const invalid =
    values.includes('') ||
    nums.some((v) => v < 0 || !Number.isFinite(v)) ||
    [incoming, calls, callbacks, booked, jobs, months].some(
      (v) => !Number.isInteger(v),
    ) ||
    calls > incoming ||
    booked > calls ||
    jobs > booked ||
    months < 1;
  const ratio = (a: number, b: number) => (b ? money.format(a / b) : '—');
  const results = [
    ['Monthly callback labor', money.format(labor)],
    ['Operating cost', money.format(total)],
    ['Cost per AI call', ratio(total, calls)],
    ['Cost per confirmed booking', ratio(total, booked)],
    ['Per booking with setup', ratio(total + setup / months, booked)],
    ['Cost per completed job', ratio(total, jobs)],
    [
      'Bookings per AI call',
      calls ? ((100 * booked) / calls).toFixed(1) + '%' : '—',
    ],
    [
      'Callbacks per 100 AI calls',
      calls ? ((100 * callbacks) / calls).toFixed(1) : '—',
    ],
    ['AI call minutes', (calls * minutes).toFixed(1)],
    [
      'Contribution after operations',
      money.format(jobs * contribution - total),
    ],
  ];
  return (
    <section
      className="rounded-2xl bg-subtle p-5 text-base"
      aria-label="Monthly receptionist costs in US dollars"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([label], i) => (
          <label key={label}>
            {label}
            <input
              type="number"
              min={i === 15 ? 1 : 0}
              step={[0, 1, 7, 11, 12, 15].includes(i) ? 1 : 'any'}
              className="block w-full rounded-lg border border-edge-strong bg-panel px-3 py-2 text-ink"
              value={values[i]}
              onChange={(e) =>
                set(values.map((v, j) => (j === i ? e.target.value : v)))
              }
            />
          </label>
        ))}
      </div>
      <div aria-live="polite" className="my-5 rounded-lg bg-panel p-4">
        {invalid ? (
          <p>
            Use nonnegative values and whole counts. Allow at least one month.
            Check that incoming calls cover AI calls, AI calls cover bookings
            and bookings cover completed jobs.
          </p>
        ) : (
          <dl>
            {results.map(([label, value]) => (
              <div
                className="flex flex-wrap justify-between gap-x-4 border-b border-edge py-2"
                key={label}
              >
                <dt>{label}</dt>
                <dd className="font-bold text-highlight">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <p>
        A dash means there are no calls, bookings or jobs to divide by. This
        worksheet assumes at most one new booking per AI call.
      </p>
      <button
        type="button"
        onClick={() => set(initial)}
        className="mt-4 rounded-lg bg-brand px-4 py-2 text-white"
      >
        Reset example
      </button>
    </section>
  );
}
