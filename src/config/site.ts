import headerLogo from "~/assets/images/header-logo.webp";
import footerLogo from "~/assets/images/footer-logo.webp";
import type { SiteConfig } from "~/types";

export const siteConfig: SiteConfig = {
  name: "Netcraft Studio",

  logo: {
    header: headerLogo,
    footer: footerLogo,
  },

  author: "Dawid Femin",
  role: "Strony internetowe, sklepy, SEO",
  title: "Netcraft Studio — Strony internetowe, sklepy i SEO",
  description:
    "Netcraft Studio to agencja kreatywna tworząca strony internetowe, sklepy online i wizytówki Google. Pomagamy firmom zaistnieć w sieci i przyciągać klientów.",
  url: import.meta.env.SITE ?? "https://netcraftstudio.com",
  ogImage: "/og-default.png",
  locale: "pl",
  themeColor: "#c8f14d",

  address: {
    street: "ul. Podwiślocze 27",
    postalCode: "35-309",
    city: "Rzeszów",
    country: "PL",
  },

  contact: {
    email: "contact@netcraftstudio.com",
    phone: "+48 732 010 805",
    phoneHref: "+48732010805",
    location: "Rzeszów, Polska — działamy globalnie",
    availability: "Przyjmujemy nowe projekty",
    formEndpoint: "",
  },

  social: [],

  about:
    "Tworzymy strony internetowe, sklepy i wizytówki Google, które pracują na Twój biznes — nie tylko wyglądają dobrze, ale też są widoczne w wyszukiwarce i konwertują odwiedzających w klientów.",

  copyrightHolder: "Netcraft Studio",
};

export default siteConfig;
