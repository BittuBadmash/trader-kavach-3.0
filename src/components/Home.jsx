const features=[
 {icon:'◈',title:'Performance analytics',text:'Track net P&L, win rate, profit factor, average trade and drawdown in one view.'},
 {icon:'⌁',title:'Trade journal',text:'Record entries, exits, position size, setup and emotions. Review the process behind every result.'},
 {icon:'◎',title:'Risk management',text:'Keep risk per trade, daily loss limits and capital targets visible before execution.'},
 {icon:'▦',title:'Trading calendar',text:'See profitable and losing days. Identify patterns in consistency, not just account balance.'},
 {icon:'↗',title:'Trading terminal',text:'Bring charts and your trading workspace together without switching contexts.'},
 {icon:'⇧',title:'MT5 history import',text:'Import exported MT5 CSV or HTML history and review closed-trade performance.'},
];
function EquityChart(){return <div className="tkj-chart"><div className="tkj-chart-head"><span>ACCOUNT PERFORMANCE</span><b>SAMPLE</b></div><svg viewBox="0 0 600 190" preserveAspectRatio="none" aria-label="Illustrative account performance chart"><defs><linearGradient id="tkj-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#258bff" stopOpacity=".28"/><stop offset="1" stopColor="#258bff" stopOpacity="0"/></linearGradient></defs><path d="M0 155 C35 145 42 165 70 132 S115 143 145 115 S180 130 210 95 S245 112 280 82 S320 103 350 65 S390 83 425 55 S460 70 495 35 S540 52 600 14 L600 190 L0 190Z" fill="url(#tkj-area)"/><path d="M0 155 C35 145 42 165 70 132 S115 143 145 115 S180 130 210 95 S245 112 280 82 S320 103 350 65 S390 83 425 55 S460 70 495 35 S540 52 600 14" fill="none" stroke="#258bff" strokeWidth="3"/></svg><div className="tkj-axis"><span>WEEK 01</span><span>WEEK 02</span><span>WEEK 03</span><span>WEEK 04</span></div></div>}
function DashboardPreview(){return <div className="tkj-preview-wrap"><div className="tkj-glow"/><div className="tkj-preview"><div className="tkj-appbar"><div className="tkj-mini-logo">TK</div><div><b>TRADER KAVACH</b><small>TRADING JOURNAL</small></div><span>● WORKSPACE</span></div><div className="tkj-appbody"><aside><b>WORKSPACE</b><span className="active">▦ &nbsp; Overview</span><span>◈ &nbsp; Analytics</span><span>⌁ &nbsp; Trade journal</span><span>▦ &nbsp; Calendar</span><span>◎ &nbsp; Risk manager</span></aside><div className="tkj-dashboard"><div className="tkj-dash-title"><div><small>DEMO PREVIEW · SAMPLE DATA</small><b>Trading overview</b></div><span>Last 30 days⌄</span></div><div className="tkj-metrics"><div><small>NET P&L</small><b className="positive">₹12,845</b><i>Illustrative sample</i></div><div><small>WIN RATE</small><b>64.8%</b><i>42 trades</i></div><div><small>PROFIT FACTOR</small><b>1.86</b><i>Gross profit / loss</i></div></div><EquityChart/><div className="tkj-lower"><div><small>TRADES LOGGED</small><b>42</b></div><div><small>AVERAGE TRADE</small><b>₹305</b></div><div><small>RISK CONTROL</small><b className="positive">ACTIVE</b></div></div></div></div><div className="tkj-preview-footer"><span>CALCULATE</span><i>·</i><span>CONTROL</span><i>·</i><span>IMPROVE</span><small>YOUR DATA. YOUR PROCESS.</small></div></div><div className="tkj-float tkj-float-one"><small>RISK PER TRADE</small><b>1.0%</b></div><div className="tkj-float tkj-float-two"><small>TRADING JOURNAL</small><b>Every decision counts.</b></div></div>}
export default function Home({onLogin}){return <main className="tkj-home">
 <header className="tkj-nav"><button className="tkj-wordmark" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>TK<span>TRADER KAVACH</span></button><nav><a href="#tkj-features">Features</a><a href="#tkj-core">Core features</a><a href="#tkj-how">How it works</a><a href="#tkj-faq">FAQ</a></nav><div className="tkj-nav-actions"><button className="tkj-login" onClick={onLogin}>Log in</button><button className="tkj-start" onClick={onLogin}>Get started</button></div></header>
 <section className="tkj-hero"><div className="tkj-copy"><div className="tkj-kicker">INDIAN TRADERS · SMART JOURNAL · BETTER DISCIPLINE</div><h1>Trade karo.<br/><em>Data samjho.</em><br/>Discipline banao.</h1><p>Gold, Forex aur market trades ka proper record rakho. Apna P&amp;L, win rate, risk aur trading mistakes ek hi jagah samjho — bina guesswork ke.</p><div className="tkj-hero-actions"><button onClick={onLogin}>Apna journal shuru karo <b>→</b></button><a href="#tkj-features">Features dekho</a></div><div className="tkj-highlights"><div><b>Har trade ka record</b><span>Entry, exit aur reason</span></div><div><b>Real performance</b><span>Win rate, P&amp;L, mistakes</span></div><div><b>Risk control</b><span>Capital ko protect karo</span></div></div></div><DashboardPreview/></section>
 <section className="tkj-strip"><div><b>Indian trader focused</b><span>Gold, Forex, indices &amp; more</span></div><div><b>MT5 history import</b><span>Apni trade history upload karo</span></div><div><b>Performance report</b><span>Numbers se progress dekho</span></div><div><b>Risk-first approach</b><span>Overtrading par control</span></div></section>
 <section className="tkj-section" id="tkj-features"><div className="tkj-section-heading"><small>INDIA KE ACTIVE TRADERS KE LIYE</small><h2>Trading sirf profit nahi.<br/><em>Process bhi track karo.</em></h2><p>Trade journal, performance analytics aur risk management — ek simple workspace mein. Yahan fake signals ya guaranteed profit ke claims nahi; focus hai aapke trading data par.</p></div><div className="tkj-features" id="tkj-core">{features.map((f,i)=><article key={f.title}><div>{f.icon}</div><small>0{i+1}</small><h3>{f.title}</h3><p>{f.text}</p></article>)}</div></section>
 <section className="tkj-how" id="tkj-how"><div><small>HOW IT WORKS</small><h2>Har trade ka hisaab.<br/>Har week improvement.</h2><p>Build a repeatable process and let your own trading history show where to improve.</p></div><div className="tkj-steps"><article><b>01</b><div><h3>Apna trading profile set karo</h3><p>Apna capital, daily loss limit aur trading rules define karo.</p></div></article><article><b>02</b><div><h3>Trades record ya import karo</h3><p>Trades manually add karo ya MT5 se exported history upload karo.</p></div></article><article><b>03</b><div><h3>Apna performance review karo</h3><p>Analytics, calendar aur journal se apni strengths aur mistakes identify karo.</p></div></article></div></section>
 <section className="tkj-bottom-cta" id="tkj-faq"><div><small>INDIAN TRADERS KA DISCIPLINE WORKSPACE</small><h2>Random trading band.<br/><em>Data ke saath trade karo.</em></h2><p>Aaj se apne trades ka record rakho, risk track karo aur decisions ko review karo.</p></div><button onClick={onLogin}>Get started <b>→</b></button></section>
 <footer className="tkj-footer"><b>TK <span>TRADER KAVACH</span></b><p>Indian traders ke liye trading journal aur risk-management workspace. Not investment advice. Trading involves risk; profits are never guaranteed.</p><button onClick={onLogin}>Log in ↗</button></footer>
 <style>{landingStyles}</style></main>}
