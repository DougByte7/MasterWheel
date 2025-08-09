import { Navbar } from "~/components/navbar"
import type { Route } from "./+types/home"

import Roulette from "~/components/home/roulette"
import { RouletteSettings } from "~/components/home/roulette-settings"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Master Wheel" },
    {
      name: "description",
      content:
        "Spin the wheel, explore challenge results, and browse each participant's cards!",
    },
  ]
}

export default function Home() {
  return (
    <main className="grid items-center justify-items-center pt-2 pb-4 gap-4">
      <Navbar />
      <h1 className="z-10 my-4 text-8xl text-fancy text-center">
        Master Wheel
      </h1>
      <div className="relative">
        <RouletteSettings />
        <Roulette />
      </div>
    </main>
  )
}
