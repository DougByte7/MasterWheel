import type { Route } from "./+types/home"
import { Welcome } from "../welcome/welcome"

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
  return <Welcome />
}
