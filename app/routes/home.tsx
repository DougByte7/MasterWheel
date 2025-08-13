import { Navbar } from "~/components/navbar"
import type { Route } from "./+types/home"

import Roulette from "~/components/home/roulette"
import { RouletteSettings } from "~/components/home/roulette-settings"
import { useRouletteActiveWheel } from "~/components/home/state"
import { Skeleton } from "~/components/ui/skeleton"
import { useEffect, useState } from "react"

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
  const { name } = useRouletteActiveWheel()

  return (
    <main className="grid items-center justify-items-center pt-2 pb-4 gap-4">
      <Navbar />
      <h1 className="z-10 my-4 text-8xl text-fancy text-center">{name}</h1>
      <div className="relative">
        <RouletteSettings />
        <Roulette />
      </div>
    </main>
  )
}

interface FakeLoadingProps {
  children?: React.ReactNode
}
function FakeLoading({ children }: FakeLoadingProps) {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  if (!loading) {
    return <>{children}</>
  }

  return (
    <div>
      <Skeleton className="h-18 w-112 mt-6 mb-17 mx-auto" />
      <Skeleton className="size-140 rounded-full" />
    </div>
  )
}
