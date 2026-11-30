import type { Metadata } from "next";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Solutions } from "@/components/sections/Solutions";
import { IndexList } from "@/components/sections/solution-variants/IndexList";
import { Bento } from "@/components/sections/solution-variants/Bento";
import { HorizontalScroll } from "@/components/sections/solution-variants/HorizontalScroll";

// Throwaway comparison page — delete once a variant is chosen.
export const metadata: Metadata = {
  title: "Solution card options",
  robots: { index: false, follow: false },
};

const VARIANTS = [
  { id: "A", name: "Stacked cards", note: "Current. Cards stack over each other as you scroll; the whole card is clickable." },
  { id: "B", name: "Index list", note: "Huge rows. Hover: green wipe from the left, arrow turns, preview image follows the cursor." },
  { id: "C", name: "Bento grid", note: "Mosaic with Working with AI as the big tile. Hover: lift, image zoom, green underline, tagline slides up." },
  { id: "D", name: "Horizontal scroll", note: "Section pins; cards travel sideways as you scroll down and tilt past the centre. Swipe on phones." },
] as const;

function Label({ id, name, note }: { id: string; name: string; note: string }) {
  return (
    <div className="container-x mb-12 border-t border-ink pt-6">
      <SystemLabel className="text-ink">Option {id}</SystemLabel>
      <h2 className="mt-3 text-[clamp(36px,4vw,64px)] font-medium tracking-[-0.04em]">{name}.</h2>
      <p className="mt-2 max-w-[60ch] text-ink/70">{note}</p>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <div className="pb-24 pt-36">
      <div className="container-x mb-20">
        <h1 className="display-sm">Pick a card style.</h1>
        <p className="mt-4 max-w-[52ch] text-ink/70">Four ways into the five solution pages. Every card opens its solution page.</p>
      </div>
      <section data-variant="A" className="mb-32">
        <Label {...VARIANTS[0]} />
        <Solutions showHeading={false} />
      </section>
      <section data-variant="B" className="mb-32">
        <Label {...VARIANTS[1]} />
        <IndexList />
      </section>
      <section data-variant="C" className="mb-32">
        <Label {...VARIANTS[2]} />
        <Bento />
      </section>
      <section data-variant="D">
        <Label {...VARIANTS[3]} />
        <HorizontalScroll />
      </section>
    </div>
  );
}
