import type { Picture } from "@/src/types.ts";
import styles from "./Shot.module.css";

export default function Shot({ alt, h, src, w }: Picture) {
  return (
    <div class={styles.shot}>
      <img
        alt={alt}
        class={styles.image}
        decoding="async"
        height={h}
        loading="lazy"
        src={src}
        width={w}
      />
    </div>
  );
}
