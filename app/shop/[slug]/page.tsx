import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../../lib/products";
import { AddToCart } from "../../../components/add-to-cart";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return notFound();
  return (
    <main className="container py-14">
      <Link
        href="/shop"
        className="text-xs uppercase tracking-[.16em] text-slate-500"
      >
        ← Back to shop
      </Link>
      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <div>
          <div className="mb-3 grid min-h-[74px] grid-cols-3 gap-2 text-center text-[10px] uppercase tracking-[.08em]">
            <span className="flex min-h-[74px] flex-col items-center justify-center border line px-2 py-2">
              {p.category}<span className="cn mt-1">香调</span>
            </span>
            <span className="flex min-h-[74px] flex-col items-center justify-center border line px-2 py-2">
              {p.intention}<span className="cn mt-1">功效</span>
            </span>
            <span className="flex min-h-[74px] flex-col items-center justify-center border border-blue/40 px-2 py-2 text-blue">
              {p.element}<span className="cn mt-1">五行</span>
            </span>
          </div>
          <div className="relative aspect-square overflow-hidden bg-white">
            <Image
              src={p.image}
              alt={p.nameZh}
              fill
              priority
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow">
            {p.category} · {p.scent}
          </p>
          <h1 className="mt-5 text-4xl md:text-5xl">{p.nameEn}</h1>
          <p className="cn-inline mt-2">{p.nameZh}</p>
          <p className="mt-8 text-2xl">
            ${p.price} <span className="text-xs text-slate-500">USD</span>
          </p>
          <p className="mt-8 leading-8 text-slate-600">
            {p.descriptionZh}
            <br />
            <span className="text-sm">{p.descriptionEn}</span>
          </p>
          <div className="my-8 grid grid-cols-2 gap-4 border-y line py-5 text-sm">
            <div>
              <span className="text-slate-500">材质 Materials</span>
              <br />
              {p.materials}
            </div>
            <div>
              <span className="text-slate-500">尺寸 Size</span>
              <br />
              {p.size}
            </div>
          </div>
          <AddToCart product={p} />
          <p className="mt-5 text-xs text-slate-500">
            库存 {p.stock} · Hand-finished · Worldwide shipping
          </p>
        </div>
      </div>
      <section className="mt-20 border-t line pt-14">
        <p className="eyebrow">Formula profile <span className="cn-inline">配方档案</span></p>
        <div className="mt-6 grid gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl">Core aromatic ingredients<span className="cn">核心香材</span></h2>
            <div className="mt-6 grid gap-3">
              {p.ingredients.map((ingredient, index) => (
                <div key={ingredient} className="flex items-center gap-4 border-b line pb-3">
                  <span className="text-xs text-blue">{String(index + 1).padStart(2, "0")}</span>
                  <span>{ingredient}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="border line p-6">
              <p className="eyebrow">Traditional materia medica</p>
              <h3 className="mt-3 text-2xl">Traditional references<span className="cn">传统本草记载</span></h3>
              <ul className="mt-5 grid gap-4 text-sm leading-7 text-slate-600">
                {p.traditionalNotes.map(note => <li key={note}>— {note}</li>)}
              </ul>
            </article>
            <article className="border line bg-[#e4e8e3] p-6">
              <p className="eyebrow">Wearing experience</p>
              <h3 className="mt-3 text-2xl">Aromatic character<span className="cn">佩戴香气体验</span></h3>
              <ul className="mt-5 grid gap-4 text-sm leading-7 text-slate-600">
                {p.aromaBenefits.map(item => <li key={item}>— {item}</li>)}
              </ul>
            </article>
          </div>
        </div>
        <div className="mt-8 border border-blue/30 p-5 text-xs leading-6 text-slate-600">
          <strong className="text-ink">Important:</strong> Traditional materia medica descriptions refer to historical oral or ingested herbal use. Wearing incense beads does not establish medicinal absorption and is not intended to diagnose, treat, cure or prevent disease.
          <span className="cn">重要提示：传统本草说明针对历史药用资料。佩戴合香珠不等同于服药，不用于诊断、治疗或预防疾病。</span>
        </div>
      </section>
    </main>
  );
}
