import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/photos/*.jpg", { eager: true });

export const photo = (name: string): ImageMetadata => {
  const file = files[`/src/assets/photos/${name}.jpg`];
  if (!file) throw new Error(`Brak zdjęcia: ${name}`);
  return file.default;
};

export type Category =
  | "Ogrzewanie podłogowe"
  | "Kotłownie i węzły"
  | "Instalacje wodne"
  | "Kanalizacja"
  | "Przyłącza gazowe"
  | "Instalacje techniczne";

export interface Photo {
  name: string;
  category: Category;
  service: "instalacje-hydrauliczne" | "przylacza-gazowe" | "spawalnictwo";
  alt: string;
}

export const photos: Photo[] = [
  { name: "gaz-przylacze-01", category: "Przyłącza gazowe", service: "przylacza-gazowe", alt: "Wykop z żółtą rurą gazową przy ścianie budynku" },
  { name: "kotlownia-miedz-01", category: "Kotłownie i węzły", service: "instalacje-hydrauliczne", alt: "Kotłownia z kotłem gazowym, zasobnikiem i instalacją z miedzi" },
  { name: "podlogowka-petle-01", category: "Ogrzewanie podłogowe", service: "instalacje-hydrauliczne", alt: "Pętle ogrzewania podłogowego ułożone w pomieszczeniu" },
  { name: "techniczne-maszynownia-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Maszynownia z pompą i rurociągami dużych średnic" },
  { name: "gaz-przylacze-02", category: "Przyłącza gazowe", service: "przylacza-gazowe", alt: "Przyłącze gazowe przy szafce gazowej" },
  { name: "kotlownia-zasobnik-01", category: "Kotłownie i węzły", service: "instalacje-hydrauliczne", alt: "Węzeł z zasobnikiem c.w.u., naczyniem przeponowym i rozdzielaczami" },
  { name: "podlogowka-rozdzielacz-01", category: "Ogrzewanie podłogowe", service: "instalacje-hydrauliczne", alt: "Rozdzielacz ogrzewania podłogowego z podłączonymi obiegami" },
  { name: "pex-szkielet-01", category: "Instalacje wodne", service: "instalacje-hydrauliczne", alt: "Rozprowadzenie rur PEX w domu o konstrukcji szkieletowej" },
  { name: "kanalizacja-wykop-01", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Rura kanalizacyjna ułożona w wykopie" },
  { name: "kanalizacja-piwnica-01", category: "Kanalizacja", service: "instalacje-hydrauliczne", alt: "Pion kanalizacyjny w piwnicy" },
  { name: "podlogowka-petle-02", category: "Ogrzewanie podłogowe", service: "instalacje-hydrauliczne", alt: "Rury ogrzewania podłogowego na folii izolacyjnej" },
  { name: "techniczne-scienna-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Instalacja ścienna z manometrami i armaturą" },
  { name: "techniczne-modul-01", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Aluminiowa obudowa modułu z armaturą i rurociągami" },
  { name: "techniczne-maszynownia-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Rurociągi z kołnierzami w maszynowni" },
  { name: "techniczne-modul-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Zawory i rurociągi w konstrukcji modułu technicznego" },
  { name: "kotlownia-kociol-01", category: "Kotłownie i węzły", service: "instalacje-hydrauliczne", alt: "Kotłownia z kotłem, zasobnikiem i rozprowadzeniem instalacji" },
  { name: "podlogowka-petle-03", category: "Ogrzewanie podłogowe", service: "instalacje-hydrauliczne", alt: "Pętle ogrzewania podłogowego z rozdzielaczem przy ścianie" },
  { name: "techniczne-maszynownia-03", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Rurociągi i armatura w maszynowni" },
  { name: "techniczne-scienna-02", category: "Instalacje techniczne", service: "spawalnictwo", alt: "Instalacja z manometrami i filtrem na ścianie" },
];

export const categories: Category[] = [
  "Ogrzewanie podłogowe",
  "Kotłownie i węzły",
  "Instalacje wodne",
  "Kanalizacja",
  "Przyłącza gazowe",
  "Instalacje techniczne",
];

export const byName = (name: string) => {
  const p = photos.find((x) => x.name === name);
  if (!p) throw new Error(`Zdjęcie spoza galerii: ${name}`);
  return p;
};
