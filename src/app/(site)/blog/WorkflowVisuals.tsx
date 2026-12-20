import { CheckCircle2, ClipboardCheck, FileText, GitBranch, MessageSquare, ShieldCheck } from 'lucide-react';

type FlowProps = {
  id: string;
  title: string;
  description: string;
  intake: [string, string];
  preparation: [string, string];
  decision: [string, string];
  leftLabel: string;
  left: [string, string];
  rightLabel: string;
  right: [string, string];
  outcome: [string, string];
  outcomeLabel?: string;
  leftAction?: 'retry' | 'join' | 'stop';
};

export function WorkflowFlow({ id, title, description, intake, preparation, decision, leftLabel, left, rightLabel, right, outcome, outcomeLabel = 'Continue', leftAction = 'stop' }: FlowProps) {
  const arrow = `url(#${id}-arrow)`;
  function box(x: number, y: number, lines: [string, string], emphasis = false) {
    return <g><rect x={x} y={y} width="280" height="76" rx="16" fill={emphasis ? '#40005b' : '#f7f1f8'} stroke="#a71a7f" strokeWidth="2" />
      <text x={x + 140} y={y + 30} textAnchor="middle" fill={emphasis ? '#fff' : '#40005b'} fontSize="19" fontWeight="700">{lines[0]}</text>
      <text x={x + 140} y={y + 55} textAnchor="middle" fill={emphasis ? '#f3dcec' : '#554e5b'} fontSize="16">{lines[1]}</text></g>;
  }
  const edge = (d: string) => <path d={d} fill="none" stroke="#865276" strokeWidth="2.5" markerEnd={arrow} />;
  return <figure data-workflow-flow={id} className="my-10 overflow-hidden rounded-2xl border border-edge bg-panel">
    <figcaption className="border-b border-edge p-5"><strong className="block text-xl text-link">{title}</strong><span className="mt-2 block text-base leading-6 text-muted">{description}</span></figcaption>
    <div className="overflow-x-auto bg-white p-2" tabIndex={0} aria-label={`${title}. Scroll horizontally on small screens.`}>
      <svg viewBox="0 0 720 660" role="img" aria-labelledby={`${id}-title ${id}-description`} className="mx-auto block w-full min-w-[540px] max-w-[760px]" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
        <title id={`${id}-title`}>{title}</title><desc id={`${id}-description`}>{description} Start: {intake.join('. ')}. Then: {preparation.join('. ')}. Decision: {decision.join(' ')}. {leftLabel}: {left.join('. ')}. {rightLabel}: {right.join('. ')}. Outcome: {outcome.join('. ')}. {leftAction === 'retry' ? 'Resolve the exception before returning to validation.' : leftAction === 'join' ? 'Human approval is required before joining the authorised action path.' : 'The left branch does not automatically continue to the action.'}</desc>
        <defs><marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#865276" /></marker></defs>
        {edge('M360 96 V135')}{edge('M360 211 V250')}
        {edge('M250 305 H160 V405')}{edge('M470 305 H560 V405')}
        {edge('M560 481 V560')}
        {leftAction === 'retry' && edge('M20 443 H8 V173 H220')}
        {leftAction === 'join' && edge('M300 443 H420')}
        {box(220, 20, intake)}{box(220, 135, preparation)}
        <polygon points="360,250 470,305 360,360 250,305" fill="#fcebf6" stroke="#a71a7f" strokeWidth="2" />
        <text x="360" y="300" textAnchor="middle" fill="#40005b" fontSize="18" fontWeight="700">{decision[0]}</text><text x="360" y="324" textAnchor="middle" fill="#40005b" fontSize="18" fontWeight="700">{decision[1]}</text>
        <text x="180" y="292" textAnchor="middle" fill="#554e5b" fontSize="17">{leftLabel}</text><text x="540" y="292" textAnchor="middle" fill="#554e5b" fontSize="17">{rightLabel}</text>
        {box(20, 405, left)}{box(420, 405, right)}{box(420, 560, outcome, true)}
        <text x="570" y="527" fill="#554e5b" fontSize="16">{outcomeLabel}</text>
        {leftAction === 'join' && <text x="360" y="430" textAnchor="middle" fill="#554e5b" fontSize="15">Approved</text>}
        {leftAction === 'stop' && <text x="160" y="514" textAnchor="middle" fill="#554e5b" fontSize="16">No automatic continuation</text>}
      </svg>
    </div>
  </figure>;
}

type Panel = { title: string; detail: string; label: string };
export function ControlIllustration({ id, title, description, panels }: { id: string; title: string; description: string; panels: Panel[] }) {
  const icons = [FileText, GitBranch, ShieldCheck, MessageSquare, ClipboardCheck, CheckCircle2];
  return <figure data-control-illustration={id} className="my-10 rounded-2xl border border-edge bg-subtle p-5 md:p-7">
    <figcaption><strong className="block text-xl text-link">{title}</strong><span className="mt-2 block text-base leading-6 text-muted">{description}</span></figcaption>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{panels.map((panel, i) => { const Icon = icons[i % icons.length]; return <div key={panel.title} className="rounded-xl border border-edge bg-panel p-5"><Icon aria-hidden="true" className="mb-4 h-8 w-8 text-highlight" /><span className="text-xs font-bold uppercase tracking-wider text-muted">{panel.label}</span><h3 className="mt-2 text-lg font-bold text-link">{panel.title}</h3><p className="mt-3 text-base leading-6">{panel.detail}</p></div>; })}</div>
  </figure>;
}
