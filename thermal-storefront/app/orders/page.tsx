"use client";
import Link from "next/link";
import {PackageOpen} from "lucide-react";
export default function Orders(){return <section className="page wrap"><div className="page-head"><div className="eyebrow">ACCOUNT CENTER</div><h1>Order <span>history.</span></h1></div><div className="empty-state"><PackageOpen size={30}/><h2>No orders to show.</h2><p className="muted">Sign in to view your purchases once account services are connected.</p><Link href="/products" className="button primary">Browse products</Link></div></section>}
