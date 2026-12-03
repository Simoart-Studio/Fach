export const site = {
  name: "FACH",
  legalName: "FACH Usługi Hydrauliczne i Przyłącza Gazowe Adam Stando",
  owner: "Adam Stando",
  founded: "4 lipca 2019",
  description:
    "Instalacje hydrauliczne i sanitarne, centralne ogrzewanie, montaż kotłów, instalacje gazowe, czyszczenie kanalizacji i spawanie. Kościerzyna, Trójmiasto, województwo pomorskie.",
  phone: "+48 502 762 856",
  phoneDisplay: "502 762 856",
  address: {
    street: "ul. Juliusza Słowackiego 31",
    postalCode: "83-400",
    city: "Kościerzyna",
    region: "pomorskie",
  },
  geo: { lat: 54.1206, lon: 17.9777 },
  cities: ["Kościerzyna", "Gdańsk", "Gdynia", "Sopot"],
  areaLabel: "Kościerzyna, Trójmiasto i całe województwo pomorskie",
} as const;

export const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
)}`;
