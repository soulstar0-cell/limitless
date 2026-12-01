import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Flame, Search, ChevronDown, ChevronUp, ArrowRight, ThumbsUp, ThumbsDown } from "lucide-react";
import shrine from "@/assets/domain_shrine.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Malevolent Shrine — Player Hub" },
      { name: "description", content: "Answers, walkthroughs and technique breakdowns for Jujutsu: Malevolent Shrine." },
    ],
  }),
  component: Index,
});

type Item = { q: string; a?: string; rich?: boolean };

const faqs: Item[] = [
  { q: "How do I unlock Domain Expansion?", rich: true, a: "Domain Expansion unlocks after you clear the Shibuya Incident arc and reach Sorcerer Rank 4. Open your character card, tap Domain Expansion and spend Cursed Energy to enter the barrier. A domain lasts three minutes, or until you take lethal damage, and it can be extended once per week with a Domain Token. Keep at least 30% of your energy pool before you enter — the barrier drains energy continuously while you are inside it, and running dry leaves you exposed in an instant kill field." },
  { q: "What are Cursed Points and how do I use them?", a: "Cursed Points are earned from missions and events. Spend them in the Technique Tree to unlock and upgrade abilities." },
  { q: "Which sorcerer should a new player start with?", a: "Start with a balanced close-range sorcerer — forgiving cooldowns and solid defense make learning the combat system easier." },
  { q: "Why is my Cursed Energy draining so fast?", a: "Active domains, sustained techniques and some passive buffs drain energy continuously. Check your active effects on the character card." },
  { q: "Can I play on phone and PC with the same account?", a: "Yes. Link your account in Settings and your progress syncs across phone and PC." },
  { q: "How do I report a bug or contact support?", a: "Open Settings → Help in-game and send us a report from there." },
];

const guides: Item[] = [
  { q: "Beginner guide — your first 30 minutes", a: "Finish the tutorial, claim your starter sorcerer, and run the first three story missions to unlock daily rewards." },
  { q: "Cursed energy and technique combos", a: "Chain a light technique into a heavy one to refund part of the energy cost. Timing matters more than speed." },
  { q: "Shibuya Incident walkthrough, stage by stage", a: "Each stage has a recommended rank. Clear side objectives to unlock the boss gate faster." },
  { q: "Where to farm cursed points the fastest", a: "Repeatable event missions and the weekly curse hunts give the best cursed points per minute." },
];

export function Accordion({ items, initial }: { items: Item[]; initial?: number | undefined }) {
  const [open, setOpen] = useState<number | null>(initial ?? null);
  const [voted, setVoted] = useState<Record<number, string>>({});
  return (
    <div className="space-y-[10px]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`rounded-md border bg-[#13141a] ${isOpen ? "border-[#e5343f]" : "border-[#26272e]"}`}>
            <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between px-5 py-[15px] text-left">
              <span className="text-[16px] font-semibold text-white">{it.q}</span>
              {isOpen ? <ChevronUp className="h-4 w-4 text-[#e5343f]" /> : <ChevronDown className="h-4 w-4 text-[#9a9ba3]" />}
            </button>
            {isOpen && (
              <div className="px-5 pb-5 -mt-2">
                <p className="text-[14px] leading-[22px] text-[#9a9ba3]">{it.a}</p>
                {it.rich && (
                  <>
                    <img src={shrine.url} alt="Domain barrier formation" className="mt-4 h-[220px] w-full object-cover" />
                    <p className="mt-4 text-[12px] text-[#9a9ba3]">Domain barrier formation — Shrine of the Immortal Guard.</p>
                    <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#e5343f] hover:underline">Read the full Domain guide <ArrowRight className="h-3 w-3" /></a>
                  </>
                )}
                <div className="mt-6 flex items-center justify-between">
                  {voted[i] ? (
                    <span className="inline-flex items-center gap-2 rounded border border-[#2c2d34] bg-[#0f1015] px-3 py-1.5 text-[12px] font-medium text-white">
                      {voted[i] === "Yes" ? <ThumbsUp className="h-3.5 w-3.5 text-[#e5343f]" /> : <ThumbsDown className="h-3.5 w-3.5 text-[#e5343f]" />}
                      1 {voted[i] === "Yes" ? "like" : "dislike"}
                    </span>
                  ) : (
                    <>
                      <span className="text-[12px] text-[#9a9ba3]">Was this helpful?</span>
                      <div className="flex gap-2.5">
                        {["Yes", "No"].map((v) => (
                          <button key={v} onClick={() => setVoted({ ...voted, [i]: v })} className="rounded border border-[#2c2d34] px-2.5 py-1 text-[12px] text-white hover:border-[#e5343f]">{v}</button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Index() {
  const [q, setQ] = useState("");
  const f = (l: Item[]) => l.filter((x) => (x.q + (x.a ?? "")).toLowerCase().includes(q.toLowerCase()));
  const fa = f(faqs), gu = f(guides);
  return (
    <div className="min-h-screen bg-[#0c0d11] font-[Inter,sans-serif] text-white">
      <header className="border-b border-[#24252c]">
        <div className="flex h-16 items-center justify-between px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-[33px] w-[34px] items-center justify-center rounded-md bg-[#e5343f]"><Flame className="h-4 w-4" /></div>
            <span className="font-[Oswald,sans-serif] text-[18px] font-semibold tracking-[0.18em]">LIMITLESS SHOOL</span>
          </div>
          <nav className="flex items-center gap-[27px] text-[14px] text-[#b4b5bc]">
            <a href="#" className="rounded-md bg-[#e5343f] px-[18px] py-2 text-[13px] font-semibold text-white hover:bg-[#d02a35]">Play Free</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[880px] pt-[60px]">
        <p className="text-[12px] font-bold tracking-[0.2em] text-[#e5343f]">PLAYER HUB · SEASON 3</p>
        <h1 className="mt-4 font-[Oswald,sans-serif] text-[42px] font-semibold leading-[46px] tracking-[-0.01em]">Everything you need to know to survive the Shibuya Incident.</h1>
        <p className="mt-4 text-[16px] leading-[26px] text-[#9a9ba3]">Answers, walkthroughs and technique breakdowns for Jujutsu: Malevolent Shrine. Tap a question to open it — everything stays on one page so you can find what you need fast.</p>
        <div className="mt-4 flex h-[47px] w-full items-center gap-2.5 rounded-md border border-[#2c2d34] bg-[#13141a] px-4">
          <Search className="h-4 w-4 text-[#9a9ba3]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides, techniques and questions" className="flex-1 bg-transparent text-[14px] text-white placeholder:text-[#9a9ba3] outline-hidden" />
        </div>
        <Section title="Frequently asked questions" count={`${fa.length} topics`} className="mt-[70px]"><Accordion items={fa} initial={q ? undefined : 0} /></Section>
        <Section title="Guides & walkthroughs" count={`${gu.length} collections`} className="mt-[60px]"><Accordion items={gu} /></Section>
        <footer className="py-[52px] text-[12px] text-[#9a9ba3]">
          <span>© 2025 Jujutsu: Malevolent Shrine — unofficial player guide.</span>
        </footer>
      </main>
    </div>
  );
}

function Section({ title, count, className, children }: { title: string; count: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={className}>
      <div className="mb-4 flex items-center gap-4">
        <h2 className="font-[Oswald,sans-serif] text-[26px] font-medium">{title}</h2>
        <div className="h-px flex-1 bg-[#26272e]" />
        <span className="text-[12px] text-[#9a9ba3]">{count}</span>
      </div>
      {children}
    </section>
  );
}
