"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { products } from "../../lib/products";
import { Solar } from "lunar-javascript";
import { ElementAvatar } from "../../components/element-avatar";
const elements = ["Wood", "Fire", "Earth", "Metal", "Water"] as const;
const zh: Record<string, string> = {
  Wood: "木",
  Fire: "火",
  Earth: "土",
  Metal: "金",
  Water: "水",
};
const fallback = [
  {
    country: "China",
    provinces: [
      { name: "Beijing", cities: ["Dongcheng", "Haidian"], longitude: 116.4 },
      { name: "Shanghai", cities: ["Huangpu", "Pudong"], longitude: 121.5 },
      { name: "Guangdong", cities: ["Guangzhou", "Shenzhen"], longitude: 113.3 },
      { name: "Sichuan", cities: ["Chengdu", "Mianyang"], longitude: 104.1 },
    ],
  },
  {
    country: "Japan",
    provinces: [
      { name: "Tokyo", cities: ["Shinjuku", "Shibuya"], longitude: 139.7 },
      { name: "Osaka", cities: ["Osaka", "Sakai"], longitude: 135.5 },
    ],
  },
  {
    country: "Singapore",
    provinces: [
      { name: "Singapore", cities: ["Central", "East"], longitude: 103.8 },
    ],
  },
  {
    country: "United Kingdom",
    provinces: [
      { name: "England", cities: ["London", "Manchester"], longitude: -1.5 },
    ],
  },
  {
    country: "United States",
    provinces: [
      {
        name: "California",
        cities: ["Los Angeles", "San Francisco"],
        longitude: -118.2,
      },
      { name: "New York", cities: ["New York City", "Buffalo"], longitude: -74 },
    ],
  },
];
function reading(date: string, time: string, longitude: number) {
  const [y, m, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const correction = Math.round((longitude - 120) * 4);
  const total = h * 60 + mi - correction;
  const dayShift = total < 0 ? -1 : total >= 1440 ? 1 : 0;
  const adjusted = (total + 1440) % 1440;
  const eight = Solar.fromYmdHms(
    y,
    m,
    d + dayShift,
    Math.floor(adjusted / 60),
    adjusted % 60,
    0,
  )
    .getLunar()
    .getEightChar();
  const p = [
    eight.getYearWuXing(),
    eight.getMonthWuXing(),
    eight.getDayWuXing(),
    eight.getTimeWuXing(),
  ];
  const map: Record<string, string> = {
    Wood: "木",
    Fire: "火",
    Earth: "土",
    Metal: "金",
    Water: "水",
  };
  const counts = Object.fromEntries(
    elements.map((e) => [e, p.filter((x) => x.includes(map[e])).length]),
  );
  const dominant = elements.reduce((a, b) => (counts[b] > counts[a] ? b : a));
  const missing = elements.filter((e) => counts[e] === 0);
  return {
    eight: eight.toString(),
    dominant,
    missing: missing.length
      ? missing
      : elements.filter(
          (e) => counts[e] === Math.min(...elements.map((x) => counts[x])),
        ),
    correction,
  };
}
const report = (e: string) =>
  ({
    Wood: [
      "Growth through patience",
      "Curious, adaptive and future-facing.",
      "Design, education, sustainability and research.",
    ],
    Fire: [
      "Warmth with boundaries",
      "Expressive, magnetic and inspiring.",
      "Community, hospitality, media and teaching.",
    ],
    Earth: [
      "Grounding and trust",
      "Reliable, thoughtful and protective.",
      "Operations, care, food and leadership.",
    ],
    Metal: [
      "Clarity with softness",
      "Precise, principled and discerning.",
      "Law, craft, technology and strategy.",
    ],
    Water: [
      "Depth and flow",
      "Intuitive, observant and imaginative.",
      "Writing, travel, research and advisory work.",
    ],
  })[e] || [];
export default function ElementTest() {
  const [data, setData] = useState(fallback);
  const [country, setCountry] = useState("China");
  const [province, setProvince] = useState("Beijing");
  const [city, setCity] = useState("Dongcheng");
  const [result, setResult] = useState<any>(null);
  const countries = useMemo(
    () => [...data].sort((a, b) => a.country.localeCompare(b.country)),
    [data],
  );
  const selectedCountry =
    data.find((x) => x.country === country) || countries[0];
  const selectedProvince =
    selectedCountry?.provinces.find((x) => x.name === province) ||
    selectedCountry?.provinces[0];
  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries")
      .then((r) => r.json())
      .then((json) => {
        if (!json.error && Array.isArray(json.data)) {
          const list = json.data.map((x: any) => ({
            country: x.country,
            provinces: (x.cities || []).map((name: string) => ({
              name,
              cities: ["Central"],
              longitude: 120,
            })),
          }));
          setData(list.length ? list : fallback);
        }
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (
      selectedCountry &&
      !selectedCountry.provinces.some((x) => x.name === province)
    ) {
      setProvince(selectedCountry.provinces[0]?.name || "");
      setCity(selectedCountry.provinces[0]?.cities[0] || "");
    }
  }, [selectedCountry, province]);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = reading(
      String(f.get("date")),
      String(f.get("time")),
      selectedProvince?.longitude || 120,
    );
    const rep = report(r.dominant);
    const saved = {
      nickname: f.get("nickname"),
      gender: f.get("gender"),
      date: f.get("date"),
      time: f.get("time"),
      country,
      province,
      city,
      ...r,
      rep,
    };
    setResult(saved);
    localStorage.setItem("lanqing-element-result", JSON.stringify(saved));
  };
  const picks = result
    ? products.filter((p) => result.missing.includes(p.element)).slice(0, 6)
    : [];
  return (
    <main className="container py-16">
      <div className={result ? "max-w-6xl" : "mx-auto max-w-4xl"}>
        <p className="eyebrow">
          Element test <span className="cn-inline">五行测试</span>
        </p>
        <h1 className="mt-5 text-5xl">
          A quiet reading of your elements
          <span className="cn">根据生辰寻找适合你的香珠</span>
        </h1>
        <p className="mt-5 leading-8 text-slate-600">
          A traditional BaZi-inspired cultural reading adjusted for local
          longitude and true solar time.
          <span className="cn">传统术数文化参考，不构成医疗建议。</span>
        </p>
        {!result && (
          <section className="mt-10">
            <p className="eyebrow">Five elemental forms <span className="cn-inline">五行卡通形象</span></p>
            <div className="avatar-preview-grid mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
              {elements.map((element) => (
                <ElementAvatar key={element} element={element} gender="neutral" name={element} />
              ))}
            </div>
          </section>
        )}
        {!result ? (
          <form
            onSubmit={submit}
            className="mt-10 grid gap-5 border line p-7 md:grid-cols-2"
          >
            <label className="text-sm">
              Nickname
              <input
                name="nickname"
                required
                className="mt-2 w-full border line bg-transparent p-3"
              />
            </label>
            <label className="text-sm">
              Gender <span className="cn-inline">性别</span>
              <select
                name="gender"
                required
                defaultValue="female"
                className="mt-2 w-full border line bg-transparent p-3"
              >
                <option value="female">Female / 女</option>
                <option value="male">Male / 男</option>
                <option value="neutral">Prefer not to say / 不便透露</option>
              </select>
            </label>
            <label className="text-sm">
              Birth date
              <input
                name="date"
                required
                type="date"
                onClick={(event) => event.currentTarget.showPicker?.()}
                className="mt-2 w-full cursor-pointer border line bg-transparent p-3"
              />
            </label>
            <label className="text-sm">
              Birth time
              <input
                name="time"
                required
                type="time"
                onClick={(event) => event.currentTarget.showPicker?.()}
                className="mt-2 w-full cursor-pointer border line bg-transparent p-3"
              />
            </label>
            <div className="grid gap-3 md:col-span-2 md:grid-cols-3">
              <label className="text-sm">
                Country
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-2 w-full border line bg-transparent p-3"
                >
                  {countries.map((x) => (
                    <option key={x.country}>{x.country}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                Province / State <span className="cn-inline">省份 / 州</span>
                <select
                  value={province}
                  onChange={(e) => {
                    setProvince(e.target.value);
                    setCity(
                      selectedCountry?.provinces.find(
                        (x) => x.name === e.target.value,
                      )?.cities[0] || "",
                    );
                  }}
                  className="mt-2 w-full border line bg-transparent p-3"
                >
                  {selectedCountry?.provinces.map((x) => (
                    <option key={x.name}>{x.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                City <span className="cn-inline">城市</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 w-full border line bg-transparent p-3"
                >
                  {(selectedProvince?.cities || []).map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-xs text-slate-500 md:col-span-2">
              Countries are sorted A–Z. Province and city data is loaded from
              CountriesNow when available, with a built-in fallback.
            </p>
            <button className="btn btn-blue md:col-span-2">
              Generate my reading<span className="cn-inline">开始推算</span>
            </button>
          </form>
        ) : (
          <section className="mt-10">
            <div className="grid items-stretch gap-6 md:grid-cols-[1fr_360px]">
              <div className="border line p-7">
                <p className="eyebrow">Personal reading · {result.nickname}</p>
                <h2 className="mt-3 text-3xl">
                  {result.rep[0]}
                  <span className="cn">
                    {result.dominant} · {zh[result.dominant]} element
                  </span>
                </h2>
                <p className="mt-4 text-sm text-slate-600">
                  BaZi: {result.eight} · {result.country} / {result.province} /{" "}
                  {result.city} · solar correction {result.correction} min
                </p>
                <p className="mt-6 leading-7 text-slate-600">
                  Your elemental character highlights the visual language of
                  {" "}{result.dominant.toLowerCase()}: proportion, color and
                  expression are amplified into a playful 3D-inspired figure.
                  <span className="cn">根据五行与性别生成的创意人物形象。</span>
                </p>
              </div>
              <ElementAvatar
                element={result.dominant}
                gender={result.gender || "neutral"}
                name={String(result.nickname)}
              />
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              <article className="border line p-6">
                <p className="eyebrow">Character</p>
                <p className="mt-3 leading-7">{result.rep[1]}</p>
              </article>
              <article className="border line p-6">
                <p className="eyebrow">Career themes</p>
                <p className="mt-3 leading-7">{result.rep[2]}</p>
              </article>
              <article className="border line p-6">
                <p className="eyebrow">Practice & wellbeing</p>
                <p className="mt-3 leading-7">
                  Balance {result.missing.join(", ")} through patience, rest and
                  supportive routines. This is cultural guidance, not a
                  diagnosis.
                </p>
              </article>
            </div>
            <p className="mt-10 text-xl">
              Suggested pairings <span className="cn-inline">推荐手串</span>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-3">
              {picks.map((p) => (
                <Link
                  href={`/shop/${p.slug}`}
                  key={p.id}
                  className="border line p-4"
                >
                  <p className="serif">{p.nameEn}</p>
                  <p className="cn-inline">{p.nameZh}</p>
                  <p className="mt-3 text-sm">
                    ${p.price} · {p.element}
                  </p>
                </Link>
              ))}
            </div>
            <button onClick={() => setResult(null)} className="btn mt-8">
              Read again<span className="cn-inline">重新测试</span>
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
