"use client";
import Link from "next/link";
import {ArrowUpRight,ShoppingCart} from "lucide-react";
import type {Product} from "@/lib/products";
import {addToCart} from "@/lib/cart";
export default function ProductCard({product}:{product:Product}){return <article className="product-card"><Link href={`/product/${product.slug}`} className="product-art"><span className="art-orbit"/><span className="art-letter">T</span><span className="art-game">{product.game}</span>{product.tag&&<span className="tag">{product.tag}</span>}</Link><div className="product-info"><div className="product-meta"><span>{product.category}</span><span className={`status-dot ${product.status.toLowerCase()}`}>{product.status}</span></div><Link href={`/product/${product.slug}`} className="product-name">{product.name}<ArrowUpRight size={15}/></Link><div className="product-bottom"><div><strong>${product.price.toFixed(2)}</strong><small> / {product.term}</small></div><button className="icon-button" aria-label={`Add ${product.name} to cart`} onClick={()=>addToCart(product.slug)}><ShoppingCart size={16}/></button></div></div></article>}
