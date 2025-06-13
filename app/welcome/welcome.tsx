import Roulette from "~/components/roulette"

export function Welcome() {
  return (
    <main className="grid items-center justify-items-center pt-16 pb-4 gap-4">
      <h1
        style={{
          WebkitTextStroke: "1px #bff1ff",
        }}
        className="z-10 mb-4 text-8xl uppercase font-bold text-transparent bg-clip-text bg-[linear-gradient(0deg,#8ebaf3,#bff1ff)]"
      >
        Master Wheel
      </h1>
      <Roulette />
    </main>
  )
}
