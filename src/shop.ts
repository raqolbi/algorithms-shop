import { dice } from "./dice.ts";

// The shop of Bu Tini, who does not exist: 800 products, and 180 customers a day.
export type Product = { barcode: string; name: string; kind: string; price: number };
export type Line = { barcode: string; count: number };
export type Receipt = { number: number; time: string; lines: Line[]; total: number };

// Twenty kinds, each with ten sorts in four sizes. The number is the price of the smallest one.
const KINDS: [kind: string, price: number, sorts: string, sizes: string][] = [
  ["Instant noodles", 3500, "fried, chicken curry, onion chicken, beef, soto, spicy, shrimp, vegetable, rendang, seaweed", "85 g, 5-pack, 10-pack, box of 40"],
  ["Dry noodles", 6000, "egg, rice, glass, thin, flat, spinach, carrot, whole wheat, udon, macaroni", "200 g, 400 g, 1 kg, 3 kg"],
  ["Biscuits", 4500, "butter, chocolate, coconut, cheese, peanut, vanilla, strawberry, sesame, ginger, milk", "60 g, 120 g, 250 g, tin"],
  ["Chips", 2500, "potato, cassava, banana, tempeh, prawn, corn, fish, spinach, sweet potato, seaweed", "20 g, 68 g, 120 g, 250 g"],
  ["Rice", 14500, "white, fragrant, red, black, broken, sticky, brown, basmati, porridge, organic", "1 kg, 2.5 kg, 5 kg, 25 kg"],
  ["Flour", 7000, "wheat, rice, tapioca, corn, sticky rice, cake, bread, sago, mung bean, seasoned", "250 g, 500 g, 1 kg, 5 kg"],
  ["Cooking oil", 11000, "palm, coconut, corn, sunflower, soybean, canola, olive, sesame, peanut, rice bran", "500 ml, 1 l, 2 l, 5 l"],
  ["Sauce", 5000, "soy, sweet soy, chili, tomato, oyster, fish, black pepper, barbecue, teriyaki, peanut", "sachet, 135 ml, 275 ml, 600 ml"],
  ["Spices", 2000, "salt, pepper, turmeric, coriander, chili, cumin, garlic, ginger, cinnamon, stock", "sachet, 50 g, 100 g, 250 g"],
  ["Coffee", 2000, "black, with sugar, with milk, white, mocha, ginger, cappuccino, beans, decaf, palm sugar", "sachet, 10 sachets, 165 g, 500 g"],
  ["Tea", 3000, "black, green, jasmine, lemon, ginger, milk, apple, lychee, herbal, unsweetened", "bottle, 25 bags, 50 bags, 100 g"],
  ["Milk", 6500, "plain, chocolate, strawberry, vanilla, low fat, condensed, powdered, soy, banana, coconut", "125 ml, 250 ml, 400 g, 1 l"],
  ["Juice", 4000, "orange, mango, guava, apple, soursop, lychee, pineapple, tomato, grape, mixed", "125 ml, 250 ml, 1 l, 2 l"],
  ["Detergent", 5000, "lemon, rose, lavender, anti stain, white, colour, baby, liquid, concentrated, fresh", "sachet, 400 g, 800 g, 1.8 kg"],
  ["Softener", 3000, "blue, pink, lavender, rose, vanilla, fresh, baby, sport, night, one rinse", "sachet, 400 ml, 800 ml, 1.5 l"],
  ["Dish soap", 4500, "lime, lemon, mint, orange, tea tree, strawberry, charcoal, green tea, fresh, sensitive", "sachet, 210 ml, 400 ml, 750 ml"],
  ["Floor cleaner", 4000, "pine, lemon, lavender, apple, rose, citronella, ocean, orange, bamboo, fresh", "sachet, 450 ml, 800 ml, 4 l"],
  ["Soap", 3500, "white, green, red, milk, turmeric, charcoal, olive, sulphur, baby, papaya", "70 g, 110 g, 250 ml, 450 ml"],
  ["Shampoo", 1000, "black, menthol, anti dandruff, long, soft, aloe, ginseng, baby, two in one, hijab", "sachet, 70 ml, 170 ml, 340 ml"],
  ["Toothpaste", 5500, "mint, white, herbal, clove, children, sensitive, charcoal, salt, lemon, night", "75 g, 120 g, 190 g, 225 g"],
];
const SIZE_FACTOR = [1, 2.4, 5, 12];

// A barcode has twelve digits and a thirteenth that checks them. 899 is the prefix of Indonesia.
function barcode(company: number, item: number): string {
  const twelve = `899${String(company).padStart(4, "0")}${String(item).padStart(5, "0")}`;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(twelve[i]) * (i % 2 === 0 ? 1 : 3);
  return twelve + ((10 - (sum % 10)) % 10);
}

export const products: Product[] = KINDS.flatMap(([kind, price, sorts, sizes], company) =>
  sorts.split(", ").flatMap((sort, s) =>
    sizes.split(", ").map((size, z) => ({
      barcode: barcode(8600 + company * 37, s * 4 + z + 1),
      name: `${kind}, ${sort}, ${size}`,
      kind,
      price: Math.round((price * SIZE_FACTOR[z] * (1 + s * 0.03)) / 100) * 100,
    })),
  ),
);

// A few products sell all day, and most of them hardly ever: that is how it goes in every shop.
export function customers(days: number, seed = 1): Receipt[] {
  const roll = dice(seed);
  const popular = products
    .map((product) => ({ product, rank: product.price * (0.2 + roll()) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ product }) => product);
  let sum = 0;
  const ends = popular.map((_, i) => (sum += 1 / (i + 6) ** 1.2));
  const pick = () => {
    const at = roll() * sum;
    return popular[ends.findIndex((end) => end >= at)];
  };

  const receipts: Receipt[] = [];
  for (let day = 0; day < days; day++) {
    const date = new Date(Date.UTC(2026, 0, 1 + day)).toISOString().slice(0, 10);
    const minutes = Array.from({ length: 180 }, () => Math.floor(420 + 840 * ((roll() + roll()) / 2))).sort((a, b) => a - b);
    for (const minute of minutes) {
      const lines: Line[] = [];
      let total = 0;
      for (let left = 1 + Math.floor(roll() * 4); left > 0; left--) {
        const product = pick();
        const count = roll() < 0.8 ? 1 : 2 + Math.floor(roll() * 4);
        lines.push({ barcode: product.barcode, count });
        total += product.price * count;
      }
      const time = `${date} ${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
      receipts.push({ number: receipts.length + 1, time, lines, total });
    }
  }
  return receipts;
}
