"use client";

import {useActiveSection, useNavIndicator} from "../section-navigation";
import styles from "./page.module.css";

export default function BrandKitNav({sections}) {
  const activeSection = useActiveSection("main > section[id]", "#identity");
  const navRef = useNavIndicator(activeSection);

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Brand kit">
      {sections.map(([id, label]) => {
        const href = `#${id}`;
        return (
          <a key={id} href={href} aria-current={activeSection === href ? "location" : undefined}>
            {label}
          </a>
        );
      })}
    </nav>
  );
}
