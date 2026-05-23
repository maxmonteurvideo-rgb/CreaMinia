import Image from "next/image";
import { thumbnails } from "@/data/thumbnails";
import styles from "./ThumbnailCarousel.module.css";

function buildLoop(items: readonly { src: string; alt: string }[]) {
  return [...items, ...items];
}

function CarouselRow({
  items,
  reverse = false,
}: {
  items: readonly { src: string; alt: string }[];
  reverse?: boolean;
}) {
  const loop = buildLoop(items);

  return (
    <div className={styles.row}>
      <div
        className={`${styles.track}${reverse ? ` ${styles.trackReverse}` : ""}`}
      >
        {loop.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className={styles.item}
            style={{ overflow: "hidden" }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={1920}
              height={1080}
              quality={80}
              loading="lazy"
              sizes="420px"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThumbnailCarousel() {
  const splitIndex = Math.ceil(thumbnails.length / 2);
  const row1 = thumbnails.slice(0, splitIndex);
  const row2 = thumbnails.slice(splitIndex);

  return (
    <div id="carousel" className={styles.wrapper}>
      <CarouselRow items={row1} />
      <CarouselRow items={row2} reverse />
    </div>
  );
}
