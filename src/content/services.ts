export interface ServiceItem {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  icon: "drop" | "flame" | "spark";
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
    image: "kotlownia-miedz-01",
    icon: "drop",
    title: "Instalacje hydrauliczne",
    summary: "Hydraulika ogólna, biały montaż oraz montaż systemów, w tym solarów c.w.",
    metaTitle: "Instalacje hydrauliczne Trójmiasto – hydraulik Gdańsk, Gdynia, Sopot",
    metaDescription:
      "Hydraulika ogólna, biały montaż i montaż systemów, w tym solarów c.w. Gdańsk, Gdynia, Sopot. FACH Adam Stando.",
    intro:
      "Wykonuję instalacje hydrauliczne w domach, mieszkaniach i lokalach na terenie całego Trójmiasta.",
    items: [
      {
        title: "Hydraulika ogólna",
        text: "Wykonanie, wymiana i naprawa instalacji wodnych oraz kanalizacyjnych.",
      },
      {
        title: "Biały montaż",
        text: "Montaż i podłączenie urządzeń sanitarnych: umywalek, misek WC, wanien, brodzików, baterii i armatury.",
      },
      {
        title: "Montaż systemów, w tym solarów c.w.",
        text: "Montaż systemów instalacyjnych, w tym instalacji solarnych do podgrzewania ciepłej wody użytkowej.",
      },
    ],
  },
  {
    slug: "przylacza-gazowe",
    image: "gaz-przylacze-01",
    icon: "flame",
    title: "Przyłącza gazowe",
    summary: "Wykonanie przyłączy gazowych do budynków.",
    metaTitle: "Przyłącza gazowe Trójmiasto – Gdańsk, Gdynia, Sopot",
    metaDescription:
      "Wykonanie przyłączy gazowych do budynków na terenie Trójmiasta. FACH Adam Stando, Kościerzyna.",
    intro: "Wykonuję przyłącza gazowe do budynków na terenie całego Trójmiasta.",
    items: [
      {
        title: "Przyłącza gazowe",
        text: "Zakres prac wynika z warunków przyłączenia wydanych przez operatora sieci gazowej.",
      },
    ],
  },
  {
    slug: "spawalnictwo",
    image: "techniczne-maszynownia-01",
    icon: "spark",
    title: "Spawalnictwo",
    summary: "Spawanie TIG, MIG, autogenem oraz elektryczne.",
    metaTitle: "Spawanie TIG, MIG, autogen i elektryczne – Trójmiasto",
    metaDescription:
      "Usługi spawalnicze: TIG, MIG, autogen i spawanie elektryczne. Gdańsk, Gdynia, Sopot. FACH Adam Stando.",
    intro: "Spawam czterema metodami, dobieranymi do materiału i rodzaju połączenia.",
    items: [
      {
        title: "TIG",
        text: "Spawanie elektrodą nietopliwą w osłonie gazu obojętnego. Precyzyjne, czyste spoiny, m.in. w stali nierdzewnej.",
      },
      {
        title: "MIG",
        text: "Spawanie drutem elektrodowym w osłonie gazu. Szybkie łączenie elementów i konstrukcji stalowych.",
      },
      {
        title: "Autogen",
        text: "Spawanie i cięcie płomieniem gazowym.",
      },
      {
        title: "Spawanie elektryczne",
        text: "Spawanie elektrodą otuloną, stosowane m.in. w konstrukcjach stalowych i pracach w terenie.",
      },
    ],
  },
];
