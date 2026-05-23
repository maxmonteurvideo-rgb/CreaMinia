function thumbnailPath(filename: string) {
  return `/images/thumbnails/${encodeURIComponent(filename)}`;
}

function thumbnailAlt(filename: string) {
  return filename.replace(/\.(jpe?g|png)$/i, "");
}

export const thumbnails = [
  {
    src: thumbnailPath("Minia Paris Lille.png"),
    alt: thumbnailAlt("Minia Paris Lille.png"),
  },
  {
    src: thumbnailPath("DEFI 500REELS jours v5.jpg"),
    alt: thumbnailAlt("DEFI 500REELS jours v5.jpg"),
  },
  {
    src: thumbnailPath("désenchantement 3.3.png"),
    alt: thumbnailAlt("désenchantement 3.3.png"),
  },
  {
    src: thumbnailPath("Enquête Minia.jpeg"),
    alt: thumbnailAlt("Enquête Minia.jpeg"),
  },
  {
    src: thumbnailPath("le cauchemar ecolo 2.jpg"),
    alt: thumbnailAlt("le cauchemar ecolo 2.jpg"),
  },
  {
    src: thumbnailPath("minia medhi.jpg"),
    alt: thumbnailAlt("minia medhi.jpg"),
  },
  {
    src: thumbnailPath("Minia podcast.jpeg"),
    alt: thumbnailAlt("Minia podcast.jpeg"),
  },
  {
    src: thumbnailPath("Mitochondrie 2.jpg"),
    alt: thumbnailAlt("Mitochondrie 2.jpg"),
  },
  {
    src: thumbnailPath("MUSTANG SHELBY GT500.png"),
    alt: thumbnailAlt("MUSTANG SHELBY GT500.png"),
  },
  {
    src: thumbnailPath("Pokemon.jpg"),
    alt: thumbnailAlt("Pokemon.jpg"),
  },
  {
    src: thumbnailPath("Stéroides à 14ans.jpg"),
    alt: thumbnailAlt("Stéroides à 14ans.jpg"),
  },
  {
    src: thumbnailPath("Tk livreur.png"),
    alt: thumbnailAlt("Tk livreur.png"),
  },
  {
    src: thumbnailPath("Valek.jpg"),
    alt: thumbnailAlt("Valek.jpg"),
  },
  {
    src: thumbnailPath("WhatsApp Image 2026-03-15 at 09.01.36.jpeg"),
    alt: thumbnailAlt("WhatsApp Image 2026-03-15 at 09.01.36.jpeg"),
  },
  {
    src: thumbnailPath("WhatsApp Image 2026-05-07 at 10.50.28.jpeg"),
    alt: thumbnailAlt("WhatsApp Image 2026-05-07 at 10.50.28.jpeg"),
  },
  {
    src: thumbnailPath("Infame minia.png"),
    alt: thumbnailAlt("Infame minia.png"),
  },
] as const;
