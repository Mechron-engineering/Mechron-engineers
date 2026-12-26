import Image from "next/image";

interface MechronLogoProps {
  className?: string;
  priority?: boolean;
}

export default function MechronLogo({
  className = "h-7 md:h-8 w-auto",
  priority = false,
}: MechronLogoProps) {
  return (
    <Image
      src="/mechron-logo-trimmed.png"
      alt="Mechron Engineers"
      width={1697}
      height={285}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
