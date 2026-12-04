"use client";
import Image from "next/image";
const themes: Record<
  string,
  { color: string; light: string; symbol: string; shape: string; label: string }
> = {
  Wood: {
    color: "#638468",
    light: "#dce8d9",
    symbol: "木",
    shape: "tall",
    label: "Tall & growing",
  },
  Fire: {
    color: "#b65345",
    light: "#f4d9cf",
    symbol: "火",
    shape: "sharp",
    label: "Bright & expressive",
  },
  Earth: {
    color: "#9a774d",
    light: "#eadfc9",
    symbol: "土",
    shape: "round",
    label: "Grounded & steady",
  },
  Metal: {
    color: "#6e7d83",
    light: "#e1e6e5",
    symbol: "金",
    shape: "clean",
    label: "Clear & refined",
  },
  Water: {
    color: "#315f78",
    light: "#d7e6eb",
    symbol: "水",
    shape: "flow",
    label: "Fluid & intuitive",
  },
};
const portraits: Record<string, Record<string, string>> = {
  Wood: { male: "/images/elements/wood-male-cute-v1.webp", female: "/images/elements/wood-female-cute-v2.webp" },
  Fire: { male: "/images/elements/fire-male-cute-v3.webp", female: "/images/elements/fire-female-cute-v2.webp" },
  Earth: { male: "/images/elements/earth-male-cute-v1.webp", female: "/images/elements/earth-female-cute-v1.webp" },
  Metal: { male: "/images/elements/metal-male-cute-v1.webp", female: "/images/elements/metal-female-cute-v1.webp" },
  Water: { male: "/images/elements/water-male-cute-v1.webp", female: "/images/elements/water-female-cute-v1.webp" },
};
export function ElementAvatar({
  element,
  gender,
  name,
}: {
  element: string;
  gender: string;
  name: string;
}) {
  const t = themes[element] || themes.Wood;
  const portrait = portraits[element] || portraits.Wood;
  const image = portrait[gender === "male" ? "male" : "female"];
  return (
    <aside
      className="avatar-card image-avatar-card"
      style={
        {
          "--avatar": t.color,
          "--avatar-light": t.light,
        } as React.CSSProperties
      }
    >
      <div className="image-avatar-scene">
        <Image src={image} alt={`${element} element character`} fill sizes="(max-width:768px) 50vw, 280px" className="object-contain" />
        <span className="avatar-orbit">{t.symbol}</span>
      </div>
      <p className="eyebrow mt-4">{name}&apos;s elemental form</p>
      <h3 className="mt-2 text-2xl">
        {element} · {t.symbol}
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        {t.label}
        <span className="cn">
          五行视觉角色仅为文化创意表达，不预测真实外貌。
        </span>
      </p>
    </aside>
  );
}
