import himachalImg from '@/images/destinations/himachal.webp';
import spitiImg from '@/images/destinations/spiti.webp';
import lehLadakhImg from '@/images/destinations/leh-ladakh.webp';
import kashmirImg from '@/images/destinations/kashmir.webp';
import uttarakhandImg from '@/images/destinations/uttarakhand.webp';
import rajasthanImg from '@/images/destinations/rajasthan.webp';
import keralaImg from '@/images/destinations/kerala.webp';
import goaImg from '@/images/destinations/goa.webp';
import heroFallback from '@/images/hero/hero1.webp';

const DESTINATION_IMAGE_MAP: Record<string, string> = {
  himachal: himachalImg.src,
  spiti: spitiImg.src,
  'leh-ladakh': lehLadakhImg.src,
  kashmir: kashmirImg.src,
  uttarakhand: uttarakhandImg.src,
  rajasthan: rajasthanImg.src,
  kerala: keralaImg.src,
  goa: goaImg.src,
};

export function getDestinationImage(slug: string): string {
  return DESTINATION_IMAGE_MAP[slug] ?? heroFallback.src;
}
