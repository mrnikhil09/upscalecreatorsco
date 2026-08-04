export type Creator = {
  slug: string;
  name: string;
  handle: string;            // "@username"
  username: string;          // raw IG username
  instagramUrl: string;
  categories: string[];      // all niches
  category: string;          // primary niche (first)
  location: string;
  followers: string;
  followersNum: number;
  engagement: string;
  engagementNum: number;
  bio: string;
  about: string;
  img: string;
  brands: string[];
  portfolio: { title: string; brand: string; metric: string }[];
  socials: { instagram: string; instagramUrl: string };
  languages: string[];
  rateCard: string;
};

type Seed = {
  name: string;
  location: string;
  instagram: string;
  followers: string;
  niches: string[];
};

const SEEDS: Seed[] = [
  { name: "Pari", location: "Agra", instagram: "https://www.instagram.com/pari__050_", followers: "70K", niches: ["Fashion & Beauty", "Lifestyle", "Skincare", "Fitness"] },
  { name: "Aditi Soni", location: "Agra", instagram: "https://www.instagram.com/hey_aditisoni", followers: "50K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "Manya Gupta", location: "Agra", instagram: "https://www.instagram.com/maanyaagupta", followers: "39K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "NANDINI", location: "Agra", instagram: "https://www.instagram.com/dearagra__/", followers: "36K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare", "Travel"] },
  { name: "Dolly Sikarwar", location: "Agra", instagram: "https://www.instagram.com/hey_curly11", followers: "21K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "Simran Jha", location: "Agra", instagram: "https://www.instagram.com/ladychaat_agra", followers: "16K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare", "Travel"] },
  { name: "Jagriti Anand", location: "Agra", instagram: "https://www.instagram.com/jagritianand.28/", followers: "14K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "News & Info"] },
  { name: "Saloni", location: "Agra", instagram: "https://www.instagram.com/saloni.xix_/", followers: "6.2K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Fitness"] },
  { name: "Anewshka", location: "Agra", instagram: "https://www.instagram.com/anuneedscocaine/", followers: "6K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "Zara Khan", location: "Agra", instagram: "https://www.instagram.com/zaraaa_khaann12/", followers: "6K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "Jaslin Kaur", location: "Agra", instagram: "https://www.instagram.com/jaslin.core/", followers: "6K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "News & Info"] },
  { name: "Khushi", location: "Agra", instagram: "https://www.instagram.com/khushiiwithkhushi/", followers: "5.2K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare"] },
  { name: "Muskan", location: "Agra", instagram: "https://www.instagram.com/_muskan_n", followers: "2K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Fitness"] },
  { name: "Saniya", location: "Agra", instagram: "https://www.instagram.com/saniyadohanevlogs", followers: "2K", niches: ["Fashion & Beauty", "Foodie", "Lifestyle", "Skincare", "Travel"] },
  { name: "Ananya", location: "Delhi", instagram: "https://www.instagram.com/ananyaaa9_/", followers: "44K", niches: ["Lifestyle", "Skincare"] },
  { name: "Kriti", location: "Delhi", instagram: "https://www.instagram.com/kritibharggav._/", followers: "23K", niches: ["Lifestyle", "Skincare", "Travel", "News & Info"] },
  { name: "Tanzil Saini", location: "Delhi", instagram: "https://www.instagram.com/ttanzil", followers: "20K", niches: ["Lifestyle", "Fitness"] },
  { name: "Ritika Negi", location: "Delhi", instagram: "https://www.instagram.com/ritikayaps", followers: "13K", niches: ["Lifestyle", "Fitness"] },
  { name: "Aditi Maheshwari", location: "Delhi", instagram: "https://www.instagram.com/aditimaheshwari._/", followers: "32K", niches: ["Lifestyle", "Skincare"] },
  { name: "Archi", location: "Delhi", instagram: "https://www.instagram.com/archis.archives/", followers: "11.3K", niches: ["Lifestyle", "Skincare"] },
  { name: "Arushi Kanwar", location: "Delhi", instagram: "https://www.instagram.com/arushehehe_11/", followers: "18.2K", niches: ["Lifestyle", "Skincare"] },
  { name: "Madhur Malviya", location: "Delhi", instagram: "https://www.instagram.com/madhur_malviya77/", followers: "7K", niches: ["Lifestyle", "Travel", "News & Info"] },
  { name: "Damia", location: "Delhi", instagram: "https://www.instagram.com/damiaaryaa/", followers: "25K", niches: ["Lifestyle", "Skincare"] },
  { name: "Habiba Kaneez", location: "Delhi", instagram: "https://www.instagram.com/_.habibawmalik/", followers: "6K", niches: ["Lifestyle", "Skincare"] },
  { name: "Fawaz Nizaar", location: "Delhi", instagram: "https://www.instagram.com/_theportraitplace_/", followers: "23K", niches: ["Lifestyle", "Travel", "News & Info"] },
  { name: "Harsimer Singh", location: "Delhi", instagram: "https://www.instagram.com/resetwithsimer", followers: "5.2K", niches: ["Lifestyle", "Fitness"] },
];

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function parseFollowers(s: string): number {
  const n = parseFloat(s);
  if (/M/i.test(s)) return n * 1_000_000;
  if (/K/i.test(s)) return n * 1_000;
  return n;
}

function extractUsername(url: string): string {
  const m = url.match(/instagram\.com\/([^/?#]+)/i);
  return m ? m[1] : "";
}

function engagementFor(followersNum: number, i: number): number {
  // Micro creators trend higher ER. Deterministic per index for stability.
  const base = followersNum < 5_000 ? 11.5
    : followersNum < 10_000 ? 10.2
    : followersNum < 20_000 ? 9.1
    : followersNum < 40_000 ? 8.2
    : followersNum < 60_000 ? 7.4
    : 6.8;
  const jitter = ((i * 37) % 15) / 10; // 0.0 – 1.4
  return Math.round((base + jitter) * 10) / 10;
}

function rateCardFor(followersNum: number): string {
  if (followersNum >= 60_000) return "₹80K – ₹1.5L / reel";
  if (followersNum >= 30_000) return "₹50K – ₹1L / reel";
  if (followersNum >= 15_000) return "₹30K – ₹60K / reel";
  if (followersNum >= 8_000) return "₹18K – ₹40K / reel";
  if (followersNum >= 4_000) return "₹10K – ₹25K / reel";
  return "₹6K – ₹15K / reel";
}

function bioFor(s: Seed): string {
  const nicheStr = s.niches.slice(0, 3).join(", ").toLowerCase();
  return `${s.name.split(" ")[0]} is a ${s.location}-based creator making ${nicheStr} content that resonates with a highly engaged Gen-Z and millennial audience.`;
}

function aboutFor(s: Seed): string {
  if (s.name === "Pari") {
    return "Pari builds a world, not just a feed — soft pastels, playful styling, and a name for her page borrowed straight from fairytales.\u00a0";
  }
  if (s.name === "Aditi Soni") {
    return "Movement is Aditi's language — dance-led reels, dramatic saree portraits, cinematic lighting that turns every post into a scene rather than a snapshot.";
  }
  if (s.name === "Manya Gupta") {
    return "Equal parts polish and substance. Manya pairs elevated event and fashion content with the kind of clarity and confidence that comes from genuinely understanding what she's talking about — a rare creator who can carry both the aesthetic and the message.";
  }
  if (s.name === "NANDINI") {
    return "Agra's most familiar face online. NANDINI's world is Cafes, Temples, Markets and everyday city life — content that feels like a trusted friend's recommendation rather than an ad. Her partnerships already span some of the city's best-known names.";
  }
  if (s.name === "Simran Jha") {
    return "Witty, warm, and unmistakably her own — Simran's voice is the standout here. Her content moves easily from playful to polished, always carrying a personality brands can't manufacture on their own.";
  }
  if (s.name === "Dolly Sikarwar") {
    return "A steady, dependable presence across fashion, beauty, and everyday lifestyle — Dolly's strength is consistency, the kind of always-on creator who keeps a brand's story moving week after week.";
  }
  const primary = s.niches[0];
  return `A trusted voice in ${primary.toLowerCase()} across ${s.location}, ${s.name.split(" ")[0]} blends taste, consistency and authentic storytelling — perfect for brands that want cultural credibility, not just reach.`;
}

function languagesFor(location: string): string[] {
  return location === "Agra" ? ["Hindi", "English"] : ["English", "Hindi", "Punjabi"];
}

import pariAsset from "@/assets/pari.png.asset.json";
import aditiAsset from "@/assets/aditi.png.asset.json";
import ananyaAsset from "@/assets/ananya.png.asset.json";
import manyaAsset from "@/assets/manya.png.asset.json";
import aditiMAsset from "@/assets/aditim.png.asset.json";
import damiaAsset from "@/assets/damia-new.jpg.asset.json";
import kirtiAsset from "@/assets/kirti.jpg.asset.json";
import dollyAsset from "@/assets/dolly.png.asset.json";
import tanzilAsset from "@/assets/tanzil.jpg.asset.json";
import jagritiAsset from "@/assets/jagriti.jpg.asset.json";
import saloniAsset from "@/assets/saloni.png.asset.json";
import anewshkaAsset from "@/assets/anewshka.jpg.asset.json";
import zaraAsset from "@/assets/zara.png.asset.json";
import jaslinAsset from "@/assets/jaslin.jpg.asset.json";
import ritikaAsset from "@/assets/ritika.jpg.asset.json";
import saniyaAsset from "@/assets/saniya.jpg.asset.json";
import muskanAsset from "@/assets/muskan.jpg.asset.json";
import khushiAsset from "@/assets/khushi.jpg.asset.json";
import nandiniAsset from "@/assets/nandini.jpg.asset.json";
import tanzil2Asset from "@/assets/tanzil2.jpg.asset.json";
import archiAsset from "@/assets/archi.jpg.asset.json";
import arushiAsset from "@/assets/arushi.jpg.asset.json";
import madhurAsset from "@/assets/madhur.jpg.asset.json";
import habibaAsset from "@/assets/habiba.jpg.asset.json";
import ananya4Asset from "@/assets/ananya4.jpg.asset.json";
import fawazAsset from "@/assets/fawaz.jpg.asset.json";
import simran2Asset from "@/assets/simran2.jpg.asset.json";
import harsimerAsset from "@/assets/harsimer.jpg.asset.json";

const CUSTOM_IMAGES: Record<string, string> = {
  pari__050_: pariAsset.url,
  hey_aditisoni: aditiAsset.url,
  ananyaaa9_: ananyaAsset.url,
  maanyaagupta: manyaAsset.url,
};

// Provided profile images, matched by creator name.
const NAME_IMAGES: Record<string, string> = {
  "NANDINI": nandiniAsset.url,
  "Dolly Sikarwar": dollyAsset.url,
  "Simran Jha": simran2Asset.url,
  "Jagriti Anand": jagritiAsset.url,
  "Saloni": saloniAsset.url,
  "Anewshka": anewshkaAsset.url,
  "Zara Khan": zaraAsset.url,
  "Jaslin Kaur": jaslinAsset.url,
  "Khushi": khushiAsset.url,
  "Muskan": muskanAsset.url,
  "Saniya": saniyaAsset.url,
  "Ananya": ananya4Asset.url,
  "Kriti": kirtiAsset.url,
  "Tanzil Saini": tanzil2Asset.url,
  "Aditi Maheshwari": aditiMAsset.url,
  "Damia": damiaAsset.url,
  "Ritika Negi": ritikaAsset.url,
  "Archi": archiAsset.url,
  "Arushi Kanwar": arushiAsset.url,
  "Madhur Malviya": madhurAsset.url,
  "Habiba Kaneez": habibaAsset.url,
  "Fawaz Nizaar": fawazAsset.url,
  "Harsimer Singh": harsimerAsset.url,
};


export const CREATORS: Creator[] = SEEDS.map((s, i) => {
  const username = extractUsername(s.instagram);
  const followersNum = parseFollowers(s.followers);
  const engagementNum = engagementFor(followersNum, i);
  // Deterministic, always-available portrait-style avatars seeded per creator.
  // Palette matches brand (electric purple + pure black). SVG scales crisply at any size.
  const palettes = [
    "8b5cf6,a855f7,7c3aed",
    "6d28d9,8b5cf6,a78bfa",
    "9333ea,c084fc,7e22ce",
    "7c3aed,4c1d95,8b5cf6",
  ];
  const bg = palettes[i % palettes.length];
  const seed = encodeURIComponent(`${s.name}-${username}`);
  const img = NAME_IMAGES[s.name] ?? CUSTOM_IMAGES[username] ?? `https://api.dicebear.com/9.x/initials/svg?seed=${seed}&backgroundType=gradientLinear&backgroundColor=${bg}&fontFamily=Inter&fontWeight=600&textColor=ffffff&scale=90`;
  return {
    slug: slugify(s.name === "NANDINI" ? "nandini-dearagra" : `${s.name}-${username}`),
    name: s.name,
    handle: `@${username}`,
    username,
    instagramUrl: s.instagram,
    categories: s.niches,
    category: s.niches[0],
    location: s.location,
    followers: s.followers,
    followersNum,
    engagement: `${engagementNum}%`,
    engagementNum,
    bio: bioFor(s),
    about: aboutFor(s),
    img,
    brands: [],
    portfolio: [],
    socials: { instagram: username, instagramUrl: s.instagram },
    languages: languagesFor(s.location),
    rateCard: rateCardFor(followersNum),
  };
});

export const CATEGORIES = Array.from(
  new Set(CREATORS.flatMap((c) => c.categories))
).sort();

export function getCreator(slug: string): Creator | undefined {
  return CREATORS.find((c) => c.slug === slug);
}
