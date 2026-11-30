import Image, { type ImageProps } from "next/image";

/** next/image that skips optimisation for SVG placeholders. */
export function Media({ alt, unoptimized, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image alt={alt} {...props} unoptimized={unoptimized ?? src.endsWith(".svg")} />;
}
