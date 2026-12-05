import type { IconName } from "../components/Icon.astro";

export type ServiceSlug =
  | "instalacje-hydrauliczne"
  | "ogrzewanie"
  | "instalacje-gazowe"
  | "czyszczenie-kanalizacji"
  | "spawalnictwo";

export interface ServiceItem {
  title: string;
  text: string;
}

export interface Service {
  slug: ServiceSlug;
  icon: IconName;
  title: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  image: string;
  items: ServiceItem[];
}

export const services: Service[] = [
  {
    slug: "instalacje-hydrauliczne",
    icon: "drop",
    image: "lazienka-prysznic-01",
    title: "Instalacje hydrauliczne i sanitarne",
    summary: "Hydraulika ogólna, instalacje wodne i sanitarne oraz biały montaż armatury.",
    metaTitle: "Hydraulik Gdańsk, Gdynia, Sopot – instalacje wodne i sanitarne | FACH",
    metaDescription:
      "Hydraulik w Trójmieście i Kościerzynie: instalacje wodne i kanalizacyjne, naprawy, biały montaż. Gdańsk, Gdynia, Sopot. Tel. 502 762 856.",
    intro: "Wykonuję instalacje wodne i sanitarne – od rozprowadzenia rur po montaż armatury.",
    items: [
      { title: "Hydraulika ogólna", text: "Wykonanie, wymiana i naprawa instalacji wodnych i kanalizacyjnych." },
      { title: "Systemy sanitarne", text: "Rozprowadzenie instalacji w nowych budynkach i modernizacja istniejących." },
      { title: "Biały montaż", text: "Montaż i podłączenie umywalek, misek WC, wanien, brodzików, baterii i pozostałej armatury łazienkowej." },
    ],
  },
  {
    slug: "ogrzewanie",
    icon: "heat",
    image: "kotlownia-miedz-01",
    title: "Ogrzewanie i kotły",
    summary: "Instalacje centralnego ogrzewania, montaż kotłów grzewczych i solarów c.w.u.",
    metaTitle: "Montaż kotłów i instalacje c.o. – Trójmiasto, Kościerzyna | FACH",
    metaDescription:
      "Centralne ogrzewanie, ogrzewanie podłogowe, montaż kotłów i solarów c.w.u. Gdańsk, Gdynia, Sopot, Kościerzyna. Tel. 502 762 856.",
    intro: "Wykonuję instalacje grzewcze i montuję urządzenia dobrane do budynku.",
    items: [
      { title: "Centralne ogrzewanie", text: "Wykonanie i modernizacja instalacji grzejnikowych oraz ogrzewania podłogowego z rozdzielaczami." },
      { title: "Kotły grzewcze", text: "Montaż kotłów i podłączenie ich do instalacji budynku." },
      { title: "Solary c.w.u.", text: "Montaż instalacji solarnych do podgrzewania ciepłej wody użytkowej." },
    ],
  },
  {
    slug: "instalacje-gazowe",
    icon: "flame",
    image: "gaz-przylacze-01",
    title: "Instalacje i przyłącza gazowe",
    summary: "Przyłącza gazowe do budynków oraz instalacje gazowe.",
    metaTitle: "Przyłącza i instalacje gazowe – Trójmiasto, Kościerzyna | FACH",
    metaDescription: "Przyłącza gazowe do budynków i instalacje gazowe w domach. Gdańsk, Gdynia, Sopot, Kościerzyna i pomorskie. Tel. 502 762 856.",
    intro: "Wykonuję przyłącza gazowe i instalacje gazowe w budynkach.",
    items: [
      { title: "Przyłącza gazowe", text: "Zakres prac wynika z warunków przyłączenia wydanych przez operatora sieci gazowej." },
      { title: "Instalacje gazowe", text: "Wykonanie instalacji doprowadzającej gaz do urządzeń w budynku." },
    ],
  },
  {
    slug: "czyszczenie-kanalizacji",
    icon: "pipe",
    image: "kanalizacja-wykop-01",
    title: "Czyszczenie kanalizacji",
    summary: "Udrażnianie i czyszczenie instalacji kanalizacyjnych.",
    metaTitle: "Udrażnianie i czyszczenie kanalizacji – Trójmiasto | FACH",
    metaDescription: "Udrażnianie odpływów i pionów, czyszczenie kanalizacji. Gdańsk, Gdynia, Sopot, Kościerzyna. Tel. 502 762 856.",
    intro: "Czyszczę i udrażniam instalacje kanalizacyjne.",
    items: [
      { title: "Udrażnianie odpływów", text: "Usuwanie zatorów w odpływach i pionach kanalizacyjnych." },
      { title: "Czyszczenie kanalizacji", text: "Czyszczenie przewodów kanalizacyjnych w budynku i na zewnątrz." },
    ],
  },
  {
    slug: "spawalnictwo",
    icon: "spark",
    image: "techniczne-maszynownia-01",
    title: "Spawalnictwo",
    summary: "Spawanie TIG, MIG, autogenem oraz elektryczne.",
    metaTitle: "Spawanie TIG, MIG, autogen i elektrodą – Trójmiasto | FACH",
    metaDescription: "Usługi spawalnicze: TIG, MIG, autogen i spawanie elektrodą otuloną. Gdańsk, Gdynia, Sopot, Kościerzyna. Tel. 502 762 856.",
    intro: "Spawam czterema metodami, dobieranymi do materiału i rodzaju połączenia.",
    items: [
      { title: "TIG", text: "Spawanie elektrodą nietopliwą w osłonie gazu obojętnego. Precyzyjne, czyste spoiny, m.in. w stali nierdzewnej." },
      { title: "MIG", text: "Spawanie drutem elektrodowym w osłonie gazu. Szybkie łączenie elementów i konstrukcji." },
      { title: "Autogen", text: "Spawanie i cięcie płomieniem gazowym." },
      { title: "Spawanie elektryczne", text: "Spawanie elektrodą otuloną, stosowane m.in. w konstrukcjach stalowych i pracach w terenie." },
    ],
  },
];
