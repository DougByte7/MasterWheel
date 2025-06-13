import { useState, useRef } from "react"
import { Button } from "./ui/button"
import confetti from "canvas-confetti"

const segments = [
  "Dragão Branco",
  "Mago Negro",
  "Exodia",
  "Kuriboh",
  "Slifer",
  "Obelisco",
  "Ra",
  "Cavaleiro da Rainha",
  "Guardião Celta",
  "Caveira",
  "Deusa do Submundo do Mundo Fechado",
]

const colors = ["fill-[#131857]", "fill-[#1a2685]"]

export default function Roulette() {
  const [spinning, setSpinning] = useState(false)
  const [selected, setSelected] = useState("")
  const wheelRef = useRef<SVGSVGElement>(null)
  const rotationRef = useRef(0)
  const segmentAngle = 360 / segments.length

  const spin = () => {
    if (spinning || !wheelRef.current) return

    setSpinning(true)

    const selectedIndex = Math.floor(Math.random() * segments.length)
    const selectedAngle = selectedIndex * segmentAngle
    const baseRotations = 5 * 360
    const newRotation = baseRotations + 360 - selectedAngle

    rotationRef.current += 360 - (rotationRef.current % 360) + newRotation

    wheelRef.current.style.transition =
      "transform 5s cubic-bezier(0.33, 1, 0.68, 1)"
    wheelRef.current.style.transform = `rotate(${rotationRef.current}deg)`

    setTimeout(() => {
      setSpinning(false)
      setSelected(segments[selectedIndex]!)
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.8 },
      })
    }, 5000)
  }

  return (
    <div className="flex flex-col items-center gap-4 p-4 text-white">
      <div className="p-4 rounded-full border-4 border-[#6151f3] shadow-[0px_0px_70px_35px_#192685,_inset_0px_0px_20px_13px_#192685]">
        <div className="relative h-96 w-96">
          {/* Ponteiro */}
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1">
            <div className="inline-block h-0 w-0 border-l-[5px] border-r-[5px] border-t-[13px] border-solid border-b-transparent border-l-transparent border-r-transparent border-t-[#65d1cc]" />
          </div>

          {/* Roleta */}

          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#9bfcff] shadow-[]">
            <svg
              ref={wheelRef}
              className="w-full, h-full"
              viewBox="0 0 200 200"
            >
              {segments.map((label, i) => {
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
                      fontSize={label.length > 14 ? "6" : "8"}
                      transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                      fill="aliceblue"
                    >
                      {label.slice(0, 16)}
                      {label.length > 16 ? "..." : ""}
                    </text>
                  </g>
                )
              })}
              <circle
                className="fill-background stroke-[#6151f3]"
                cx="100"
                cy="100"
                r="25"
              />
            </svg>
          </div>
        </div>
      </div>

      <Button onClick={spin} disabled={spinning}>
        Girar
      </Button>

      {selected && (
        <p className="mt-2 text-lg font-semibold">Resultado: {selected}</p>
      )}
    </div>
  )
}
