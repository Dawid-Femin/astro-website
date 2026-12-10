import avatar01 from "~/assets/images/avatar-01.webp";
import avatar02 from "~/assets/images/avatar-02.webp";
import avatar03 from "~/assets/images/avatar-03.webp";
import type { Testimonial } from "~/types";

export const testimonials: Testimonial[] = [
  {
    quote:
      "Strona powstała szybciej niż się spodziewałem i od razu zaczęła przynosić zapytania. W ciągu miesiąca od uruchomienia dostałem trzy nowe zlecenia z Google.",
    name: "Marek Kowalski",
    role: "Właściciel, Zakład Stolarski Kowalski",
    avatar: avatar02,
    avatarAlt: "Portret Marka Kowalskiego",
    rating: 5,
  },
  {
    quote:
      "Sklep działa świetnie, klienci często mówią że zamawianie jest u nas proste i przyjemne. Netcraft ogarnął też integrację z płatnościami i wysyłką — nie musiałem się o nic martwić.",
    name: "Anna Wiśniewska",
    role: "Założycielka, Pracownia Ceramiki Wiśniewska",
    avatar: avatar01,
    avatarAlt: "Portret Anny Wiśniewskiej",
    rating: 5,
  },
  {
    quote:
      "Polecałem Netcraft Studio już trzem znajomym. Konkretna komunikacja, dotrzymane terminy i strona która wygląda dokładnie tak jak chciałem.",
    name: "Piotr Nowak",
    role: "CEO, Nowak Consulting",
    avatar: avatar03,
    avatarAlt: "Portret Piotra Nowaka",
    rating: 5,
  },
];

export const testimonialsHeading = {
  eyebrow: "Opinie klientów",
  title: "Co mówią firmy, z którymi pracowaliśmy.",
};
