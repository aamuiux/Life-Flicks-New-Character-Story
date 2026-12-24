// Builds out/character_sheet.html: every cartoon character of the reels, drawn by the real <Char> component
// (so the SVG is exactly what the videos show), with role, look data and voice.
// Run from the repo root:
//   npx esbuild charsheet/build_sheet.tsx --bundle --platform=node --jsx=automatic --outfile=charsheet/build_sheet.cjs && node charsheet/build_sheet.cjs
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs";
import { Char, Look, LOOKS, NEW_CLOTHES, POSES, Face } from "../src/videos/dorji/chars";

const skin = ["#c98b55", "#dca36c", "#b97c4a", "#e6ae78"];

/* the Look objects of each story (copied from src/videos/<story>/Video.tsx so this file needs no Remotion) */
const TIPU: Record<string, Look> = {
  tipu: { skin: "#dca36c", hair: "#1f1c24", style: "wave", top: "#17a3a0", outfit: "shirt", legs: "#2c3e70" },
  chacha: { skin: "#c98b55", hair: "#e9e5dc", style: "bald", top: "#ece5d2", trim: "#b9ad8c", outfit: "panjabi", legs: "#4d5f9e", lungi: true, glasses: true, mustache: true, beard: "#f1eee8", cap: "#fbfaf4", streaks: true },
  helal: { skin: "#b97c4a", hair: "#26222a", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#4a4f63", mustache: true, fat: 1.25 },
  roni: { skin: "#e6ae78", hair: "#1f1c24", style: "short", top: "#6d7fe0", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  sakib: { skin: "#c98b55", hair: "#2a2630", style: "kid", top: "#e8504f", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  khala: { skin: "#c98b55", hair: "#2a2630", style: "short", top: "#d8434f", outfit: "shirt", legs: "#8e3a86", fat: 1.12, sleeve: 0.45, saree: { cloth: "#8e3a86", border: "#f2b63c" } },
  khalu: { skin: "#b97c4a", hair: "#8d8993", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#47506a", mustache: true },
  premik: { skin: "#e6ae78", hair: "#3a241a", style: "wave", top: "#c22f5e", outfit: "shirt", legs: "#2b2f45", fat: 0.92 },
  son: { skin: "#b97c4a", hair: "#1f1c24", style: "short", top: "#ff8a1f", outfit: "shirt", legs: "#4a4f63", mustache: true },
  c1: { skin: "#dca36c", hair: "#26222a", style: "short", top: "#7a62d6", outfit: "shirt", legs: "#3b4050" },
  c2: { skin: "#b97c4a", hair: "#1f1c24", style: "long", top: "#e85d8a", outfit: "frock", legs: "#e85d8a" },
  c3: { skin: "#e6ae78", hair: "#2a2630", style: "wave", top: "#3bb273", outfit: "panjabi", legs: "#f2ede0" },
};
const NURU: Record<string, Look> = {
  nuru: { skin: "#b9784a", hair: "#2a2228", style: "curly", top: "#e9b434", trim: "#c4901f", outfit: "panjabi", legs: "#4a4f63", mustache: true, towel: "#2f9e6a" },
  nuruYoung: { skin: "#b9784a", hair: "#2a2228", style: "curly", top: "#9cc7e8", outfit: "shirt", legs: "#4a4f63" },
  sajib: { skin: "#d39a64", hair: "#1f1c24", style: "wave", top: "#8fb8e0", outfit: "shirt", legs: "#3b4050", fat: 0.92 },
  sajibNew: { skin: "#d39a64", hair: "#1f1c24", style: "wave", top: "#f7f7f2", trim: "#2b5aa8", outfit: "shirt", legs: "#2b2f45", fat: 0.92 },
  rashid: { skin: "#c98b55", hair: "#e6e2da", style: "bald", top: "#a98fd0", trim: "#ece2ff", outfit: "panjabi", legs: "#f2ede0", glasses: true, mustache: true, streaks: true, fat: 1.25 },
  roni: { skin: "#e6ae78", hair: "#1f1c24", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#363c4c", fat: 0.9 },
  father: { skin: "#b97c4a", hair: "#e9e5dc", style: "bald", top: "#f2efe6", outfit: "panjabi", legs: "#4d5f9e", lungi: true, beard: "#f1eee8", cap: "#fbfaf4", mustache: true, streaks: true },
};
const uni = (i: number, style: Look["style"]): Look => ({ skin: skin[i % 4], hair: "#1f1c24", style, top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 });
const MURI: Record<string, Look> = {
  mama: { skin: "#b97c4a", hair: "#26222a", style: "short", top: "#7fb6d9", outfit: "shirt", legs: "#2f6b4f", lungi: true, mustache: true, band: "#d8323c" },
  bro: { skin: skin[1], hair: "#1f1c24", style: "wave", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70" },
  girl: { skin: skin[3], hair: "#1f1c24", style: "girl", top: "#3d6fb5", outfit: "frock", legs: "#3d6fb5", fat: 0.9 },
  sir: { skin: skin[0], hair: "#77737c", style: "bald", top: "#ece6d6", outfit: "panjabi", legs: "#ece6d6", glasses: true, mustache: true, streaks: true },
  sajib: { skin: skin[2], hair: "#1f1c24", style: "kid", top: "#c9b98f", outfit: "shirt", legs: "#5a4b3a", shorts: "#5a4b3a", patches: true, sleeve: 0.6, fat: 0.85 },
  man: { skin: skin[2], hair: "#1f1c24", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c" },
  seller: { skin: skin[0], hair: "#2a2630", style: "short", top: "#e8504f", outfit: "shirt", legs: "#41475a", mustache: true },
  k1: uni(0, "kid"), k2: uni(1, "wave"), k3: uni(3, "short"),
};
const BONDHU: Record<string, Look> = {
  uncle: { skin: skin[1], hair: "#77737c", style: "bald", top: "#a9d8c0", outfit: "shirt", legs: "#7fb6d9", mustache: true, streaks: true },
  friend: { skin: skin[2], hair: "#6a666f", style: "short", top: "#f4f1e6", trim: "#cfc8b4", outfit: "panjabi", legs: "#f4f1e6", cap: "#fbfaf4", beard: "#8f8b94", mustache: true, streaks: true, fat: 1.05 },
  me: { skin: skin[3], hair: "#1f1c24", style: "short", top: "#4f8fd6", outfit: "shirt", legs: "#363c4c" },
  youngUncle: { skin: skin[1], hair: "#1f1c24", style: "short", top: "#e8504f", outfit: "shirt", legs: "#3d8a5f", lungi: true, mustache: true },
  youngFriend: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#f6c445", outfit: "shirt", legs: "#47506a" },
  kidUncle: { skin: skin[1], hair: "#1f1c24", style: "kid", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 },
  kidFriend: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#f4f4ee", outfit: "shirt", legs: "#2c3e70", shorts: "#2c3e70", fat: 0.9 },
  pal1: { skin: skin[0], hair: "#26222a", style: "wave", top: "#2fb5a4", outfit: "shirt", legs: "#3b4256" },
  pal2: { skin: skin[2], hair: "#1f1c24", style: "short", top: "#f08a3c", outfit: "shirt", legs: "#41475a", mustache: true },
  pal3: { skin: skin[1], hair: "#2a2630", style: "short", top: "#9b6bd1", outfit: "shirt", legs: "#363c4c", glasses: true },
};
const PAKHI: Record<string, Look> = {
  owner: { skin: skin[1], hair: "#2a2630", style: "wave", top: "#e9a23b", outfit: "shirt", legs: "#3b4256", mustache: true },
  father: { skin: skin[0], hair: "#4a4550", style: "bald", top: "#cfe3f5", trim: "#5d7fa8", outfit: "panjabi", legs: "#41475a", glasses: true, mustache: true, fat: 1.15 },
  son: { skin: skin[1], hair: "#1f1c24", style: "short", top: "#17a3a0", outfit: "shirt", legs: "#3d4560" },
  boyf: { skin: skin[2], hair: "#1f1c24", style: "wave", top: "#4a5bd0", outfit: "shirt", legs: "#2f3446" },
  girlf: { skin: skin[3], hair: "#2a1f26", style: "long", top: "#ee7fb4", trim: "#ffd84d", outfit: "panjabi", legs: "#f4efe2", fat: 0.92 },
  husband: { skin: skin[2], hair: "#26222a", style: "short", top: "#3bb273", trim: "#e9fff0", outfit: "panjabi", legs: "#f2ede0", mustache: true },
  wife: { skin: skin[0], hair: "#241f26", style: "bun", top: "#d65a6a", trim: "#ffd84d", outfit: "panjabi", legs: "#7a3b6a", fat: 0.95 },
};

/* ---------- who is who ---------- */
type Entry = { id: string; bn: string; en: string; look: Look; face?: Face; note: string; voice: string };
type Story = { key: string; title: string; sub: string; narrator: string; entries: Entry[] };
const NO_VOICE = "— (does not speak)";

const STORIES: Story[] = [
  {
    key: "nuru", title: "নুরু মামার অদ্ভুত ভুল", sub: "Tea-stall story, 2:48. Nuru Mama pretends he 'mistakenly' makes two cups so a jobless boy never pays. Newest video; recurring character Nuru Mama (see his earlier video Nuru_Mama_Cha_Dokan.mp4).",
    narrator: "Rahat (narrator)",
    entries: [
      { id: "nuru", bn: "নুরু মামা", en: "Nuru Mama", look: NURU.nuru, face: "sly", voice: "Kupjoler Manush", note: "Owner of নুরু টি স্টল. Curly black hair, thick mustache, mustard panjabi, white gamchha with green stripes over the shoulder. Warm, dry, speaks little; hides kindness behind jokes. Recurring across the user's whole series." },
      { id: "nuruYoung", bn: "তরুণ নুরু (১৯৯০)", en: "Young Nuru, 1990 flashback", look: NURU.nuruYoung, face: "happy", voice: NO_VOICE, note: "Same curls, light-blue shirt, carries a file. Shown only in sepia." },
      { id: "sajib", bn: "সজীব", en: "Sajib", look: NURU.sajib, face: "sheepish", voice: "Mehedi", note: "27, Masters pass, four years jobless. Quiet boy in the corner, always one glass of water. Blue shirt." },
      { id: "sajibNew", bn: "সজীব (নতুন শার্ট)", en: "Sajib after the job", look: NURU.sajibNew, face: "happy", voice: "Mehedi", note: "White shirt with blue trim, holds a sweets box (first salary)." },
      { id: "rashid", bn: "রশিদ চাচা", en: "Rashid Chacha", look: NURU.rashid, face: "talk", voice: "Rakib", note: "Retired, the stall's resident 'analyst'. Bald, glasses, grey-streaked mustache, purple panjabi. Running gag: his biscuit sinks into his tea." },
      { id: "roni", bn: "রনি", en: "Roni (college boy)", look: NURU.roni, face: "smile", voice: "Huzaifa", note: "Orange shirt, jokes with Rashid. One line." },
      { id: "father", bn: "সজীবের আব্বা", en: "Sajib's father", look: NURU.father, face: "sad", voice: NO_VOICE, note: "White beard, prayer cap, lungi. Appears only in a thought bubble (sold his land for Sajib's studies)." },
    ],
  },
  {
    key: "tipu", title: "টিপুর অদ্ভুত রিচার্জ", sub: "Flexiload shop story, 2:21. Tipu recharges before the number is even said; an old man only wants to see his son on a video call.",
    narrator: "Rahat (narrator)",
    entries: [
      { id: "tipu", bn: "টিপু", en: "Tipu", look: TIPU.tipu, face: "sly", voice: "Mahtab Sayem", note: "Young shopkeeper of টিপু টেলিকম. Wavy black hair, teal shirt, fast and cheeky." },
      { id: "chacha", bn: "চাচা", en: "Old father (chacha)", look: TIPU.chacha, face: "sad", voice: "Habib (old-man voice tags)", note: "White beard, cap, glasses, cream panjabi over a lungi. Comes with a folded paper with his son's number." },
      { id: "helal", bn: "হেলাল", en: "Helal (customer)", look: TIPU.helal, face: "smile", voice: "Nayeem", note: "Heavy, mustache, orange shirt." },
      { id: "roni", bn: "রনি", en: "Roni (college boy)", look: TIPU.roni, face: "sheepish", voice: "Huzaifa", note: "Blue shirt, 'emergency' ten taka at night." },
      { id: "sakib", bn: "সাকিব", en: "Sakib", look: TIPU.sakib, face: "flat", voice: NO_VOICE, note: "Kid-style head, red shirt. Roni's silent friend." },
      { id: "khala", bn: "খালা", en: "Khala (angry customer)", look: TIPU.khala, face: "angry", voice: "voice name not recorded in this project (see tipu/vo/khala.mp3)", note: "Village woman in a purple saree with a gold border, head covered. Rule: village women always wear a saree, never a frock." },
      { id: "khalu", bn: "খালু", en: "Khalu", look: TIPU.khalu, face: "happy", voice: NO_VOICE, note: "Khala's husband; only imagined swaying to the caller tune." },
      { id: "premik", bn: "প্রেমিক", en: "The lover", look: TIPU.premik, face: "sheepish", voice: "voice name not recorded in this project (see tipu/vo/premik.mp3)", note: "Pink-red shirt, comes at midnight with a rose." },
      { id: "son", bn: "ছেলে", en: "The son (Malaysia, construction site)", look: TIPU.son, face: "happy", voice: "Sabbir (with a phone speaker EQ)", note: "Orange shirt, mustache, yellow hard hat in the video call." },
      { id: "c1", bn: "কাস্টমার", en: "Queue extra 1", look: TIPU.c1, face: "smile", voice: NO_VOICE, note: "Background." },
      { id: "c2", bn: "কাস্টমার (মেয়ে)", en: "Queue extra 2", look: TIPU.c2, face: "happy", voice: NO_VOICE, note: "Background, pink frock." },
      { id: "c3", bn: "কাস্টমার", en: "Queue extra 3", look: TIPU.c3, face: "smile", voice: NO_VOICE, note: "Background." },
    ],
  },
  {
    key: "muri", title: "জব্বার মামার অদ্ভুত ভাঙা মুড়ি", sub: "Story 11, about 2:49. Different Mama: Jabbar Mama, a muri (puffed rice) seller.",
    narrator: "Rahat (narrator)",
    entries: [
      { id: "mama", bn: "জব্বার মামা", en: "Jabbar Mama", look: MURI.mama, face: "smile", voice: "Kupjoler Manush", note: "Red-check gamchha tied round the head, blue shirt, green lungi, mustache. NOT the same person as Nuru Mama." },
      { id: "sir", bn: "হেডস্যার", en: "Head sir", look: MURI.sir, face: "flat", voice: "Rakib", note: "Bald, glasses, grey-streaked mustache, cream panjabi." },
      { id: "bro", bn: "বড় ভাই", en: "Big brother", look: MURI.bro, face: "smile", voice: "Huzaifa", note: "White school-type shirt." },
      { id: "girl", bn: "মেয়েটি", en: "The girl", look: MURI.girl, face: "happy", voice: "Niharika", note: "Blue frock." },
      { id: "sajib", bn: "ছোট সজীব", en: "Young Sajib", look: MURI.sajib, face: "sad", voice: "Swati young", note: "Poor boy: patched clothes, half-pants." },
      { id: "man", bn: "বড় সজীব", en: "Adult Sajib", look: MURI.man, face: "smile", voice: "Mehedi", note: "Blue shirt, grown-up Sajib." },
      { id: "seller", bn: "দোকানি", en: "Seller", look: MURI.seller, face: "talk", voice: "Nayeem", note: "Red shirt, mustache." },
      { id: "k1", bn: "স্কুলের বাচ্চারা", en: "School kids (5 variants, one shown)", look: MURI.k1, face: "happy", voice: "Liza (all kids)", note: "White shirt, navy shorts, skin tone and hair vary." },
    ],
  },
  {
    key: "dorji", title: "দর্জি মামার অদ্ভুত ডেলিভারি", sub: "Eid-eve tailor shop, 2:40 with an outro. First video of the series; its character system (src/videos/dorji/chars.tsx) is what everything else reuses.",
    narrator: "One voiceover recorded by the user in ElevenLabs (file ElevenLabs_2026-12-08T18_55_01__s50_sim75_v4.mp3, voice name not in the filename) carries every line; plus a separate outro clip.",
    entries: [
      { id: "mama", bn: "দর্জি মামা", en: "Dorji Mama (the tailor)", look: LOOKS.mama, face: "sly", voice: "(single user recording, see above)", note: "Grey hair tufts, glasses, mustache, white vest, green checked lungi, yellow measuring tape around the neck. RULES: always shown with a sewing machine and a thread box in front of him; NO pencil behind the ear." },
      { id: "torun", bn: "তরুণ", en: "Torun (young man)", look: LOOKS.torun, face: "shock", voice: "(single user recording)", note: "Teal panjabi with a yellow trim; his new panjabi has no pocket bottom." },
      { id: "cust1", bn: "কাস্টমার ১", en: "Customer 1 (parrot's owner)", look: LOOKS.cust1, face: "angry", voice: "(single user recording)", note: "Orange panjabi, mustache." },
      { id: "cust2", bn: "কাস্টমার ২", en: "Customer 2", look: LOOKS.cust2, face: "sad", voice: "(single user recording)", note: "Bald, glasses, purple panjabi with an over-wide neck and short sleeves." },
      { id: "cust3", bn: "কাস্টমার ৩", en: "Customer 3 (fat, tight clothes)", look: LOOKS.cust3, face: "sad", voice: "(single user recording)", note: "Red panjabi that is too tight: strained buttons." },
      { id: "cust4", bn: "কাস্টমার ৪", en: "Customer 4 (thin, baggy clothes)", look: LOOKS.cust4, face: "flat", voice: "(single user recording)", note: "Green panjabi that is far too big: sleeves over the hands." },
      { id: "kidBoy", bn: "পথশিশু (ছেলে)", en: "Street kid boy", look: LOOKS.kidBoy, face: "smile", voice: NO_VOICE, note: "Patched clothes; later in new patchwork Eid panjabi (NEW_CLOTHES)." },
      { id: "kidGirl", bn: "পথশিশু (মেয়ে)", en: "Street kid girl", look: LOOKS.kidGirl, face: "smile", voice: NO_VOICE, note: "Patched frock, pigtails with red ties." },
      { id: "kidBoyN", bn: "পথশিশু, ঈদের জামায়", en: "Street kid boy in Eid clothes", look: NEW_CLOTHES.kidBoy, face: "happy", voice: NO_VOICE, note: "The same child in the quilted panjabi Mama sewed from scraps. A second boy, girl and girl2 exist the same way." },
      { id: "extra1", bn: "ভিড়ের মানুষ ১", en: "Crowd extra 1", look: LOOKS.extra1, face: "angry", voice: NO_VOICE, note: "Background." },
      { id: "extra2", bn: "ভিড়ের মানুষ ২", en: "Crowd extra 2", look: LOOKS.extra2, face: "flat", voice: NO_VOICE, note: "Background." },
    ],
  },
  {
    key: "bondhu", title: "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি", sub: "Hospital uncle and his childhood friend (both 55–60). Narrated friendship story, with flashbacks to when they were young and kids.",
    narrator: "Rahat (narrator), voice_id 2jEx4hVYePE2ZcBrZfqj. The first recordings were made by the user in Eleven v3.",
    entries: [
      { id: "uncle", bn: "আংকেল", en: "The uncle", look: BONDHU.uncle, face: "sad", voice: "narrated by Rahat", note: "Bald, grey mustache, mint shirt, sky-blue trousers." },
      { id: "friend", bn: "বন্ধু", en: "The friend", look: BONDHU.friend, face: "smile", voice: "narrated by Rahat", note: "Grey beard, cap, cream panjabi." },
      { id: "me", bn: "আমি", en: "The narrator 'me'", look: BONDHU.me, face: "smile", voice: "Rahat", note: "Blue shirt." },
      { id: "youngUncle", bn: "তরুণ আংকেল", en: "Young uncle", look: BONDHU.youngUncle, face: "happy", voice: NO_VOICE, note: "Red shirt, green lungi." },
      { id: "youngFriend", bn: "তরুণ বন্ধু", en: "Young friend", look: BONDHU.youngFriend, face: "happy", voice: NO_VOICE, note: "Yellow shirt." },
      { id: "kidUncle", bn: "ছোটবেলার আংকেল", en: "Uncle as a kid", look: BONDHU.kidUncle, face: "smile", voice: NO_VOICE, note: "White shirt, navy half-pants." },
      { id: "kidFriend", bn: "ছোটবেলার বন্ধু", en: "Friend as a kid", look: BONDHU.kidFriend, face: "smile", voice: NO_VOICE, note: "Same school uniform." },
      { id: "pal1", bn: "রনি (দোস্ত)", en: "Pal 1", look: BONDHU.pal1, face: "smile", voice: NO_VOICE, note: "Teal shirt; shown as a round avatar and in chat." },
      { id: "pal2", bn: "দোস্ত ২", en: "Pal 2", look: BONDHU.pal2, face: "smile", voice: NO_VOICE, note: "Orange shirt, mustache." },
      { id: "pal3", bn: "দোস্ত ৩", en: "Pal 3", look: BONDHU.pal3, face: "smile", voice: NO_VOICE, note: "Purple shirt, glasses." },
    ],
  },
  {
    key: "pakhi", title: "ভালোবাসা আর যত্নের অদ্ভুত এক পরাধীনতা", sub: "Caged-bird reel about love versus control, 95 s. Fully narrated; the characters do not speak.",
    narrator: "Mehedi - Calm Bangla Narrator (matched by the recording's length, 92.8 s)",
    entries: [
      { id: "owner", bn: "পাখির মালিক", en: "Bird owner", look: PAKHI.owner, face: "smile", voice: "narrated by Mehedi", note: "Orange shirt, mustache." },
      { id: "father", bn: "বাবা", en: "Father", look: PAKHI.father, face: "flat", voice: "narrated by Mehedi", note: "Bald, glasses, sky-blue panjabi." },
      { id: "son", bn: "ছেলে", en: "Son", look: PAKHI.son, face: "sad", voice: "narrated by Mehedi", note: "Teal shirt." },
      { id: "boyf", bn: "প্রেমিক", en: "Boyfriend", look: PAKHI.boyf, face: "smile", voice: "narrated by Mehedi", note: "Blue shirt." },
      { id: "girlf", bn: "প্রেমিকা", en: "Girlfriend", look: PAKHI.girlf, face: "sad", voice: "narrated by Mehedi", note: "Long hair, pink panjabi with yellow trim." },
      { id: "husband", bn: "স্বামী", en: "Husband", look: PAKHI.husband, face: "flat", voice: "narrated by Mehedi", note: "Green panjabi, mustache." },
      { id: "wife", bn: "স্ত্রী", en: "Wife", look: PAKHI.wife, face: "sad", voice: "narrated by Mehedi", note: "Hair in a bun, rose panjabi with a purple skirt." },
    ],
  },
];

/* ---------- drawing ---------- */
let seedN = 100;
const figure = (look: Look, face: Face = "smile", s = 1, pose = POSES.down) => (
  <svg viewBox="-210 -640 420 690" width="100%" role="img">
    <Char look={look} x={0} y={0} s={s} frame={30} seed={seedN++} face={face} pose={pose} />
  </svg>
);
const head = (look: Look, face: Face) => (
  <svg viewBox="-165 -175 330 330" width="100%" role="img">
    <g transform="translate(0 428)"><Char look={look} x={0} y={0} s={1} frame={30} seed={seedN++} face={face} pose={POSES.down} /></g>
  </svg>
);

const FACES: Face[] = ["smile", "talk", "happy", "sad", "angry", "shock", "sheepish", "sly", "flat", "sleepy"];
const FACE_NOTE: Record<Face, string> = { smile: "default", talk: "mouth open (lip-sync overrides it)", happy: "eyes closed in a smile + rosy cheeks", sad: "brows up in the middle, mouth down", angry: "brows slanted down", shock: "wide eyes, round mouth", sheepish: "wobbly mouth + blush", sly: "one eyebrow up, cheeky smirk", flat: "bored, flat mouth", sleepy: "eyes closed" };
const POSE_KEYS = Object.keys(POSES) as (keyof typeof POSES)[];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const card = (e: Entry) => {
  const svg = renderToStaticMarkup(figure(e.look, e.face));
  const hd = renderToStaticMarkup(head(e.look, e.face === "flat" ? "smile" : e.face ?? "smile"));
  const json = JSON.stringify(e.look);
  return `<article class="card" id="${e.id}">
  <div class="art">${svg}<div class="head">${hd}</div></div>
  <div class="txt">
    <h3>${esc(e.bn)} <span>${esc(e.en)}</span></h3>
    <p>${esc(e.note)}</p>
    <p class="voice"><b>Voice:</b> ${esc(e.voice)}</p>
    <details><summary>Look data (copy into &lt;Char look=…&gt;)</summary><code>${esc(json)}</code></details>
  </div>
</article>`;
};

const sections = STORIES.map((st) => `<section id="${st.key}">
<h2>${esc(st.title)}</h2>
<p class="sub">${esc(st.sub)}</p>
<p class="voice"><b>Narrator / recording:</b> ${esc(st.narrator)}</p>
<div class="grid">${st.entries.map(card).join("\n")}</div>
</section>`).join("\n");

const faceStrip = FACES.map((f) => `<figure>${renderToStaticMarkup(head(NURU.nuru, f))}<figcaption><b>${f}</b><br>${FACE_NOTE[f]}</figcaption></figure>`).join("");
const poseStrip = POSE_KEYS.map((k) => `<figure>${renderToStaticMarkup(figure(NURU.nuru, "smile", 1, POSES[k]))}<figcaption><b>${k}</b></figcaption></figure>`).join("");

const html = `<!doctype html>
<html lang="bn"><head><meta charset="utf-8"><title>Character sheet: Life Flicks Bengali cartoon reels</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&display=swap" rel="stylesheet">
<style>
:root{--ink:#1d1a24;--bg:#fbf3dc;--card:#fffdf6;--acc:#d8323c}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Hind Siliguri",system-ui,sans-serif}
header,section,.wrap{max-width:1180px;margin:0 auto;padding:24px}
h1{font-size:34px;margin:0 0 6px}h2{font-size:28px;border-bottom:4px solid var(--ink);padding-bottom:6px;margin-top:40px}
h3{margin:0 0 4px;font-size:20px}h3 span{font-weight:500;color:#5a5f70;font-size:15px;display:block}
.sub{color:#4a4756}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(520px,1fr));gap:16px}
.card{display:flex;gap:14px;background:var(--card);border:3px solid var(--ink);border-radius:16px;padding:12px;box-shadow:0 5px 0 #0002}
.art{width:170px;flex:none;position:relative}.head{width:84px;position:absolute;right:-10px;bottom:0;background:#fff;border:3px solid var(--ink);border-radius:50%;overflow:hidden}
.txt{flex:1;min-width:0}.txt p{margin:4px 0;font-size:14.5px}.voice{color:#7a2a2f}
code{display:block;font:12px/1.4 ui-monospace,Consolas,monospace;word-break:break-all;background:#f1e6c6;padding:8px;border-radius:8px;margin-top:6px}
summary{cursor:pointer;font-size:13px;color:#4a4756}
.strip{display:flex;flex-wrap:wrap;gap:10px}.strip figure{margin:0;width:120px;text-align:center;font-size:12px;background:var(--card);border:2px solid var(--ink);border-radius:12px;padding:6px}
.panel{background:var(--card);border:3px solid var(--ink);border-radius:14px;padding:12px 18px;margin:12px 0}
table{border-collapse:collapse;width:100%;font-size:14.5px}td,th{border:2px solid var(--ink);padding:6px 10px;text-align:left;vertical-align:top}th{background:#ffe27a}
nav a{margin-right:12px;font-weight:600}
</style></head><body>
<header>
<h1>Character sheet: Life Flicks Bengali cartoon reels</h1>
<p>Everything a second Claude account needs to understand and reuse the characters: the picture (real SVG, drawn by the project's own <code style="display:inline;padding:1px 6px">&lt;Char&gt;</code> component), the person, the voice. Language of the stories is Bengali. The user writes to Claude in Bengali.</p>
<nav><a href="#style">Style</a><a href="#nuru">Nuru Mama</a><a href="#tipu">Tipu</a><a href="#muri">Muri</a><a href="#dorji">Dorji</a><a href="#bondhu">Bondhu</a><a href="#pakhi">Pakhi</a><a href="#voices">Voices &amp; models</a><a href="#rules">Rules</a></nav>
</header>

<section id="style"><h2>1. Style and how a character is built</h2>
<div class="panel">
<ul>
<li><b>Look:</b> flat 2D cartoon, 9:16 vertical, 1080×1920, 60 fps. Bean-shaped round head, thin stick-like legs, big simple eyes, ink outline <code style="display:inline;padding:1px 6px">#1d1a24</code> 7 units wide, no gradients on characters.</li>
<li><b>Code:</b> one React SVG component, <code style="display:inline;padding:1px 6px">&lt;Char look x y s pose face mouth frame seed gaze tilt squash front /&gt;</code> in <code style="display:inline;padding:1px 6px">src/videos/dorji/chars.tsx</code>. (x, y) = the feet, <code style="display:inline;padding:1px 6px">s</code> = scale (1 ≈ 600 px tall). <code style="display:inline;padding:1px 6px">look</code> is a plain object (see "Look data" on each card). <code style="display:inline;padding:1px 6px">face</code> = one of the 10 faces below; <code style="display:inline;padding:1px 6px">mouth</code> 0..1 comes from the voice loudness (lip-sync); <code style="display:inline;padding:1px 6px">pose</code> = hand and elbow positions.</li>
<li><b>Look fields:</b> skin, hair, style (short | wave | curly | bald | kid | girl | long | bun | mama), top, trim, outfit (panjabi | shirt | sando | frock), legs, lungi, glasses, mustache, beard, cap, band (gamchha round head), towel (gamchha on shoulder), streaks (grey strands), fat (torso width factor), sleeve (0..1), neck (wider neckline), tight / baggy (too small / too big clothes), quilt (patchwork colours), patches, shorts (half pants), saree {cloth, border}, tape (measuring tape).</li>
<li><b>Text font:</b> Hind Siliguri for every Bengali text, always. <b>Palette:</b> warm saturated flats, yellow/red/teal accents, dark ink outlines.</li>
<li><b>Sets, props, sound</b> live next to each story in <code style="display:inline;padding:1px 6px">src/videos/&lt;story&gt;/</code>; timing and audio mix in <code style="display:inline;padding:1px 6px">&lt;story&gt;/build.py</code> (Nuru: <code style="display:inline;padding:1px 6px">babul/build.py</code>).</li>
</ul></div>
<h3>The 10 faces (Nuru Mama)</h3><div class="strip">${faceStrip}</div>
<h3 style="margin-top:18px">The poses (Nuru Mama)</h3><div class="strip">${poseStrip}</div>
</section>

${sections}

<section id="voices"><h2>7. Voices and models</h2>
<div class="panel"><p><b>Voice generation:</b> ElevenLabs, model <b>eleven_v4</b> (via the ElevenLabs Flows connector), <b>one take per character</b> (the user wants minimal credits; never regenerate unasked). All of a character's lines go into one generation, then are cut by the word timestamps ElevenLabs returns. The earliest recordings (Dorji, Pakhi, Bondhu) were made by the user in ElevenLabs by hand (Bengali needs Eleven v3 or later; the files are named …_v4.mp3).</p></div>
<table><tr><th>Character role</th><th>Voice (ElevenLabs name)</th></tr>
<tr><td>Narrator in every story from Bondhu on</td><td><b>Rahat</b> (Rahat - Narrator)</td></tr>
<tr><td>Nuru Mama (মামা) / Jabbar Mama (muri)</td><td><b>Kupjoler Manush</b> (Rural Desi Storyteller)</td></tr>
<tr><td>Sajib, grown-up</td><td><b>Mehedi</b> (Calm Bangla Narrator)</td></tr>
<tr><td>Rashid Chacha, Head sir</td><td><b>Rakib</b></td></tr>
<tr><td>Roni (Nuru), Big brother (Muri), Roni (Tipu)</td><td><b>Huzaifa</b></td></tr>
<tr><td>Tipu</td><td><b>Mahtab Sayem</b></td></tr>
<tr><td>Old father (Tipu)</td><td><b>Habib</b> (with old-man tags)</td></tr>
<tr><td>Helal (Tipu), Seller (Muri)</td><td><b>Nayeem</b></td></tr>
<tr><td>Son (Tipu)</td><td><b>Sabbir</b> (phone speaker EQ)</td></tr>
<tr><td>Girl (Muri)</td><td><b>Niharika</b></td></tr>
<tr><td>Kids (Muri)</td><td><b>Liza</b></td></tr>
<tr><td>Young Sajib (Muri)</td><td><b>Swati young</b></td></tr>
<tr><td>Pakhi narrator</td><td><b>Mehedi</b></td></tr>
<tr><td>Khala and the lover (Tipu)</td><td>not recorded in the project notes; the takes are tipu/vo/khala.mp3 and premik.mp3</td></tr>
</table>
<div class="panel"><p><b>Other models used:</b></p><ul>
<li><b>Claude</b> (Claude Code, Opus 5.5 and Sonnet 5.5): writes the scripts, the React/Remotion code, the audio synthesis in Python and the SEO text.</li>
<li><b>Remotion 4</b> renders the videos (React SVG). <b>faster-whisper (medium, offline)</b> for word timings when ElevenLabs timestamps are not available. <b>ffmpeg</b> for the final loudness (−14 LUFS).</li>
<li>No image or video generation model is used: all pictures are drawn in code.</li></ul></div>
</section>

<section id="rules"><h2>8. House rules the user has set</h2>
<div class="panel"><ul>
<li>Every title carries the word <b>"অদ্ভুত"</b>, highlighted as the trigger word. Video file name, embedded title and SEO title must all be the exact same title.</li>
<li>First 3 seconds: title or trigger line on screen and in the voice within 1–2 s. No empty or blurry opening.</li>
<li>Low text load: no running bottom captions; labels fade after about 2.5 s; no repeated text; big key words instead of bubbles when a line has one.</li>
<li>Music and SFX at least 10 dB under the voice. Rain or ambience never drowns the voice.</li>
<li>Village women wear a saree with the head covered, never a frock. Dorji Mama always has a sewing machine and a thread box and no pencil behind the ear.</li>
<li>Keep ElevenLabs cost minimal: one take per character, confirm before spending more.</li>
<li>Before sending any render: contact-sheet the whole video and fix weak screens first.</li></ul></div>
<div class="panel"><p><b>Not on this sheet:</b> four older videos (kitchen, sandal, rafi, bridge) use different art systems with their own Look types (and bridge is a 3D scene), so they are not part of this family. A newer series of Nuru Mama stories (Nuru Chacha, Napit Mama, …) exists in the user's ElevenLabs flows but is not in this repo.</p></div>
</section>
</body></html>`;

fs.mkdirSync("out", { recursive: true });
fs.writeFileSync("out/character_sheet.html", html, "utf8");
console.log("wrote out/character_sheet.html", Math.round(html.length / 1024), "KB");
