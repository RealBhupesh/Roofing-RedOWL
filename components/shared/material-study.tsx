import Image from "next/image";
import { materials, type MaterialId } from "@/content/materials";

export function MaterialStudy({ id, sizes }: { id: MaterialId; sizes: string }) {
  const { image } = materials[id];
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} quality={72} className="h-auto w-full" />;
}
