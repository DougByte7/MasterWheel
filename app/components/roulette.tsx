import { useState, useRef } from "react"
import { Button } from "./ui/button"
import confetti from "canvas-confetti"
import clsx from "clsx"
import { sets } from "dump/sets"
import { Dialog, DialogContent, DialogFooter } from "./ui/dialog"
import Copier from "./ui/copier"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"
import { DialogTitle } from "@radix-ui/react-dialog"

const forbiddenChars = /[<>:"/\\|?*]/g

const segments = sets
  .filter((set) => set.type === "Secret Pack")
  .slice(0, 10)
  .map<PrizeImg>((set) => ({
    label: set.name,
    img:
      "/packs/" +
      set.name.replaceAll(" ", "_").replaceAll(forbiddenChars, "") +
      ".webp",
    alt: set.icon.name,
  }))

console.log(segments.length)

const colors = ["fill-[#131857]", "fill-[#1a2685]"]

async function shapeFromImage(imageData: {
  src: string
  x?: number
  y?: number
  width?: number
  height?: number
  scalar?: number
}) {
  const { src, scalar = 1 } = imageData
  const scale = 1 / scalar

  const img = new Image()
  img.src = src

  await new Promise((res) => img.addEventListener("load", res))

  const size = 10 * scalar

  const sx = imageData.x ?? 0
  const sy = imageData.y ?? 0
  const sWidth = imageData.width ?? img.naturalWidth
  const sHeight = imageData.height ?? img.naturalHeight

  const x = 0
  const y = 0
  const width = size
  const height = (size * sHeight) / sWidth

  const canvas = new OffscreenCanvas(width, height)
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, sx, sy, sWidth, sHeight, x, y, width, height)

  return {
    type: "bitmap",
    bitmap: canvas.transferToImageBitmap(),
    // copied from `shapeFromText`
    matrix: [scale, 0, 0, scale, (-width * scale) / 2, (-height * scale) / 2],
  }
}

const launchCustomConfetti = async () => {
  const shape: any = await shapeFromImage({
    src: "/card.png",
  })

  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.5 },
    shapes: [shape],
    scalar: 2.5,
  })
}

const SPIN_DURATION = 4000

type PrizeLabel = {
  label: string
}

type PrizeImg = {
  label: string
  img: string
  alt: string
}

type Prize = PrizeLabel | PrizeImg

export default function Roulette() {
  const [spinning, setSpinning] = useState(false)
  const [selected, setSelected] = useState<Prize | null>(null)
  const wheelRef = useRef<SVGSVGElement>(null)
  const rotationRef = useRef(0)
  const segmentAngle = 360 / segments.length

  const spin = () => {
    if (spinning || !wheelRef.current) return
    const spinFx = new Audio("/audio/spin.mp3")
    const confettiFx = new Audio("/audio/shuffle.mp3")
    setSpinning(true)
    spinFx.play()

    const selectedIndex = Math.floor(Math.random() * segments.length)
    const selectedAngle = selectedIndex * segmentAngle
    const baseRotations = 5 * 360
    const newRotation = baseRotations + 360 - selectedAngle

    rotationRef.current += 360 - (rotationRef.current % 360) + newRotation

    wheelRef.current.style.transition = `transform ${SPIN_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1)`
    wheelRef.current.style.transform = `rotate(${rotationRef.current}deg)`

    setTimeout(() => {
      confettiFx.play()
      setSpinning(false)
      setSelected(segments[selectedIndex]!)
      launchCustomConfetti()
    }, SPIN_DURATION)
  }

  return (
    <div className="flex flex-col items-center gap-4 p-4 text-white">
      <div className="p-4 rounded-full border-4 border-[#6151f3] shadow-[0px_0px_70px_35px_#192685,_inset_0px_0px_20px_13px_#192685]">
        <div className="relative size-128 max-w-[calc(100vw-5rem)] max-h-[calc(100vw-5rem)]">
          {/* Ponteiro */}
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-0">
            <div className="inline-block h-0 w-0 border-l-[5px] border-r-[5px] border-t-[16px] border-solid border-b-transparent border-l-transparent border-r-transparent border-t-[#9bfcff]" />
          </div>

          {/* Roleta */}
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#9bfcff] shadow-[]">
            <svg
              ref={wheelRef}
              className="w-full, h-full"
              viewBox="0 0 200 200"
            >
              {segments.map(({ label, img }, i) => {
                const segmentCenterAngle = segmentAngle / 2
                const startAngle = 270 - segmentCenterAngle + i * segmentAngle
                const endAngle = startAngle + segmentAngle
                const largeArcFlag = segmentAngle > 180 ? 1 : 0

                // Cálculo das posições usando seno/cosseno para path de pizza
                const x1 = 100 + 100 * Math.cos((Math.PI * startAngle) / 180)
                const y1 = 100 + 100 * Math.sin((Math.PI * startAngle) / 180)
                const x2 = 100 + 100 * Math.cos((Math.PI * endAngle) / 180)
                const y2 = 100 + 100 * Math.sin((Math.PI * endAngle) / 180)

                const pathData = `
                M100,100 
                L${x1},${y1} 
                A100,100 0 ${largeArcFlag},1 ${x2},${y2} 
                Z
              `

                const textAngle = startAngle + segmentCenterAngle
                const textX = 100 + 60 * Math.cos((Math.PI * textAngle) / 180)
                const textY = 100 + 60 * Math.sin((Math.PI * textAngle) / 180)

                const color = colors[i % 2]

                return (
                  <g key={i}>
                    <path
                      className={`stroke-[#6151f3] ${color}`}
                      d={pathData}
                    />
                    <text
                      x={textX}
                      y={textY}
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      fontSize={
                        segments.length > 50
                          ? 2
                          : segments.length > 25
                          ? 4
                          : label.length > 14
                          ? 6
                          : 8
                      }
                      transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                      fill="aliceblue"
                    >
                      {label.slice(0, 16)}
                      {label.length > 16 ? "..." : ""}
                    </text>
                  </g>
                )
              })}
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 size-[25%] bg-background rounded-full">
              <Button
                className={clsx(
                  "relative bg-transparent rounded-full size-full text-2xl",
                  "hover:bg-background hover:scale-110"
                )}
                onClick={spin}
                disabled={spinning}
              >
                <span className="absolute inset-0 z-[-1] rounded-full bg-gradient-to-br from-[#9bfcff] to-[#2642b9]" />
                <div className="shadow-[inset_0px_0px_15px_7px_#192685] bg-card rounded-full m-0.5 p-11">
                  <span className="text-fancy">SPIN</span>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-fit" showCloseButton={false}>
          {selected && "img" in selected && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="max-h-[70vh]">
                  <img
                    className="w-auto h-full mx-auto"
                    src={selected.img}
                    alt={selected.alt}
                    width={512}
                    height={1024}
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{selected.alt}</p>
              </TooltipContent>
            </Tooltip>
          )}
          <DialogFooter>
            <DialogTitle className="text-2xl font-sans !font-semibold flex items-center gap-3">
              {selected?.label} <Copier text={selected?.label ?? ""} />
            </DialogTitle>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
