import Image from "next/image";
import Link from "next/link";
import type { Product } from "../lib/products";
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group flex h-full flex-col">
      <div className="mb-3 grid min-h-[74px] grid-cols-3 gap-1 text-center text-[9px] uppercase tracking-[.08em] md:text-[10px]">
        <span className="flex min-h-[74px] flex-col items-center justify-center border line px-1 py-2">
          {product.category}<span className="cn mt-1">香型</span>
        </span>
        <span className="flex min-h-[74px] flex-col items-center justify-center border line px-1 py-2">
          {product.intention}<span className="cn mt-1">功效</span>
        </span>
        <span className="flex min-h-[74px] flex-col items-center justify-center border border-blue/40 px-1 py-2 text-blue">
          {product.element}<span className="cn mt-1">五行</span>
        </span>
      </div>
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.nameEn}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex min-h-[86px] justify-between gap-3 pt-4">
        <div>
          <h3 className="serif text-lg">{product.nameEn}</h3>
          <p className="cn-inline mt-1">{product.nameZh}</p>
        </div>
        <p className="text-sm">${product.price}</p>
      </div>
    </Link>
  );
}
