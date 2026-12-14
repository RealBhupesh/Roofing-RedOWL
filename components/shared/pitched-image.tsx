import Image from "next/image";
import type { Picture } from "@/content/types";

/** A full-width picture whose top edge follows the roof pitch. */
export function PitchedImage({ image, position = "50% 50%", ratio = "aspect-4/3 lg:aspect-[2/1]" }: { image: Picture; position?: string; ratio?: string }) {
  return (
    <div className="pitched">
      <div className={`frame ${ratio}`}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="100vw" quality={60} preload style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
