import * as THREE from "three";

export const GLB_PLUSH_URLS = {
  "SHY": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pshy.glb",
  "REG": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/preg.glb",
  "PICKLE": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/ppik.glb",
  "BANANA": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pban.glb",
  "CARROT": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pcar.glb",
  "CABBAGE": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pcab.glb",
  "DINGLE": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pdingle.glb",
  "FOOTBALL": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/plushies/pfball.glb"
} as const;

export interface MemoryPhoto {
  id: number;
  title: string;
  imageUrl?: string;
  labelFile?: string;
  tapeAngleDeg?: number;
}

const SCRAPBOOK_BASE = "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/";

export const MEMORIES: MemoryPhoto[] = [
  {
    "id": 1,
    "title": "Disco Dancing",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/Disco.jpg",
    "labelFile": "01_disco_dancing.png"
  },
  {
    "id": 2,
    "title": "Biking Buddies",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/Biking.jpg",
    "labelFile": "02_biking_buddies.png"
  },
  {
    "id": 3,
    "title": "Monthly Moans",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/pms.jpg",
    "labelFile": "03_monthly_moans.png"
  },
  {
    "id": 4,
    "title": "Studio Serenade",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/studio.jpg",
    "labelFile": "04_studio_serenade.png"
  },
  {
    "id": 5,
    "title": "Parachute Picnic",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/skydiving.jpg",
    "labelFile": "05_parachute_picnic.png"
  },
  {
    "id": 6,
    "title": "Apocalypse Army",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/Apocalypse.jpg",
    "labelFile": "06_apocalypse_army.png"
  },
  {
    "id": 7,
    "title": "Movie Madness",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/movies.jpg",
    "labelFile": "07_movie_madness.png"
  },
  {
    "id": 8,
    "title": "Fair Follies",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/fair.jpg",
    "labelFile": "08_fair_follies.png"
  },
  {
    "id": 9,
    "title": "Mudbowl Muck",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/mudbowl.jpg",
    "labelFile": "09_mudbowl_muck.png"
  },
  {
    "id": 10,
    "title": "Part-time Penguin",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/penguin.jpg",
    "labelFile": "10_part_time_penguin.png"
  },
  {
    "id": 11,
    "title": "Lazy Lounging",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/lazyriver.jpg",
    "labelFile": "11_lazy_lounging.png"
  },
  {
    "id": 12,
    "title": "Saucy Savings",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/supermarket.jpg",
    "labelFile": "12_saucy_savings.png"
  },
  {
    "id": 13,
    "title": "Royal Ruckus",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/castle.jpg",
    "labelFile": "13_royal_ruckus.png"
  },
  {
    "id": 14,
    "title": "Grizzly Greeting",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/camping.jpg",
    "labelFile": "14_grizzly_greeting.png"
  },
  {
    "id": 15,
    "title": "Metal Mayhem",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/mayhem.jpg",
    "labelFile": "15_metal_mayhem.png"
  },
  {
    "id": 16,
    "title": "Veggie Vacation",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/produce.jpg",
    "labelFile": "16_veggie_vacation.png"
  },
  {
    "id": 17,
    "title": "Bowling Banquet",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/bowlingchamp.jpg",
    "labelFile": "17_bowling_banquet.png"
  },
  {
    "id": 18,
    "title": "Fly Fishing",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/fishing.jpg",
    "labelFile": "18_fly_fishing.png"
  },
  {
    "id": 19,
    "title": "Puck Pirouette",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/arcade.jpg",
    "labelFile": "19_puck_pirouette.png"
  },
  {
    "id": 20,
    "title": "Baking Blizzard",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/bakery.jpg",
    "labelFile": "20_baking_blizzard.png"
  },
  {
    "id": 21,
    "title": "Canyon Capers",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/western.jpg",
    "labelFile": "21_canyon_capers.png"
  },
  {
    "id": 22,
    "title": "Trick or Treat",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/Halloween.jpg",
    "labelFile": "22_trick_or_treat.png"
  },
  {
    "id": 23,
    "title": "Drain Damage",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/plumbing.jpg",
    "labelFile": "23_drain_damage.png"
  },
  {
    "id": 24,
    "title": "Awkward Audition",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/audition.jpg",
    "labelFile": "24_awkward_audition.png"
  },
  {
    "id": 25,
    "title": "Cosmic Cupid",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/vdday.jpg",
    "labelFile": "25_cosmic_cupid.png"
  },
  {
    "id": 26,
    "title": "Bunker Battle",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/paintball.jpg",
    "labelFile": "26_bunker_battle.png"
  },
  {
    "id": 27,
    "title": "Seagull Showdown",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/beach.jpg",
    "labelFile": "27_seagull_showdown.png"
  },
  {
    "id": 28,
    "title": "Tourist Trap",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/ny.jpg",
    "labelFile": "28_tourist_trap.png"
  },
  {
    "id": 29,
    "title": "Farm Fiasco",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/petzoo.jpg",
    "labelFile": "29_farm_fiasco.png"
  },
  {
    "id": 30,
    "title": "Cozy Christmas",
    "imageUrl": "https://raw.githubusercontent.com/regtable/assets/main/retro-road/sunset-76/plushie-palace/textures/scrapbook/xmas.jpg",
    "labelFile": "30_cozy_christmas.png"
  }
];

function createDarkGoldTrimCanvasTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0.00, "#24180c");
    grad.addColorStop(0.12, "#3d2812");
    grad.addColorStop(0.28, "#5e401b");
    grad.addColorStop(0.43, "#8f6324");
    grad.addColorStop(0.50, "#d8a43b");
    grad.addColorStop(0.57, "#8f6324");
    grad.addColorStop(0.72, "#5e401b");
    grad.addColorStop(0.88, "#3d2812");
    grad.addColorStop(1.00, "#24180c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEncapsulatedLeafBorderGeometry(w, d, h, borderW) {
  const hw = w / 2;
  const hd = d / 2;
  const ihw = hw - borderW;
  const ihd = hd - borderW;
  const hh = h / 2;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const addQuad = (p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) => {
    const base = positions.length / 3;
    positions.push(...p0, ...p1, ...p2, ...p3);
    normals.push(...norm, ...norm, ...norm, ...norm);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const P = 2 * (w + d);
  const fSouth = w / P;
  const fEast = (w + d) / P;
  const fNorth = (2 * w + d) / P;
  const normUp = [0, 1, 0];
  const normDown = [0, -1, 0];
  addQuad([-hw, hh, hd], [hw, hh, hd], [ihw, hh, ihd], [-ihw, hh, ihd], normUp, [0, 0], [fSouth, 0], [fSouth, 0.8], [0, 0.8]);
  addQuad([hw, hh, hd], [hw, hh, -hd], [ihw, hh, -ihd], [ihw, hh, ihd], normUp, [fSouth, 0], [fEast, 0], [fEast, 0.8], [fSouth, 0.8]);
  addQuad([hw, hh, -hd], [-hw, hh, -hd], [-ihw, hh, -ihd], [ihw, hh, -ihd], normUp, [fEast, 0], [fNorth, 0], [fNorth, 0.8], [fEast, 0.8]);
  addQuad([-hw, hh, -hd], [-hw, hh, hd], [-ihw, hh, ihd], [-ihw, hh, -ihd], normUp, [fNorth, 0], [1, 0], [1, 0.8], [fNorth, 0.8]);
  addQuad([-hw, -hh, hd], [-ihw, -hh, ihd], [ihw, -hh, ihd], [hw, -hh, hd], normDown, [0, 0], [0, 0.8], [fSouth, 0.8], [fSouth, 0]);
  addQuad([hw, -hh, hd], [ihw, -hh, ihd], [ihw, -hh, -ihd], [hw, -hh, -hd], normDown, [fSouth, 0], [fSouth, 0.8], [fEast, 0.8], [fEast, 0]);
  addQuad([hw, -hh, -hd], [ihw, -hh, -ihd], [-ihw, -hh, -ihd], [-hw, -hh, -hd], normDown, [fEast, 0], [fEast, 0.8], [fNorth, 0.8], [fNorth, 0]);
  addQuad([-hw, -hh, -hd], [-ihw, -hh, -ihd], [-ihw, -hh, ihd], [-hw, -hh, hd], normDown, [fNorth, 0], [fNorth, 0.8], [1, 0.8], [1, 0]);
  addQuad([-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd], [0, 0, 1], [0, 1], [fSouth, 1], [fSouth, 0], [0, 0]);
  addQuad([hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd], [1, 0, 0], [fSouth, 1], [fEast, 1], [fEast, 0], [fSouth, 0]);
  addQuad([hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd], [0, 0, -1], [fEast, 1], [fNorth, 1], [fNorth, 0], [fEast, 0]);
  addQuad([-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd], [-1, 0, 0], [fNorth, 1], [1, 1], [1, 0], [fNorth, 0]);
  addQuad([ihw, -hh, ihd], [-ihw, -hh, ihd], [-ihw, hh, ihd], [ihw, hh, ihd], [0, 0, -1], [fSouth, 1], [0, 1], [0, 0.8], [fSouth, 0.8]);
  addQuad([ihw, -hh, -ihd], [ihw, -hh, ihd], [ihw, hh, ihd], [ihw, hh, -ihd], [-1, 0, 0], [fEast, 1], [fSouth, 1], [fSouth, 0.8], [fEast, 0.8]);
  addQuad([-ihw, -hh, -ihd], [ihw, -hh, -ihd], [ihw, hh, -ihd], [-ihw, hh, -ihd], [0, 0, 1], [fNorth, 1], [fEast, 1], [fEast, 0.8], [fNorth, 0.8]);
  addQuad([-ihw, -hh, ihd], [-ihw, -hh, -ihd], [-ihw, hh, -ihd], [-ihw, hh, ihd], [1, 0, 0], [1, 1], [fNorth, 1], [fNorth, 0.8], [1, 0.8]);
  const geo = new BufferGeometry;
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function createMiteredCoverTrimGeometry(w, d, h, borderW) {
  const hw = w / 2;
  const hd = d / 2;
  const ihw = hw - borderW;
  const ihd = hd - borderW;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const addQuad = (p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) => {
    const base = positions.length / 3;
    positions.push(...p0, ...p1, ...p2, ...p3);
    normals.push(...norm, ...norm, ...norm, ...norm);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const P = 2 * (w + d);
  const fSouth = w / P;
  const fEast = (w + d) / P;
  const fNorth = (2 * w + d) / P;
  const normUp = [0, 1, 0];
  const normDown = [0, -1, 0];
  addQuad([-hw, h, hd], [hw, h, hd], [ihw, h, ihd], [-ihw, h, ihd], normUp, [0, 0], [fSouth, 0], [fSouth, 0.8], [0, 0.8]);
  addQuad([hw, h, hd], [hw, h, -hd], [ihw, h, -ihd], [ihw, h, ihd], normUp, [fSouth, 0], [fEast, 0], [fEast, 0.8], [fSouth, 0.8]);
  addQuad([hw, h, -hd], [-hw, h, -hd], [-ihw, h, -ihd], [ihw, h, -ihd], normUp, [fEast, 0], [fNorth, 0], [fNorth, 0.8], [fEast, 0.8]);
  addQuad([-hw, h, -hd], [-hw, h, hd], [-ihw, h, ihd], [-ihw, h, -ihd], normUp, [fNorth, 0], [1, 0], [1, 0.8], [fNorth, 0.8]);
  addQuad([-hw, 0, hd], [-ihw, 0, ihd], [ihw, 0, ihd], [hw, 0, hd], normDown, [0, 0], [0, 0.8], [fSouth, 0.8], [fSouth, 0]);
  addQuad([hw, 0, hd], [ihw, 0, ihd], [ihw, 0, -ihd], [hw, 0, -hd], normDown, [fSouth, 0], [fSouth, 0.8], [fEast, 0.8], [fEast, 0]);
  addQuad([hw, 0, -hd], [ihw, 0, -ihd], [-ihw, 0, -ihd], [-hw, 0, -hd], normDown, [fEast, 0], [fEast, 0.8], [fNorth, 0.8], [fNorth, 0]);
  addQuad([-hw, 0, -hd], [-ihw, 0, -ihd], [-ihw, 0, ihd], [-hw, 0, hd], normDown, [fNorth, 0], [fNorth, 0.8], [1, 0.8], [1, 0]);
  addQuad([-hw, 0, hd], [hw, 0, hd], [hw, h, hd], [-hw, h, hd], [0, 0, 1], [0, 1], [fSouth, 1], [fSouth, 0], [0, 0]);
  addQuad([hw, 0, hd], [hw, 0, -hd], [hw, h, -hd], [hw, h, hd], [1, 0, 0], [fSouth, 1], [fEast, 1], [fEast, 0], [fSouth, 0]);
  addQuad([hw, 0, -hd], [-hw, 0, -hd], [-hw, h, -hd], [hw, h, -hd], [0, 0, -1], [fEast, 1], [fNorth, 1], [fNorth, 0], [fEast, 0]);
  addQuad([-hw, 0, -hd], [-hw, 0, hd], [-hw, h, hd], [-hw, h, -hd], [-1, 0, 0], [fNorth, 1], [1, 1], [1, 0], [fNorth, 0]);
  addQuad([ihw, 0, ihd], [-ihw, 0, ihd], [-ihw, h, ihd], [ihw, h, ihd], [0, 0, -1], [fSouth, 1], [0, 1], [0, 0.8], [fSouth, 0.8]);
  addQuad([ihw, 0, -ihd], [ihw, 0, ihd], [ihw, h, ihd], [ihw, h, -ihd], [-1, 0, 0], [fEast, 1], [fSouth, 1], [fSouth, 0.8], [fEast, 0.8]);
  addQuad([-ihw, 0, -ihd], [ihw, 0, -ihd], [ihw, h, -ihd], [-ihw, h, -ihd], [0, 0, 1], [fNorth, 1], [fEast, 1], [fEast, 0.8], [fNorth, 0.8]);
  addQuad([-ihw, 0, ihd], [-ihw, 0, -ihd], [-ihw, h, -ihd], [-ihw, h, ihd], [1, 0, 0], [1, 1], [fNorth, 1], [fNorth, 0.8], [1, 0.8]);
  const geo = new BufferGeometry;
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function createMiteredPhotoBorderGeometry(photoW, photoH, borderW) {
  const hw = photoW / 2;
  const hd = photoH / 2;
  const ohw = hw + borderW;
  const ohd = hd + borderW;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const addQuad = (p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) => {
    const base = positions.length / 3;
    positions.push(...p0, ...p1, ...p2, ...p3);
    normals.push(...norm, ...norm, ...norm, ...norm);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const P = 2 * (photoW + photoH + 4 * borderW);
  const fSouth = (photoW + 2 * borderW) / P;
  const fEast = (photoW + photoH + 4 * borderW) / P;
  const fNorth = (2 * photoW + photoH + 6 * borderW) / P;
  const normUp = [0, 1, 0];
  addQuad([-ohw, 0, ohd], [ohw, 0, ohd], [hw, 0, hd], [-hw, 0, hd], normUp, [0, 0], [fSouth, 0], [fSouth, 1], [0, 1]);
  addQuad([ohw, 0, ohd], [ohw, 0, -ohd], [hw, 0, -hd], [hw, 0, hd], normUp, [fSouth, 0], [fEast, 0], [fEast, 1], [fSouth, 1]);
  addQuad([ohw, 0, -ohd], [-ohw, 0, -ohd], [-hw, 0, -hd], [hw, 0, -hd], normUp, [fEast, 0], [fNorth, 0], [fNorth, 1], [fEast, 1]);
  addQuad([-ohw, 0, -ohd], [-ohw, 0, ohd], [-hw, 0, hd], [-hw, 0, -hd], normUp, [fNorth, 0], [1, 0], [1, 1], [fNorth, 1]);
  const geo = new BufferGeometry;
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function createClosedStackGeometry(w, d, h) {
  const hw = w / 2;
  const hd = d / 2;
  const hh = h / 2;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const addQuad = (p0, p1, p2, p3, norm, uv0, uv1, uv2, uv3) => {
    const base = positions.length / 3;
    positions.push(...p0, ...p1, ...p2, ...p3);
    normals.push(...norm, ...norm, ...norm, ...norm);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv3);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const P = 2 * (w + d);
  const fSouth = w / P;
  const fEast = (w + d) / P;
  const fNorth = (2 * w + d) / P;
  addQuad([-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd], [0, 0, 1], [0, 1], [fSouth, 1], [fSouth, 0], [0, 0]);
  addQuad([hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd], [1, 0, 0], [fSouth, 1], [fEast, 1], [fEast, 0], [fSouth, 0]);
  addQuad([hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd], [0, 0, -1], [fEast, 1], [fNorth, 1], [fNorth, 0], [fEast, 0]);
  addQuad([-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd], [-1, 0, 0], [fNorth, 1], [1, 1], [1, 0], [fNorth, 0]);
  addQuad([-hw, hh, hd], [hw, hh, hd], [hw, hh, -hd], [-hw, hh, -hd], [0, 1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
  addQuad([-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd], [0, -1, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
  const geo = new BufferGeometry;
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export interface PhotoAlbumController {
  group: THREE.Group;
  update: (deltaSeconds: number) => void;
  flipNext: () => void;
  flipPrev: () => void;
  toggleFlip: () => void;
  isFlipped: boolean;
  pressDoNotPressButton?: () => void;
  getState?: () => { currentSpread: number };
  dispose: () => void;
}

export interface PhotoAlbumOptions {
  includeDoNotPressWallPlate?: boolean;
  includeShelfPlushies?: boolean;
  includeBoxes?: boolean;
}

export function createPhotoAlbum(options: PhotoAlbumOptions = {}): PhotoAlbumController {
  const root = new THREE.Group();
  root.name = "Memory_Photo_Album";
  const loader = new THREE.TextureLoader();
  loader.crossOrigin = "anonymous";
  const ownedTexs: THREE.Texture[] = [];
  const ownedMats: THREE.Material[] = [];
  const ownedGeos: THREE.BufferGeometry[] = [];
  const trackT = <T extends THREE.Texture>(t: T): T => { ownedTexs.push(t); return t; };
  const trackM = <T extends THREE.Material>(m: T): T => { ownedMats.push(m); return m; };
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => { ownedGeos.push(g); return g; };
  const loadScrapbookLabelTex = (fileName: string): THREE.Texture => {
    const tex = trackT(loader.load(`${SCRAPBOOK_BASE}${fileName}`));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    return tex;
  };
  const stardustTex = trackT(loader.load(`${SCRAPBOOK_BASE}bookpink.png`));
  stardustTex.wrapS = THREE.ClampToEdgeWrapping;
  stardustTex.wrapT = THREE.ClampToEdgeWrapping;
  stardustTex.repeat.set(1.0, 1.0);
  stardustTex.generateMipmaps = false;
  stardustTex.minFilter = THREE.LinearFilter;
  stardustTex.magFilter = THREE.LinearFilter;
  stardustTex.colorSpace = THREE.SRGBColorSpace;
  const stardustPageMat = trackM(new THREE.MeshBasicMaterial({ map: stardustTex, side: THREE.FrontSide, fog: false }));
  const stardustCoverMat = trackM(new THREE.MeshBasicMaterial({ map: stardustTex, side: THREE.DoubleSide, fog: false }));
  const neonRainbowTex = trackT(loader.load(`${SCRAPBOOK_BASE}bookblue.jpg`));
  neonRainbowTex.wrapS = THREE.RepeatWrapping;
  neonRainbowTex.wrapT = THREE.RepeatWrapping;
  neonRainbowTex.rotation = Math.PI / 2;
  neonRainbowTex.center.set(0.5, 0.5);
  neonRainbowTex.colorSpace = THREE.SRGBColorSpace;
  const neonRainbowMat = trackM(new THREE.MeshBasicMaterial({ map: neonRainbowTex, side: THREE.DoubleSide, fog: false }));
  const goldTex = trackT(createDarkGoldTrimCanvasTexture());
  const goldTrimMat = trackM(new THREE.MeshBasicMaterial({ map: goldTex, side: THREE.DoubleSide, fog: false }));
  const placeholderMat = trackM(new THREE.MeshBasicMaterial({ color: "#ede7da", side: THREE.FrontSide, fog: false }));
  const hiddenHitMat = trackM(new THREE.MeshBasicMaterial({ visible: false }));
  const leafCoreMat = trackM(new THREE.MeshBasicMaterial({ color: "#FBCFE8", depthWrite: true, depthTest: true }));
  const coverW = 0.680, coverH = 0.760, boardThick = 0.010, trimBorderW = 0.022;
  const innerBoardW = coverW - 2 * trimBorderW, innerBoardH = coverH - 2 * trimBorderW;
  const armOffsetX = coverW / 2 + 0.006, bookCenterZ = 0.190;
  const coverTrimGeo = trackG(createMiteredCoverTrimGeometry(coverW, coverH, boardThick, trimBorderW));
  const openPagesContainer = new THREE.Group();
  openPagesContainer.name = "Open_Pages_Container";
  openPagesContainer.visible = true;
  root.add(openPagesContainer);
  const NUM_LEAVES = 14, pageThick = 0.0016, leafSpacing = 0.0032;
  const bookBaseCoverY = 0.002, backCoverTopY = bookBaseCoverY + boardThick;
  const stackInset = 0.008, closedStackH = (NUM_LEAVES + 1) * leafSpacing;
  const closedStack = new THREE.Mesh(trackG(createClosedStackGeometry(coverW - stackInset, coverH - stackInset, closedStackH)), neonRainbowMat);
  closedStack.position.set(armOffsetX, backCoverTopY + closedStackH / 2, bookCenterZ);
  root.add(closedStack);
  const sharedPageSheetGeo = trackG(new THREE.PlaneGeometry(innerBoardW, innerBoardH));
  const sharedPageBorderGeo = trackG(createMiteredPhotoBorderGeometry(innerBoardW, innerBoardH, trimBorderW));
  const sharedHitGeo = trackG(new THREE.PlaneGeometry(coverW, coverH));
  const sharedLabelGeo = trackG(new THREE.PlaneGeometry(0.54, 0.135));
  const photoSize = 0.485, photoBorderW = 0.016, photoCenterZ = 0.078;
  const sharedPhotoBorderGeo = trackG(createMiteredPhotoBorderGeometry(photoSize, photoSize, photoBorderW));
  const sharedPhotoGeo = trackG(new THREE.PlaneGeometry(photoSize, photoSize));
  function buildPolaroidPage(memory: MemoryPhoto, isLeft: boolean): THREE.Group {
    const page = new THREE.Group();
    page.userData = isLeft ? { isPhotoAlbumLeft: true } : { isPhotoAlbumRight: true };
    const sheet = new THREE.Mesh(sharedPageSheetGeo, stardustPageMat);
    sheet.rotation.x = -Math.PI / 2; sheet.position.y = 0.0005; page.add(sheet);
    const pageBorder = new THREE.Mesh(sharedPageBorderGeo, neonRainbowMat);
    pageBorder.position.set(0, 0.0008, 0); page.add(pageBorder);
    const hitPlane = new THREE.Mesh(sharedHitGeo, hiddenHitMat);
    hitPlane.rotation.x = -Math.PI / 2; hitPlane.position.y = 0.005;
    hitPlane.userData = isLeft ? { isPhotoAlbumLeft: true } : { isPhotoAlbumRight: true };
    page.add(hitPlane);
    const titleTex = loadScrapbookLabelTex(memory.labelFile || "01_disco_dancing.png");
    const titleMat = trackM(new THREE.MeshBasicMaterial({ map: titleTex, transparent: true, alphaTest: 0.15, side: THREE.FrontSide, depthWrite: true, depthTest: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false }));
    const titleMesh = new THREE.Mesh(sharedLabelGeo, titleMat);
    titleMesh.rotation.x = -Math.PI / 2; titleMesh.position.set(0, 0.0018, -0.278); page.add(titleMesh);
    const borderMesh = new THREE.Mesh(sharedPhotoBorderGeo, neonRainbowMat);
    borderMesh.position.set(0, 0.0016, photoCenterZ); page.add(borderMesh);
    if (memory.imageUrl) {
      const photoTex = trackT(loader.load(memory.imageUrl));
      photoTex.colorSpace = THREE.SRGBColorSpace; photoTex.generateMipmaps = false;
      photoTex.minFilter = THREE.LinearFilter; photoTex.magFilter = THREE.LinearFilter;
      const photoMat = trackM(new THREE.MeshBasicMaterial({ map: photoTex, side: THREE.FrontSide, depthWrite: true, depthTest: true, transparent: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, fog: false }));
      const photoMesh = new THREE.Mesh(sharedPhotoGeo, photoMat);
      photoMesh.rotation.x = -Math.PI / 2; photoMesh.position.set(0, 0.0014, photoCenterZ); page.add(photoMesh);
    } else {
      const emptyFrame = new THREE.Mesh(sharedPhotoGeo, placeholderMat);
      emptyFrame.rotation.x = -Math.PI / 2; emptyFrame.position.set(0, 0.0014, photoCenterZ); page.add(emptyFrame);
    }
    return page;
  }
  const frontCoverPivot = new THREE.Group();
  frontCoverPivot.name = "Front_Cover_Pivot";
  const coverClosedY = backCoverTopY + (NUM_LEAVES + 1) * leafSpacing, coverOpenY = backCoverTopY;
  frontCoverPivot.position.set(0, coverClosedY, bookCenterZ);
  const frontCoverArm = new THREE.Group();
  frontCoverArm.position.set(armOffsetX, 0, 0);
  const coverBoardGeo = trackG(new THREE.BoxGeometry(innerBoardW, boardThick, innerBoardH));
  const lidBoard = new THREE.Mesh(coverBoardGeo, stardustCoverMat);
  lidBoard.position.y = boardThick / 2; frontCoverArm.add(lidBoard);
  frontCoverArm.add(new THREE.Mesh(coverTrimGeo, neonRainbowMat));
  const coverTopMesh = new THREE.Mesh(sharedLabelGeo, trackM(new THREE.MeshBasicMaterial({ map: loadScrapbookLabelTex("00_shy_reg_s.png"), transparent: true, alphaTest: 0.15, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false })));
  coverTopMesh.rotation.x = -Math.PI / 2; coverTopMesh.position.set(0, boardThick + 0.0022, -0.252); frontCoverArm.add(coverTopMesh);
  const coverPhotoW = 0.50, coverPhotoH = 0.282, coverBorderW = 0.014, coverPhotoZ = 0.000;
  const coverPhotoBorderMesh = new THREE.Mesh(trackG(createMiteredPhotoBorderGeometry(coverPhotoW, coverPhotoH, coverBorderW)), neonRainbowMat);
  coverPhotoBorderMesh.position.set(0, boardThick + 0.0024, coverPhotoZ); frontCoverArm.add(coverPhotoBorderMesh);
  const coverPhotoTex = trackT(loader.load(`${SCRAPBOOK_BASE}familypicture.png?v=${Date.now()}`, (t) => { t.needsUpdate = true; }));
  coverPhotoTex.colorSpace = THREE.SRGBColorSpace; coverPhotoTex.generateMipmaps = false;
  coverPhotoTex.minFilter = THREE.LinearFilter; coverPhotoTex.magFilter = THREE.LinearFilter;
  const coverPhotoMesh = new THREE.Mesh(trackG(new THREE.PlaneGeometry(coverPhotoW, coverPhotoH)), trackM(new THREE.MeshBasicMaterial({ map: coverPhotoTex, side: THREE.FrontSide, depthWrite: true, depthTest: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, fog: false })));
  coverPhotoMesh.rotation.x = -Math.PI / 2; coverPhotoMesh.position.set(0, boardThick + 0.0020, coverPhotoZ); frontCoverArm.add(coverPhotoMesh);
  const coverBottomMesh = new THREE.Mesh(sharedLabelGeo, trackM(new THREE.MeshBasicMaterial({ map: loadScrapbookLabelTex("00_adventures.png"), transparent: true, alphaTest: 0.15, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false })));
  coverBottomMesh.rotation.x = -Math.PI / 2; coverBottomMesh.position.set(0, boardThick + 0.0022, 0.252); frontCoverArm.add(coverBottomMesh);
  const leftPageWrapper = new THREE.Group();
  leftPageWrapper.name = "Left_Page_Wrapper"; leftPageWrapper.userData = { isPhotoAlbumLeft: true };
  leftPageWrapper.rotation.z = Math.PI; leftPageWrapper.position.set(0, -0.001, 0);
  leftPageWrapper.add(buildPolaroidPage(MEMORIES[0], true));
  frontCoverArm.add(leftPageWrapper);
  frontCoverPivot.add(frontCoverArm); root.add(frontCoverPivot);
  const leafBorderGeo = trackG(createEncapsulatedLeafBorderGeometry(coverW, coverH, pageThick, trimBorderW));
  const leafSheetGeo = trackG(new THREE.BoxGeometry(innerBoardW, pageThick, innerBoardH));
  interface LeafRig { pivot: THREE.Group; frontGroup: THREE.Group; backGroup: THREE.Group; currentAngle: number; targetAngle: number; index: number; }
  const leafRigs: LeafRig[] = [];
  for (let i = 0; i < NUM_LEAVES; i++) {
    const leafPivot = new THREE.Group();
    leafPivot.name = `Flippable_Leaf_Pivot_${i + 1}`;
    leafPivot.position.set(0, backCoverTopY + (NUM_LEAVES - i) * leafSpacing, bookCenterZ);
    const leafArm = new THREE.Group(); leafArm.position.set(armOffsetX, 0, 0);
    leafArm.add(new THREE.Mesh(leafSheetGeo, leafCoreMat));
    leafArm.add(new THREE.Mesh(leafBorderGeo, neonRainbowMat));
    const leafFrontGroup = buildPolaroidPage(MEMORIES[1 + i * 2], false);
    leafFrontGroup.position.set(0, pageThick / 2, 0); leafArm.add(leafFrontGroup);
    const leafBackGroup = new THREE.Group(); leafBackGroup.rotation.z = Math.PI; leafBackGroup.position.set(0, -pageThick / 2, 0);
    leafBackGroup.add(buildPolaroidPage(MEMORIES[2 + i * 2], true)); leafArm.add(leafBackGroup);
    leafPivot.add(leafArm); openPagesContainer.add(leafPivot);
    leafRigs.push({ pivot: leafPivot, frontGroup: leafFrontGroup, backGroup: leafBackGroup, currentAngle: 0, targetAngle: 0, index: i });
  }
  const backCoverPivot = new THREE.Group();
  backCoverPivot.name = "Back_Cover_Pivot";
  const backCoverRightY = bookBaseCoverY, backCoverLeftY = coverClosedY;
  backCoverPivot.position.set(0, backCoverRightY, bookCenterZ);
  const backCoverArm = new THREE.Group(); backCoverArm.position.set(armOffsetX, 0, 0);
  const backCoverBoard = new THREE.Mesh(coverBoardGeo, stardustCoverMat);
  backCoverBoard.position.y = boardThick / 2; backCoverArm.add(backCoverBoard);
  backCoverArm.add(new THREE.Mesh(coverTrimGeo, neonRainbowMat));
  const page30Group = buildPolaroidPage(MEMORIES[29], false); page30Group.position.set(0, boardThick, 0); backCoverArm.add(page30Group);
  const theEndWrapper = new THREE.Group();
  theEndWrapper.name = "The_End_Cover_Wrapper"; theEndWrapper.userData = { isPhotoAlbumLeft: true };
  theEndWrapper.rotation.z = Math.PI; theEndWrapper.position.set(0, 0, 0);
  const theEndMesh = new THREE.Mesh(trackG(new THREE.PlaneGeometry(0.50, 0.30)), trackM(new THREE.MeshBasicMaterial({ map: loadScrapbookLabelTex("31_the_end.png"), transparent: true, alphaTest: 0.15, depthWrite: true, depthTest: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.FrontSide, fog: false })));
  theEndMesh.rotation.x = -Math.PI / 2; theEndMesh.position.set(0, boardThick + 0.0014, 0); theEndWrapper.add(theEndMesh);
  const theEndHitPlane = new THREE.Mesh(sharedHitGeo, hiddenHitMat);
  theEndHitPlane.rotation.x = -Math.PI / 2; theEndHitPlane.position.y = boardThick + 0.005; theEndHitPlane.userData = { isPhotoAlbumLeft: true }; theEndWrapper.add(theEndHitPlane);
  backCoverArm.add(theEndWrapper); backCoverPivot.add(backCoverArm); openPagesContainer.add(backCoverPivot);
  let currentSpread = 0; const MAX_SPREAD = 16;
  let coverAngle = 0, coverTargetAngle = 0, backCoverAngle = 0, backCoverTargetAngle = 0;
  const isFlipBusy = (): boolean => Math.abs(coverAngle - coverTargetAngle) > 0.02 || Math.abs(backCoverAngle - backCoverTargetAngle) > 0.02 || leafRigs.some((r) => Math.abs(r.currentAngle - r.targetAngle) > 0.02);
  const controller: PhotoAlbumController = {
    group: root, isFlipped: false, getState: () => ({ currentSpread }),
    flipNext: () => {
      if (isFlipBusy()) return;
      if (currentSpread === 0) { currentSpread = 1; coverTargetAngle = Math.PI; openPagesContainer.visible = true; closedStack.visible = false; controller.isFlipped = false; }
      else if (currentSpread >= 1 && currentSpread <= 14) { leafRigs[currentSpread - 1].targetAngle = Math.PI; currentSpread++; controller.isFlipped = true; }
      else if (currentSpread === 15) { backCoverTargetAngle = Math.PI; currentSpread = 16; controller.isFlipped = true; }
    },
    flipPrev: () => {
      if (isFlipBusy()) return;
      if (currentSpread === 16) { backCoverTargetAngle = 0; currentSpread = 15; controller.isFlipped = true; }
      else if (currentSpread >= 2 && currentSpread <= 15) { currentSpread--; leafRigs[currentSpread - 1].targetAngle = 0; controller.isFlipped = currentSpread > 1; }
      else if (currentSpread === 1) { currentSpread = 0; coverTargetAngle = 0; controller.isFlipped = false; }
    },
    toggleFlip: () => { if (currentSpread < MAX_SPREAD) controller.flipNext(); else controller.flipPrev(); },
    update: (deltaSeconds: number) => {
      if (Math.abs(coverAngle - coverTargetAngle) > 0.002) {
        coverAngle += (coverTargetAngle - coverAngle) * Math.min(1.0, deltaSeconds * 6.0);
        frontCoverPivot.rotation.z = coverAngle;
        const f = Math.max(0, Math.min(1, coverAngle / Math.PI));
        frontCoverPivot.position.y = THREE.MathUtils.lerp(coverClosedY, coverOpenY, f) + Math.sin(f * Math.PI) * 0.085;
        if (currentSpread === 0) closedStack.visible = coverAngle < 0.05;
      }
      leafRigs.forEach((rig) => {
        if (Math.abs(rig.currentAngle - rig.targetAngle) > 0.002) {
          rig.currentAngle += (rig.targetAngle - rig.currentAngle) * Math.min(1.0, deltaSeconds * 7.0);
          rig.pivot.rotation.z = rig.currentAngle;
        }
        const f = Math.max(0, Math.min(1, rig.currentAngle / Math.PI));
        const rightY = backCoverTopY + (NUM_LEAVES - rig.index) * leafSpacing;
        const leftY = backCoverTopY + (rig.index + 1) * leafSpacing;
        rig.pivot.position.y = THREE.MathUtils.lerp(rightY, leftY, f) + Math.sin(f * Math.PI) * 0.075;
      });
      if (Math.abs(backCoverAngle - backCoverTargetAngle) > 0.002) {
        backCoverAngle += (backCoverTargetAngle - backCoverAngle) * Math.min(1.0, deltaSeconds * 6.0);
        backCoverPivot.rotation.z = backCoverAngle;
        const f = Math.max(0, Math.min(1, backCoverAngle / Math.PI));
        backCoverPivot.position.y = THREE.MathUtils.lerp(backCoverRightY, backCoverLeftY, f) + Math.sin(f * Math.PI) * 0.095;
      }
      if (openPagesContainer.visible) {
        const isBackTurning = Math.abs(backCoverAngle - backCoverTargetAngle) > 0.015;
        const turnIdx = leafRigs.findIndex((r) => Math.abs(r.currentAngle - r.targetAngle) > 0.015);
        const isFrontTurning = Math.abs(coverAngle - coverTargetAngle) > 0.015;
        leafRigs.forEach((rig) => { rig.frontGroup.visible = false; rig.backGroup.visible = false; });
        leftPageWrapper.visible = false; page30Group.visible = false; theEndWrapper.visible = false;
        if (isBackTurning) { const left = backCoverAngle >= Math.PI / 2; page30Group.visible = !left; theEndWrapper.visible = left; leafRigs[NUM_LEAVES - 1].backGroup.visible = backCoverAngle < Math.PI - 0.06; }
        else if (turnIdx !== -1) { const r = leafRigs[turnIdx]; const left = r.currentAngle >= Math.PI / 2; r.frontGroup.visible = !left; r.backGroup.visible = left; if (turnIdx < NUM_LEAVES - 1) leafRigs[turnIdx + 1].frontGroup.visible = true; else page30Group.visible = true; if (turnIdx === 0) leftPageWrapper.visible = true; else leafRigs[turnIdx - 1].backGroup.visible = true; }
        else if (isFrontTurning) { leftPageWrapper.visible = coverAngle >= 0.05; leafRigs[0].frontGroup.visible = true; }
        else if (currentSpread === 0) { leafRigs[0].frontGroup.visible = true; }
        else if (currentSpread === 1) { leftPageWrapper.visible = true; leafRigs[0].frontGroup.visible = true; }
        else if (currentSpread >= 2 && currentSpread <= 14) { leafRigs[currentSpread - 2].backGroup.visible = true; leafRigs[currentSpread - 1].frontGroup.visible = true; }
        else if (currentSpread === 15) { leafRigs[NUM_LEAVES - 1].backGroup.visible = true; page30Group.visible = true; }
        else if (currentSpread === 16) { theEndWrapper.visible = true; }
      }
    },
    dispose: () => {
      if (root.parent) root.parent.remove(root);
      ownedGeos.forEach((g) => g.dispose());
      ownedMats.forEach((m) => m.dispose());
      ownedTexs.forEach((t) => t.dispose());
      void goldTrimMat;
    },
  };
  return controller;
}
export default createPhotoAlbum;