const landingStyles=`

/* India-first messaging and visual emphasis */
.tkj-copy h1{max-width:760px;font-size:clamp(48px,5.2vw,82px);line-height:1.08;letter-spacing:-3px}
.tkj-copy h1 em{color:#63b7ff}
.tkj-kicker{font-size:12px;letter-spacing:1.9px}
.tkj-copy>p{font-size:18px;max-width:610px;color:#c0c4cc}
.tkj-hero-actions button{font-size:15px;padding:20px 25px}
.tkj-highlights b{font-size:15px}
.tkj-highlights span{font-size:12px}
.tkj-strip b{font-size:14px}
.tkj-strip span{font-size:12px}
.tkj-section-heading h2,.tkj-how h2,.tkj-bottom-cta h2{font-family:'Space Grotesk',sans-serif;font-weight:800}
.tkj-features h3,.tkj-steps h3{font-weight:800}
.tkj-appbar>span{font-size:8px}
@media(max-width:650px){
 .tkj-copy h1{font-size:clamp(42px,11vw,58px);line-height:1.1;letter-spacing:-2px}
 .tkj-copy>p{font-size:15px}
 .tkj-hero-actions button{font-size:13px;padding:16px 17px}
}

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
body:has(.tkj-home) .navbar{display:none!important}
.tkj-home{--gold:#258bff;--muted:#9298a3;background:#090c10;color:#f4f4f2;min-height:100vh;overflow:hidden;font-family:Inter,system-ui,-apple-system,sans-serif}.tkj-home *{box-sizing:border-box}.tkj-nav{height:86px;width:100%;max-width:none;margin:0;padding:0 clamp(28px,6vw,100px);display:flex;align-items:center;justify-content:space-between;gap:24px}.tkj-wordmark{display:flex;align-items:center;gap:9px;border:0;background:none;color:var(--gold);font-size:22px;font-weight:900;letter-spacing:1.2px;white-space:nowrap}.tkj-wordmark span{font-size:14px;letter-spacing:1.5px}.tkj-nav nav{display:flex;align-items:center;gap:29px}.tkj-nav a,.tkj-login{color:#a0a1a5;text-decoration:none;font-size:12px;background:none;border:0}.tkj-nav a:hover,.tkj-login:hover{color:#fff}.tkj-nav-actions{display:flex;align-items:center;gap:24px}.tkj-start{background:var(--gold);color:#111;border:0;border-radius:12px;padding:15px 22px;font-size:12px;font-weight:800}.tkj-hero{width:100%;max-width:none;min-height:650px;margin:0;padding:38px clamp(28px,6vw,100px) 55px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,4vw,72px);align-items:center;position:relative}.tkj-hero:before{content:"";position:absolute;width:470px;height:390px;left:30%;top:-150px;background:radial-gradient(ellipse,#b28e3b30,transparent 70%);filter:blur(35px);pointer-events:none}.tkj-copy{position:relative;z-index:2}.tkj-kicker,.tkj-section-heading>small,.tkj-how>div>small,.tkj-bottom-cta small{font-size:11px;letter-spacing:1.7px;color:var(--gold);font-weight:700}.tkj-copy h1{font-size:clamp(43px,4.6vw,72px);line-height:1.14;letter-spacing:-3.3px;font-weight:650;margin:37px 0 22px}.tkj-copy h1 em,.tkj-section-heading h2 em,.tkj-bottom-cta h2 em{font-style:normal;color:var(--gold)}.tkj-copy>p{font-size:16px;line-height:1.85;color:#9699a1;max-width:570px;margin:0}.tkj-hero-actions{display:flex;align-items:center;gap:17px;margin-top:35px}.tkj-hero-actions button{background:var(--gold);color:#111;border:0;border-radius:11px;padding:20px 31px;font-size:14px;font-weight:800}.tkj-hero-actions button b{margin-left:24px}.tkj-hero-actions a{padding:19px 29px;border:1px solid #242932;border-radius:11px;color:#f1f1f1;text-decoration:none;font-size:14px;font-weight:700}.tkj-highlights{display:flex;gap:34px;margin-top:76px}.tkj-highlights div{display:flex;flex-direction:column;gap:8px}.tkj-highlights b{font-family:ui-monospace,monospace;font-size:13px;font-weight:600}.tkj-highlights span{font-size:11px;color:#82858d}.tkj-preview-wrap{position:relative;padding:25px 0;z-index:1}.tkj-glow{position:absolute;inset:12% -5% -12% 4%;background:radial-gradient(ellipse,#c29b3b1c,transparent 68%);filter:blur(28px)}.tkj-preview{position:relative;border:1px solid #30343b;border-radius:19px;background:#0d1118;overflow:hidden;box-shadow:0 35px 100px #000b;transform:perspective(1300px) rotateY(-4deg)}.tkj-appbar{height:62px;display:flex;align-items:center;gap:11px;padding:0 18px;border-bottom:1px solid #272d36}.tkj-mini-logo{height:31px;width:31px;border:1px solid var(--gold);border-radius:7px;display:grid;place-items:center;color:var(--gold);font-size:10px;font-weight:900}.tkj-appbar b,.tkj-appbar small{display:block}.tkj-appbar b{font-size:9px;letter-spacing:1px}.tkj-appbar small{font-size:7px;color:#7f8792;margin-top:4px;letter-spacing:1px}.tkj-appbar>span{margin-left:auto;font-size:7px;color:#79c69b}.tkj-appbody{display:grid;grid-template-columns:125px 1fr;min-height:365px}.tkj-appbody aside{padding:22px 12px;border-right:1px solid #272d36;display:flex;flex-direction:column;gap:18px;font-size:8px;color:#89919d}.tkj-appbody aside b{font-size:7px;color:var(--gold);letter-spacing:1px}.tkj-appbody aside .active{color:#f3d78b;background:#272318;padding:9px;border-radius:5px}.tkj-dashboard{padding:20px 17px;min-width:0}.tkj-dash-title{display:flex;align-items:center;justify-content:space-between}.tkj-dash-title small,.tkj-dash-title b{display:block}.tkj-dash-title small{font-size:7px;color:var(--gold);letter-spacing:1px}.tkj-dash-title b{font-size:16px;margin-top:6px}.tkj-dash-title>span{font-size:7px;color:#9ba2ac;border:1px solid #343a44;padding:8px;border-radius:5px}.tkj-metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:17px 0 10px}.tkj-metrics>div,.tkj-lower>div{background:#151b24;border:1px solid #2a303a;border-radius:6px;padding:12px;min-width:0}.tkj-metrics small,.tkj-metrics b,.tkj-metrics i,.tkj-lower small,.tkj-lower b{display:block}.tkj-metrics small,.tkj-lower small{font-size:7px;color:#8b929c;letter-spacing:.6px}.tkj-metrics b{font-size:17px;margin:9px 0 5px;white-space:nowrap}.tkj-metrics i{font-size:7px;color:#858d99;font-style:normal}.tkj-metrics .positive,.tkj-lower .positive{color:#7bc99a}.tkj-chart{height:190px;border:1px solid #2a303a;border-radius:6px;position:relative;overflow:hidden;background:repeating-linear-gradient(0deg,transparent 0 37px,#ffffff0a 38px),repeating-linear-gradient(90deg,transparent 0 60px,#ffffff08 61px),#0c121a}.tkj-chart-head{position:absolute;z-index:1;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;font-size:7px;color:#9ba2ac;letter-spacing:.8px}.tkj-chart-head b{color:#7bc99a}.tkj-chart svg{position:absolute;inset:20px 0 14px;width:100%;height:calc(100% - 34px)}.tkj-axis{position:absolute;bottom:5px;left:12px;right:12px;display:flex;justify-content:space-between;color:#687383;font-size:6px}.tkj-lower{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:9px}.tkj-lower b{font-size:11px;margin-top:7px}.tkj-preview-footer{height:40px;border-top:1px solid #272d36;display:flex;align-items:center;gap:9px;padding:0 17px;color:var(--gold);font-size:7px;letter-spacing:1px}.tkj-preview-footer i{font-style:normal;color:#626a75}.tkj-preview-footer small{margin-left:auto;color:#747e8a;font-size:6px}.tkj-float{position:absolute;z-index:2;padding:13px 16px;background:#151b24;border:1px solid #41434a;border-radius:9px;box-shadow:0 15px 45px #0009}.tkj-float small,.tkj-float b{display:block}.tkj-float small{font-size:7px;color:#9299a3;letter-spacing:1px}.tkj-float b{font-size:15px;color:var(--gold);margin-top:5px}.tkj-float-one{top:0;right:-13px}.tkj-float-two{bottom:0;left:-24px}.tkj-float-two b{font-size:10px;color:#f1f1f1}.tkj-strip{width:100%;max-width:none;margin:0;padding:25px clamp(28px,6vw,100px);border-top:1px solid #252a32;border-bottom:1px solid #252a32;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.tkj-strip div{border-right:1px solid #292e36}.tkj-strip div:last-child{border:0}.tkj-strip b,.tkj-strip span{display:block}.tkj-strip b{font-family:ui-monospace,monospace;font-size:12px}.tkj-strip span{font-size:10px;color:#858b95;margin-top:7px}.tkj-section{width:100%;max-width:none;margin:0;padding:100px clamp(28px,6vw,100px)}.tkj-section-heading h2,.tkj-how h2,.tkj-bottom-cta h2{font-size:clamp(34px,4vw,51px);line-height:1.12;letter-spacing:-2px;margin:17px 0}.tkj-section-heading>p,.tkj-how>div>p,.tkj-bottom-cta p{font-size:12px;line-height:1.8;color:#9299a3;max-width:520px}.tkj-features{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:40px}.tkj-features article{position:relative;min-height:180px;padding:23px;border:1px solid #292f38;border-radius:9px;background:linear-gradient(145deg,#121820,#0b1016)}.tkj-features article>div{font-size:23px;color:var(--gold);margin-bottom:19px}.tkj-features article>small{position:absolute;top:25px;right:23px;color:#69717d;font-size:9px}.tkj-features h3{font-size:14px;margin:0 0 9px}.tkj-features p{font-size:10px;line-height:1.7;color:#8c949f;margin:0;max-width:320px}.tkj-how{padding:85px clamp(28px,8vw,140px);background:#0d1219;border-top:1px solid #252a32;border-bottom:1px solid #252a32;display:grid;grid-template-columns:.9fr 1.1fr;gap:65px}.tkj-steps article{display:grid;grid-template-columns:42px 1fr;gap:14px;padding:22px 0;border-bottom:1px solid #2a3039}.tkj-steps article>b{font-size:11px;color:var(--gold)}.tkj-steps h3{font-size:13px;margin:0 0 7px}.tkj-steps p{font-size:10px;color:#8f97a2;margin:0;line-height:1.7}.tkj-bottom-cta{width:100%;max-width:none;margin:0;padding:85px clamp(28px,6vw,100px);display:flex;align-items:center;justify-content:space-between;gap:25px}.tkj-bottom-cta button{background:var(--gold);color:#111;border:0;border-radius:10px;padding:17px 23px;font-size:12px;font-weight:800;white-space:nowrap}.tkj-bottom-cta button b{margin-left:20px}.tkj-footer{border-top:1px solid #252a32;padding:25px clamp(28px,6vw,100px);display:flex;align-items:center;justify-content:space-between;gap:20px}.tkj-footer>b{font-size:13px;color:var(--gold);letter-spacing:1px;white-space:nowrap}.tkj-footer>b span{color:#e8e8e6}.tkj-footer p{font-size:9px;color:#7f8792}.tkj-footer button{background:none;border:0;color:var(--gold);font-size:10px}
@media(max-width:1000px){.tkj-nav{padding:0 4%}.tkj-nav nav{gap:15px}.tkj-hero{padding:45px 5%;grid-template-columns:1fr;gap:35px}.tkj-copy{max-width:700px}.tkj-preview-wrap{max-width:720px;width:100%;margin:auto}.tkj-how{padding:65px 7%;gap:30px}}
@media(max-width:650px){.tkj-nav{height:70px;padding:0 18px}.tkj-wordmark{font-size:0}.tkj-wordmark span{font-size:12px}.tkj-nav nav{display:none}.tkj-nav-actions{gap:12px}.tkj-start{padding:12px 15px}.tkj-hero{padding:35px 18px 45px}.tkj-copy h1{font-size:43px;letter-spacing:-2px;margin:25px 0 16px}.tkj-copy>p{font-size:13px}.tkj-hero-actions button{padding:16px 21px}.tkj-hero-actions a{padding:15px 20px}.tkj-highlights{gap:15px;margin-top:42px}.tkj-highlights b{font-size:10px}.tkj-highlights span{font-size:8px}.tkj-preview{transform:none;border-radius:12px}.tkj-appbody{grid-template-columns:75px 1fr;min-height:280px}.tkj-appbody aside{padding:14px 6px;gap:14px;font-size:6px}.tkj-dashboard{padding:12px 8px}.tkj-metrics{gap:4px}.tkj-metrics>div,.tkj-lower>div{padding:7px 5px}.tkj-metrics b{font-size:10px}.tkj-metrics small,.tkj-metrics i,.tkj-lower small{font-size:5px}.tkj-chart{height:140px}.tkj-lower b{font-size:8px}.tkj-float-one{right:-4px}.tkj-float-two{left:-4px}.tkj-strip{grid-template-columns:1fr 1fr;padding:20px;gap:16px}.tkj-strip div:nth-child(2){border:0}.tkj-strip b{font-size:10px}.tkj-strip span{font-size:8px}.tkj-section{padding:65px 18px}.tkj-features{grid-template-columns:1fr}.tkj-features article{min-height:145px}.tkj-how{grid-template-columns:1fr;padding:55px 20px;gap:25px}.tkj-bottom-cta{padding:60px 20px;display:block}.tkj-bottom-cta button{margin-top:15px}.tkj-footer{padding:22px 20px;align-items:flex-start;flex-direction:column}.tkj-footer p{line-height:1.6}}

/* Typography scale-up for comfortable reading */
.tkj-nav a,.tkj-login{font-size:14px}
.tkj-start{font-size:14px}
.tkj-kicker,.tkj-section-heading>small,.tkj-how>div>small,.tkj-bottom-cta small{font-size:13px}
.tkj-copy>p{font-size:18px;line-height:1.8}
.tkj-hero-actions button,.tkj-hero-actions a{font-size:16px}
.tkj-highlights b{font-size:15px}
.tkj-highlights span{font-size:13px}
.tkj-strip b{font-size:14px}
.tkj-strip span{font-size:12px}
.tkj-section-heading>p,.tkj-how>div>p,.tkj-bottom-cta p{font-size:15px}
.tkj-features h3{font-size:17px}
.tkj-features p{font-size:13px}
.tkj-steps article>b{font-size:14px}
.tkj-steps h3{font-size:16px}
.tkj-steps p{font-size:13px}
.tkj-bottom-cta button{font-size:14px}
.tkj-footer p{font-size:12px}
.tkj-footer button{font-size:13px}
/* Dashboard preview labels are also more readable */
.tkj-appbar b{font-size:11px}
.tkj-appbar small{font-size:9px}
.tkj-appbar>span{font-size:9px}
.tkj-appbody aside{font-size:10px}
.tkj-appbody aside b,.tkj-dash-title small,.tkj-metrics small,.tkj-lower small{font-size:9px}
.tkj-dash-title b{font-size:19px}
.tkj-dash-title>span{font-size:9px}
.tkj-metrics b{font-size:19px}
.tkj-metrics i{font-size:9px}
.tkj-chart-head{font-size:9px}
.tkj-axis{font-size:8px}
.tkj-lower b{font-size:13px}
.tkj-preview-footer{font-size:9px}
.tkj-preview-footer small{font-size:8px}
.tkj-float small{font-size:9px}
.tkj-float-two b{font-size:12px}
@media(max-width:650px){
 .tkj-nav a,.tkj-login{font-size:13px}
 .tkj-wordmark span{font-size:13px}
 .tkj-start{font-size:13px}
 .tkj-copy>p{font-size:15px}
 .tkj-highlights b{font-size:12px}
 .tkj-highlights span{font-size:10px}
 .tkj-strip b{font-size:12px}
 .tkj-strip span{font-size:10px}
 .tkj-section-heading>p,.tkj-how>div>p,.tkj-bottom-cta p{font-size:14px}
 .tkj-features h3{font-size:16px}
 .tkj-features p,.tkj-steps p{font-size:13px}
 .tkj-steps h3{font-size:15px}
 .tkj-appbody aside{font-size:8px}
 .tkj-appbody aside b,.tkj-dash-title small,.tkj-metrics small,.tkj-lower small{font-size:7px}
 .tkj-metrics b{font-size:12px}
 .tkj-metrics i{font-size:7px}
 .tkj-axis{font-size:7px}
 .tkj-lower b{font-size:10px}
}

/* Premium typography, stronger hierarchy and clear highlights */
.tkj-home{font-family:'DM Sans',sans-serif;font-weight:500;letter-spacing:.05px}
.tkj-nav,.tkj-strip,.tkj-footer{font-family:'DM Sans',sans-serif}
.tkj-wordmark,.tkj-copy h1,.tkj-section-heading h2,.tkj-how h2,.tkj-bottom-cta h2,.tkj-features h3,.tkj-steps h3{font-family:'Space Grotesk','DM Sans',sans-serif}
.tkj-nav a,.tkj-login{font-weight:600;color:#c0c3ca}
.tkj-wordmark span{font-weight:800}
.tkj-kicker,.tkj-section-heading>small,.tkj-how>div>small,.tkj-bottom-cta small{font-weight:800;text-shadow:0 0 18px #258bff35}
.tkj-copy h1{font-weight:800;letter-spacing:-2.7px;text-shadow:0 2px 28px #0008}
.tkj-copy h1 em,.tkj-section-heading h2 em,.tkj-bottom-cta h2 em{font-weight:800;text-shadow:0 0 24px #258bff30}
.tkj-copy>p{font-weight:500;color:#b3b8c2}
.tkj-hero-actions button,.tkj-hero-actions a,.tkj-start,.tkj-bottom-cta button{font-weight:800;letter-spacing:.1px}
.tkj-hero-actions button:hover,.tkj-start:hover,.tkj-bottom-cta button:hover{filter:brightness(1.08);transform:translateY(-2px);box-shadow:0 8px 28px #258bff30}
.tkj-hero-actions button,.tkj-start,.tkj-bottom-cta button{transition:transform .2s ease,filter .2s ease,box-shadow .2s ease}
.tkj-highlights{gap:24px}
.tkj-highlights div{padding:12px 15px;border-left:2px solid var(--gold);background:linear-gradient(90deg,#258bff12,transparent);border-radius:0 7px 7px 0}
.tkj-highlights b{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:700;color:#f4f8ff}
.tkj-highlights span{font-size:13px;font-weight:500;color:#a5abb5}
.tkj-strip b{font-family:'Space Grotesk',sans-serif;font-weight:700;color:#cce8ff}
.tkj-strip span{font-weight:500;color:#a1a8b3}
.tkj-section-heading h2,.tkj-how h2,.tkj-bottom-cta h2{font-weight:800}
.tkj-section-heading>p,.tkj-how>div>p,.tkj-bottom-cta p{font-weight:500;color:#adb3bd}
.tkj-features article{transition:transform .2s ease,border-color .2s ease,background .2s ease}
.tkj-features article:hover{transform:translateY(-4px);border-color:#8d753d;background:linear-gradient(145deg,#191d23,#10151c)}
.tkj-features article>div{font-weight:800;text-shadow:0 0 18px #258bff55}
.tkj-features h3{font-weight:700;color:#f4f4f1}
.tkj-features p,.tkj-steps p{font-weight:500;color:#aab1bb}
.tkj-steps article>b{font-weight:800;text-shadow:0 0 14px #258bff45}
.tkj-steps h3{font-weight:700}
.tkj-appbar b,.tkj-dash-title b,.tkj-metrics b,.tkj-lower b{font-family:'Space Grotesk',sans-serif;font-weight:700}
.tkj-metrics small,.tkj-lower small,.tkj-chart-head,.tkj-preview-footer{font-weight:700;letter-spacing:1px}
.tkj-metrics .positive,.tkj-lower .positive{ text-shadow:0 0 14px #7bc99a35}
.tkj-footer>b{font-family:'Space Grotesk',sans-serif;font-weight:800}
.tkj-footer p{font-weight:500;color:#9ca4af}
@media(max-width:650px){
 .tkj-copy h1{font-weight:800;letter-spacing:-1.8px}
 .tkj-highlights{gap:8px}
 .tkj-highlights div{padding:9px 8px}
 .tkj-highlights b{font-size:11px}
 .tkj-highlights span{font-size:9px}
}



/* Blue / electric-cyan brand refresh and larger landing-page typography */
.tkj-home{--gold:#258bff;--muted:#a8b7ca;background:#070b14;color:#f7faff}
.tkj-home .tkj-hero:before{background:radial-gradient(ellipse,#168bff30,transparent 70%)}
.tkj-home .tkj-glow{background:radial-gradient(ellipse,#168bff2b,transparent 68%)}
.tkj-home .tkj-copy h1{font-size:clamp(54px,5.2vw,88px);line-height:1.04;letter-spacing:-3.8px}
.tkj-home .tkj-copy h1 em,.tkj-home .tkj-section-heading h2 em,.tkj-home .tkj-bottom-cta h2 em{color:#36a3ff;text-shadow:0 0 28px #168bff45}
.tkj-home .tkj-copy>p{max-width:650px;font-size:20px;line-height:1.8;color:#c4cfdf}
.tkj-home .tkj-kicker,.tkj-home .tkj-section-heading>small,.tkj-home .tkj-how>div>small,.tkj-home .tkj-bottom-cta small{color:#63b7ff;font-size:13px;letter-spacing:1.8px}
.tkj-home .tkj-highlights{gap:16px;margin-top:62px}
.tkj-home .tkj-highlights div{border-left-color:#258bff;background:linear-gradient(90deg,#168bff1b,transparent);padding:15px 17px}
.tkj-home .tkj-highlights b{font-size:17px;color:#f4f8ff}
.tkj-home .tkj-highlights span{font-size:14px;color:#b4c1d3}
.tkj-home .tkj-hero-actions button,.tkj-home .tkj-start,.tkj-home .tkj-bottom-cta button{background:linear-gradient(110deg,#168bff,#1765ed);color:white;box-shadow:0 10px 30px #126be633}
.tkj-home .tkj-hero-actions a{border-color:#31527d;background:#0c1627;color:#e8f2ff}
.tkj-home .tkj-wordmark{color:#63b7ff}
.tkj-home .tkj-wordmark span{color:#f4f8ff}
.tkj-home .tkj-strip b{color:#dcecff}
.tkj-home .tkj-strip span{font-size:13px;color:#aebbd0}
.tkj-home .tkj-section-heading h2,.tkj-home .tkj-how h2,.tkj-home .tkj-bottom-cta h2{font-size:clamp(39px,4.3vw,58px)}
.tkj-home .tkj-section-heading>p,.tkj-home .tkj-how>div>p,.tkj-home .tkj-bottom-cta p{font-size:16px;line-height:1.85;color:#b6c3d5}
.tkj-home .tkj-features article{border-color:#263b58;background:linear-gradient(145deg,#101b2d,#0a111e)}
.tkj-home .tkj-features article>div{color:#63b7ff;text-shadow:0 0 18px #258bff55}
.tkj-home .tkj-features h3{font-size:18px}
.tkj-home .tkj-features p{font-size:14px;line-height:1.75;color:#b2bfd1}
.tkj-home .tkj-steps article>b{color:#63b7ff}
.tkj-home .tkj-footer>b{color:#63b7ff}
.tkj-home .tkj-footer p{font-size:13px;color:#aebbd0}
.tkj-home .tkj-mini-logo{border-color:#258bff;color:#63b7ff}
.tkj-home .tkj-appbody aside b,.tkj-home .tkj-dash-title small{color:#63b7ff}
.tkj-home .tkj-appbody aside .active{color:#cce8ff;background:#142b49}
.tkj-home .tkj-metrics .positive,.tkj-home .tkj-lower .positive{color:#5ee6b0}
.tkj-home .tkj-preview-footer{color:#63b7ff}
.tkj-home .tkj-float b{color:#63b7ff}
.tkj-home .tkj-how{background:#0a1220;border-color:#1c304a}
@media(max-width:650px){
 .tkj-home .tkj-copy h1{font-size:clamp(46px,12vw,62px);line-height:1.06;letter-spacing:-2.4px}
 .tkj-home .tkj-copy>p{font-size:16px;line-height:1.75}
 .tkj-home .tkj-kicker,.tkj-home .tkj-section-heading>small,.tkj-home .tkj-how>div>small,.tkj-home .tkj-bottom-cta small{font-size:11px}
 .tkj-home .tkj-highlights{gap:7px;margin-top:35px}
 .tkj-home .tkj-highlights div{padding:10px 8px}
 .tkj-home .tkj-highlights b{font-size:12px}
 .tkj-home .tkj-highlights span{font-size:10px;line-height:1.5}
 .tkj-home .tkj-strip b{font-size:12px}
 .tkj-home .tkj-strip span{font-size:11px}
 .tkj-home .tkj-section-heading h2,.tkj-home .tkj-how h2,.tkj-home .tkj-bottom-cta h2{font-size:36px}
 .tkj-home .tkj-section-heading>p,.tkj-home .tkj-how>div>p,.tkj-home .tkj-bottom-cta p{font-size:14px}
 .tkj-home .tkj-features h3{font-size:17px}
 .tkj-home .tkj-features p,.tkj-home .tkj-steps p{font-size:13px}
}
`;
