'use client';
import {createContext,useContext,useEffect,useState} from 'react'; import type {Product} from '../lib/products';
export type CartItem={product:Product;quantity:number};
type CartContext={items:CartItem[];add:(product:Product)=>void;update:(id:string,quantity:number)=>void;remove:(id:string)=>void;total:number};
const C=createContext<CartContext|undefined>(undefined);
export function CartProvider({children}:{children:React.ReactNode}){const [items,setItems]=useState<CartItem[]>([]); useEffect(()=>{const raw=localStorage.getItem('lanqing-cart');if(raw)setItems(JSON.parse(raw))},[]); useEffect(()=>{localStorage.setItem('lanqing-cart',JSON.stringify(items))},[items]); const add=(product:Product)=>setItems(x=>{const old=x.find(i=>i.product.id===product.id);return old?x.map(i=>i.product.id===product.id?{...i,quantity:Math.min(i.quantity+1,product.stock)}:i):[...x,{product,quantity:1}]}); const update=(id:string,quantity:number)=>setItems(x=>x.map(i=>i.product.id===id?{...i,quantity}:i).filter(i=>i.quantity>0)); const remove=(id:string)=>update(id,0); const total=items.reduce((s,i)=>s+i.product.price*i.quantity,0); return <C.Provider value={{items,add,update,remove,total}}>{children}</C.Provider>}
export const useCart=()=>{const value=useContext(C);if(!value)throw new Error('useCart must be used within CartProvider');return value};
