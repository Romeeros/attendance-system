import Image from "next/image";
import Link from "next/link";
import Slider from "@/components/slider/Slider";
import styles from "./page.module.css";

const features = [
  {
    number: "01",
    title: "Presensi Selfie",
    description:
      "Lakukan absensi dengan verifikasi foto untuk memastikan kehadiran karyawan secara akurat.",
    icon: "📸",
    color: styles.blueIcon,
  },
  {
    number: "02",
    title: "Verifikasi Lokasi GPS",
    description:
      "Pastikan karyawan melakukan presensi sesuai dengan lokasi kantor yang telah ditentukan.",
    icon: "📍",
    color: styles.cyanIcon,
  },
  {
    number: "03",
    title: "Laporan Real-Time",
    description:
      "Pantau data kehadiran, keterlambatan, dan aktivitas karyawan melalui laporan terpusat.",
    icon: "📊",
    color: styles.greenIcon,
  },
  {
    number: "04",
    title: "Manajemen Multi-Divisi",
    description:
      "Kelola karyawan dan aktivitas berbagai divisi dalam satu sistem terintegrasi.",
    icon: "🏢",
    color: styles.purpleIcon,
  },
];

const statistics = [
  { value: "Real-Time", label: "Monitoring Kehadiran" },
  { value: "GPS", label: "Verifikasi Lokasi" },
  { value: "Secure", label: "Keamanan Data" },
  { value: "Integrated", label: "Sistem Terpusat" },
];

const highlights = ["Verifikasi Selfie", "Lokasi GPS", "Laporan Digital"];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.glowRight} />
        <div className={styles.glowLeft} />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              <span>SMART ATTENDANCE SYSTEM</span>
            </div>
            <h1 className={styles.heroTitle}>
              Pantau Kehadiran
              <span className={styles.heroTitleBlue}>Lebih Cerdas.</span>
              Lebih Cepat.
            </h1>
            <p className={styles.heroDescription}>
              Tingkatkan disiplin dan produktivitas perusahaan dengan sistem
              absensi digital yang dilengkapi verifikasi wajah, GPS, approval,
              dan monitoring dalam satu platform.
            </p>
            <div className={styles.highlights}>
              {highlights.map((item) => (
                <div key={item} className={styles.highlight}>
                  <span className={styles.check}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className={styles.actions}>
              <Link href="/login" className={styles.primaryButton}>
                Mulai Sekarang <span className={styles.arrow}>→</span>
              </Link>
              <Link href="#fitur" className={styles.secondaryButton}>
                Pelajari Fitur <span>↓</span>
              </Link>
            </div>
            <p className={styles.caption}>
              Platform digital untuk pengelolaan kehadiran karyawan.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageGlow} />
            <div className={styles.heroImageFrame}>
              <Image
                src="/hero.png"
                alt="SVARA Attendance Dashboard"
                width={900}
                height={900}
                priority
                className={styles.heroImage}
              />
            </div>
            <div className={styles.floatingCard}>
              <span className={styles.floatingCheck}>✓</span>
              <div>
                <p className={styles.floatingLabel}>Sistem Presensi</p>
                <p className={styles.floatingTitle}>Lebih Praktis &amp; Aman</p>
              </div>
            </div>
            <div className={styles.floatingBadge}>
              <p className={styles.floatingLabel}>Technology</p>
              <p className={styles.badgeTitle}>Smart &amp; Integrated</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statistics} aria-label="Keunggulan sistem">
        <div className={styles.statisticsGrid}>
          {statistics.map((item, index) => (
            <div
              key={item.label}
              className={`${styles.statistic} ${index ? styles.statisticDivider : ""}`}
            >
              <h2>{item.value}</h2>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Slider />

      <section id="fitur" className={styles.featuresSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionEyebrow}>FITUR UNGGULAN</span>
            <h2>
              Semua Kebutuhan Absensi
              <span>Dalam Satu Platform.</span>
            </h2>
            <p>
              Solusi pengelolaan kehadiran karyawan yang lebih mudah,
              transparan, dan terintegrasi untuk perusahaan.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article className={styles.featureCard} key={feature.number}>
                <div className={styles.featureTop}>
                  <span className={`${styles.featureIcon} ${feature.color}`}>
                    {feature.icon}
                  </span>
                  <span className={styles.featureNumber}>{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className={styles.featureAccent} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <div className={styles.ctaRingRight} />
          <div className={styles.ctaRingLeft} />
          <div className={styles.ctaContent}>
            <span className={styles.ctaEyebrow}>SVARA ATTENDANCE SYSTEM</span>
            <h2>
              Kelola Kehadiran Menjadi
              <span>Lebih Mudah dan Efisien.</span>
            </h2>
            <p>
              Mulai gunakan sistem absensi digital untuk mendukung pengelolaan
              karyawan yang lebih terorganisir.
            </p>
            <Link href="/login" className={styles.ctaButton}>
              Masuk ke Sistem <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <h2>SVARA<span>.</span></h2>
            <p>Smart Attendance Management System</p>
          </div>
          <p>© {new Date().getFullYear()} SVARA INNOVATION. Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </main>
  );
}
