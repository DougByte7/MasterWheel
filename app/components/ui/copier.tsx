import { Check, ClipboardCopy } from "lucide-react"
import { useState, useCallback } from "react"

export default function Copier({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (error) {
      alert((error as Error).message)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1000)
  }, [text])

  return (
    <button
      title="Copy to clipboard"
      className="relative shadow-2xl inline-flex items-center transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus:ring-ring focus-visible:ring-offset-2"
      onClick={copy}
    >
      <span className="absolute inset-0 z-[-1] rounded-full bg-gradient-to-br from-[#9bfcff] to-[#2642b9]" />
      <span className="bg-card rounded-full m-0.5 p-2">
        {copied ? (
          <Check color="oklch(0.87 0.27 152.06)" />
        ) : (
          <ClipboardCopy color="aliceblue" />
        )}
      </span>
    </button>
  )
}
