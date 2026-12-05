import { ILLUSTRATIONS, type IllustrationKey } from '@/data/blog/presentation';
import styles from '@/app/blog/blog.module.css';
export function Illustration({ image, priority = false }: { image: IllustrationKey; priority?: boolean }) {
  return <figure className={styles.illustration}><img src={`/images/blog/${image}.webp`} alt={ILLUSTRATIONS[image]} width={1280} height={853} loading={priority ? 'eager' : 'lazy'} /><figcaption>Imagen ilustrativa generada con IA</figcaption></figure>;
}
