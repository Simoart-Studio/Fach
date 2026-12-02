import { site } from "./site";

export interface FaqItem {
  q: string;
  a: string;
}

export const generalFaq: FaqItem[] = [
  {
    q: "Na jakim terenie działa firma?",
    a: `Siedziba firmy znajduje się w Kościerzynie. Zlecenia realizuję na terenie całego Trójmiasta: ${site.areas.join(", ")}.`,
  },
  {
    q: "Jak zamówić usługę lub wycenę?",
    a: `Najszybciej telefonicznie: ${site.phoneDisplay}. Opisz krótko zakres prac i lokalizację – ustalimy, czy potrzebne są oględziny na miejscu. Możesz też wysłać SMS, oddzwonię.`,
  },
  {
    q: "Jakie usługi wykonujesz?",
    a: "Instalacje hydrauliczne (hydraulika ogólna, biały montaż, montaż systemów, w tym solarów c.w.), przyłącza gazowe do budynków oraz spawanie metodami TIG, MIG, autogenem i elektrycznie.",
  },
  {
    q: "Od kiedy działa firma?",
    a: `Firma działa od ${site.founded} roku. Prowadzi ją ${site.owner}.`,
  },
];

export const process = [
  { title: "Telefon", text: "Opisujesz, co jest do zrobienia i gdzie. Od razu wiesz, czy i kiedy mogę się tym zająć." },
  { title: "Zakres i wycena", text: "Ustalamy zakres prac i koszt – w razie potrzeby po oględzinach na miejscu." },
  { title: "Realizacja", text: "Prace wykonuję w ustalonym terminie, zgodnie z uzgodnionym zakresem." },
  { title: "Odbiór", text: "Sprawdzenie działania instalacji i przekazanie gotowej pracy." },
];

export const reasons = [
  { icon: "user", title: "Bezpośredni kontakt", text: `Rozmawiasz z wykonawcą – ${site.owner} – od pierwszego telefonu do odbioru.` },
  { icon: "layers", title: "Trzy specjalizacje", text: "Hydraulika, przyłącza gazowe i spawanie w jednym miejscu – bez szukania kolejnych fachowców." },
  { icon: "calendar", title: `Od ${site.foundedYear} roku`, text: `Działalność prowadzona nieprzerwanie od ${site.founded} roku.` },
  { icon: "pin", title: "Całe Trójmiasto", text: `${site.areas.join(", ")}. Siedziba w Kościerzynie.` },
];
