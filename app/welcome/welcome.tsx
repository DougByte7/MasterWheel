import Roulette from "~/components/roulette"

export function Welcome() {
  return (
    <main className="grid items-center justify-items-center pt-16 pb-4 gap-4">
      <h1 className="z-10 mb-4 text-8xl text-fancy">Master Wheel</h1>
      <Roulette />
    </main>
  )
}
