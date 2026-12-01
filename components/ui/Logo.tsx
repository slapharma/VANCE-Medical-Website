import Image from "next/image";

// Source: public/logo.png. Heights are 30% below the original 70px / 90px,
// then a further 10% (now 44px / 57px). Width is sized via Tailwind `w-auto`; intrinsic ratio
// preserved. Explicit width/height satisfy next/image and prevent CLS.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Vance Medical"
      width={1024}
      height={346}
      priority
      className={`h-[44px] w-auto md:h-[57px] ${className}`}
    />
  );
}
