import path from "node:path"
import { fileURLToPath } from "node:url"
import { pipeline } from "node:stream"
import { promisify } from "node:util"
import fs from "node:fs"
import { sets } from "./sets"
import { fmtFileName } from "~/lib/utils"

const errors = [
  "Magician_of_Pendulum",
  "Re-Contract_of_Universe",
  "Starting_Deck",
  "Gem-Knights'_Resolution",
  "Being_Who_Sees_the_End_of_the_World",
  "Emergence_of_the_Monarchs",
  "Growing_Digital_Bug",
  "Roar_of_the_Gladiator_Beasts",
  "Heir_to_the_Shiranui-Style",
  "Link_Generation",
  "Synchro_of_Unity",
  "Power_of_the_Dragon",
  "Rage_of_Cipher",
  "Cybernetic_Successor",
  "Dragonmaid-To-Order",
  "Spellbook_of_Prophecy",
  "Burning_Spirits",
  "Immortal_Glory",
  "Recollection_of_the_Story",
  "Vortex_of_Magic",
  "Spiral_Spear_Strike",
  "Blackwing's_Pride",
  "One-Time_Bundle_Deal",
  "Hidden_Arts_of_Shadows",
  "Blue-Eyes_Max",
  "Sword_of_Souls",
  "Origin_of_the_Galaxy",
  "Heroes'_Union",
  "Crimson_Powerforce",
]

const streamPipeline = promisify(pipeline)

const packsDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "packs"
)

async function fetchAndSavePackImg(pack: string, isStructureDeck = false) {
  console.log(
    `Fetching image for pack: ${pack}`,
    isStructureDeck ? "Structure Deck" : "Pack"
  )
  const packImgUrl = `https://yugipedia.com/api.php?action=query&format=json&prop=imageinfo&titles=File%3A${pack}-${isStructureDeck ? "Card_Case" : "Pack"}-Master_Duel%2Epng&iiprop=url&iiurlwidth=320&smaxage=86400&maxage=86400`
  const res = await fetch(packImgUrl)
  const imgData = await res.json()

  if (imgData.query.pages["-1"]) {
    console.error(pack)
    return
  }

  const imgUrl = Object.values(imgData.query.pages)[0].imageinfo[0].url

  const res2 = await fetch(imgUrl)

  await streamPipeline(
    res2.body,
    fs.createWriteStream(path.join(packsDir, `${fmtFileName(pack)}.png`))
  )
}

sets
  .filter((set) => {
    const fileExists = fs.existsSync(
      path.join(packsDir, `${fmtFileName(set.name)}.png`)
    )

    return !errors.includes(fmtFileName(set.name)) && !fileExists
  })

  .forEach((set, i) =>
    setTimeout(
      () =>
        fetchAndSavePackImg(
          fmtFileName(set.name, true),
          set.type === "Structure Deck"
        ),
      i * 500
    )
  )
