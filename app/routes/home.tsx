import { Navbar } from "~/components/navbar"
import type { Route } from "./+types/home"

import Roulette from "~/components/home/roulette"
import { RouletteSettings } from "~/components/home/roulette-settings"
import {
  useRouletteActions,
  useRouletteActiveWheel,
} from "~/components/home/state"
import { useState } from "react"
import { Import, Share } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import { Button } from "~/components/ui/button"
import Copier from "~/components/ui/copier"
import { Input } from "~/components/ui/input"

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
      {/* <Navbar /> */}
      <h1 className="z-10 my-4 text-8xl text-fancy text-center">{name}</h1>
      <div className="relative">
        <RouletteSettings />
        <ShareDialog />
        <Roulette />
      </div>
    </main>
  )
}

function ShareDialog() {
  "use no memo"
  const { getShareURL, getImportPreview, importShareURL } = useRouletteActions()
  const [open, setOpen] = useState(false)
  const [importCode, setImportCode] = useState("")

  const preview = getImportPreview(importCode)

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v)
        setImportCode("")
      }}
    >
      <DialogTrigger asChild>
        <Button
          className="absolute top-0 right-14"
          title="Open wheel settings"
          variant="icon"
        >
          <Share color="#8ebaf3" className="text-2xl" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogTitle className="text-2xl font-sans font-semibold">
          Share your wheel with others!
        </DialogTitle>
        <DialogDescription>
          Copy the Code below to share your wheel with others.
        </DialogDescription>

        <div className="flex gap-2 items-center">
          <span className="text-xl font-sans font-semibold max-w-3xl text-ellipsis overflow-hidden">
            {getShareURL()}
          </span>
          <Copier text={getShareURL()} />
        </div>

        <div className="w-full border-t" />

        <DialogTitle className="text-2xl font-sans font-semibold">
          Import some one's wheel
        </DialogTitle>

        <Input
          placeholder="Paste the code here..."
          value={importCode}
          onChange={(e) => setImportCode(e.target.value)}
        />

        {importCode &&
          (preview === "Invalid Code" ? (
            <div className="text-destructive">Invalid Code</div>
          ) : (
            <div className="flex gap-2 items-center justify-between">
              <div>
                <div>Wheel name: {preview.name}</div>
                <div>Prizes: {preview.prizes.length}</div>
              </div>
              <Button
                className="text-lg"
                variant="outline"
                onClick={() => {
                  importShareURL(importCode)
                  setImportCode("")
                  setOpen(false)
                }}
              >
                <Import />
                Import
              </Button>
            </div>
          ))}
      </DialogContent>
    </Dialog>
  )
}
