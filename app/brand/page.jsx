import Link from "next/link";
import {ArrowUpRight, Download} from "lucide-react";
import ThemeToggle from "../theme-toggle";
import BrandKitNav from "./section-nav";
import styles from "./page.module.css";

export const metadata = {
  title: "Brand | Playon",
  description: "Download Playon’s logos and find guidelines for using the studio’s visual identity.",
};

const sections = [
  ["identity", "Identity"],
  ["logos", "Logos"],
  ["colors", "Colors"],
  ["typography", "Typography"],
  ["usage", "Usage"],
];

const logos = [
  {name: "Ink on White", file: "ink", surface: "paper", note: "For white and light backgrounds."},
  {name: "White on Ink", file: "white", surface: "ink", note: "For dark backgrounds."},
  {name: "Ink on Gold", file: "ink", surface: "gold", note: "For gold background"},
];

const colors = [
  {name: "White", hex: "#FFFFFF", variable: "--palette-white", role: "Light backgrounds and reversed text"},
  {name: "Ink", hex: "#060608", variable: "--palette-ink", role: "Dark backgrounds and text"},
  {name: "Playon Gold", hex: "#FDC700", variable: "--palette-gold", role: "Accents and highlights"},
];

export default function BrandKitPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/#home" className={styles.home} aria-label="Playon home">
            <span className="logo" aria-hidden="true"/>
          </Link>
          <BrandKitNav sections={sections}/>
          <div className={`nav-actions ${styles.actions}`}>
            <ThemeToggle/>
            <Link href="/#home" className="btn btn-dark">Back home</Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section id="identity" className={styles.hero} aria-labelledby="brand-title">
          <div className={styles.intro}>
            <p className="label"><span className="section-number">00</span> / VISUAL IDENTITY</p>
            <h1 id="brand-title">Brand Kit<span>.</span></h1>
            <p className={styles.description}>Playon is a creative design studio in Jakarta. Our identity takes its cue from the way we work, using simple forms and bold contrasts with room to play.</p>
            <a className={styles.download} href="/brand-kit/playon-brand-kit.zip" download>
              Download brand kit <Download size={18} strokeWidth={2.5} aria-hidden="true"/>
            </a>
            <small>ZIP includes SVG, transparent PNG, and usage notes.</small>
          </div>
          <figure className={styles.heroMark} role="img" aria-label="Playon’s geometric logo">
            {logos.map(({file, surface}) => (
              <div key={surface} className={styles.heroVariant} data-surface={surface}>
                <img src={`/brand-kit/playon-logo-${file}.svg`} width="2190" height="1452" alt=""/>
              </div>
            ))}
          </figure>
        </section>

        <section id="logos" className={styles.section} aria-labelledby="logos-title">
          <h2 id="logos-title">Logos</h2>
          <p className={styles.description}>Choose the version with the clearest contrast. Use SVG for scalable artwork or PNG when you need a transparent image.</p>
          <div className={styles.logoGrid}>
            {logos.map(({name, file, surface, note}) => {
              const asset = `/brand-kit/playon-logo-${file}`;
              return (
                <article key={surface} className={styles.logoCard}>
                  <div className={styles.preview} data-surface={surface}>
                    <img src={`${asset}.svg`} width="2190" height="1452" alt={`Playon logo in ${name.toLowerCase()}`} loading="lazy"/>
                  </div>
                  <div className={styles.logoDetails}>
                    <h3>{name}</h3>
                    <p>{note}</p>
                    <div className={styles.formats}>
                      {["svg", "png"].map(format => (
                        <a key={format} className="btn btn-dark" href={`${asset}.${format}`} download aria-label={`Download ${file} logo as ${format.toUpperCase()}`}>
                          {format.toUpperCase()}<Download size={15} strokeWidth={2.5} aria-hidden="true"/>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="colors" className={styles.section} aria-labelledby="colors-title">
          <h2 id="colors-title">Colors</h2>
          <p className={styles.description}>Ink and white provide contrast, while gold draws attention to details and calls to action.</p>
          <dl className={styles.swatches}>
            {colors.map(({name, hex, variable, role}) => (
              <div className={styles.swatch} key={name}>
                <div className={styles.color} style={{backgroundColor: `var(${variable})`}} aria-hidden="true"/>
                <dt>{name}</dt>
                <dd><code>{hex}</code></dd>
                <dd>{role}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="typography" className={styles.section} aria-labelledby="type-title">
          <h2 id="type-title">Typography</h2>
          <p className={styles.description}>Plus Jakarta Sans is the studio’s typeface. Use bold for headlines and regular for longer text.</p>
          <div className={styles.typeGrid}>
            <div className={styles.typeSample}>
              <p className={styles.kicker}>Plus Jakarta Sans / Bold 700</p>
              <p className={styles.boldSample}>We love<br/>to play<span>.</span></p>
            </div>
            <div className={styles.typeSample}>
              <p className={styles.kicker}>Plus Jakarta Sans / Regular 400</p>
              <p className={styles.regularSample}>Good ideas grow through exploration and experimentation.</p>
              <p className={styles.characters}>Aa Bb Cc Dd Ee Ff Gg<br/>0123456789</p>
            </div>
          </div>
        </section>

        <section id="usage" className={styles.section} aria-labelledby="usage-title">
          <div className={styles.usage}>
            <div>
              <h2 id="usage-title">Usage</h2>
              <a className={styles.contact} href="mailto:playon.studio@gmail.com">Ask about brand usage <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true"/></a>
            </div>
            <ul>
              <li>Keep clear space around the logo so it stands apart from text and imagery.</li>
              <li>Preserve the original proportions and use the supplied artwork without effects.</li>
              <li>Place the logo on a simple background with enough contrast for every block to read clearly.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
