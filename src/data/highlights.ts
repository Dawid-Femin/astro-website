import heroPortrait from "~/assets/images/hero-portrait.webp";
import avatar01 from "~/assets/images/avatar-01.webp";
import avatar02 from "~/assets/images/avatar-02.webp";
import avatar03 from "~/assets/images/avatar-03.webp";
import collabTeam from "~/assets/images/collab-team.webp";
import collabMeeting from "~/assets/images/collab-meeting.webp";
import aboutStudio from "~/assets/images/about-studio.webp";

export const hero = {
  greeting: "Cześć. Jestem",
  nameLines: ["Netcraft", "Studio"],
  intro:
    "Tworzymy strony internetowe, sklepy online i wizytówki Google dla firm, które chcą być widoczne w sieci i zdobywać klientów.",
  ctaLabel: "Porozmawiajmy",
  ctaHref: "/contact/",
  photo: {
    src: heroPortrait,
    alt: "Dawid Femin, założyciel Netcraft Studio",
  },
  aside: {
    roleLine: ["Agencja kreatywna", "Strony · Sklepy · SEO"],
    title: ["Web", "Design"],
    stack: [avatar02, avatar01, avatar03],
    stackBadge: "100%",
    kpi: "50+",
    kpiLabel: "zrealizowanych projektów",
    note: "Działamy globalnie",
  },
};

export const collaborate = {
  eyebrow: "Współpraca",
  title: "Większość projektów trafia do nas bez gotowej wizji — i o to chodzi.",
  body: "Powiedz nam czym się zajmujesz i co chcesz osiągnąć. My zaproponujemy rozwiązanie, zanim padnie jakiekolwiek pytanie o budżet. Jeśli nie będziemy właściwym wyborem, powiemy Ci wprost.",
  badge: "Działamy od 2020",
  ctaLabel: "Napisz do nas",
  ctaHref: "/contact/",
  images: [
    {
      src: collabTeam,
      alt: "Zespół omawiający projekt strony internetowej",
    },
    {
      src: collabMeeting,
      alt: "Spotkanie przy laptopie, omawianie projektu klienta",
    },
  ],
};

export const about = {
  eyebrow: "O nas",
  title: "Robimy strony, które pracują na Twój biznes.",
  body: "Netcraft Studio to agencja kreatywna z Rzeszowa. Specjalizujemy się w stronach internetowych, sklepach online i pozycjonowaniu SEO. Każdy projekt zaczynamy od zrozumienia Twojego biznesu — nie od szablonu. Zależy nam na tym, żeby strona nie tylko wyglądała dobrze, ale też przyciągała klientów i generowała zapytania.",
  points: [
    "Każda strona projektowana pod konkretny cel biznesowy.",
    "Pełna obsługa od projektu przez wdrożenie po pozycjonowanie.",
    "Stała opieka i wsparcie po oddaniu projektu.",
  ],
  image: {
    src: aboutStudio,
    alt: "Praca nad projektem w Netcraft Studio",
  },
  badge: {
    value: "50+",
    label: "Zrealizowanych projektów dla klientów z różnych branż.",
  },
  ctaLabel: "Zobacz realizacje",
  ctaHref: "/work/",
};

export const servicesHeading = {
  eyebrow: "Usługi",
  title: "Osiem sposobów na to, żeby Twoja firma zaistniała w sieci.",
  ctaLabel: "Zapytaj o wycenę",
  ctaHref: "/contact/",
};

export const workHeading = {
  eyebrow: "Realizacje",
  title: "Projekty, z których jesteśmy dumni.",
};

export const journalHeading = {
  eyebrow: "Blog",
  title: "Wiedza, którą warto mieć przed startem projektu.",
  ctaLabel: "Wszystkie artykuły",
  ctaHref: "/journal/",
};

export const cta = {
  title: "Masz projekt, który zasługuje na solidne wykonanie?",
  body: "Opisz nam co robisz, do kogo chcesz dotrzeć i jaki problem chcesz rozwiązać. To wystarczy, żebyśmy wrócili z konkretną propozycją i wyceną.",
  primaryLabel: "Napisz do nas",
};
