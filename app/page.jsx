"use client";
import { useState, useCallback } from "react";

/* ═══ BIIM.EDUCATION BRAND ═══ */
const B={purple:"#3C074F",violet:"#841F99",plum:"#5A1A6E",lavender:"#B366CC",lilac:"#D8B4E8",cream:"#F8F6F1",ivory:"#FDFCFA",surface:"#F3EFF5",surfaceAlt:"#EBE3EF",border:"#D4C0DB",borderLight:"#E8DCF0",borderFaint:"#F0E8F4",text:"#2A1033",textBody:"#3D2548",textMuted:"#6B4F78",textDim:"#9A85A5",white:"#FFFFFF",green:"#1B7340",greenLight:"#E8F5EC",red:"#C0392B",redLight:"#FBEAEA",amber:"#B8720E",amberLight:"#FDF4E5",blue:"#2B5C94",blueLight:"#EAF0F8"};

const LAYERS=[
  {id:"leadership",name:"Leadership Intelligence",icon:"🧠",color:"#6B21A8",desc:"AI-era judgment, change leadership, strategic oversight & decision-making in AI-augmented environments"},
  {id:"workforce",name:"Workforce Fluency",icon:"⚡",color:"#7C3AED",desc:"Applied AI literacy, human-AI collaboration, critical evaluation of AI outputs"},
  {id:"governance",name:"Governance Readiness",icon:"🛡️",color:B.green,desc:"AI policy maturity, oversight frameworks, regulatory compliance, agentic AI controls"},
  {id:"execution",name:"Execution Infrastructure",icon:"⚙️",color:B.amber,desc:"Learning integration, measurement systems, accountability structures, change architecture"},
  {id:"culture",name:"Cultural Readiness",icon:"🌱",color:"#B83280",desc:"Growth mindset, psychological safety, innovation orientation, trust architecture"},
];

const QS={leadership:[{q:"When an AI system recommendation contradicts your team's expert judgment, you:",o:["Accept AI — it has more data","Reject AI — humans know better","Investigate the divergence: examine AI reasoning, test assumptions, integrate both perspectives into a judgment call","Escalate to a committee"],s:[40,30,95,55]},{q:"Deploying a new AI tool affecting 200+ workers, your leadership prioritizes:",o:["Speed — deploy fast, train later","Communication first — articulate vision, address fears, build understanding before deployment","Delegate to IT","Wait for competitors to go first"],s:[25,95,20,35]},{q:"A report raises AI bias concerns in hiring decisions. You:",o:["Dismiss — AI was vetted","Shut down system immediately","Acknowledge, investigate, communicate transparently, implement human oversight while continuing operations","Forward to vendor"],s:[10,50,95,30]},{q:"Communicating AI strategy to your organization, you focus on:",o:["Technical capabilities","How AI augments humans, what changes, what support exists, and the human-AI collaboration vision","Cost savings","Compliance mandates"],s:[30,95,40,25]},{q:"Your own AI literacy approach as a leader:",o:["Don't need it — tech team handles AI","Continuously learn AI capabilities, limitations, and implications to make informed decisions and model learning behavior","Took one course, feel informed","Rely on consultants"],s:[15,95,35,40]}],
workforce:[{q:"Using AI to draft client communications, your process:",o:["Send AI output directly","Generate draft, then critically review, edit for accuracy, adjust tone, ensure genuine client understanding","Avoid AI entirely","Have assistant review"],s:[20,95,35,50]},{q:"AI gives an answer you're unsure about. You:",o:["Accept — AI is accurate","Verify independently, cross-reference domain knowledge, assess confidence level before acting","Reject, do manually","Regenerate until it matches expectations"],s:[15,95,40,20]},{q:"Your AI workflow integration comfort:",o:["Haven't tried AI tools","Use AI daily for high-value tasks, continuously experiment while judging when AI helps vs. hinders","Experimented briefly, returned to old methods","Use mandated tools only"],s:[10,95,30,40]},{q:"Collaborating across AI familiarity levels, you:",o:["Work independently","Share knowledge, help others build skills, learn from their expertise, build responsible AI norms","Defer to most experienced","Avoid discussing AI"],s:[20,95,40,15]},{q:"Evaluating AI output reliability in your domain:",o:["Trust without scrutiny","Can identify hallucinations, assess plausibility, recognize AI boundaries, know when human judgment must override","Unsure how to evaluate","Only use AI where accuracy doesn't matter"],s:[15,95,10,25]}],
governance:[{q:"Your organization's AI usage policy:",o:["Don't have one","Comprehensive: approved tools, data handling, review requirements, prohibited uses, escalation — regularly updated","Basic approved tools list only","Banned all AI"],s:[10,95,35,15]},{q:"Human oversight of AI decisions:",o:["No review needed if properly set up","Critical decisions always reviewed, with protocols, escalation paths, override documentation","Some informal review","No AI decision-making"],s:[15,95,40,20]},{q:"AI regulatory compliance approach:",o:["Unaware of AI regulations","Actively monitor regulations, assess systems, maintain compliance documentation","Address when required","Legal handles it alone"],s:[10,95,25,30]},{q:"If AI produced harmful/biased outcomes:",o:["Fix quietly","Incident response: contain, investigate, communicate transparently, remediate, update controls, document","Permanent shutdown","Unsure who handles it"],s:[15,95,30,10]},{q:"Data governance for AI systems:",o:["No AI-specific governance","Clear policies on AI data use, consent, quality, retention, privacy — with audits","Basic protection only","Don't use org data with AI"],s:[10,95,35,25]}],
execution:[{q:"AI training in your organization:",o:["Ad hoc","Structured, role-specific, integrated, connected to objectives, measured for capability impact","Generic platform, no tracking","Not offered"],s:[20,95,40,15]},{q:"Measuring AI upskilling impact:",o:["Don't measure","Pre/post assessments, behavioral change, work application, connecting to readiness and business outcomes","Completion rates only","Satisfaction surveys"],s:[10,95,30,40]},{q:"AI readiness accountability sits with:",o:["Nobody specific","Designated leader with mandate, budget, authority, executive sponsorship, performance metrics","IT department","External consultant"],s:[15,95,25,20]},{q:"Change management for AI transformation:",o:["No formal approach","Structured: stakeholder analysis, communication, phased rollout, feedback loops, resistance management","Email announcements","HR handles separately"],s:[10,95,25,30]},{q:"Learning from AI initiatives:",o:["Not captured","Formally documented, shared, incorporated into planning, used to improve deployment and readiness","Informal discussion","Only failures reviewed"],s:[10,95,30,15]}],
culture:[{q:"When an AI experiment fails, typical response:",o:["Blame the team","Valuable learning: analyze, extract insights, share, apply lessons — failure expected in innovation","Move on quietly","Evidence AI doesn't work here"],s:[10,95,20,15]},{q:"Employees feel safe to:",o:["Express AI concerns only privately","Openly raise concerns, challenge decisions, report problems, suggest improvements without fear","Only with proof","Most avoid raising concerns"],s:[20,95,40,10]},{q:"AI innovation culture:",o:["Risk-averse, wait for proven solutions","Controlled experimentation: sandbox environments, exploration time, discovery sharing, integration","Small tech team only","Copy competitors"],s:[25,95,35,20]},{q:"Employee trust in leadership's AI management:",o:["Low — anxious about displacement","High — transparent strategy, honest addressing, employee involvement, demonstrated follow-through","Mixed, no effort","Unknown"],s:[15,95,40,10]},{q:"Employee response to new AI tools:",o:["Resistance","Curious engagement — explore, share tips, feedback, integrate with critical evaluation","Minimal compliance","No pattern"],s:[20,95,35,25]}]};

