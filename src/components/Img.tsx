import type { ImgHTMLAttributes } from 'react';
import { asset } from '../lib/site';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string;
  width: number;
  height: number;
  /** Optional smaller variant for srcset, with its width. */
  small?: [string, number];
  priority?: boolean;
};

/** Every image has explicit dimensions (no layout shift) and lazy-loads unless it is above the fold. */
export function Img({ src, width, height, small, priority, sizes, alt = '', ...rest }: Props) {
  return (
    <img
      src={asset(src)}
      srcSet={small ? `${asset(small[0])} ${small[1]}w, ${asset(src)} ${width}w` : undefined}
      sizes={small ? sizes ?? '100vw' : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      {...rest}
    />
  );
}

/** Menu photo helper: 828x620 originals with 420w variants. */
export function MenuPhoto({ image, alt, sizes, className, priority }: { image: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  return <Img priority={priority} src={image} small={[image.replace('.webp', '-sm.webp'), 420]} width={828} height={620} sizes={sizes} alt={alt} className={className} />;
}
