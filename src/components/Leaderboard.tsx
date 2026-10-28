"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Brain, ChevronLeft, ChevronRight, Code2, Eye, GitCompareArrows, ImageIcon, Search, ShieldCheck, SlidersHorizontal, Sparkles, Trophy, X } from "lucide-react"
import { CATEGORIES, type Model } from "@/lib/types"
import ProviderIcon from "@/components/ProviderIcon"
import SearchBar from "@/components/SearchBar"
import AdSense from "@/components/AdSense"
import { shortName } from "@/lib/utils"

const icons = [Brain, Code2, ImageIcon, Eye]
const PAGE_SIZE = 12
function price(value: number) { return value === 0 ? "Free" : "$" + (value * 1e6).toLocaleString("en-US", {maximumFractionDigits:2}) }
function context(value: number) { return value >= 1e6 ? (value / 1e6).toFixed(1).replace(".0","") + "M" : Math.round(value/1000) + "K" }

export default function Leaderboard({models}: {models: Model[]}) {
  const [category, setCategory] = useState("general")
  const [query, setQuery] = useState("")
  const [provider, setProvider] = useState("")
  const [tier, setTier] = useState("")
  const [sort, setSort] = useState("score")
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const providers = useMemo(()=>[...new Set(models.map(m=>m.provider))].sort(),[models])
  const leaders = useMemo(()=>CATEGORIES.map(c=>[...models].filter(m=>m.tiers[c.id]).sort((a,b)=>(b.tiers[c.id]?.score??0)-(a.tiers[c.id]?.score??0))[0]),[models])
  const ranked = useMemo(()=>models.filter(m=>m.tiers[category]).sort((a,b)=>(b.tiers[category]?.score??0)-(a.tiers[category]?.score??0)),[models,category])
  const ranks = useMemo(()=>new Map(ranked.map((m,i)=>[m.slug,i+1])),[ranked])
  const filtered = useMemo(()=>ranked.filter(m=>(!provider || m.provider===provider) && (!tier || m.tiers[category]?.tier===tier) && (m.name+" "+m.provider).toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=> sort==="price" ? a.input_price-b.input_price : sort==="context" ? b.context_window-a.context_window : (b.tiers[category]?.score??0)-(a.tiers[category]?.score??0)),[ranked,provider,tier,query,sort,category])
  const pages = Math.max(1, Math.ceil(filtered.length/PAGE_SIZE))
  const visible = filtered.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE)
  const leader = leaders[0]
  const labs = useMemo(()=>providers.map(p=>({name:p,count:models.filter(m=>m.provider===p).length})).sort((a,b)=>b.count-a.count).slice(0,5),[models,providers])
  const valueModels = useMemo(()=>ranked.filter(m=>["S","A"].includes(m.tiers[category]?.tier??"") && m.input_price>0).sort((a,b)=>a.input_price-b.input_price).slice(0,3),[ranked,category])
  function changeCategory(id: string) {setCategory(id);setPage(0);setTier("");setProvider("")}
  function select(slug: string) {setSelected(prev=>prev.includes(slug)?prev.filter(s=>s!==slug):prev.length<2?[...prev,slug]:prev)}
  const compareHref = "/compare" + (selected.length===2 ? "?a="+encodeURIComponent(selected[0])+"&b="+encodeURIComponent(selected[1]) : "")
  return <div className="index-page">
    <section className="hero page-width">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> INDEPENDENT RANKINGS. REAL-WORLD SIGNAL.</div>
        <h1>Find the AI that<br/>earns its place<span>.</span></h1>
        <p>Less hype. More perspective. Discover, rank, and compare the world’s leading AI models — all in one place.</p>
        <div className="hero-search"><SearchBar models={models}/></div>
        <div className="hero-actions"><a href="#rankings" className="primary-button">Explore the leaderboard <ArrowRight size={16}/></a><Link href="/how-it-works" className="quiet-link">How we rank <ArrowUpRight size={15}/></Link></div>
        <div className="hero-stats"><span><strong>{models.length}</strong> models tracked</span><span><strong>{providers.length}</strong> providers</span><span><strong>{CATEGORIES.length}</strong> categories</span></div>
      </div>
      {leader && <Link href={"/models/"+leader.slug} className="spotlight">
        <div className="spotlight-top"><span><Trophy size={14}/> THE GENERAL LEADER</span><ArrowUpRight size={18}/></div>
        <div className="spotlight-art" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-ring ring-three"/><div className="leader-emblem"><ProviderIcon provider={leader.provider} modelName={leader.name} size={58}/></div><span className="orbit-point point-one"/><span className="orbit-point point-two"/><span className="orbit-point point-three"/></div>
        <div className="spotlight-model"><div><span className="provider-label">{leader.provider}</span><h2>{shortName(leader.name)}</h2></div><span className="tier-badge" data-tier={leader.tiers.general?.tier}>{leader.tiers.general?.tier} TIER</span></div>
        <div className="spotlight-bottom"><span><strong>{leader.tiers.general?.score}</strong> Arena ELO</span><span>View model <ArrowRight size={14}/></span></div>
      </Link>}
    </section>
    <section className="category-grid page-width" aria-label="Ranking categories">
      {CATEGORIES.map((c,i)=>{const Icon=icons[i];const count=models.filter(m=>m.tiers[c.id]).length;return <button key={c.id} aria-pressed={category===c.id} onClick={()=>changeCategory(c.id)} className={"category-card "+(category===c.id?"selected":"")}><span className="category-card-top"><Icon size={19}/><ArrowUpRight size={14}/></span><strong>{c.label}</strong><span>{count} ranked models <span className="category-mini">Explore →</span></span></button>})}
    </section>
    <AdSense slot="1234567890" layout="horizontal" className="mx-auto my-6" />
    <section className="rankings-section page-width" id="rankings">
      <div className="section-heading"><div><span className="eyebrow">THE LEADERBOARD</span><h2>See how they stack up.</h2></div><span className="refresh-label"><span className="status-dot"/> Weekly data refresh</span></div>
      <div className="rankings-layout">
        <div className="ranking-panel">
          <div className="ranking-tabs" aria-label="Leaderboard category">{CATEGORIES.map(c=><button key={c.id} aria-pressed={category===c.id} onClick={()=>changeCategory(c.id)}>{c.label}</button>)}<Link href={"/tier/"+category} title="View full tier list"><SlidersHorizontal size={16}/><span className="sr-only">View full tier list</span></Link></div>
          <div className="table-tools"><label className="table-search"><Search size={17}/><input aria-label="Search models" placeholder="Search these rankings…" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/>{query?<button aria-label="Clear search" onClick={()=>{setQuery("");setPage(0)}}><X size={14}/></button>:<kbd>⌘ K</kbd>}</label>
          <select aria-label="Filter by provider" value={provider} onChange={e=>{setProvider(e.target.value);setPage(0)}}><option value="">All providers</option>{providers.map(p=><option key={p}>{p}</option>)}</select>
          <select aria-label="Filter by tier" value={tier} onChange={e=>{setTier(e.target.value);setPage(0)}}><option value="">All tiers</option>{["S","A","B","C","D"].map(t=><option key={t} value={t}>{t} tier</option>)}</select></div>
          <div className="table-note"><span aria-live="polite">{filtered.length} models · {CATEGORIES.find(c=>c.id===category)?.label} rankings</span><label>Sort by <select aria-label="Sort models" value={sort} onChange={e=>{setSort(e.target.value);setPage(0)}}><option value="score">ELO score</option><option value="price">Lowest price</option><option value="context">Context size</option></select></label></div>
          <div className="table-scroll"><table className="leaderboard-table"><caption className="sr-only">AI models ranked by {CATEGORIES.find(c=>c.id===category)?.label} performance</caption><thead><tr><th><span className="sr-only">Compare</span></th><th>#</th><th>Model</th><th>Tier</th><th aria-sort={sort === "score" ? "descending" : "none"}>ELO {sort === "score" && <ArrowDown size={11}/>}</th><th>Input / 1M</th><th>Context</th><th><span className="sr-only">Details</span></th></tr></thead><tbody>
            {visible.map(m=><tr key={m.slug} className={selected.includes(m.slug)?"is-selected":""}><td><input type="checkbox" aria-label={"Compare "+m.name} checked={selected.includes(m.slug)} disabled={!selected.includes(m.slug)&&selected.length>=2} onChange={()=>select(m.slug)}/></td><td className="rank-number">{String(ranks.get(m.slug)).padStart(2,"0")}</td><td><Link className="model-cell" href={"/models/"+m.slug}><ProviderIcon provider={m.provider} modelName={m.name} size={30}/><span><strong>{shortName(m.name)}</strong><small>{m.provider}</small></span></Link></td><td><span className="tier-badge" data-tier={m.tiers[category]?.tier}>{m.tiers[category]?.tier}</span></td><td className="elo-cell">{m.tiers[category]?.score}<span className="elo-meter"><i style={{width:Math.max(0,Math.min(100,((m.tiers[category]?.score??0)/(ranked[0]?.tiers[category]?.score||1))*100))+"%"}}/></span></td><td className="number-cell">{price(m.input_price)}</td><td className="context-cell">{m.context_window ? context(m.context_window) : "—"}</td><td><Link href={"/models/"+m.slug} aria-label={"View "+m.name}><ArrowUpRight size={15}/></Link></td></tr>)}
          </tbody></table></div>
          {!filtered.length && <div className="empty-state"><Search size={26}/><h3>No models match your filters</h3><p>Try another name, provider, or tier.</p><button className="text-link" onClick={()=>{setQuery("");setProvider("");setTier("");setPage(0)}}>Clear filters</button></div>}
          <div className="table-pagination"><span>{filtered.length ? page*PAGE_SIZE+1 : 0}–{Math.min((page+1)*PAGE_SIZE,filtered.length)} of {filtered.length}</span><div><button aria-label="Previous page" disabled={page===0} onClick={()=>setPage(page-1)}><ChevronLeft size={16}/></button><span>Page {page+1} of {pages}</span><button aria-label="Next page" disabled={page>=pages-1} onClick={()=>setPage(page+1)}><ChevronRight size={16}/></button></div></div>
          <div className="selection-hint"><GitCompareArrows size={14}/> Select two models to compare their capabilities and cost.</div>
        </div>
        <aside className="ranking-sidebar">
          <div className="insight-panel value-panel"><span className="eyebrow"><Sparkles size={14}/> SMART SPENDING</span><h3>Big capability.<br/>Smaller price tag.</h3><p>The lowest input prices among S &amp; A tier models in this category.</p>{valueModels.length?valueModels.map(m=><Link className="value-row" href={"/models/"+m.slug} key={m.slug}><ProviderIcon provider={m.provider} modelName={m.name} size={26}/><span><strong>{shortName(m.name)}</strong><small>{m.tiers[category]?.tier} tier · {m.tiers[category]?.score} ELO</small></span><b>{price(m.input_price)}<small>/ 1M</small></b></Link>):<p>No priced S or A tier models in this category.</p>}</div>
          <div className="insight-panel"><div className="aside-heading"><h3>Labs on the radar</h3><Award size={17}/></div><p>By number of models tracked.</p>{labs.map(l=><button className="lab-row" key={l.name} onClick={()=>{setProvider(l.name);setPage(0)}}><ProviderIcon provider={l.name} size={22}/><span>{l.name}</span><span className="lab-bar"><i style={{width:(l.count/labs[0].count*100)+"%"}}/></span><b>{l.count}</b></button>)}</div>
          <div className="methodology-note"><ShieldCheck size={22}/><h3>Ranked by people.</h3><p>Scores from blind community comparisons on Arena AI. Pricing and context data from OpenRouter.</p><Link href="/how-it-works">Behind the rankings <ArrowUpRight size={14}/></Link></div>
        </aside>
      </div>
    </section>
    <section className="category-leaders page-width"><div className="section-heading"><div><span className="eyebrow">RIGHT MODEL. RIGHT JOB.</span><h2>A leader for every use case.</h2></div></div><div className="leaders-grid">{CATEGORIES.map((c,i)=>{const m=leaders[i];const Icon=icons[i];return m?<Link href={"/tier/"+c.id} key={c.id}><Icon size={21}/><span>{c.label}</span><h3>{shortName(m.name)}</h3><p>{m.tiers[c.id]?.score} ELO <ArrowUpRight size={16}/></p></Link>:null})}</div></section>
    <AdSense slot="1234567891" layout="rectangle" className="mx-auto my-6" />
    {selected.length>0 && <div className="compare-tray" role="region" aria-label="Selected models"><GitCompareArrows size={20}/><div><strong>{selected.length} of 2 models selected</strong><span>{selected.map(s=>shortName(models.find(m=>m.slug===s)!.name)).join(" + ")}</span></div>{selected.length===2?<Link className="primary-button" href={compareHref}>Compare <ArrowRight size={15}/></Link>:<span className="tray-prompt">Choose one more</span>}<button aria-label="Clear selection" onClick={()=>setSelected([])}><X size={18}/></button></div>}
  </div>
}

