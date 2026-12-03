import type { ImageMetadata } from "astro";
import type { ServiceSlug } from "../content/services";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/photos/*.jpg", { eager: true });

export const photo = (name: string): ImageMetadata => {
  const file = files[`/src/assets/photos/${name}.jpg`];
  if (!file) throw new Error(`Brak zdjęcia: ${name}`);
  return file.default;
};

export type Category =
  | "Łazienki"
  | "Ogrzewanie podłogowe"
  | "Kotłownie i węzły"
  | "Rozprowadzenie rur"
  | "Kanalizacja"
  | "Przyłącza gazowe"
  | "Instalacje techniczne";

export interface Photo {
  name: string;
  category: Category;
  service: ServiceSlug;
  alt: string;
}

export const photos: Photo[] = [
  { name: "lazienka-prysznic-01", category: "Łazienki", service: "instalacje-hydrauliczne", alt: "Natrysk z baterią podtynkową i deszczownicą na ścianie z ciemnego kamienia" },
  { name: "lazienka-stelaz-01", category: "Łazienki", service: "instalacje-hydrauliczne", alt: "Stelaż podtynkowy WC i podejścia wodne w bruzdach ściany łazienki" },
  { name: "lazienka-bruzdy-01", category: "Łazienki", service: "instalacje-hydrauliczne", alt: "Rury wodne poprowadzone w bruzdach ściany przed zatynkowaniem" },
  { name: "lazienka-remont-01", category: "Łazienki", service: "instalacje-hydrauliczne", alt: "Remont łazienki – nowe podejścia wodne i kanalizacyjne przy misce WC" },
  { name: "podlogowka-rozdzielacz-01", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Rozdzielacz ogrzewania podłogowego z podłączonymi obiegami" },
  { name: "podlogowka-petle-02", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Rury ogrzewania podłogowego na folii izolacyjnej" },
  { name: "podlogowka-petle-01", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Pętle ogrzewania podłogowego ułożone w pomieszczeniu" },
  { name: "podlogowka-petle-04", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Ogrzewanie podłogowe ułożone ślimakowo na płytach z folią" },
  { name: "podlogowka-petle-07", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Pętle ogrzewania podłogowego w łazience przy stelażu WC" },
  { name: "podlogowka-petle-05", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Ogrzewanie podłogowe w łazience na poddaszu" },
  { name: "podlogowka-petle-06", category: "Ogrzewanie podłogowe", service: "ogrzewanie", alt: "Rury ogrzewania podłogowego przypięte do folii z siatką" },
  { name: "kotlownia-miedz-02", category: "Kotłownie i węzły", service: "ogrzewanie", alt: "Kocioł gazowy z rozdzielaczem z rur miedzianych i zasobnikiem" },
  { name: "kotlownia-miedz-01", category: "Kotłownie i węzły", service: "ogrzewanie", alt: "Kotłownia z kotłem gazowym, zasobnikiem i instalacją z miedzi" },
  { name: "kotlownia-zasobnik-02", category: "Kotłownie i węzły", service: "instalacje-hydrauliczne", alt: "Kotłownia z zasobnikiem c.w.u. i naczyniami przeponowymi" },
  { name: "kotlownia-zasobnik-01", category: "Kotłownie i węzły", service: "instalacje-hydrauliczne", alt: "Węzeł z zasobnikiem c.w.u., naczyniem przeponowym i rozdzielaczami" },
  { name: "kotlownia-kociol-03", category: "Kotłownie i węzły", service: "ogrzewanie", alt: "Kocioł z zasobnikiem c.w.u. i izolowanymi rurami zasilania i powrotu" },
  { name: "kotlownia-kociol-02", category: "Kotłownie i węzły", service: "ogrzewanie", alt: "Montaż wiszącego kotła gazowego z naczyniem przeponowym" },
  { name: "kotlownia-manometr-01", category: "Kotłownie i węzły", service: "ogrzewanie", alt: "Manometr na instalacji z miedzi przy kotle" },
  { name: "pex-szkielet-01", category: "Rozprowadzenie rur", service: "instalacje-hydrauliczne", alt: "Rozprowadzenie rur PEX w domu o konstrukcji szkieletowej" },
  { name: "co-posadzka-01", category: "Rozprowadzenie rur", service: "ogrzewanie", alt: "Miedziane rury centralnego ogrzewania w posadzce przy grzejniku" },
  { name: "kanalizacja-piwnica-01", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Pion kanalizacyjny w piwnicy" },
  { name: "kanalizacja-piwnica-02", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Rura kanalizacyjna poprowadzona wzdłuż ściany piwnicy" },
  { name: "kanalizacja-wykop-01", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Rura kanalizacyjna ułożona w wykopie" },
  { name: "kanalizacja-wykop-02", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Kolano rury kanalizacyjnej w wykopie" },
  { name: "gaz-przylacze-01", category: "Przyłącza gazowe", service: "instalacje-gazowe", alt: "Wykop z żółtą rurą gazową przy ścianie budynku" },
  { name: "gaz-wykop-01", category: "Przyłącza gazowe", service: "instalacje-gazowe", alt: "Rura gazowa ułożona w wykopie przyłącza" },
  { name: "gaz-przylacze-02", category: "Przyłącza gazowe", service: "instalacje-gazowe", alt: "Przyłącze gazowe przy szafce gazowej" },
  { name: "gaz-manometr-01", category: "Przyłącza gazowe", service: "instalacje-gazowe", alt: "Manometr podczas próby szczelności przyłącza gazowego" },
  { name: "techniczne-maszynownia-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Maszynownia z pompą i rurociągami dużych średnic" },
  { name: "techniczne-maszynownia-04", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Rurociągi kołnierzowe i armatura w maszynowni" },
  { name: "techniczne-scienna-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Instalacja ścienna z manometrami i armaturą" },
  { name: "techniczne-modul-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Aluminiowa obudowa modułu z armaturą i rurociągami" },
  { name: "techniczne-maszynownia-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Rurociągi z kołnierzami w maszynowni" },
  { name: "techniczne-maszynownia-05", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Maszynownia z pompami widziana z pomostu" },
  { name: "techniczne-modul-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Zawory i rurociągi w konstrukcji modułu technicznego" },
  { name: "techniczne-scienna-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Instalacja z manometrami i filtrem na ścianie" },
];

export const categories: Category[] = [
  "Łazienki",
  "Ogrzewanie podłogowe",
  "Kotłownie i węzły",
  "Rozprowadzenie rur",
  "Kanalizacja",
  "Przyłącza gazowe",
  "Instalacje techniczne",
];

export const byName = (name: string) => {
  const p = photos.find((x) => x.name === name);
  if (!p) throw new Error(`Zdjęcie spoza galerii: ${name}`);
  return p;
};
