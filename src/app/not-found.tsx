import { Button } from "@/components/ui/Button";
import { SystemLabel } from "@/components/ui/SystemLabel";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col justify-end pb-24 pt-40">
      <SystemLabel className="mb-6 block">Error / 404</SystemLabel>
      <h1 className="display">Lost.</h1>
      <p className="mb-10 mt-8 max-w-[36ch] text-[clamp(17px,1.4vw,21px)] text-ink/80">
        This page doesn&apos;t exist, or it moved in the redesign.
      </p>
      <div>
        <Button href="/">Back home</Button>
      </div>
    </div>
  );
}
