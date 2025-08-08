import { sets } from "dump/sets"
import { Bolt, LoaderPinwheel, Trash, Trash2 } from "lucide-react"
import Roulette from "~/components/roulette"
import { Button } from "~/components/ui/button"
import { Combobox } from "~/components/ui/combobox"
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  Drawer,
  DrawerTrigger,
} from "~/components/ui/drawer"
import { Input } from "~/components/ui/input"

export function Welcome() {
  return (
    <main className="grid items-center justify-items-center pt-2 pb-4 gap-4">
      <Menu />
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

function Menu() {
  return (
    <header className="sticky flex gap-2 text-xl z-50">
      <button className="relative shadow-2xl inline-flex items-center transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus:ring-ring focus-visible:ring-offset-2">
        <span className="absolute inset-0 z-[-1] rounded-lg bg-gradient-to-br from-[#9bfcff] to-[#2642b9]" />
        <span className="bg-card flex w-full gap-2 rounded-lg  m-0.5 p-2">
          <LoaderPinwheel color="#8ebaf3" />{" "}
          <span className="text-fancy">Wheels</span>
        </span>
      </button>
    </header>
  )
}

function RouletteSettings() {
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button className="absolute top-4 right-4" title="Open wheel settings">
          <Bolt color="#8ebaf3" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="grid gap-4">
          <DrawerHeader>
            <DrawerTitle className="font-sans">Settings</DrawerTitle>
            <DrawerDescription>
              Use this panel to rename your wheel, edit its values, and browse
              all your wheels.
            </DrawerDescription>
          </DrawerHeader>

          <div className="grid gap-6 px-4">
            <Input
              label="Name"
              placeholder="Master Wheel"
              description="If no name is provided, the default wheel will be overwritten"
            />

            <Combobox
              label="Wheel value"
              placeholder="Wonky Quartet"
              options={sets.map((set) => ({
                value: set.name,
                label: (
                  <span>
                    {set.name} -{" "}
                    <span className="text-muted-foreground">{set.type}</span>
                  </span>
                ),
              }))}
            />

            <div className="overflow-y-auto h-[52vh] pr-2">
              <ul>
                {sets
                  .filter((set) => set.type === "Secret Pack")
                  .filter((set) => set.name.length > 30)
                  .map((set, i) => (
                    <li key={i}>
                      <div className="my-3 text-lg flex gap-2 items-center justify-between">
                        {set.name}
                        <Button variant="destructive" title="Delete">
                          <Trash2 className="text-destructive" />
                        </Button>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <DrawerFooter>
            <Button className="w-1/2 mx-auto" variant="outline">
              Save
            </Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
