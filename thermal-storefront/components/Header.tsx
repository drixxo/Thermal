"use client";
import Link from "next/link";
import {useState} from "react";
import {ShoppingBag,Menu,X,Flame} from "lucide-react";
export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[["Products","/products"],["Status","/status"],["Reviews","/reviews"],["Support","/tickets"]];
 return <header className="header"><div className="nav wrap">
  <Link href="/" className="brand"><span className="brand-mark"><Flame size={20}/></span>THERMAL<span className="brand-dot">.</span></Link>
  <nav className={open?"nav-links show":"nav-links"}>{links.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{n}</Link>)}</nav>
  <div className="nav-actions"><Link href="/login" className="login-link">Sign in</Link><Link href="/cart" className="cart-link"><ShoppingBag size={16}/> Cart</Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
 </div></header>
}