const COURSES=[
  {t:"Leadership Fundamentals",a:"Leadership & Management",h:15,m:10,match:["leadership"],lv:"Beginner"},
  {t:"Leadership & Communication",a:"Leadership & Management",h:15,m:10,match:["leadership","workforce"],lv:"Beginner"},
  {t:"Team Management & Delegation",a:"Leadership & Management",h:18,m:12,match:["leadership","execution"],lv:"Intermediate"},
  {t:"Strategic Decision Making",a:"Leadership & Management",h:25,m:14,match:["leadership","execution"],lv:"Advanced"},
  {t:"The Growth Mindset",a:"Personal Development",h:15,m:10,match:["culture"],lv:"Beginner"},
  {t:"The Calm Mind",a:"Personal Development",h:10,m:8,match:["culture"],lv:"Beginner"},
  {t:"The Abundance Mindset",a:"Personal Development",h:20,m:10,match:["culture","execution"],lv:"Intermediate"},
  {t:"Total Mental Resilience",a:"Self-Hypnosis & NLP",h:18,m:10,match:["culture","leadership"],lv:"Intermediate"},
  {t:"The Disciplined Mind",a:"Self-Hypnosis & NLP",h:12,m:8,match:["execution","culture"],lv:"Beginner"},
  {t:"Foundations of Hypnotherapy",a:"Hypnotherapy Academy",h:25,m:12,match:["governance","workforce"],lv:"Beginner"},
  {t:"Ethics & Professional Practice",a:"Hypnotherapy Academy",h:15,m:10,match:["governance"],lv:"Beginner"},
  {t:"Clinical Hypnotherapy Practicum",a:"Hypnotherapy Academy",h:60,m:16,match:["governance","execution"],lv:"Advanced"},
];

function getLabel(s){if(s>=80)return{label:"Advanced",color:B.green,bg:B.greenLight};if(s>=60)return{label:"Developing",color:B.blue,bg:B.blueLight};if(s>=40)return{label:"Emerging",color:B.amber,bg:B.amberLight};return{label:"Critical Gap",color:B.red,bg:B.redLight};}

function RadarChart({scores,size=260}){
  const cx=size/2,cy=size/2,r=size*.36,n=5,st=(2*Math.PI)/n;
  const pt=(i,v)=>{const a=-Math.PI/2+i*st,d=(v/100)*r;return[cx+d*Math.cos(a),cy+d*Math.sin(a)];};
  const dp=LAYERS.map((_,i)=>pt(i,scores[i]||0));
  return(<svg viewBox={`0 0 ${size} ${size}`} style={{width:"100%",maxWidth:size}}>
    {[20,40,60,80,100].map(lv=><polygon key={lv} points={LAYERS.map((_,i)=>pt(i,lv).join(",")).join(" ")} fill="none" stroke={B.border} strokeWidth={lv===100?"1":"0.4"} strokeDasharray={lv<100?"2,3":""}/>)}
    {LAYERS.map((_,i)=>{const[x,y]=pt(i,100);return<line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={B.border} strokeWidth="0.4"/>;})}
    <polygon points={dp.map(p=>p.join(",")).join(" ")} fill="rgba(132,31,153,0.14)" stroke={B.violet} strokeWidth="2.5" strokeLinejoin="round"/>
    {dp.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="6" fill={LAYERS[i].color} stroke={B.white} strokeWidth="2.5"/>)}
    {LAYERS.map((l,i)=>{const[x,y]=pt(i,128);return<text key={i} x={x} y={y} fill={B.textMuted} fontSize="12" textAnchor="middle" dominantBaseline="middle">{l.icon}</text>;})}
  </svg>);
}

