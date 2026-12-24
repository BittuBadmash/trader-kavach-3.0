import { useEffect, useMemo, useState } from 'react';
import DashboardHybrid from './DashboardHybrid';
import './dashboard-experience.css';

const JOURNAL_KEY = 'trader_kavach_journal';
const MISSION_KEY = 'trader_kavach_mission';
const PROFILE_KEY = 'trader_kavach_currency_profile';
const SYSTEM_KEY = 'trader_kavach_fixed_system';
const PLAN_KEY = 'trader_kavach_daily_plan';
const ROUTINE_KEY = 'trader_kavach_daily_routine';

const today = () => new Date().toLocaleDateString('en-CA');
const num = value => Number(value) || 0;
const usd = value => '$' + num(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signedUsd = value => (num(value) >= 0 ? '+' : '-') + usd(Math.abs(num(value)));
const defaults = {
  symbol: 'XAUUSD',
  style: 'Scalping',
  strategy: 'SMC / MSS confirmation',
  timeframe: 'M1',
  session: 'New York',
  targetPips: 20,
  maxTrades: 3,
  maxConsecutiveLosses: 2,
  riskPerTrade: 0.5,
  reviewTime: 'After session'
};

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value == null ? fallback : value;
  } catch {
    return fallback;
  }
}

function makePlan(mission, profile, system, date) {
  const start = num(mission.startingCapital);
  const target = num(mission.targetCapital);
  const days = num(mission.days);
  const remainingDays = Math.max(0, days);
  const dailyCapitalObjective = num(mission.dailyTarget) || (days > 0 && target > start ? (target - start) / days : 0);
  return {
    date,
    createdAt: new Date().toISOString(),
    source: 'fixed-system',
    symbol: system.symbol,
    style: system.style,
    strategy: system.strategy,
    timeframe: system.timeframe,
    session: system.session || profile.session || 'Not set',
    targetPips: num(system.targetPips),
    dailyLossLimit: num(mission.dailyLossLimit),
    riskPerTrade: num(system.riskPerTrade || mission.riskPerTrade),
    maxTrades: num(system.maxTrades ?? profile.maxTradesPerDay),
    maxConsecutiveLosses: num(system.maxConsecutiveLosses ?? profile.maxConsecutiveLosses),
    rr: profile.rules?.rr || '1:2',
    dailyCapitalObjective,
    remainingDays
  };
}

function Metric({ label, value, note, tone = '' }) {
  return <div className="tkx-metric"><span>{label}</span><strong className={tone}>{value}</strong><small>{note}</small></div>;
}

function Progress({ value, label, right }) {
  const width = Math.max(0, Math.min(100, value || 0));
  return <div className="tkx-progress-wrap"><div className="tkx-progress-label"><span>{label}</span><b>{right}</b></div><div className="tkx-progress"><i style={{ width: width + '%' }} /></div></div>;
}

