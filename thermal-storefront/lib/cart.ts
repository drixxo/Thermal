"use client";
export type CartItem={slug:string;quantity:number};
export function getCart():CartItem[]{if(typeof window==="undefined")return [];try{return JSON.parse(localStorage.getItem("thermal-cart")||"[]")}catch{return []}}
export function addToCart(slug:string){const c=getCart();const found=c.find(x=>x.slug===slug);if(found)found.quantity++;else c.push({slug,quantity:1});localStorage.setItem("thermal-cart",JSON.stringify(c));window.dispatchEvent(new Event("thermal-cart"));}
export function removeFromCart(slug:string){const c=getCart().filter(x=>x.slug!==slug);localStorage.setItem("thermal-cart",JSON.stringify(c));window.dispatchEvent(new Event("thermal-cart"));}
