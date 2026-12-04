"use client";
import { useState } from "react";
import { products } from "../../lib/products";
import { ProductCard } from "../../components/product-card";
export default function Shop() {
  const [filter, setFilter] = useState("All");
  const visible = products.filter(
    (product) =>
      filter === "All" ||
      product.category === filter ||
      product.intention === filter,
  );
  const filters = ["All", "Woody", "Floral", "Herbal", "Citrus"];
  const intentions = ["Calm & Focus", "Wind-down", "Uplift", "Balance"];
  return (
    <main className="container py-20">
      <p className="eyebrow">
        The collection <span className="cn-inline">香珠系列</span>
      </p>
      <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h1 className="text-5xl">
          Incense beads<span className="cn">香气入腕</span>
        </h1>
        <p className="max-w-sm text-sm leading-7 text-slate-600">
          From grounded woods to luminous florals, choose a scent that feels
          like yours.<span className="cn">从木质沉静到花香清雅。</span>
        </p>
      </div>
      <div className="mt-14 border-y line py-4 text-xs uppercase tracking-[.14em]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="mr-2 text-slate-400">Scent <span className="cn-inline">香型</span></span>
          {filters.map(item => <button key={item} onClick={() => setFilter(item)} className={`border px-3 py-2 transition ${filter === item ? "border-blue bg-blue text-white" : "line text-slate-500 hover:border-ink"}`}>{item === "All" ? "All products" : item}</button>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t line pt-3">
          <span className="mr-2 text-slate-400">Intention <span className="cn-inline">功效分类</span></span>
          {intentions.map(item => <button key={item} onClick={() => setFilter(item)} className={`border px-3 py-2 transition ${filter === item ? "border-ink bg-ink text-white" : "line text-slate-500 hover:border-ink"}`}>{item}</button>)}
        </div>
      </div>
      <p className="mt-5 text-xs leading-6 text-slate-500">Intention categories describe aromatic character and ritual use, not medical treatment. <span className="cn-inline">功效分类指香气体验与使用场景，不代表医疗效果。</span></p>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-6">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {!visible.length && <p className="py-20 text-center text-slate-500">No products found. <span className="cn-inline">暂无匹配产品</span></p>}
    </main>
  );
}