export default function DashboardExperience({ user, isPremium, onPremiumActivated }) {
  const [active, setActive] = useState('overview');
  const [journal, setJournal] = useState([]);
  const [mission, setMission] = useState({});
  const [profile, setProfile] = useState({});
  const [system, setSystem] = useState(defaults);
  const [plan, setPlan] = useState(null);
  const [routine, setRoutine] = useState({});
  const [notice, setNotice] = useState('');
  const [trade, setTrade] = useState({ symbol: 'XAUUSD', side: 'BUY', entry: '', exit: '', sl: '', tp: '', pips: '', amount: '', setup: '', emotion: 'CALM', note: '' });

  useEffect(() => {
    const m = readJson(MISSION_KEY, {});
    const p = readJson(PROFILE_KEY, {});
    const savedSystem = readJson(SYSTEM_KEY, {});
    const s = {
      ...defaults,
      ...savedSystem,
      session: savedSystem.session ?? p.session ?? defaults.session,
      maxTrades: savedSystem.maxTrades ?? p.maxTradesPerDay ?? defaults.maxTrades,
      maxConsecutiveLosses: savedSystem.maxConsecutiveLosses ?? p.maxConsecutiveLosses ?? defaults.maxConsecutiveLosses,
      riskPerTrade: savedSystem.riskPerTrade ?? m.riskPerTrade ?? defaults.riskPerTrade
    };
    const j = readJson(JOURNAL_KEY, []);
    const r = readJson(ROUTINE_KEY, null);
    setMission(m);
    setProfile(p);
    setSystem(s);
    setJournal(Array.isArray(j) ? j : []);
    setRoutine(r?.date === today() ? r.items || {} : {});
    const existing = readJson(PLAN_KEY, null);
    if (existing?.date === today()) setPlan(existing);
    else {
      const next = makePlan(m, p, s, today());
      localStorage.setItem(PLAN_KEY, JSON.stringify(next));
      setPlan(next);
    }
  }, []);

  const saveJournal = next => {
    setJournal(next);
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(next));
  };

  const todayTrades = useMemo(() => journal.filter(item => item.date === today()), [journal]);
  const todayPnl = todayTrades.reduce((sum, item) => sum + (item.result === 'PROFIT' ? 1 : -1) * num(item.amount), 0);
  const todayPips = todayTrades.reduce((sum, item) => sum + num(item.pips), 0);
  const wins = journal.filter(item => item.result === 'PROFIT').length;
  const losses = journal.filter(item => item.result === 'LOSS').length;
  const netPnl = journal.reduce((sum, item) => sum + (item.result === 'PROFIT' ? 1 : -1) * num(item.amount), 0);
  const winRate = journal.length ? wins / journal.length * 100 : 0;
  const grossProfit = journal.filter(item => item.result === 'PROFIT').reduce((sum, item) => sum + num(item.amount), 0);
  const grossLoss = journal.filter(item => item.result === 'LOSS').reduce((sum, item) => sum + num(item.amount), 0);
  const profitFactor = grossLoss ? (grossProfit / grossLoss).toFixed(2) : grossProfit ? '∞' : '—';
  const planData = plan || makePlan(mission, profile, system, today());
  const lossUsed = Math.max(0, -todayPnl);
  const lossLimit = num(planData.dailyLossLimit);
  const tradeLimit = num(planData.maxTrades);
  const maxLosses = num(planData.maxConsecutiveLosses);
  const orderedToday = [...todayTrades].sort((a, b) => num(b.id) - num(a.id));
  let consecutiveLosses = 0;
  for (const item of orderedToday) {
    if (item.result !== 'LOSS') break;
    consecutiveLosses += 1;
  }
  const stopReason = lossLimit > 0 && lossUsed >= lossLimit
    ? 'Daily loss limit reached'
    : tradeLimit > 0 && todayTrades.length >= tradeLimit
      ? 'Maximum trades reached'
      : maxLosses > 0 && consecutiveLosses >= maxLosses
        ? 'Consecutive loss limit reached'
        : '';
  const targetReached = num(planData.targetPips) > 0 && todayPips >= num(planData.targetPips);
  const capital = num(mission.startingCapital) + netPnl;
  const targetCapital = num(mission.targetCapital);
  const capitalProgress = targetCapital > num(mission.startingCapital)
    ? Math.max(0, (capital - num(mission.startingCapital)) / (targetCapital - num(mission.startingCapital)) * 100)
    : 0;
  const name = user?.displayName || user?.email?.split('@')[0] || 'Trader';
  const dateLabel = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  function updateSystem(field, value) {
    setSystem(current => ({ ...current, [field]: value }));
  }

  function saveSystem(event) {
    event.preventDefault();
    const next = {
      ...system,
      targetPips: Math.max(0, num(system.targetPips)),
      maxTrades: Math.max(0, num(system.maxTrades)),
      maxConsecutiveLosses: Math.max(0, num(system.maxConsecutiveLosses)),
      riskPerTrade: Math.max(0, num(system.riskPerTrade))
    };
    localStorage.setItem(SYSTEM_KEY, JSON.stringify(next));
    setSystem(next);
    setNotice('Fixed system saved. Today’s plan stays unchanged; the new settings apply to tomorrow’s plan.');
  }

  function addTrade(event) {
    event.preventDefault();
    const amount = Number(trade.amount);
    if (!Number.isFinite(amount) || trade.amount === '') {
      setNotice('Enter the actual trade P&L in USD. Use a negative number for a loss.');
      return;
    }
    const item = {
      ...trade,
      id: Date.now(),
      date: today(),
      amount: Math.abs(amount),
      pips: num(trade.pips),
      result: amount >= 0 ? 'PROFIT' : 'LOSS',
      source: 'Manual',
      createdAt: new Date().toISOString()
    };
    saveJournal([item, ...journal]);
    setTrade({ symbol: planData.symbol || 'XAUUSD', side: 'BUY', entry: '', exit: '', sl: '', tp: '', pips: '', amount: '', setup: '', emotion: 'CALM', note: '' });
    setNotice('Trade saved. Today’s plan and analytics have been updated.');
  }

  function toggleRoutine(key) {
    const next = { ...routine, [key]: !routine[key] };
    setRoutine(next);
    localStorage.setItem(ROUTINE_KEY, JSON.stringify({ date: today(), items: next }));
  }

  function exportJournal() {
    const fields = ['date', 'symbol', 'side', 'entry', 'exit', 'sl', 'tp', 'pips', 'amount', 'result', 'setup', 'emotion', 'note'];
    const csv = [fields.join(','), ...journal.map(row => fields.map(key => '"' + String(row[key] ?? '').replace(/"/g, '""') + '"').join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'traderkavach-journal.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const nav = [
    ['overview', '⌂', 'Overview'],
    ['plan', '◷', 'Today’s Plan'],
    ['journal', '▤', 'Trade Journal'],
    ['analytics', '▥', 'Analytics'],
    ['risk', '◈', 'Risk Center'],
    ['routine', '✓', 'Routine'],
    ['settings', '⚙', 'Fixed System'],
    ['classic', '↗', 'More Tools']
  ];

  // Keep the new command center as the default workspace for every signed-in user.
  // Subscription and Cashfree flows remain unchanged; payment actions stay in More Tools.

  if (active === 'classic') {
    return <div className="tkx-classic"><button className="tkx-back" onClick={() => setActive('overview')}>← Back to Command Center</button><DashboardHybrid user={user} isPremium={isPremium} onPremiumActivated={onPremiumActivated} /></div>;
  }

  return (
    <div className="tkx-app">
      <aside className="tkx-sidebar">
        <div className="tkx-brand"><div className="tkx-mark">TK</div><div><b>TRADER<span>KAVACH</span></b><small>PERSONAL TRADING OS</small></div></div>
        <div className="tkx-user"><div className="tkx-avatar">{name.slice(0, 1).toUpperCase()}</div><div><b>{name}</b><small>Premium workspace</small></div><span className="tkx-online" /></div>
        <nav className="tkx-nav">{nav.map(([id, icon, label]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => setActive(id)}><span>{icon}</span>{label}{id === 'plan' && <i>NEW</i>}</button>)}</nav>
        <div className="tkx-sidebar-bottom"><div className="tkx-system-status"><span /> FIXED SYSTEM ACTIVE</div><small>PLAN · EXECUTE · REVIEW</small></div>
      </aside>

      <main className="tkx-main">
        <header className="tkx-topbar"><div><small>WORKSPACE / {nav.find(item => item[0] === active)?.[2].toUpperCase()}</small><h1>{active === 'overview' ? 'Your trading command center' : nav.find(item => item[0] === active)?.[2]}</h1></div><div className="tkx-top-actions"><span className="tkx-date">{dateLabel}</span><span className="tkx-auto"><i /> AUTO PLAN</span></div></header>
        {notice && <div className="tkx-notice"><span>{notice}</span><button onClick={() => setNotice('')}>×</button></div>}

        {active === 'overview' && <div className="tkx-page">
          <section className="tkx-welcome"><div><span className="tkx-kicker">MY DAILY PLAN · AUTO GENERATED</span><h2>{num(planData.targetPips)} PIP CHALLENGE</h2><p>Your trading day, risk limits and execution rules — organised in one place.</p><div className="tkx-welcome-meta"><span>◷ {planData.session || 'Session not set'}</span><span>◆ {planData.symbol}</span><span>▣ {planData.timeframe}</span></div></div><div className="tkx-day-target"><small>TODAY’S PIP OBJECTIVE</small><strong>{num(planData.targetPips)} <i>PIPS</i></strong><span>{targetReached ? 'Objective reached — protect the day.' : 'A goal, never a reason to force a trade.'}</span></div></section>
          <section className="tkx-metrics">
            <Metric label="DAILY LOSS ALLOWANCE" value={usd(lossLimit)} note={lossLimit ? usd(Math.max(0, lossLimit - lossUsed)) + ' remaining' : 'Set your daily limit'} tone="tkx-tone-green" />
            <Metric label="RISK PER TRADE" value={num(planData.riskPerTrade) + '%'} note="From your fixed system" />
            <Metric label="TRADES LEFT" value={tradeLimit ? Math.max(0, tradeLimit - todayTrades.length) : '—'} note={todayTrades.length + ' executed today'} />
            <Metric label="TODAY’S NET P&L" value={signedUsd(todayPnl)} note={todayPips.toFixed(1) + ' net pips'} tone={todayPnl >= 0 ? 'tkx-tone-green' : 'tkx-tone-red'} />
          </section>
          <section className="tkx-grid-main">
            <div className="tkx-card tkx-plan-card"><div className="tkx-card-head"><div><span className="tkx-kicker">AUTO-GENERATED DAILY PLAN</span><h3>Daily execution plan</h3></div><span className="tkx-chip tkx-chip-green">FIXED RULES</span></div><div className="tkx-plan-stats"><div><small>PROFIT OBJECTIVE</small><b>{num(planData.targetPips)} pips</b></div><div><small>MAXIMUM LOSS</small><b>{usd(lossLimit)}</b></div><div><small>MAX TRADES</small><b>{tradeLimit || 'Not set'}</b></div><div><small>MINIMUM R:R</small><b>{planData.rr || 'Not set'}</b></div></div><div className="tkx-rule-list"><div><span>01</span><p><b>Instrument & setup</b><small>{planData.symbol} · {planData.strategy} · {planData.timeframe}</small></p></div><div><span>02</span><p><b>Trading window</b><small>{planData.session || 'Configure your preferred session'}</small></p></div><div><span>03</span><p><b>Execution discipline</b><small>Only take trades that match your saved strategy. No revenge entries.</small></p></div></div><button className="tkx-primary" onClick={() => setActive('plan')}>OPEN EXECUTION PLAN <span>→</span></button></div>
            <div className="tkx-stack"><div className="tkx-card tkx-progress-card"><div className="tkx-card-head"><div><span className="tkx-kicker">TODAY’S EXECUTION</span><h3>Session progress</h3></div><span className="tkx-chip">{stopReason ? 'STOP' : targetReached ? 'TARGET HIT' : 'IN SESSION'}</span></div><Progress value={num(planData.targetPips) ? Math.max(0, todayPips / num(planData.targetPips) * 100) : 0} label="Pip objective" right={todayPips.toFixed(1) + ' / ' + num(planData.targetPips)} /><Progress value={tradeLimit ? todayTrades.length / tradeLimit * 100 : 0} label="Trade allowance" right={todayTrades.length + ' / ' + (tradeLimit || '—')} /><div className={'tkx-stop-banner ' + (stopReason ? 'danger' : targetReached ? 'success' : '')}><b>{stopReason || (targetReached ? 'Daily objective reached' : 'Risk controls active')}</b><small>{stopReason ? 'No new trades should be taken today.' : targetReached ? 'Consider ending the session and reviewing execution.' : 'Your saved limits define when to stop.'}</small></div></div><div className="tkx-card tkx-capital-card"><div className="tkx-card-head"><div><span className="tkx-kicker">CAPITAL MISSION</span><h3>Capital roadmap</h3></div></div><div className="tkx-capital-values"><strong>{usd(capital)}</strong><span>of {usd(targetCapital)}</span></div><Progress value={capitalProgress} label="Mission progress" right={capitalProgress.toFixed(1) + '%'} /></div></div>
          </section>
          <section className="tkx-card tkx-lower-card"><div className="tkx-card-head"><div><span className="tkx-kicker">RECENT ACTIVITY</span><h3>Recent trade activity</h3></div><button className="tkx-link" onClick={() => setActive('journal')}>OPEN JOURNAL →</button></div>{journal.length ? <div className="tkx-table-wrap"><table><thead><tr><th>DATE</th><th>MARKET</th><th>SIDE</th><th>RESULT</th><th>PIPS</th><th>P&L</th></tr></thead><tbody>{journal.slice(0, 5).map(item => <tr key={item.id}><td>{item.date}</td><td>{item.symbol}</td><td>{item.side}</td><td><span className={item.result === 'PROFIT' ? 'tkx-tone-green' : 'tkx-tone-red'}>{item.result}</span></td><td>{num(item.pips).toFixed(1)}</td><td className={item.result === 'PROFIT' ? 'tkx-tone-green' : 'tkx-tone-red'}>{signedUsd(item.result === 'PROFIT' ? item.amount : -item.amount)}</td></tr>)}</tbody></table></div> : <div className="tkx-empty"><b>No trades recorded yet</b><span>Your first trade will appear here after you log it.</span><button onClick={() => setActive('journal')}>LOG FIRST TRADE →</button></div>}</section>
        </div>}

        {active === 'plan' && <div className="tkx-page"><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">PLAN SNAPSHOT · {planData.date}</span><h3>Your rules for today</h3></div><span className="tkx-chip tkx-chip-green">AUTOMATIC</span></div><div className="tkx-plan-detail-grid"><div><small>INSTRUMENT</small><b>{planData.symbol}</b></div><div><small>STYLE / TIMEFRAME</small><b>{planData.style} · {planData.timeframe}</b></div><div><small>STRATEGY</small><b>{planData.strategy}</b></div><div><small>SESSION</small><b>{planData.session}</b></div><div><small>PROFIT OBJECTIVE</small><b>{num(planData.targetPips)} pips</b></div><div><small>DAILY LOSS LIMIT</small><b>{usd(lossLimit)}</b></div><div><small>RISK PER TRADE</small><b>{num(planData.riskPerTrade)}%</b></div><div><small>MAXIMUM TRADES</small><b>{tradeLimit}</b></div><div><small>MAX CONSECUTIVE LOSSES</small><b>{maxLosses}</b></div><div><small>MINIMUM R:R</small><b>{planData.rr}</b></div></div><div className="tkx-plan-note">This plan is a saved snapshot of your fixed system. Changes made in Fixed System settings apply from the next trading day. Profit objectives are goals, not guaranteed outcomes.</div></section><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">SESSION FLOW</span><h3>Follow the same process every day</h3></div></div><div className="tkx-session-steps"><div><b>01</b><strong>Prepare</strong><span>Review market calendar and your strategy rules.</span></div><div><b>02</b><strong>Execute</strong><span>Wait for your setup. Record every closed trade.</span></div><div><b>03</b><strong>Protect</strong><span>Stop at your daily loss, trade or consecutive-loss limit.</span></div><div><b>04</b><strong>Review</strong><span>Record screenshots, emotions and rule adherence.</span></div></div></section></div>}

        {active === 'journal' && <div className="tkx-page"><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">TRADE CAPTURE</span><h3>Log a closed trade</h3></div><span className="tkx-chip">SAVED TO YOUR JOURNAL</span></div><form className="tkx-form-grid" onSubmit={addTrade}><label>Instrument<input value={trade.symbol} onChange={e => setTrade({ ...trade, symbol: e.target.value.toUpperCase() })} required /></label><label>Side<select value={trade.side} onChange={e => setTrade({ ...trade, side: e.target.value })}><option>BUY</option><option>SELL</option></select></label><label>Entry<input value={trade.entry} onChange={e => setTrade({ ...trade, entry: e.target.value })} /></label><label>Exit<input value={trade.exit} onChange={e => setTrade({ ...trade, exit: e.target.value })} /></label><label>Stop loss<input value={trade.sl} onChange={e => setTrade({ ...trade, sl: e.target.value })} /></label><label>Take profit<input value={trade.tp} onChange={e => setTrade({ ...trade, tp: e.target.value })} /></label><label>Net pips<input type="number" step="0.1" value={trade.pips} onChange={e => setTrade({ ...trade, pips: e.target.value })} /></label><label>Actual P&L (USD)<input type="number" step="0.01" value={trade.amount} onChange={e => setTrade({ ...trade, amount: e.target.value })} placeholder="Positive profit / negative loss" required /></label><label>Setup<input value={trade.setup} onChange={e => setTrade({ ...trade, setup: e.target.value })} placeholder="e.g. MSS + OB" /></label><label>Emotion<select value={trade.emotion} onChange={e => setTrade({ ...trade, emotion: e.target.value })}><option>CALM</option><option>CONFIDENT</option><option>FEARFUL</option><option>FOMO</option><option>REVENGE</option></select></label><label className="tkx-wide">Notes<textarea value={trade.note} onChange={e => setTrade({ ...trade, note: e.target.value })} rows="2" /></label><button className="tkx-primary tkx-wide" type="submit">SAVE TRADE TO JOURNAL →</button></form></section><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">TRADE HISTORY</span><h3>All recorded trades</h3></div><button className="tkx-secondary" onClick={exportJournal}>EXPORT CSV ↓</button></div>{journal.length ? <div className="tkx-table-wrap"><table><thead><tr><th>DATE</th><th>MARKET</th><th>SIDE</th><th>SETUP</th><th>EMOTION</th><th>PIPS</th><th>P&L</th></tr></thead><tbody>{journal.map(item => <tr key={item.id}><td>{item.date}</td><td>{item.symbol}</td><td>{item.side}</td><td>{item.setup || '—'}</td><td>{item.emotion || '—'}</td><td>{num(item.pips).toFixed(1)}</td><td className={item.result === 'PROFIT' ? 'tkx-tone-green' : 'tkx-tone-red'}>{signedUsd(item.result === 'PROFIT' ? item.amount : -item.amount)}</td></tr>)}</tbody></table></div> : <div className="tkx-empty">Your journal is ready. Log your first closed trade above.</div>}</section></div>}

        {active === 'analytics' && <div className="tkx-page"><section className="tkx-metrics"><Metric label="TOTAL NET P&L" value={signedUsd(netPnl)} note="All journaled trades" tone={netPnl >= 0 ? 'tkx-tone-green' : 'tkx-tone-red'} /><Metric label="WIN RATE" value={winRate.toFixed(1) + '%'} note={wins + ' wins · ' + losses + ' losses'} /><Metric label="PROFIT FACTOR" value={profitFactor} note="Gross profit / gross loss" /><Metric label="TOTAL TRADES" value={journal.length} note="Manual and imported records" /></section><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">EXECUTION QUALITY</span><h3>Performance snapshot</h3></div></div><div className="tkx-analytics-grid"><div><small>Average trade P&L</small><b>{journal.length ? signedUsd(netPnl / journal.length) : '$0.00'}</b></div><div><small>Today's trades</small><b>{todayTrades.length}</b></div><div><small>Today's pip result</small><b>{todayPips.toFixed(1)} pips</b></div><div><small>Capital mission</small><b>{capitalProgress.toFixed(1)}%</b></div></div><Progress value={winRate} label="Win rate" right={winRate.toFixed(1) + '%'} /><Progress value={capitalProgress} label="Capital mission progress" right={capitalProgress.toFixed(1) + '%'} /></section></div>}

        {active === 'risk' && <div className="tkx-page"><section className="tkx-metrics"><Metric label="LOSS LIMIT" value={usd(lossLimit)} note="Configured daily maximum" /><Metric label="LOSS USED" value={usd(lossUsed)} note={usd(Math.max(0, lossLimit - lossUsed)) + ' remaining'} tone="tkx-tone-red" /><Metric label="CONSECUTIVE LOSSES" value={consecutiveLosses} note={'Limit: ' + (maxLosses || '—')} /><Metric label="TRADES TAKEN" value={todayTrades.length} note={'Limit: ' + (tradeLimit || '—')} /></section><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">RISK GUARD</span><h3>{stopReason || 'Your risk limits are active'}</h3></div><span className={'tkx-chip ' + (stopReason ? 'tkx-chip-red' : 'tkx-chip-green')}>{stopReason ? 'STOP CONDITION' : 'WITHIN LIMITS'}</span></div><Progress value={lossLimit ? lossUsed / lossLimit * 100 : 0} label="Daily loss allowance used" right={lossLimit ? (lossUsed / lossLimit * 100).toFixed(1) + '%' : 'Not configured'} /><div className="tkx-risk-callout">{stopReason ? 'No additional trade should be taken today. Review the session and return on the next planned trading day.' : 'The dashboard monitors your journaled activity. It does not block orders inside MT5 or your broker account.'}</div></section></div>}

        {active === 'routine' && <div className="tkx-page"><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">DAILY PROCESS</span><h3>Execute the routine, not your emotions</h3></div><span className="tkx-chip">{Object.values(routine).filter(Boolean).length}/5 COMPLETE</span></div><div className="tkx-routine-list">{[['prepare','Review news and market calendar'],['plan','Read today’s fixed trading plan'],['levels','Mark key levels and invalidation'],['execute','Trade only approved setups'],['review','Complete post-session journal review']].map(([key,label]) => <label key={key}><input type="checkbox" checked={!!routine[key]} onChange={() => toggleRoutine(key)} /><span>{label}</span></label>)}</div></section></div>}

        {active === 'settings' && <div className="tkx-page"><section className="tkx-card"><div className="tkx-card-head"><div><span className="tkx-kicker">FIXED SYSTEM BUILDER</span><h3>Set your rules once</h3><p>These settings are used to generate future daily plans automatically.</p></div><span className="tkx-chip tkx-chip-green">FIXED MODE</span></div><form className="tkx-form-grid" onSubmit={saveSystem}><label>Instrument<input value={system.symbol} onChange={e => updateSystem('symbol', e.target.value.toUpperCase())} /></label><label>Trading style<select value={system.style} onChange={e => updateSystem('style', e.target.value)}><option>Scalping</option><option>Intraday</option><option>Swing</option></select></label><label>Strategy<input value={system.strategy} onChange={e => updateSystem('strategy', e.target.value)} /></label><label>Execution timeframe<select value={system.timeframe} onChange={e => updateSystem('timeframe', e.target.value)}><option>M1</option><option>M5</option><option>M15</option><option>M30</option><option>H1</option><option>H4</option><option>D1</option></select></label><label>Trading session<input value={system.session} onChange={e => updateSystem('session', e.target.value)} /></label><label>Daily pip objective<input type="number" min="0" step="0.1" value={system.targetPips} onChange={e => updateSystem('targetPips', e.target.value)} /></label><label>Risk per trade (%)<input type="number" min="0" max="10" step="0.1" value={system.riskPerTrade} onChange={e => updateSystem('riskPerTrade', e.target.value)} /></label><label>Maximum trades / day<input type="number" min="0" step="1" value={system.maxTrades} onChange={e => updateSystem('maxTrades', e.target.value)} /></label><label>Maximum consecutive losses<input type="number" min="0" step="1" value={system.maxConsecutiveLosses} onChange={e => updateSystem('maxConsecutiveLosses', e.target.value)} /></label><button className="tkx-primary tkx-wide" type="submit">SAVE FIXED SYSTEM →</button></form><div className="tkx-plan-note">Your current day’s plan is immutable. Saved changes are used when the next daily plan is generated. Capital, subscription and existing Cashfree settings remain separate.</div></section></div>}

        <footer className="tkx-footer"><span>TRADERKAVACH · PERSONAL TRADING OS</span><span>Plan · Execute · Review</span><span>Risk management only — no guaranteed returns.</span></footer>
      </main>
    </div>
  );
}
