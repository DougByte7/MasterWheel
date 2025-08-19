import { BrushCleaning, ChevronsUpDown, Plus } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "~/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "~/components/ui/dialog"
import { useRouletteActions, useRouletteActiveWheel } from "./state"
import { useVirtualizer } from "@tanstack/react-virtual"
import { sets } from "dump/sets"
import { Input } from "~/components/ui/input"
import {
  fmtTxtForSearch,
  chunkArray,
  fmtFileName,
  arrayToOptions,
} from "~/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { useGetCards } from "./queries"
import { Select } from "~/components/ui/select"
import type { CardFilters, RoulettePrize } from "./interfaces"
import clsx from "clsx"
import { cardAttributes, cardLinkMarkers, cardRaces, cardTypes } from "./config"
import { Skeleton } from "../ui/skeleton"
import { useDebouncedValue } from "~/hooks/use-debounced-value"
import { Textarea } from "../ui/textarea"

export function PrizeSelector() {
  const [open, setOpen] = useState(false)

  return (
    <div className="[&>[data-radix-popper-content-wrapper]]:z-50! w-full">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            className="justify-between hover:scale-100 cursor-pointer w-full"
            variant="outline"
          >
            Select a prize too add it to your wheel...
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:w-[600px] lg:w-[950px] !max-w-none p-0">
          <PrizeOptions />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PrizeOptions() {
  const [search, setSearch] = useState("")
  const { addPrize, addMultiplePrizes, deletePrize } = useRouletteActions()
  const wheel = useRouletteActiveWheel()
  const labelCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of wheel.prizes) {
      map.set(p.label, (map.get(p.label) ?? 0) + 1)
    }
    return map
  }, [wheel.prizes])

  const [types] = useState(() =>
    Array.from(new Set(sets.map((set) => set.type))).sort((a, b) => {
      if (a === "Secret Pack") return -1
      return a.localeCompare(b)
    })
  )
  const [tab, setTab] = useState("Text")

  const filteredSets = sets
    .filter((set) =>
      fmtTxtForSearch(set.name).includes(fmtTxtForSearch(search))
    )
    .filter((set) => set.type === tab)
  const normalizedSets: RoulettePrize[][] = chunkArray(
    filteredSets
      .map((set) => ({
        id: crypto.randomUUID(),
        kind: "image" as const,
        label: set.name,
        alt: set.icon.name,
        img: `packs/${fmtFileName(set.name)}.webp`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label)),
    5
  )

  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: normalizedSets.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 184,
    overscan: 5,
  })

  return (
    <>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="m-4 mb-0">
          <TabsTrigger value={"Text"}>Text</TabsTrigger>
          {types.map((type) => (
            <TabsTrigger key={type} value={type}>
              {type}
            </TabsTrigger>
          ))}
          <TabsTrigger value={"Card"}>Card</TabsTrigger>
        </TabsList>

        <TabsContent value="Text">
          <TextTab />
        </TabsContent>

        {!["Card", "Text"].includes(tab) && (
          <>
            <div className="p-4 pb-0 flex gap-2 items-center flex-wrap">
              <Input
                className="w-full mr-8"
                placeholder="Search sets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <Button
                disabled={normalizedSets.length === 0}
                variant="outline"
                onClick={() =>
                  addMultiplePrizes(normalizedSets.flat().toReversed())
                }
              >
                <Plus />
                Select All - [{filteredSets.length.toLocaleString()}]
              </Button>
            </div>

            <div
              ref={parentRef}
              style={{
                padding: "16px",
                height: "calc(100vh - 228px)",
                overflow: "auto",
                position: "relative",
              }}
            >
              <div
                style={{
                  height: `${rowVirtualizer.getTotalSize()}px`,
                  width: "100%",
                  position: "relative",
                }}
              >
                {filteredSets.length === 0 && (
                  <div className="p-6 text-sm text-muted-foreground">
                    No results found.
                  </div>
                )}
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const set = normalizedSets[virtualRow.index]
                  return (
                    <div
                      key={virtualRow.index}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                    >
                      <div className="grid grid-cols-5 gap-4 p-2">
                        {set.map((item) => (
                          <SetItem
                            key={virtualRow.index + "-" + item.label}
                            set={item}
                            count={labelCounts.get(item.label)}
                            onSelect={() => addPrize(item)}
                            onDelete={() => deletePrize(item.label)}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        <TabsContent value="Card">
          <CardTab />
        </TabsContent>
      </Tabs>
    </>
  )
}

const initialFilters: Partial<CardFilters> = {
  name: "",
  fname: "" as any,
  type: "" as any,
  atk: "" as any,
  def: "" as any,
  level: "" as any,
  race: "" as any,
  attribute: "" as any,
  link: "" as any,
  linkmarker: "" as any,
  scale: "" as any,
  format: "master duel",
  staple: "",
  has_effect: "" as any,
  // startdate: undefined,
  // enddate: undefined,
  //sort: undefined,
  //archetype: undefined,
}

function CardTab() {
  const [filters, setFilters] = useState<Partial<CardFilters>>(initialFilters)
  const [debouncedFilters] = useDebouncedValue(filters, 250)
  const { data, isLoading } = useGetCards(debouncedFilters)
  const { addPrize, addMultiplePrizes, deletePrize } = useRouletteActions()
  const wheel = useRouletteActiveWheel()

  const labelCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of wheel.prizes) {
      map.set(p.label, (map.get(p.label) ?? 0) + 1)
    }
    return map
  }, [wheel.prizes])

  const cards =
    data?.data?.map((card) => ({
      id: crypto.randomUUID(),
      kind: "image" as const,
      label: card.name,
      img: card.card_images?.[0]?.image_url_cropped || "/card.png",
      alt: card.name,
    })) ?? []

  const normalizedCards = chunkArray(cards, 5)

  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: normalizedCards.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 184,
    overscan: 5,
  })

  const clearFilters = () => setFilters(initialFilters)

  return (
    <>
      <Filters
        filters={filters}
        cardAmount={cards.length}
        setFilters={setFilters}
        clearFilters={clearFilters}
        selectAll={() => addMultiplePrizes(cards.toReversed())}
      />

      {isLoading ? (
        <div className="grid grid-cols-5 gap-4 p-2">
          {Array.from({ length: 15 }).map((_, i) => (
            <Skeleton key={i} className="size-42" />
          ))}
        </div>
      ) : (
        <div
          ref={parentRef}
          style={{
            padding: "16px",
            height: "calc(100vh - 228px)",
            overflow: "auto",
            position: "relative",
          }}
        >
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {cards.length === 0 && (
              <div className="p-6 text-sm text-muted-foreground">
                No results found.
              </div>
            )}
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const set = normalizedCards[virtualRow.index]
              return (
                <div
                  key={virtualRow.index}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <div className="grid grid-cols-5 gap-4 p-2">
                    {set.map((item) => (
                      <SetItem
                        key={item.id}
                        isCard
                        set={item}
                        count={labelCounts.get(item.label)}
                        onSelect={() => addPrize(item)}
                        onDelete={() => deletePrize(item.label)}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

function TextTab() {
  const wheel = useRouletteActiveWheel()
  const { setTextPrizes } = useRouletteActions()
  const [value, setValue] = useState(() =>
    wheel.prizes
      .filter((p) => p.kind === "text")
      .map((p) => p.label)
      .join("\n")
  )
  const [debouncedValue] = useDebouncedValue(value, 250)

  useEffect(() => {
    setTextPrizes(debouncedValue.split("\n").filter(Boolean))
  }, [debouncedValue])

  return (
    <Textarea
      className="m-4 h-128"
      placeholder="Type your prizes here, one per line..."
      value={value}
      onChange={(e) => {
        setValue(e.target.value)
      }}
    />
  )
}
interface FiltersProps {
  filters: Partial<CardFilters>
  cardAmount: number
  selectAll: VoidFunction
  setFilters: React.Dispatch<React.SetStateAction<Partial<CardFilters>>>
  clearFilters: VoidFunction
}
function Filters({
  filters,
  cardAmount,
  selectAll,
  clearFilters,
  setFilters,
}: FiltersProps) {
  return (
    <div className="p-4 pb-0 flex gap-2 flex-wrap">
      <Input
        className="w-96"
        placeholder="Name"
        value={filters.fname}
        onChange={(e) => setFilters((f) => ({ ...f, fname: e.target.value }))}
      />

      <Select
        clearable
        className="w-64"
        placeholder="Card Type"
        value={filters.type}
        options={arrayToOptions(cardTypes)}
        onSelect={(value) => setFilters((f) => ({ ...f, type: value as any }))}
      />

      <Input
        className="w-20"
        type="number"
        min={-1}
        placeholder="ATK"
        value={filters.atk}
        onChange={(e) =>
          setFilters((f) => ({ ...f, atk: e.target.value as any }))
        }
      />
      <Input
        className="w-20"
        type="number"
        min={-1}
        placeholder="DEF"
        value={filters.def}
        onChange={(e) =>
          setFilters((f) => ({ ...f, def: e.target.value as any }))
        }
      />
      <Input
        className="w-20"
        type="number"
        min={0}
        max={13}
        placeholder="Level"
        value={filters.level}
        onChange={(e) =>
          setFilters((f) => ({ ...f, level: e.target.value as any }))
        }
      />
      <Select
        clearable
        className="w-28"
        placeholder="Type"
        value={filters.race}
        options={arrayToOptions(cardRaces)}
        onSelect={(value) => setFilters((f) => ({ ...f, race: value as any }))}
      />
      <Select
        clearable
        className="w-28"
        placeholder="Attribute"
        value={filters.attribute}
        options={arrayToOptions(cardAttributes)}
        onSelect={(value) =>
          setFilters((f) => ({ ...f, attribute: value as any }))
        }
      />
      <Input
        className="w-20"
        type="number"
        min={0}
        max={8}
        placeholder="Link"
        value={filters.link}
        onChange={(e) =>
          setFilters((f) => ({ ...f, link: e.target.value as any }))
        }
      />
      <Select
        clearable
        className="w-36"
        placeholder="Link Marker"
        value={filters.linkmarker}
        options={arrayToOptions(cardLinkMarkers)}
        onSelect={(value) =>
          setFilters((f) => ({ ...f, linkmarker: value as any }))
        }
      />
      <Input
        className="w-20"
        type="number"
        min={0}
        max={13}
        placeholder="Scale"
        value={filters.scale}
        onChange={(e) =>
          setFilters((f) => ({ ...f, scale: e.target.value as any }))
        }
      />

      <Select
        clearable
        className="w-28"
        placeholder="Staple"
        options={[
          { label: "No", value: "no" },
          { label: "Yes", value: "yes" },
        ]}
        value={filters.staple as any}
        onSelect={(value) =>
          setFilters((f) => ({ ...f, staple: value as any }))
        }
      />
      <Select
        clearable
        className="w-32"
        placeholder="Has Effect"
        options={[
          { label: "Yes", value: "true" },
          { label: "No", value: "false" },
        ]}
        value={filters.has_effect as any}
        onSelect={(value) =>
          setFilters((f) => ({ ...f, has_effect: value as any }))
        }
      />
      <Button
        disabled={Object.values(filters).every(
          (f) => f === "" || f === "master duel"
        )}
        variant="outline"
        onClick={clearFilters}
      >
        <BrushCleaning />
        Clear filters
      </Button>
      <Button disabled={cardAmount === 0} variant="outline" onClick={selectAll}>
        <Plus />
        Select All - [{cardAmount.toLocaleString()}]
      </Button>
    </div>
  )
}

interface SetItemProps {
  isCard?: boolean
  set: RoulettePrize
  count?: number
  onSelect: VoidFunction
  onDelete: VoidFunction
}
function SetItem({ isCard, set, count, onSelect, onDelete }: SetItemProps) {
  return (
    <Button
      variant="outline"
      className="size-42"
      onClick={onSelect}
      onContextMenu={(e) => {
        e.preventDefault()
        e.stopPropagation()
        if (!count) return

        onDelete()
      }}
    >
      {set.kind === "image" && (
        <picture className="absolute overflow-hidden size-41 rounded-lg">
          <img
            src={set.img}
            className={clsx(
              "w-42 aspect-auto absolute right-1/2 translate-x-1/2 top-1/2",
              isCard ? "-translate-y-1/2" : "-translate-y-2/5"
            )}
            onError={(e) => {
              e.currentTarget.src = "/card.png"
            }}
          />
        </picture>
      )}
      <span
        className={clsx(
          "absolute left-0 right-0 z-10 text-shadow-accent bg-black/75 w-full text-balance p-1",
          set.label.length > 30 ? "text-xl" : "text-3xl"
        )}
      >
        {!!count && <span className="text-destructive">x{count}</span>}{" "}
        {set.label}
      </span>
    </Button>
  )
}
