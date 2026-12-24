// Wszystkie dane eventu w jednym miejscu – zmieniasz tutaj, zmienia się cała strona.

export const SERVER_IP = "anarchia.gg";

// TODO: podmień na prawdziwe linki
export const LINKS = {
  discord: "https://discord.com/invite/anarchia",
  youtube: "#",
  tiktok: "#",
  dokumenty: "https://anarchia.gg/dokumenty",
  bezpieczenstwo: "https://anarchia.gg/dokumenty/bezpieczenstwo",
  dlaRodzicow: "https://anarchia.gg/dla-rodzicow",
  rodo: "https://anarchia.gg/rodo",
};

// Koniec zgłoszeń (czas polski)
export const CONTEST_END = "2026-12-31T23:00:00+01:00";
export const CONTEST_START_LABEL = "27 grudnia 2026";
export const CONTEST_END_LABEL = "31 grudnia 2026, 23:00";
export const RESULTS_LABEL = "1 stycznia 2027, 00:15 – live na Discordzie";

// Operatorzy partnerzy eventu (lista w formularzu zgłoszeń)
// logo: plik w public/operators/ (null = kolorowy znaczek zamiast logo)
export const OPERATORS: { id: string; name: string; color: string; logo: string | null }[] = [
  { id: "plus", name: "Plus", color: "#00b262", logo: "/operators/plus.svg" },
  { id: "t-mobile", name: "T-Mobile", color: "#e20074", logo: "/operators/t-mobile.svg" },
  { id: "play", name: "Play", color: "#5c2d91", logo: null }, // wrzuć public/operators/play.svg i wpisz tu ścieżkę
  { id: "orange", name: "Orange", color: "#ff7900", logo: "/operators/orange.svg" },
];

export type Prize = {
  place: string;
  title: string;
  items: string[];
  value: string;
  icon: "crown" | "sack" | "gift" | "firework";
  highlight?: boolean;
};

export const PRIZES: Prize[] = [
  {
    place: "1. miejsce",
    title: "Pakiet GVIP na 30 dni",
    items: ["Ranga GVIP na 30 dni", "Pełny zestaw dodatków GVIP", "Pierwszeństwo w kolejce na serwer"],
    value: "69.99 zł",
    icon: "crown",
    highlight: true,
  },
  {
    place: "2. miejsce",
    title: "Ranga GVIP na 30 dni",
    items: ["Ranga GVIP na 30 dni", "Kit GVIP co 24h", "Mnożnik dropu x3"],
    value: "59.99 zł",
    icon: "gift",
  },
  {
    place: "3. miejsce",
    title: "Ranga SVIP na 30 dni",
    items: ["Ranga SVIP na 30 dni", "Kit SVIP co 24h", "Mnożnik dropu x2"],
    value: "39.99 zł",
    icon: "firework",
  },
  {
    place: "4. – 10. miejsce",
    title: "Ranga VIP na 30 dni",
    items: ["Ranga VIP na 30 dni", "dla każdego z 7 zwycięzców"],
    value: "19.99 zł",
    icon: "sack",
  },
];

export const GVIP_PERKS: { label: string; value: string | true }[] = [
  { label: "Czas trwania", value: "30 DNI" },
  { label: "Prefix na czacie", value: "GVIP" },
  { label: "Ilość domów /sethome", value: "7" },
  { label: "Sloty na /ah", value: "10" },
  { label: "Kasa na start", value: "100$" },
  { label: "Mnożnik dropu", value: "x3" },
  { label: "Kit GVIP co 24h", value: true },
  { label: "Komenda /feed i /heal", value: true },
  { label: "Przenośny /craft i /ec", value: true },
  { label: "Kolorowy nick", value: true },
  { label: "Wejście na pełny serwer", value: true },
];
