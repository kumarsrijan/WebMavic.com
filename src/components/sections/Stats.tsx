import { stats } from "@/content/site";
import { CountUp } from "@/components/motion/CountUp";

export function Stats() {
  return (
    <section aria-label="WebMavic in numbers" className="container-x py-[clamp(72px,9vw,140px)]">
      <ul className="grid-12 gap-y-12">
        {stats.map((s) => (
          <li key={s.label} className="col-span-6 border-t border-line pt-6 lg:col-span-3">
            <CountUp value={s.value} suffix={s.suffix} className="display block text-[clamp(64px,8vw,140px)]" />
            <p className="mt-4 text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
