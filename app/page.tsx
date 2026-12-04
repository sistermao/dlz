import Image from "next/image";
import Link from "next/link";
import { products } from "../lib/products";
import { ProductCard } from "../components/product-card";
export default function Home() {
  return (
    <main>
      <section className="hero-grid container grid gap-12 py-16 md:h-[520px] md:grid-cols-[.9fr_1.1fr] md:py-0">
        <div className="hero-copy flex flex-col py-5">
          <p className="eyebrow">Quiet rituals · 东方香氛</p>
          <h1 className="mt-7 max-w-xl text-5xl leading-[1.15] md:text-7xl">
            Wear the quiet
            <br />
            <span className="text-blue">of the mountains.</span>
            <span className="cn">山色入物，一线清明。</span>
          </h1>
          <p className="mt-8 max-w-md text-base leading-8 text-slate-600">
            LANQING brings the language of Eastern incense into an everyday
            wearable ritual.
            <span className="cn">将东方香文化收进日常佩戴。</span>
          </p>
          <div className="hero-actions mt-10 flex flex-wrap gap-3 md:mt-auto">
            <Link className="btn btn-blue" href="/shop">
              Explore the collection<span className="cn-inline">探索香珠</span>
            </Link>
            <Link className="btn" href="/test">
              Find your element<span className="cn-inline">五行测试</span>
            </Link>
          </div>
        </div>
        <div className="hero-media relative aspect-[3/4] overflow-hidden bg-paper md:h-full md:aspect-auto">
          <Image
            src="/images/brand/hero-mountain-model.webp"
            alt="LANQING model wearing incense beads in the mountains"
            fill
            priority
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>
      </section>
      <section className="border-y line">
        <div className="container grid gap-8 py-14 text-center md:grid-cols-3">
          <div>
            <p className="serif text-xl">Herbal formulas</p>
            <p className="cn-inline">中药配方</p>
          </div>
          <div>
            <p className="serif text-xl">Elemental pairing</p>
            <p className="cn-inline">特定功效</p>
          </div>
          <div>
            <p className="serif text-xl">Find your match</p>
            <p className="cn-inline">体质推荐</p>
          </div>
        </div>
      </section>
      <section className="container py-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="mt-4 text-4xl">
              Incense beads<span className="cn">合香珠</span>
            </h2>
          </div>
          <Link href="/shop" className="text-sm underline underline-offset-8">
            View all<span className="cn-inline">查看全部</span>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-6">
          {products
            .filter((p) => p.featured)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
      <section className="bg-[#e4e8e3]">
        <div className="container grid items-center gap-12 py-20 md:grid-cols-2">
          <div>
            <p className="eyebrow">A daily ritual</p>
            <h2 className="mt-5 text-4xl leading-tight">
              A bracelet matched
              <br />
              to your birth elements.
              <span className="cn">根据五行选择你的手串。</span>
            </h2>
            <p className="mt-6 max-w-md leading-8 text-slate-600">
              Enter your birth date and time. We’ll create a traditional
              BaZi-inspired elemental reading and suggest a quiet scent pairing.
              <span className="cn">
                输入出生信息，获取传统八字五行参考与推荐清单。
              </span>
            </p>
            <Link href="/test" className="btn btn-blue mt-8">
              Start the element test<span className="cn-inline">开始测试</span>
            </Link>
          </div>
          <div className="daily-image relative aspect-[4/3]">
            <Image
              src="/images/brand/daily-ritual-couple.webp"
              alt="LANQING couple wearing incense bead jewelry in the mountains"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
