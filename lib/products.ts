export type Element = "Wood" | "Fire" | "Earth" | "Metal" | "Water";
export type Product = {
  id: string;
  slug: string;
  nameZh: string;
  nameEn: string;
  price: number;
  image: string;
  descriptionZh: string;
  descriptionEn: string;
  category: string;
  scent: string;
  materials: string;
  ingredients: string[];
  traditionalNotes: string[];
  aromaBenefits: string[];
  intention: "Calm & Focus" | "Wind-down" | "Uplift" | "Balance";
  size: string;
  element: Element;
  featured?: boolean;
  stock: number;
};
const entries: [string, string, string, string][] = [
  ["安宫牛黄合香珠.webp", "Calm Amber", "安宫牛黄合香珠", "Woody"],
  ["白龙涎合香珠.webp", "White Dragon", "白龙涎合香珠", "Woody"],
  ["藏红花合香珠.webp", "Five Elements True Qi", "五行真气香合香珠", "Herbal"],
  ["大四合合香珠.webp", "Grand Harmony", "大四合合香珠", "Woody"],
  ["鹅梨帐中香合香珠.webp", "Eli Pear", "鹅梨帐中香合香珠", "Floral"],
  ["芳华合香珠.webp", "Fanghua Bloom", "芳华合香珠", "Floral"],
  ["复元通气合香珠.webp", "Returning Breath", "复元通气合香珠", "Herbal"],
  ["固本培元合香珠.webp", "Rooted Vitality", "固本培元合香珠", "Woody"],
  ["桂花合香珠.webp", "Osmanthus Veil", "桂花合香珠", "Floral"],
  ["红麝香合香珠.webp", "Crimson Musk", "红麝香合香珠", "Woody"],
  ["花蕊夫人合香珠.webp", "Flower Court", "花蕊夫人合香珠", "Floral"],
  ["蓝药师合香珠.webp", "Azure Sage", "蓝药师合香珠", "Herbal"],
  ["龙井茉莉合香珠.webp", "Dragonwell Jasmine", "龙井茉莉合香珠", "Floral"],
  ["绿柚叶合香珠.webp", "Green Pomelo Leaf", "绿柚叶合香珠", "Citrus"],
  ["梦灵合香珠.webp", "Dreaming Mist", "梦灵合香珠", "Floral"],
  ["茉莉白茶合香珠.webp", "Jasmine White Tea", "茉莉白茶合香珠", "Floral"],
  ["人参合香珠.webp", "Ginseng Woods", "人参合香珠", "Woody"],
  ["柿橙合香珠.webp", "Persimmon Citrus", "柿橙合香珠", "Citrus"],
  ["桃之夭夭合香珠.webp", "Peach Blossom", "桃之夭夭合香珠", "Floral"],
  ["天目藏香合香珠.webp", "Tianmu Temple", "天目藏香合香珠", "Woody"],
  ["天年香合香珠.webp", "Long Year", "天年香合香珠", "Herbal"],
  ["闻思合香珠.webp", "Mindful Listening", "闻思合香珠", "Woody"],
  ["无忧驱蚊合香珠.webp", "Summer Shield", "无忧驱蚊合香珠", "Herbal"],
  ["五行白合香珠.webp", "Five Elements White", "五行白合香珠", "Herbal"],
  ["五行黑合香珠.webp", "Five Elements Black", "五行黑合香珠", "Woody"],
  ["五行红合香珠.webp", "Five Elements Red", "五行红合香珠", "Floral"],
  ["五行黄合香珠.webp", "Five Elements Gold", "五行黄合香珠", "Herbal"],
  ["五行绿合香珠.webp", "Five Elements Green", "五行绿合香珠", "Herbal"],
  ["息肌鹅梨合香珠.webp", "Eli Pear Rest", "息肌鹅梨合香珠", "Floral"],
  ["息肌丸合香珠.webp", "Quiet Skin", "息肌丸合香珠", "Woody"],
  ["雪中春信合香珠.webp", "Spring Letter", "雪中春信合香珠", "Floral"],
  ["雍正避暑香合香珠.webp", "Summer Retreat", "雍正避暑香合香珠", "Woody"],
  ["紫罗兰合香珠.webp", "Violet Dusk", "紫罗兰合香珠", "Floral"],
  ["紫气东来合香珠-2.webp", "Purple Dawn II", "紫气东来合香珠-2", "Herbal"],
  ["紫气东来合香珠.webp", "Purple Dawn", "紫气东来合香珠", "Herbal"],
];
const elements: Element[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
const intentionFor = (name: string, category: string): Product["intention"] => {
  if (name.includes("梦灵") || name.includes("闻思") || name.includes("息肌")) return "Wind-down";
  if (name.includes("人参") || name.includes("红") || name.includes("紫气") || category === "Citrus") return "Uplift";
  if (category === "Woody" || name.includes("白龙") || name.includes("天目")) return "Calm & Focus";
  return "Balance";
};
const formulaFor = (name: string, category: string) => {
  const profiles: Record<string, { ingredients: string[]; traditionalNotes: string[]; aromaBenefits: string[] }> = {
    Floral: { ingredients: ["Jasmine flower 茉莉花", "Rose 玫瑰", "White atractylodes 白术", "Sandalwood 檀香"], traditionalNotes: ["Rose is traditionally recorded for moving constrained qi and harmonising the middle.", "White atractylodes is traditionally associated with supporting the spleen and drying dampness."], aromaBenefits: ["Soft floral opening", "Warm, composed dry-down", "A gentle everyday scent ritual"] },
    Woody: { ingredients: ["Agarwood 沉香", "Sandalwood 檀香", "Clove 丁香", "Licorice 甘松"], traditionalNotes: ["Agarwood is traditionally recorded for regulating qi and directing rebellious qi downward.", "Clove is traditionally described as warming and aromatic."], aromaBenefits: ["Grounded woody profile", "Warm and enduring aroma", "Suited to quiet focus"] },
    Herbal: { ingredients: ["Patchouli 藿香", "Angelica 当归", "Poria 茯苓", "Sandalwood 檀香"], traditionalNotes: ["Patchouli is traditionally recorded as an aromatic herb that transforms dampness.", "Poria is traditionally associated with supporting the spleen and calming the spirit."], aromaBenefits: ["Clear herbal opening", "Balanced earthy finish", "A steadying sensory ritual"] },
    Citrus: { ingredients: ["Dried tangerine peel 陈皮", "Pomelo leaf 柚叶", "Sandalwood 檀香", "Clove 丁香"], traditionalNotes: ["Dried tangerine peel is traditionally recorded for regulating qi and drying dampness.", "Clove contributes a warm aromatic character in traditional formulas."], aromaBenefits: ["Bright citrus lift", "Warm spice underneath", "Fresh daytime character"] },
  };
  const base = profiles[category] || profiles.Woody;
  if (name.includes("人参")) return { ...base, ingredients: ["Ginseng 人参", "Angelica 当归", "Cinnamon 肉桂", "Agarwood 沉香"], traditionalNotes: ["Ginseng is traditionally recorded as strongly tonifying original qi.", "Angelica is traditionally associated with nourishing and harmonising blood."], aromaBenefits: ["Warm root-and-wood aroma", "Rich, composed character", "Designed for an uplifting scent ritual"] };
  if (name.includes("藏红花") || name.includes("真气")) return { ...base, ingredients: ["Safflower 红花", "Sandalwood 檀香", "Clove 丁香", "Licorice 甘草"], traditionalNotes: ["Safflower is traditionally recorded for invigorating blood and dispelling stasis.", "Licorice is traditionally used to harmonise formulas."], aromaBenefits: ["Warm herbal-spice profile", "Layered and vibrant aroma", "A lively daily ritual"] };
  if (name.includes("茉莉") || name.includes("白茶")) return { ...base, ingredients: ["Jasmine flower 茉莉花", "White tea 白茶", "Agarwood 沉香", "Sandalwood 檀香"], traditionalNotes: ["Jasmine is traditionally appreciated as a fragrant material with a soothing aromatic character.", "Tea contributes a clean, lightly astringent scent impression."], aromaBenefits: ["Clean tea-floral opening", "Soft and breathable aroma", "Suitable for everyday wear"] };
  if (name.includes("桂花")) return { ...base, ingredients: ["Osmanthus 桂花", "Sandalwood 檀香", "Agarwood 沉香", "Clove 丁香"], traditionalNotes: ["Osmanthus is traditionally used as a fragrant material and described as warm in nature.", "Sandalwood is traditionally recorded as aromatic and qi-regulating."], aromaBenefits: ["Honeyed floral aroma", "Warm woody base", "Comforting autumnal character"] };
  if (name.includes("梦灵")) return { ...base, ingredients: ["Lavender 薰衣草", "Poria 茯神", "Polygala 远志", "Agarwood 沉香"], traditionalNotes: ["Poria spirit and polygala are traditionally recorded in formulas concerning the spirit; this bracelet is not a sleep treatment.", "Lavender contributes a familiar soft aromatic profile."], aromaBenefits: ["Quiet lavender-herbal tone", "Soft evening aroma", "Designed for a wind-down ritual"] };
  return base;
};
export const products: Product[] = entries.map(
  ([file, nameEn, nameZh, category], i) => ({
    id: String(i + 1),
    slug: `lanqing-${i + 1}`,
    nameZh,
    nameEn,
    price: 58 + Math.round((i * 130) / (entries.length - 1)),
    image: `/images/products/${file}`,
    descriptionZh: "以东方香材调和，留下一线清幽而克制的香气。",
    descriptionEn:
      "A quiet, balanced incense blend made for an everyday ritual.",
    category,
    scent:
      category === "Floral"
        ? "清雅花香"
        : category === "Citrus"
          ? "明亮柑橘"
          : category === "Herbal"
            ? "草本清韵"
            : "沉静木质",
    materials: "Natural incense materials · 天然香材",
    ...formulaFor(nameZh, category),
    intention: intentionFor(nameZh, category),
    size: "8mm · 18 beads",
    element: elements[i % 5],
    featured: i < 4,
    stock: 24,
  }),
);
export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