/* ═══ MAIN APP ═══ */
export default function Sapientum(){
  const[page,setPage]=useState("dashboard");
  const[li,setLi]=useState(0);const[qi,setQi]=useState(0);
  const[ans,setAns]=useState({});const[scores,setScores]=useState(null);
  const[anim,setAnim]=useState(true);
  const[uname,setUname]=useState("");const[uorg,setUorg]=useState("");
  const[cName,setCName]=useState("");const[cEmail,setCEmail]=useState("");const[cOrg,setCOrg]=useState("");const[cMsg,setCMsg]=useState("");const[sent,setSent]=useState(false);

  const nav=useCallback(p=>{setAnim(false);setTimeout(()=>{setPage(p);setAnim(true);window.scrollTo({top:0});},200);},[]);
  const pick=sc=>{const na={...ans,[`${LAYERS[li].id}-${qi}`]:sc};setAns(na);if(qi<4)setQi(qi+1);else if(li<4){setLi(li+1);setQi(0);}else{setScores(LAYERS.map((l,i)=>Math.round([0,1,2,3,4].map(q=>na[`${l.id}-${q}`]||0).reduce((a,b)=>a+b,0)/5)));nav("results");}};
  const restart=()=>{setAns({});setScores(null);setLi(0);setQi(0);nav("dashboard");};
  const overall=scores?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
  const done=Object.keys(ans).length;

  const css=`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Plus Jakarta Sans',sans-serif;background:${B.cream};color:${B.text}}
.fade{opacity:${anim?1:0};transform:translateY(${anim?0:6}px);transition:all .22s ease}
.card{background:${B.white};border:1px solid ${B.borderLight};border-radius:14px;box-shadow:0 1px 4px rgba(60,7,79,.03);transition:box-shadow .2s,border-color .2s}
.card:hover{box-shadow:0 4px 16px rgba(60,7,79,.07);border-color:${B.border}}
.bp{background:${B.purple};color:${B.white};border:none;padding:12px 26px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .2s}
.bp:hover{background:${B.plum};transform:translateY(-1px)}
.bo{background:transparent;color:${B.purple};border:2px solid ${B.purple};padding:10px 24px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .2s}
.bo:hover{background:${B.purple};color:${B.white}}
h1,h2,h3{font-family:'DM Serif Display',serif;color:${B.purple}}
.tag{font-size:11px;letter-spacing:2.5px;text-transform:uppercase;font-weight:700;color:${B.violet};font-family:'Plus Jakarta Sans',sans-serif}
.inp{width:100%;padding:11px 14px;background:${B.surface};border:1px solid ${B.border};border-radius:9px;font-size:14px;color:${B.text};outline:none;font-family:inherit;transition:border .2s}
.inp:focus{border-color:${B.violet}}.inp::placeholder{color:${B.textDim}}
.pg{max-width:880px;margin:0 auto;padding:48px 20px 64px}`;

  const NAV_ITEMS=[
    {id:"dashboard",label:"Dashboard"},
    {id:"problem",label:"Problem"},
    {id:"how",label:"How It Works"},
    {id:"compare",label:"Compare"},
    {id:"pricing",label:"Pricing"},
    {id:"courses",label:"Courses"},
    {id:"team",label:"Team"},
    {id:"contact",label:"Contact"},
  ];

  /* ═══ NAV ═══ */
  const Nav=()=>(
    <nav style={{position:"sticky",top:0,zIndex:200,background:"rgba(248,246,241,.9)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",borderBottom:`1px solid ${B.borderFaint}`}}>
      <div style={{maxWidth:960,margin:"0 auto",padding:"0 20px",height:54,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div onClick={()=>nav("dashboard")} style={{cursor:"pointer",display:"flex",alignItems:"baseline",gap:5}}>
          <span style={{fontFamily:"'DM Serif Display',serif",fontSize:19,color:B.purple}}>Sapientum</span>
          <span style={{fontSize:9,color:B.violet,fontWeight:700}}>™</span>
          <span style={{fontSize:9,color:B.textDim,marginLeft:3}}>by BIIM.EDUCATION</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap"}}>
          {NAV_ITEMS.map(n=>(
            <span key={n.id} onClick={()=>nav(n.id)}
              style={{fontSize:11,color:page===n.id?B.purple:B.textDim,cursor:"pointer",fontWeight:page===n.id?700:500,padding:"6px 10px",borderRadius:8,background:page===n.id?B.surfaceAlt:"transparent",transition:"all .15s"}}>
              {n.label}
            </span>
          ))}
          <button className="bp" style={{padding:"7px 16px",fontSize:12,marginLeft:8}} onClick={()=>nav("assess")}>Start Assessment</button>
        </div>
      </div>
    </nav>
  );

  const Footer=()=>(
    <div style={{background:B.purple,padding:"40px 20px 28px",color:"rgba(255,255,255,.65)"}}>
      <div style={{maxWidth:880,margin:"0 auto",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:28}}>
        <div style={{maxWidth:260}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:18,color:B.white,marginBottom:6}}>Sapientum™</div>
          <p style={{fontSize:11,lineHeight:1.6}}>AI Leadership Readiness & Workforce Gap Intelligence Platform. A product of BIIM.EDUCATION.</p>
        </div>
        <div>{["Dashboard","How It Works","Compare","Pricing","Courses"].map(l=><div key={l} style={{fontSize:11,marginBottom:5,cursor:"pointer"}} onClick={()=>nav(l.toLowerCase().replace(/ /g,""))}>{l}</div>)}</div>
        <div>{["About BIIM.EDUCATION","Team"].map(l=><div key={l} style={{fontSize:11,marginBottom:5,cursor:"pointer"}} onClick={()=>{if(l==="Team")nav("team")}}>{l}</div>)}</div>
        <div>{["Privacy Policy","Terms of Service","Data Security"].map(l=><div key={l} style={{fontSize:11,marginBottom:5}}>{l}</div>)}</div>
      </div>
      <div style={{maxWidth:880,margin:"28px auto 0",paddingTop:16,borderTop:"1px solid rgba(255,255,255,.1)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,fontSize:10}}>
        <span>© 2026 BIIM.EDUCATION — All Rights Reserved</span>
        <span>Founded in New York City</span>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════
     PAGE: DASHBOARD (Home / Hero)
  ═══════════════════════════════════════ */
  const Dashboard=()=>(<div className="fade">
    <div style={{background:`linear-gradient(170deg, ${B.purple} 0%, ${B.plum} 55%, ${B.violet} 100%)`,padding:"72px 20px 64px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,opacity:.05,background:"radial-gradient(circle at 30% 40%, #fff 0%, transparent 50%), radial-gradient(circle at 70% 60%, #fff 0%, transparent 40%)"}}/>
      <div style={{position:"relative",maxWidth:680,margin:"0 auto"}}>
        <div className="tag" style={{color:B.lavender,marginBottom:14}}>BIIM.EDUCATION</div>
        <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:52,color:B.white,lineHeight:1.1,marginBottom:10}}>Sapientum™</h1>
        <p style={{fontSize:17,color:B.lilac,lineHeight:1.6,marginBottom:6}}>AI Leadership Readiness & Workforce Gap Intelligence Platform</p>
        <p style={{fontSize:13,color:"rgba(255,255,255,.55)",marginBottom:36,maxWidth:480,margin:"0 auto 36px"}}>Diagnose the gap. Prescribe the learning. Measure the transformation.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button className="bp" style={{background:B.white,color:B.purple}} onClick={()=>nav("assess")}>Take the Free Assessment</button>
          <button className="bo" style={{borderColor:"rgba(255,255,255,.35)",color:B.white}} onClick={()=>nav("how")}>How It Works →</button>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:20,marginTop:36,flexWrap:"wrap"}}>
          {LAYERS.map(l=><span key={l.id} style={{fontSize:10,color:"rgba(255,255,255,.65)",display:"flex",alignItems:"center",gap:4}}>{l.icon} {l.name}</span>)}
        </div>
      </div>
    </div>
    {/* Quick value props */}
    <div style={{maxWidth:880,margin:"-28px auto 0",padding:"0 20px",position:"relative",zIndex:10}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[{n:"5 Layers",d:"Comprehensive AI readiness diagnosis"},{n:"25 Questions",d:"Scenario-based leadership assessment"},{n:"SRI™ Score",d:"Your Sapientum Readiness Index"}].map((s,i)=>(
          <div key={i} className="card" style={{padding:"18px 16px",textAlign:"center"}}>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:22,color:B.purple,marginBottom:3}}>{s.n}</div>
            <div style={{fontSize:11,color:B.textDim}}>{s.d}</div>
          </div>
        ))}
      </div>
    </div>
    <div style={{maxWidth:880,margin:"0 auto",padding:"48px 20px 16px",textAlign:"center"}}>
      <p style={{fontSize:14,color:B.textMuted,lineHeight:1.7,maxWidth:600,margin:"0 auto"}}>
        The AI era's $5.5 trillion problem isn't technology — it's leadership. Sapientum™ is the first platform to diagnose, prescribe, deliver, measure, and optimize AI leadership readiness as one closed-loop system.
      </p>
      <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:24,flexWrap:"wrap"}}>
        <button className="bo" style={{fontSize:12,padding:"9px 18px"}} onClick={()=>nav("problem")}>See the Problem →</button>
        <button className="bo" style={{fontSize:12,padding:"9px 18px"}} onClick={()=>nav("compare")}>Compare Solutions →</button>
        <button className="bo" style={{fontSize:12,padding:"9px 18px"}} onClick={()=>nav("pricing")}>View Pricing →</button>
      </div>
    </div>
  </div>);

  /* ═══ PAGE: PROBLEM ═══ */
  const Problem=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>The $5.5 Trillion Crisis</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:10}}>The AI Era's Biggest Problem Isn't Technology</h1>
    <p style={{textAlign:"center",fontSize:15,color:B.textMuted,maxWidth:580,margin:"0 auto 40px",lineHeight:1.7}}>The world's most authoritative research organizations agree: leadership capability — not technology — is the critical bottleneck in AI adoption.</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:14,marginBottom:40}}>
      {[{v:"$5.5T",l:"Projected losses from AI skills gaps by 2026",s:"IDC"},{v:"90%",l:"Of enterprises facing critical AI skill shortages",s:"IDC"},{v:"16%",l:"Of workers with high AI readiness",s:"Forrester 2026"},{v:"82%",l:"Train on AI — yet 59% still report readiness gaps",s:"DataCamp 2026"},{v:"93:7",l:"Tech vs. workforce spend ratio on AI adoption",s:"Deloitte"},{v:"1%",l:"Of organizations have achieved AI maturity",s:"McKinsey 2025"}].map((s,i)=>(
      <div key={i} className="card" style={{padding:"22px 18px",textAlign:"center"}}>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:32,color:B.purple,marginBottom:6}}>{s.v}</div>
        <div style={{fontSize:12,color:B.textMuted,lineHeight:1.5,marginBottom:8}}>{s.l}</div>
        <div style={{fontSize:9,color:B.violet,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>{s.s}</div>
      </div>))}
    </div>
    <h2 style={{fontSize:24,marginBottom:16}}>What the Research Says</h2>
    {[{q:"The biggest barrier to AI success is leadership.",s:"McKinsey, AI in the Workplace, 2025",n:"Survey of 3,800+ employees and executives"},{q:"Insufficient worker skills rank as the top obstacle to integrating AI into existing workflows — not technology limitations, budget constraints, or leadership skepticism.",s:"Deloitte, State of AI in the Enterprise, 2026",n:"3,235 leaders across 24 countries"},{q:"Most organizations don't lack AI tools; they lack applied workforce fluency.",s:"DataCamp, State of Data & AI Literacy, 2026",n:"500+ enterprise leaders surveyed"},{q:"Only 16% of workers had high AI readiness in 2025, projected to reach just 25% by end of 2026.",s:"Forrester, 2026 Workforce Research",n:""},{q:"Gartner predicts 50% of organizations will require 'AI-free' critical thinking assessments by 2026 due to cognitive skill atrophy from GenAI use.",s:"Gartner Strategic Predictions, 2026",n:""}].map((q,i)=>(
      <div key={i} style={{borderLeft:`3px solid ${B.violet}`,paddingLeft:18,marginBottom:24}}>
        <p style={{fontSize:14,color:B.text,lineHeight:1.7,fontStyle:"italic",marginBottom:4}}>"{q.q}"</p>
        <p style={{fontSize:12,color:B.violet,fontWeight:600}}>— {q.s}</p>
        {q.n&&<p style={{fontSize:10,color:B.textDim}}>{q.n}</p>}
      </div>
    ))}
    <div className="card" style={{padding:22,textAlign:"center",background:B.surface,border:`1px solid ${B.violet}20`,marginTop:16}}>
      <p style={{fontSize:14,color:B.purple,fontWeight:700,marginBottom:4}}>This is the problem Sapientum™ was built to solve.</p>
      <p style={{fontSize:12,color:B.textMuted}}>Not just skills. Four interconnected gaps: Leadership Capability, Execution Infrastructure, Readiness Measurement, and Governance.</p>
      <button className="bp" style={{marginTop:14,fontSize:13}} onClick={()=>nav("how")}>See How We Solve It →</button>
    </div>
  </div></div>);

  /* ═══ PAGE: HOW IT WORKS ═══ */
  const How=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>The Closed-Loop Intelligence System</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:10}}>How Sapientum™ Works</h1>
    <p style={{textAlign:"center",fontSize:15,color:B.textMuted,maxWidth:540,margin:"0 auto 44px",lineHeight:1.7}}>Five phases. One continuous loop. Every cycle makes the system smarter and your organization more ready.</p>
    {[{n:"01",t:"DIAGNOSE",d:"Comprehensive AI leadership readiness assessment across 5 intelligence layers — Leadership, Workforce, Governance, Execution, Culture. Maps gaps at individual, team, and organizational levels. Produces the Sapientum Readiness Index™.",i:"🔍"},{n:"02",t:"PRESCRIBE",d:"AI generates personalized learning pathways mapped to diagnosed gaps. Role-specific prescriptions. Priority-sequenced. Time-bounded 30/60/90-day development arcs. Every hour of learning targets a diagnosed need.",i:"📋"},{n:"03",t:"DELIVER",d:"Education delivered through BIIM.EDUCATION's 50+ production-ready courses across 4 academies — Leadership & Management, Personal Development, Self-Hypnosis & NLP, and Hypnotherapy. 600+ hours of structured curriculum.",i:"📚"},{n:"04",t:"MEASURE",d:"Continuous pre/post assessment comparison. Behavioral change tracking. Readiness trajectory analysis at individual, team, and organizational levels. Learning ROI calculation connecting investment to business outcomes.",i:"📊"},{n:"05",t:"OPTIMIZE",d:"Intelligence feeds back. Gap pattern recognition improves prescriptions. Content optimization identifies highest-impact modules. Predictive modeling forecasts readiness trajectories. Quarterly intelligence briefings for C-suite.",i:"🔄"}].map((p,i)=>(
      <div key={i} style={{display:"flex",gap:18,padding:"26px 0",borderBottom:i<4?`1px solid ${B.borderLight}`:"none"}}>
        <div style={{width:52,height:52,borderRadius:14,background:`${B.violet}10`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{p.i}</div>
        <div style={{flex:1}}>
          <div style={{display:"flex",alignItems:"baseline",gap:10,marginBottom:4}}>
            <span style={{fontSize:12,color:B.violet,fontWeight:800,fontFamily:"monospace"}}>{p.n}</span>
            <span style={{fontSize:18,fontWeight:700,color:B.purple,fontFamily:"'DM Serif Display',serif"}}>{p.t}</span>
          </div>
          <p style={{fontSize:13,color:B.textMuted,lineHeight:1.7}}>{p.d}</p>
        </div>
      </div>
    ))}
    <div className="card" style={{marginTop:32,padding:22,textAlign:"center",background:B.surface,border:`1px solid ${B.violet}20`}}>
      <p style={{fontSize:15,color:B.purple,fontWeight:700}}>The loop is the product.</p>
      <p style={{fontSize:12,color:B.textMuted,marginTop:4}}>Content platforms stop at Phase 3. Assessment tools stop at Phase 1. Sapientum™ is the only platform that runs all five as one integrated, continuously improving system.</p>
    </div>
    <div style={{marginTop:36}}>
      <h2 style={{fontSize:24,marginBottom:16}}>The Five Intelligence Layers</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12}}>
        {LAYERS.map(l=><div key={l.id} className="card" style={{padding:18,borderTop:`3px solid ${l.color}`}}>
          <div style={{fontSize:22,marginBottom:6}}>{l.icon}</div>
          <div style={{fontSize:13,fontWeight:700,color:B.text,marginBottom:6}}>{l.name}</div>
          <p style={{fontSize:11,color:B.textMuted,lineHeight:1.5}}>{l.desc}</p>
        </div>)}
      </div>
    </div>
  </div></div>);

  /* ═══ PAGE: COMPARE ═══ */
  const Compare=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>Why Existing Solutions Fail</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:10}}>Sapientum™ vs. the Market</h1>
    <p style={{textAlign:"center",fontSize:15,color:B.textMuted,maxWidth:520,margin:"0 auto 36px"}}>Every competitor solves one fragment. None closes the loop.</p>
    <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:12,minWidth:640}}>
      <thead><tr><th style={{padding:"12px 10px",textAlign:"left",borderBottom:`2px solid ${B.purple}`,color:B.textDim,fontWeight:600}}></th>
        {["Org Diagnosis","Leadership Assessment","Governance","Integrated Delivery","Outcomes","Closed Loop"].map(h=><th key={h} style={{padding:"12px 6px",textAlign:"center",borderBottom:`2px solid ${B.purple}`,color:B.textDim,fontWeight:600,fontSize:10}}>{h}</th>)}
      </tr></thead>
      <tbody>{[{n:"Sapientum™",v:["✓","✓","✓","✓","✓","✓"],h:true},{n:"LinkedIn Learning",v:["✗","✗","✗","✓","✗","✗"]},{n:"Workera",v:["◐","✗","✗","✗","◐","✗"]},{n:"BetterUp",v:["✗","◐","✗","✗","◐","✗"]},{n:"Gloat",v:["◐","✗","✗","✗","✗","◐"]}].map((c,ri)=>(
        <tr key={ri} style={{background:c.h?`${B.violet}06`:"transparent"}}>
          <td style={{padding:"11px 10px",fontWeight:c.h?800:600,color:c.h?B.purple:B.text,borderBottom:`1px solid ${B.borderFaint}`,whiteSpace:"nowrap"}}>{c.n}</td>
          {c.v.map((v,ci)=><td key={ci} style={{padding:"11px 6px",textAlign:"center",borderBottom:`1px solid ${B.borderFaint}`,fontSize:16,color:v==="✓"?(c.h?B.green:"#aaa"):v==="✗"?"#d4d4d4":B.amber}}>{v}</td>)}
        </tr>))}</tbody>
    </table></div>
    <div style={{marginTop:32}}>
      <h2 style={{fontSize:22,marginBottom:16}}>Why They Fall Short</h2>
      {[{n:"Content Platforms",x:"LinkedIn Learning, Coursera, Udemy",p:"Massive libraries, no diagnosis, no prescription, no outcome measurement. More content doesn't solve a fluency problem."},{n:"Skills Assessments",x:"Workera, Pluralsight Skills",p:"Measure individual technical skills. No leadership capability, no governance, no organizational intelligence, no integrated education delivery."},{n:"Coaching Platforms",x:"BetterUp, LEADx",p:"Coach individuals. No organizational readiness measurement, no workforce-wide diagnosis, no governance or execution assessment."},{n:"HR Analytics",x:"WorkforceIQ, Gloat, Visier",p:"Track attendance and workforce composition. Tell you WHO is in the workforce, not WHETHER the workforce can navigate AI transformation."}].map((c,i)=>(
        <div key={i} className="card" style={{padding:"16px 18px",marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
            <span style={{fontSize:14,fontWeight:700,color:B.purple}}>{c.n}</span>
            <span style={{fontSize:10,color:B.textDim}}>{c.x}</span>
          </div>
          <p style={{fontSize:12,color:B.textMuted,lineHeight:1.6}}>{c.p}</p>
        </div>
      ))}
    </div>
  </div></div>);

  /* ═══ PAGE: PRICING ═══ */
  const Pricing=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>Pricing</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:36}}>Plans for Every Scale</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:16}}>
      {[{n:"Essentials",p:"$49",u:"/mo",d:"Individual professionals",f:["Personal AI Readiness Assessment","Sapientum Readiness Index™ score","Prescribed BIIM.EDUCATION pathway","Progress tracking dashboard"]},{n:"Professional",p:"$35",u:"/user/mo",d:"Teams & departments (25+ seats)",f:["Team-level gap diagnosis","Manager readiness dashboard","Quarterly readiness reports","AI-prescribed learning pathways"],pop:true},{n:"Enterprise",p:"Custom",u:"",d:"Organization-wide (500+ seats)",f:["Full 5-layer organizational diagnosis","C-suite Intelligence Dashboard","Industry benchmarking (SRI™)","Dedicated success manager"]}].map((t,i)=>(
        <div key={i} className="card" style={{padding:26,position:"relative",border:t.pop?`2px solid ${B.violet}`:`1px solid ${B.borderLight}`}}>
          {t.pop&&<div style={{position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:B.violet,color:B.white,fontSize:10,fontWeight:700,padding:"3px 14px",borderRadius:20}}>MOST POPULAR</div>}
          <div style={{fontSize:13,fontWeight:700,color:B.violet,marginBottom:4}}>{t.n}</div>
          <div style={{marginBottom:4}}><span style={{fontFamily:"'DM Serif Display',serif",fontSize:34,color:B.purple}}>{t.p}</span><span style={{fontSize:13,color:B.textDim}}>{t.u}</span></div>
          <p style={{fontSize:12,color:B.textDim,marginBottom:18}}>{t.d}</p>
          {t.f.map((f,fi)=><div key={fi} style={{display:"flex",alignItems:"center",gap:8,marginBottom:9}}><span style={{color:B.green,fontSize:14}}>✓</span><span style={{fontSize:12,color:B.textBody}}>{f}</span></div>)}
          <button className={t.pop?"bp":"bo"} style={{width:"100%",marginTop:14,fontSize:13}}>{t.p==="Custom"?"Contact Sales":"Get Started"}</button>
        </div>
      ))}
    </div>
    <div className="card" style={{padding:20,marginTop:28,textAlign:"center"}}>
      <p style={{fontSize:13,color:B.textMuted}}>All plans include SOC 2 Type II security, GDPR compliance, SSO integration, and 99.9% uptime SLA.</p>
      <p style={{fontSize:12,color:B.textDim,marginTop:6}}>Annual contracts available with 20% discount. Education and nonprofit pricing available.</p>
    </div>
  </div></div>);

  /* ═══ PAGE: COURSES ═══ */
  const CoursesPage=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>Powered by BIIM.EDUCATION</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:10}}>The Content Engine</h1>
    <p style={{textAlign:"center",fontSize:14,color:B.textMuted,maxWidth:520,margin:"0 auto 36px"}}>50+ production-ready courses across 4 academies. 600+ hours of structured curriculum. This is what Sapientum™ prescribes.</p>
    {["Leadership & Management","Personal Development","Self-Hypnosis & NLP","Hypnotherapy Academy"].map(acad=>{
      const ac=COURSES.filter(c=>c.a===acad);if(!ac.length)return null;
      return(<div key={acad} style={{marginBottom:28}}>
        <h3 style={{fontSize:16,marginBottom:10,color:B.plum}}>{acad}</h3>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {ac.map((c,i)=><div key={i} className="card" style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:9,background:B.surface,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{c.match.map(m=>LAYERS.find(l=>l.id===m)?.icon).join("")}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:13,fontWeight:700,color:B.text}}>{c.t}</div>
              <div style={{fontSize:10,color:B.textDim}}>{c.m} modules · {c.h} hours</div>
            </div>
            <span style={{fontSize:9,padding:"3px 8px",borderRadius:6,background:c.lv==="Advanced"?B.redLight:c.lv==="Intermediate"?B.amberLight:B.greenLight,color:c.lv==="Advanced"?B.red:c.lv==="Intermediate"?B.amber:B.green,fontWeight:600,whiteSpace:"nowrap"}}>{c.lv}</span>
          </div>)}
        </div>
      </div>);
    })}
  </div></div>);

  /* ═══ PAGE: TEAM ═══ */
  const Team=()=>(<div className="fade"><div className="pg">
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>BIIM.EDUCATION</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:36}}>The Team</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
      {[{n:"Nakel Ethan Nikiema",r:"Co-Founder & CEO",d:"Visionary architect of BIIM.EDUCATION's platform strategy. Deep expertise in NLP, decision intelligence, and AI-native SaaS. Nearly a decade building the infrastructure Sapientum™ requires."},{n:"Alizeta Ana Diarra",r:"Co-Founder & COO",d:"Operational leader translating strategic vision into execution across all BIIM.EDUCATION divisions with consistency, quality, and scalability."},{n:"Manhni-Ib Wilfried Somda",r:"Co-Founder & CFO",d:"Financial architect responsible for capital strategy, unit economics, and the financial modeling ensuring Sapientum™'s path to scalable profitability."}].map((m,i)=>(
        <div key={i} className="card" style={{padding:24,textAlign:"center"}}>
          <div style={{width:56,height:56,borderRadius:"50%",background:`linear-gradient(135deg,${B.purple},${B.violet})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:18,color:B.white,fontFamily:"'DM Serif Display',serif",fontWeight:700}}>{m.n.split(" ")[0][0]}{m.n.split(" ").slice(-1)[0][0]}</div>
          <div style={{fontSize:15,fontWeight:700,color:B.purple,marginBottom:2}}>{m.n}</div>
          <div style={{fontSize:12,color:B.violet,fontWeight:600,marginBottom:10}}>{m.r}</div>
          <p style={{fontSize:11,color:B.textMuted,lineHeight:1.6}}>{m.d}</p>
        </div>
      ))}
    </div>
    <div style={{textAlign:"center",marginTop:28}}>
      <p style={{fontSize:13,color:B.textMuted}}>Founded in New York City</p>
      <p style={{fontSize:11,color:B.textDim,marginTop:4}}>BIIM.EDUCATION — Business Intelligence Institute of Management</p>
    </div>
  </div></div>);

  /* ═══ PAGE: CONTACT ═══ */
  const Contact=()=>(<div className="fade"><div className="pg" style={{maxWidth:520}}>
    <div className="tag" style={{textAlign:"center",marginBottom:8}}>Get In Touch</div>
    <h1 style={{textAlign:"center",fontSize:34,marginBottom:36}}>Request a Demo</h1>
    {sent?<div className="card" style={{padding:40,textAlign:"center"}}><div style={{fontSize:32,marginBottom:12}}>✓</div><h3 style={{fontSize:20,marginBottom:8}}>Thank you!</h3><p style={{fontSize:13,color:B.textMuted}}>We'll be in touch within 24 hours to schedule your personalized Sapientum™ demo.</p></div>:
    <div className="card" style={{padding:26}}>
      <div style={{marginBottom:14}}><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Full Name *</label><input className="inp" style={{marginTop:5}} value={cName} onChange={e=>setCName(e.target.value)} placeholder="Jane Smith"/></div>
      <div style={{marginBottom:14}}><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Work Email *</label><input className="inp" style={{marginTop:5}} value={cEmail} onChange={e=>setCEmail(e.target.value)} placeholder="jane@company.com" type="email"/></div>
      <div style={{marginBottom:14}}><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Organization</label><input className="inp" style={{marginTop:5}} value={cOrg} onChange={e=>setCOrg(e.target.value)} placeholder="Acme Corp"/></div>
      <div style={{marginBottom:20}}><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Message</label><textarea className="inp" style={{marginTop:5,minHeight:80,resize:"vertical"}} value={cMsg} onChange={e=>setCMsg(e.target.value)} placeholder="Tell us about your AI readiness challenges..."/></div>
      <button className="bp" style={{width:"100%"}} onClick={()=>{if(cName&&cEmail)setSent(true)}}>Request Demo</button>
    </div>}
  </div></div>);

  /* ═══ ASSESS INTAKE ═══ */
  const Intake=()=>(<div className="fade"><div className="pg" style={{maxWidth:480,textAlign:"center"}}>
    <div className="tag" style={{marginBottom:8}}>Free Assessment</div>
    <h1 style={{fontSize:28,marginBottom:8}}>AI Leadership Readiness Assessment</h1>
    <p style={{fontSize:13,color:B.textMuted,marginBottom:28,lineHeight:1.6}}>25 scenario-based questions across 5 intelligence layers. 8–12 minutes. Receive your Sapientum Readiness Index™ with gap analysis and prescribed pathway.</p>
    <div className="card" style={{padding:22,textAlign:"left",marginBottom:18}}>
      <div style={{marginBottom:14}}><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Your Name *</label><input className="inp" style={{marginTop:5}} value={uname} onChange={e=>setUname(e.target.value)} placeholder="Sarah Chen"/></div>
      <div><label style={{fontSize:11,color:B.textDim,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Organization</label><input className="inp" style={{marginTop:5}} value={uorg} onChange={e=>setUorg(e.target.value)} placeholder="Acme Corporation"/></div>
    </div>
    <button className="bp" style={{width:"100%",opacity:uname.trim()?1:.5}} disabled={!uname.trim()} onClick={()=>{if(uname.trim())nav("quiz")}}>Begin Assessment →</button>
    <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:6,marginTop:22}}>{LAYERS.map(l=><span key={l.id} style={{fontSize:10,padding:"4px 9px",background:`${l.color}08`,color:l.color,borderRadius:20,border:`1px solid ${l.color}15`,fontWeight:600}}>{l.icon} {l.name}</span>)}</div>
  </div></div>);

  /* ═══ QUIZ ═══ */
  const Quiz=()=>{const layer=LAYERS[li],question=QS[layer.id][qi],pct=(done/25)*100;return(
    <div className="fade"><div style={{maxWidth:660,margin:"0 auto",padding:"32px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <div><div className="tag" style={{marginBottom:2}}>Readiness Assessment</div><p style={{fontSize:12,color:B.textMuted}}>{done} of 25 questions</p></div>
        <button className="bo" style={{padding:"5px 12px",fontSize:11}} onClick={restart}>Exit</button>
      </div>
      <div style={{height:5,background:B.surfaceAlt,borderRadius:4,marginBottom:14,overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${B.purple},${B.violet})`,borderRadius:4,transition:"width .4s"}}/></div>
      <div style={{display:"flex",gap:4,marginBottom:22}}>{LAYERS.map((l,i)=><div key={l.id} style={{flex:1,height:5,borderRadius:3,background:i<li?l.color:i===li?`${l.color}50`:B.surfaceAlt,transition:"all .3s"}}/>)}</div>
      <div className="card" style={{padding:"18px 20px",marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <span style={{fontSize:24}}>{layer.icon}</span>
          <div><div style={{fontSize:14,fontWeight:700,color:layer.color}}>{layer.name}</div><div style={{fontSize:11,color:B.textDim}}>Question {qi+1} of 5</div></div>
        </div>
        <p style={{fontSize:15,fontWeight:600,lineHeight:1.65,color:B.text}}>{question.q}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {question.o.map((opt,i)=>(
          <button key={i} onClick={()=>pick(question.s[i])} className="card" style={{padding:"13px 15px",cursor:"pointer",textAlign:"left",fontSize:13,lineHeight:1.55,display:"flex",alignItems:"flex-start",gap:10,border:`1px solid ${B.borderLight}`}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=layer.color;e.currentTarget.style.boxShadow=`0 0 0 1px ${layer.color}25`;}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=B.borderLight;e.currentTarget.style.boxShadow="0 1px 4px rgba(60,7,79,.03)";}}>
            <span style={{width:24,height:24,lineHeight:"24px",textAlign:"center",background:`${layer.color}10`,color:layer.color,borderRadius:7,fontSize:12,fontWeight:700,flexShrink:0}}>{String.fromCharCode(65+i)}</span>
            <span style={{color:B.textBody}}>{opt}</span>
          </button>))}
      </div>
    </div></div>);};

  /* ═══ RESULTS ═══ */
  const Results=()=>{if(!scores)return null;
    const sl=getLabel(overall),w=scores.indexOf(Math.min(...scores)),s=scores.indexOf(Math.max(...scores));
    const w2=scores.indexOf([...scores].sort((a,b)=>a-b)[1]);
    const rec=COURSES.filter(c=>c.match.includes(LAYERS[w].id)||c.match.includes(LAYERS[w2].id)).slice(0,5);
    return(<div className="fade"><div style={{maxWidth:740,margin:"0 auto",padding:"32px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <div><div className="tag" style={{marginBottom:2}}>Readiness Intelligence</div><h2 style={{fontSize:22}}>{uname} Dashboard</h2>{uorg&&<p style={{fontSize:12,color:B.textDim}}>{uorg}</p>}</div>
        <div style={{display:"flex",gap:6}}><button className="bo" style={{padding:"5px 12px",fontSize:11}} onClick={restart}>Retake</button></div>
      </div>
      {/* SRI */}
      <div className="card" style={{padding:"30px 24px",textAlign:"center",marginBottom:14,background:`linear-gradient(135deg,${B.white},${B.surface})`}}>
        <div className="tag" style={{marginBottom:10}}>Sapientum Readiness Index™</div>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:72,color:B.purple,lineHeight:1}}>{overall}</div>
        <div style={{fontSize:13,color:B.textDim,margin:"6px 0 16px"}}>out of 100</div>
        <span style={{display:"inline-block",padding:"6px 22px",background:sl.bg,color:sl.color,borderRadius:24,fontSize:14,fontWeight:700,border:`1px solid ${sl.color}30`}}>{sl.label}</span>
      </div>
      {/* Radar + Layers */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
        <div className="card" style={{padding:18,display:"flex",alignItems:"center",justifyContent:"center"}}><RadarChart scores={scores}/></div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {LAYERS.map((l,i)=>{const sc=scores[i],sl2=getLabel(sc);return(
            <div key={l.id} className="card" style={{padding:"10px 13px",display:"flex",alignItems:"center",gap:9}}>
              <span style={{fontSize:17}}>{l.icon}</span>
              <div style={{flex:1}}><div style={{fontSize:10,fontWeight:600,color:B.textMuted}}>{l.name}</div><div style={{height:5,background:B.surfaceAlt,borderRadius:3,marginTop:3,overflow:"hidden"}}><div style={{height:"100%",width:`${sc}%`,background:l.color,borderRadius:3,transition:"width 1.2s ease"}}/></div></div>
              <div style={{textAlign:"right",minWidth:36}}><div style={{fontSize:18,fontWeight:800,color:l.color}}>{sc}</div><div style={{fontSize:8,color:sl2.color,fontWeight:700}}>{sl2.label}</div></div>
            </div>);})}
        </div>
      </div>
      {/* Gap */}
      <div className="card" style={{padding:18,marginBottom:14}}>
        <h3 style={{fontSize:16,marginBottom:12}}>Gap Analysis</h3>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div style={{background:B.redLight,borderRadius:12,padding:13}}><div style={{fontSize:10,color:B.red,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Priority Gap</div><div style={{fontSize:14,fontWeight:700}}>{LAYERS[w].icon} {LAYERS[w].name}</div><div style={{fontSize:11,color:B.textDim,marginTop:3}}>Score: {scores[w]}/100</div></div>
          <div style={{background:B.greenLight,borderRadius:12,padding:13}}><div style={{fontSize:10,color:B.green,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Strongest</div><div style={{fontSize:14,fontWeight:700}}>{LAYERS[s].icon} {LAYERS[s].name}</div><div style={{fontSize:11,color:B.textDim,marginTop:3}}>Score: {scores[s]}/100</div></div>
        </div>
      </div>
      {/* Pathway */}
      <div className="card" style={{padding:18,marginBottom:14}}>
        <h3 style={{fontSize:16,marginBottom:4}}>Prescribed Learning Pathway</h3>
        <p style={{fontSize:11,color:B.textDim,marginBottom:12}}>BIIM.EDUCATION courses matched to your gaps:</p>
        {rec.map((c,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:11,padding:"10px 0",borderBottom:i<rec.length-1?`1px solid ${B.borderFaint}`:"none"}}>
          <div style={{width:26,height:26,borderRadius:7,background:`${B.violet}10`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:B.violet,flexShrink:0}}>{i+1}</div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{c.t}</div><div style={{fontSize:10,color:B.textDim}}>{c.a} · {c.m} mod · {c.h} hrs</div></div>
          <span style={{fontSize:9,padding:"3px 7px",borderRadius:6,background:c.lv==="Advanced"?B.redLight:c.lv==="Intermediate"?B.amberLight:B.greenLight,color:c.lv==="Advanced"?B.red:c.lv==="Intermediate"?B.amber:B.green,fontWeight:600}}>{c.lv}</span>
        </div>)}
      </div>
      {/* Summary */}
      <div className="card" style={{padding:18,marginBottom:14}}>
        <h3 style={{fontSize:16,marginBottom:8}}>Executive Summary</h3>
        <p style={{fontSize:13,color:B.textBody,lineHeight:1.75}}>
          {uname}'s SRI™ of <strong style={{color:sl.color}}>{overall}/100 ({sl.label})</strong>
          {overall>=80?" reflects strong AI-era leadership readiness across all five intelligence layers. Recommended: maintain strengths, advance toward mastery, monitor governance readiness as AI capabilities evolve.":
           overall>=60?" indicates developing readiness with identifiable growth areas. The foundation is solid, but gaps in "+LAYERS[w].name.toLowerCase()+" require targeted development to ensure organization-wide AI readiness.":
           overall>=40?" reveals emerging readiness with significant capability gaps requiring structured, priority-sequenced development. Without intervention, these gaps will limit AI investment ROI.":
           " signals critical readiness gaps requiring urgent, comprehensive investment. AI transformation capacity is at risk without immediate leadership capability development."}
        </p>
      </div>
      {/* CTA */}
      <div style={{background:`linear-gradient(135deg,${B.purple},${B.plum})`,borderRadius:16,padding:26,textAlign:"center"}}>
        <h3 style={{color:B.white,fontSize:20,marginBottom:6}}>Ready to close the gap?</h3>
        <p style={{fontSize:12,color:B.lilac,marginBottom:16}}>Deploy Sapientum™ across your organization. Diagnose at scale. Prescribe for every role.</p>
        <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
          <button className="bp" style={{background:B.white,color:B.purple}} onClick={()=>nav("contact")}>Request Enterprise Demo</button>
          <button className="bo" style={{borderColor:"rgba(255,255,255,.35)",color:B.white}} onClick={restart}>Retake Assessment</button>
        </div>
      </div>
    </div></div>);};

  /* ═══ RENDER ═══ */
  return(<>
    <style>{css}</style>
    <Nav/>
    {page==="dashboard"&&<Dashboard/>}
    {page==="problem"&&<Problem/>}
    {page==="how"&&<How/>}
    {page==="compare"&&<Compare/>}
    {page==="pricing"&&<Pricing/>}
    {page==="courses"&&<CoursesPage/>}
    {page==="team"&&<Team/>}
    {page==="contact"&&<Contact/>}
    {page==="assess"&&<Intake/>}
    {page==="quiz"&&<Quiz/>}
    {page==="results"&&<Results/>}
    <Footer/>
  </>);
}
