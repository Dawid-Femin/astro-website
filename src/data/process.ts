import type { ProcessStep } from "~/types";

export const process: ProcessStep[] = [
  {
    stage: "Etap 01",
    title: "Brief",
    body: "Zaczynamy od rozmowy o Twoim biznesie — czym się zajmujesz, do kogo chcesz dotrzeć i co ma osiągnąć strona. Im więcej wiemy na początku, tym mniej poprawek na końcu.",
    timing: "Dzień 1–2",
  },
  {
    stage: "Etap 02",
    title: "Projekt",
    body: "Przygotowujemy makiety i projekt graficzny. Widzisz jak będzie wyglądać strona zanim napiszemy pierwszą linię kodu. Zmiany na tym etapie są szybkie i bezbolesne.",
    timing: "Dzień 3–7",
  },
  {
    stage: "Etap 03",
    title: "Wdrożenie",
    body: "Kodujemy zaakceptowany projekt. Strona jest responsywna, szybka i zoptymalizowana pod SEO od pierwszego dnia. Regularnie pokazujemy postępy.",
    timing: "Dzień 8–21",
  },
  {
    stage: "Etap 04",
    title: "Start",
    body: "Uruchamiamy stronę, konfigurujemy domenę i hosting, ustawiamy Google Analytics i Search Console. Zostajemy do dyspozycji przez miesiąc po starcie.",
    timing: "Dzień 22–25",
  },
];

export const processHeading = {
  eyebrow: "Jak pracujemy",
  title: "Od briefu do gotowej strony w cztery tygodnie.",
  intro:
    "Każdy etap kończy się czymś konkretnym, co możesz zaakceptować lub skomentować. Nie zaczynamy kolejnego kroku bez Twojej zgody na poprzedni.",
};
