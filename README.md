# anarchia.gg – Event Sylwestrowy (Next.js)

## Uruchomienie

Wymagany Node.js 20+ (https://nodejs.org).

```
npm install
npm run dev
```

Strona: http://localhost:3000 (strona główna) i http://localhost:3000/konkurs

## Gdzie co zmieniać

- `lib/config.ts` – IP serwera, linki (Discord, YouTube, TikTok…), daty eventu, nagrody, tabela GVIP
- `components/PartyHat.tsx` – pikselowa czapka imprezowa na logo
- `components/Snow.tsx` – sylwestrowe konfetti spadające na stronie
- `components/Footer.tsx` – stopka
- `app/globals.css` – kolory i cały wygląd
- Zgłoszenia z formularza zapisują się do bazy danych (konfiguracja w `.env.local`)

## Panel administratora

http://localhost:3000/admin – lista zgłoszeń (wyszukiwanie, filtr po operatorze, eksport CSV, usuwanie).
Hasło ustawiasz w pliku `.env.local`: `ADMIN_PASSWORD=twoje-haslo` (min. 8 znaków), potem restart serwera.
Na hostingu dodaj tę samą zmienną środowiskową w ustawieniach projektu.
