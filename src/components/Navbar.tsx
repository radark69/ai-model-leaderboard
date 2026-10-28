"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ArrowUpRight, ChartNoAxesColumnIncreasing, GitCompareArrows, Menu, X } from "lucide-react"

export default function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const links = [["/", "Leaderboard"], ["/tier/general", "Tier lists"], ["/how-it-works", "Methodology"], ["/blog", "Insights"]]
  return <header className="site-header"><div className="page-width header-inner">
    <Link href="/" className="brand"><span className="brand-icon"><ChartNoAxesColumnIncreasing size={20}/></span><span>best ranking<span className="brand-ai"> ai</span><small>THE MODEL INTELLIGENCE INDEX</small></span></Link>
    <nav aria-label="Main navigation" className={open ? "main-nav nav-open" : "main-nav"}>{links.map(([href,label])=><Link onClick={()=>setOpen(false)} className={(href === "/" ? path === "/" : path.startsWith(href)) ? "active" : ""} href={href} key={href}>{label}</Link>)}</nav>
    <Link className="nav-compare" href="/compare"><GitCompareArrows size={15}/><span>Compare models</span><ArrowUpRight size={14}/></Link>
    <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </div></header>
}

