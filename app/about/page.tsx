import Image from "next/image";
import Link from "next/link";

const principles = [
  { number: "01", title: "Ingredients", titleZh: "香材", copy: "Woods, flowers and Eastern aromatics are layered for a clear, gentle scent that stays close to the wearer.", copyZh: "以木质、花香与东方香材构成层次，追求清晰、温和且不过分打扰的气息。" },
  { number: "02", title: "Craft", titleZh: "成珠", copy: "From blending aromatic powders to shaping each bead, subtle traces of handwork remain in every piece.", copyZh: "从香粉调和到手工成型，每一枚珠子都保留细微而独特的手作痕迹。" },
  { number: "03", title: "Giving", titleZh: "相赠", copy: "Made for yourself or someone held in mind, each piece arrives in quiet, considered packaging.", copyZh: "为自己，也为想起的人。简洁而克制的包装，让心意自然抵达。" },
];

export default function About() {
  return (
    <main>
      <section className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">Our story <span className="cn-inline">品牌故事</span></p>
          <h1 className="mt-6 text-5xl leading-tight md:text-6xl">Mountain quiet,<br />held in scent.<span className="cn">把山色，收进一线香气。</span></h1>
          <p className="mt-8 max-w-lg leading-8 text-slate-600">LANQING began with a wish to bring Eastern incense culture into everyday life. Natural aromatics, restrained colours and thoughtful handwork become scent beads made to be worn, touched and remembered.<span className="cn">岚青诞生于对东方香文化的日常想象。我们以天然香材、温和色调和手作细节，制作可以被佩戴、被触摸、被记住的香珠。</span></p>
          <p className="mt-5 max-w-lg leading-8 text-slate-600">“Mountain colour enters form; one clear thread remains” is not a loud declaration, but an invitation to leave room for quiet fragrance in modern life.<span className="cn">“山色入物，一线清明”不是喧闹的宣言，而是一种留白：让香气在生活里安静地留下位置。</span></p>
          <Link href="/shop" className="btn btn-blue mt-9">Explore the collection <span className="cn-inline">探索香珠</span></Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/images/brand/story-couple.webp" alt="LANQING couple wearing incense bead jewelry in the mountains" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>
      <section className="bg-[#e4e8e3]">
        <div className="container grid gap-10 py-20 md:grid-cols-3">
          {principles.map((principle) => (
            <article key={principle.number}>
              <p className="eyebrow">{principle.number}</p>
              <h2 className="mt-4 text-2xl">{principle.title}<span className="cn">{principle.titleZh}</span></h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{principle.copy}<span className="cn">{principle.copyZh}</span></p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
