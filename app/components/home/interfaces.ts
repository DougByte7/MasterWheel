export type PrizeLabel = {
  id: string
  kind: "text"
  label: string
}

export type PrizeImg = {
  id: string
  kind: "image"
  label: string
  img: string
  alt: string
}

export type RoulettePrize = PrizeLabel | PrizeImg

export interface Roulette {
  name: string
  prizes: RoulettePrize[]
}

export type CardType =
  | "Trap Card"
  | "Spell Card"
  | "Effect Monster"
  | "Flip Effect Monster"
  | "Flip Tuner Effect Monster"
  | "Gemini Monster"
  | "Normal Monster"
  | "Normal Tuner Monster"
  | "Pendulum Effect Monster"
  | "Pendulum Effect Ritual Monster"
  | "Pendulum Flip Effect Monster"
  | "Pendulum Normal Monster"
  | "Pendulum Tuner Effect Monster"
  | "Ritual Effect Monster"
  | "Ritual Monster"
  | "Spirit Monster"
  | "Toon Monster"
  | "Tuner Monster"
  | "Union Effect Monster"
  | "Fusion Monster"
  | "Link Monster"
  | "Pendulum Effect Fusion Monster"
  | "Synchro Monster"
  | "Synchro Pendulum Effect Monster"
  | "Synchro Tuner Monster"
  | "XYZ Monster"
  | "XYZ Pendulum Effect Monster"
  | "Token"

export type CardRace =
  | "Aqua"
  | "Beast"
  | "Beast-Warrior"
  | "Creator-God"
  | "Cyberse"
  | "Dinosaur"
  | "Divine-Beast"
  | "Dragon"
  | "Fairy"
  | "Fiend"
  | "Fish"
  | "Insect"
  | "Machine"
  | "Plant"
  | "Psychic"
  | "Pyro"
  | "Reptile"
  | "Rock"
  | "Sea Serpent"
  | "Spellcaster"
  | "Thunder"
  | "Warrior"
  | "Winged Beast"
  | "Wyrm"
  | "Zombie"
  // Spell Cards
  | "Field"
  | "Equip"
  | "Quick-Play"
  | "Ritual"
  // Trap Cards
  | "Normal"
  | "Continuous"
  | "Counter"

export type CardAttribute =
  | "LIGHT"
  | "DARK"
  | "EARTH"
  | "WATER"
  | "FIRE"
  | "WIND"
  | "DIVINE"
export type CardLinkMarker =
  | "Top"
  | "Top-Right"
  | "Right"
  | "Bottom-Right"
  | "Bottom"
  | "Bottom-Left"
  | "Left"
  | "Top-Left"
type CardSort = "atk" | "def" | "name" | "type" | "level"
type CardBoolean = "yes" | "no" | ""

export interface CardFilters {
  name: string
  fname: string
  type: CardType
  atk: number
  def: number
  level: number
  race: CardRace
  attribute: CardAttribute
  link: number
  linkmarker: CardLinkMarker
  scale: number
  sort: CardSort
  format: "master duel"
  staple: CardBoolean
  has_effect: boolean
  startdate: string
  enddate: string
  // @todo - archetype: "",
}

export interface CardInfoResponse {
  data?: DataEntity[] | null
}
interface DataEntity {
  id: number
  name: string
  type: string
  frameType: string
  desc: string
  atk: number
  def: number
  level: number
  race: string
  attribute: string
  card_sets?: CardSetsEntity[] | null
  card_images?: CardImagesEntity[] | null
  card_prices?: CardPricesEntity[] | null
}
interface CardSetsEntity {
  set_name: string
  set_code: string
  set_rarity: string
  set_rarity_code: string
  set_price: string
}
interface CardImagesEntity {
  id: number
  image_url: string
  image_url_small: string
  image_url_cropped: string
}
interface CardPricesEntity {
  cardmarket_price: string
  tcgplayer_price: string
  ebay_price: string
  amazon_price: string
  coolstuffinc_price: string
}
