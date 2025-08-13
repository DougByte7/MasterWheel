import type {
  CardLinkMarker,
  CardRace,
  CardType,
  CardAttribute,
  PrizeLabel,
  PrizeImg,
  Roulette,
  RoulettePrize,
} from "./interfaces"

export const defaultPrizes: RoulettePrize[] = [
  {
    kind: "image",
    label: "Fires of This World and The Next",
    img: "/packs/Fires_of_This_World_and_The_Next.webp",
    alt: "Shiranui Sunsaga",
  },
  {
    kind: "image",
    label: "Moonlit Avian Dance",
    img: "/packs/Moonlit_Avian_Dance.webp",
    alt: "Lunalight Leo Dancer",
  },
  {
    kind: "image",
    label: "Valiant Gladiator Beasts",
    img: "/packs/Valiant_Gladiator_Beasts.webp",
    alt: "Gladiator Beast Domitianus",
  },
  {
    kind: "image",
    label: "Tournament Athletes",
    img: "/packs/Tournament_Athletes.webp",
    alt: "U.A. Midfielder",
  },
  {
    kind: "image",
    label: "Life Force Control System",
    img: "/packs/Life_Force_Control_System.webp",
    alt: "Apoqliphort Towers",
  },
  {
    kind: "image",
    label: "Insect Metamorphosis",
    img: "/packs/Insect_Metamorphosis.webp",
    alt: "Inzektor Exa-Beetle",
  },
  {
    kind: "image",
    label: "Shifting Gears",
    img: "/packs/Shifting_Gears.webp",
    alt: "Stronghold the Moving Fortress",
  },
  {
    kind: "image",
    label: "Singular Strike Overthrow",
    img: "/packs/Singular_Strike_Overthrow.webp",
    alt: "Sky Striker Ace - Kagari",
  },
  {
    kind: "image",
    label: "Cosmic Mechanical Entities",
    img: "/packs/Cosmic_Mechanical_Entities.webp",
    alt: "Mekk-Knight Spectrum Supreme",
  },
  {
    kind: "image",
    label: "Abyssal Underworld",
    img: "/packs/Abyssal_Underworld.webp",
    alt: "Doomking Balerdroch",
  },
]

export const cardTypes: CardType[] = [
  "Trap Card",
  "Spell Card",
  "Effect Monster",
  "Flip Effect Monster",
  "Flip Tuner Effect Monster",
  "Gemini Monster",
  "Normal Monster",
  "Normal Tuner Monster",
  "Pendulum Effect Monster",
  "Pendulum Effect Ritual Monster",
  "Pendulum Flip Effect Monster",
  "Pendulum Normal Monster",
  "Pendulum Tuner Effect Monster",
  "Ritual Effect Monster",
  "Ritual Monster",
  "Spirit Monster",
  "Toon Monster",
  "Tuner Monster",
  "Union Effect Monster",
  "Fusion Monster",
  "Link Monster",
  "Pendulum Effect Fusion Monster",
  "Synchro Monster",
  "Synchro Pendulum Effect Monster",
  "Synchro Tuner Monster",
  "XYZ Monster",
  "XYZ Pendulum Effect Monster",
  "Token",
]

export const cardRaces: CardRace[] = [
  "Aqua",
  "Beast",
  "Beast-Warrior",
  "Creator-God",
  "Cyberse",
  "Dinosaur",
  "Divine-Beast",
  "Dragon",
  "Fairy",
  "Fiend",
  "Fish",
  "Insect",
  "Machine",
  "Plant",
  "Psychic",
  "Pyro",
  "Reptile",
  "Rock",
  "Sea Serpent",
  "Spellcaster",
  "Thunder",
  "Warrior",
  "Winged Beast",
  "Wyrm",
  "Zombie",
  // Spell Cards
  "Field",
  "Equip",
  "Quick-Play",
  "Ritual",
  // Trap Cards
  "Normal",
  "Continuous",
  "Counter",
]

export const cardAttributes: CardAttribute[] = [
  "LIGHT",
  "DARK",
  "EARTH",
  "WATER",
  "FIRE",
  "WIND",
  "DIVINE",
]

export const cardLinkMarkers: CardLinkMarker[] = [
  "Top",
  "Top-Right",
  "Right",
  "Bottom-Right",
  "Bottom",
  "Bottom-Left",
  "Left",
  "Top-Left",
]

function isPrizeLabel(obj: any): obj is PrizeLabel {
  return obj && obj.kind === "text" && typeof obj.label === "string"
}

function isPrizeImg(obj: any): obj is PrizeImg {
  return (
    obj &&
    obj.kind === "image" &&
    typeof obj.label === "string" &&
    typeof obj.img === "string" &&
    typeof obj.alt === "string"
  )
}

function isRoulettePrize(obj: any): obj is RoulettePrize {
  return isPrizeLabel(obj) || isPrizeImg(obj)
}

export function isRoulette(obj: any): obj is Roulette {
  return (
    obj &&
    typeof obj.name === "string" &&
    Array.isArray(obj.prizes) &&
    obj.prizes.every(isRoulettePrize)
  )
}
