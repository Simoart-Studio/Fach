# FACH – strona usługowa

Astro, statyczna. Node ≥ 22.12.

    npm install
    npm run dev        # http://localhost:4321
    npm run build

## Gdzie co zmieniać
- Dane firmy, telefon, adres, obszar: `src/content/site.ts`
- Usługi i ich opisy: `src/content/services.ts` (podstrony generują się same)
- Opis firmy, atuty i etapy współpracy: `src/content/home.ts`
- Nawigacja: `src/content/navigation.ts`
- Ikony: `src/components/Icon.astro` (ikony usług w `src/content/services.ts`)
- Zdjęcia: `src/assets/photos/` (nazwa = grupa-opis-numer). Które są użyte i z jakim opisem: `src/lib/photos.ts`
- Indeksowanie: domyślnie wyłączone; na produkcji ustaw `PUBLIC_NOINDEX=false` i `PUBLIC_SITE_URL`
- Nagłówki bezpieczeństwa: `vercel.json`. Po zmianie skryptu `is:inline` zaktualizuj jego skrót `sha256` w `Content-Security-Policy`
