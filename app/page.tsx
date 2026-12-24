import Link from "next/link";
import Image from "next/image";
import PixelArt from "@/components/PixelArt";
import CopyIp from "@/components/CopyIp";
import Countdown from "@/components/Countdown";
import PrizeCard from "@/components/PrizeCard";
import { CONTEST_END_LABEL, LINKS, PRIZES } from "@/lib/config";

const FEATURES = [
  { icon: "sword" as const, title: "Anarchia SMP", text: "Survival bez zasad. Buduj, walcz, rajduj – przetrwają najsilniejsi." },
  { icon: "firework" as const, title: "Sylwester na serwerze", text: "Noworoczny spawn, eventowe skrzynie i pokaz fajerwerków o północy." },
  { icon: "heart" as const, title: "Społeczność", text: "Tysiące graczy, aktywny Discord i administracja, która odpisuje." },
  { icon: "star" as const, title: "Uczciwe losowanie", text: "Zwycięzców losujemy na żywo na Discordzie zaraz po północy – każdy widzi wynik." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="hero__badge">★ SYLWESTER 2026/2027 ★</span>
            <h1 className="hero__title">
              Sylwestrowy <span>event</span> na anarchia smp
            </h1>
            <p className="hero__text">
              Żegnamy stary rok hucznie na anarchii! Weź udział w sylwestrowym evencie i wygraj rangę <b>GVIP</b> na 30 dni
              oraz rangi <b>VIP</b>, <b>SVIP</b> i <b>Pakiet GVIP</b>. Do wygrania nagrody o łącznej wartości ponad 300 zł!
            </p>
            <div className="hero__actions">
              <Link href="/konkurs" className="btn btn--red">Weź udział</Link>
              <CopyIp />
            </div>
          </div>

          <div className="hero__visual">
            <Image
              src="/hero-skins.webp"
              alt="Postacie Anarchia SMP"
              width={1536}
              height={1024}
              className="hero__skins"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container tiles">
          <div className="tile tile--orange">
            <h2 className="tile__title">Do północy</h2>
            <p className="tile__text">Zgłoszenia przyjmujemy do {CONTEST_END_LABEL}. Nie przegap!</p>
            <div style={{ marginBottom: 26 }}>
              <Countdown variant="dark" />
            </div>
            <Link href="/konkurs" className="btn">Zobacz event</Link>
          </div>

          <div className="tiles__col">
            <div className="tile tile--green">
              <p className="tile__big">10</p>
              <h2 className="tile__title">Zwycięzców</h2>
              <p className="tile__text">Rangi VIP, SVIP, GVIP i Pakiet GVIP na 30 dni – dla najlepszych.</p>
              <Link href="/konkurs#nagrody" className="btn">Zobacz nagrody</Link>
              <PixelArt name="sack" size={96} className="tile__art" />
            </div>
            <div className="tile tile--blue">
              <h2 className="tile__title">Dołącz na Discord</h2>
              <p className="tile__text">Losowanie odbędzie się na żywo na naszym Discordzie.</p>
              <a href={LINKS.discord} className="btn" target="_blank" rel="noreferrer">Nasz Discord</a>
              <PixelArt name="star" size={88} className="tile__art" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Nagrody</h2>
          <div className="cards">
            {PRIZES.map((p) => (
              <PrizeCard key={p.place} prize={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Dlaczego anarchia.gg</h2>
          <div className="features">
            {FEATURES.map((f) => (
              <div className="feature" key={f.title}>
                <PixelArt name={f.icon} size={48} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 44 }}>
            <Link href="/konkurs" className="btn btn--red">Zapisz się na event</Link>
          </div>
        </div>
      </section>
    </>
  );
}
