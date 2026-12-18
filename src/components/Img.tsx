import type { ImgHTMLAttributes } from 'react';
import { asset } from '../lib/site';
import { useNear } from '../hooks/useNear';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string;
  width: number;
  height: number;
  /** Optional smaller variant for srcset, with its width. */
  small?: [string, number];
  priority?: boolean;
  /** Hold the download until the image is close to the viewport (keeps bandwidth for the hero). */
  defer?: boolean;
};

/** Every image has explicit dimensions (no layout shift) and lazy-loads unless it is above the fold. */
export function Img({ src, width, height, small, priority, defer, sizes, alt = '', ...rest }: Props) {
  const [ref, near] = useNear<HTMLImageElement>();
  const show = !defer || near;
  return (
    <img
      ref={ref}
      src={show ? asset(src) : undefined}
      srcSet={show && small ? `${asset(small[0])} ${small[1]}w, ${asset(src)} ${width}w` : undefined}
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
export function MenuPhoto({ image, alt, sizes, className, priority, defer }: { image: string; alt: string; sizes: string; className?: string; priority?: boolean; defer?: boolean }) {
  return <Img priority={priority} defer={defer} src={image} small={[image.replace('.webp', '-sm.webp'), 420]} width={828} height={620} sizes={sizes} alt={alt} className={className} />;
}
