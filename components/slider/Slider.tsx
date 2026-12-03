import Image from "next/image";
import styles from "./slider.module.css";

const logos = [
  { src: "/slider/slider.png", alt: "SVARA Innovation", width: 420, height: 120 },
  { src: "/slider/slider1.png", alt: "SVARA Innovation", width: 110, height: 110 },
  { src: "/slider/slider2.png", alt: "SVARA Innovation", width: 110, height: 110 },
];

export default function Slider() {
  return (
    <section aria-label="Logo SVARA Innovation" className={styles.section}>
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy} aria-hidden={copy === 1}>
            {logos.map((logo, index) => (
              <div className={styles.frame} key={`${logo.src}-${index}`}>
                <Image
                  src={logo.src}
                  alt={copy === 0 ? logo.alt : ""}
                  width={logo.width}
                  height={logo.height}
                  className={styles.image}
                  priority={copy === 0 && index === 0}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
