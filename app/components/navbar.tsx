import { LoaderPinwheel } from "lucide-react"

export function Navbar() {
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
