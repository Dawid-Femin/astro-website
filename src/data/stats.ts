import reelPoster from "~/assets/images/reel-poster.webp";
import type { Stat } from "~/types";

export const stats: Stat[] = [
  { value: 50, suffix: "+", label: "Zrealizowanych projektów" },
  { value: 98, suffix: "%", label: "Zadowolonych klientów" },
  { value: 5, suffix: "+", label: "Lat doświadczenia" },
];

export const statsHeading = {
  lead: "Dobra strona to nie koszt —",
  tail: "to inwestycja, która zwraca się każdego miesiąca.",
};

export const reel = {
  image: reelPoster,
  alt: "Praca nad projektem w Netcraft Studio",
  embedUrl: "",
  label: "Zobacz naszą prezentację",
};
