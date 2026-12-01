import Image from "next/image";

// Source: public/logo.png. Heights are 30% below the previous 70px / 90px
// (now 49px / 63px). Width is sized via Tailwind `w-auto`; intrinsic ratio
// preserved. Explicit width/height satisfy next/image and prevent CLS.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Vance Medical"
      width={1024}
      height={346}
      priority
      className={`h-[49px] w-auto md:h-[63px] ${className}`}
    />
  );
}
