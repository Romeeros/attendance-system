import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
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
      "Sertakan koordinat lokasi saat karyawan melakukan presensi.",
    icon: "📍",
    color: styles.cyanIcon,
  },
  {
    number: "03",
    title: "Laporan Kehadiran",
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
    color: styles.amberIcon,
  },
];

const statistics = [
  { value: "Foto", label: "Presensi langsung" },
  { value: "GPS", label: "Validasi lokasi" },
  { value: "Approval", label: "Tinjau pengajuan" },
  { value: "Laporan", label: "Aktivitas tim" },
];

const highlights = ["Verifikasi Selfie", "Lokasi GPS", "Laporan Digital"];

export default function Home() {
  return (
    <main className={styles.page}>
      <Navbar />
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              <span>SISTEM PRESENSI SVARA</span>
            </div>
            <h1 className={styles.heroTitle}>
              Pantau Kehadiran
              <span className={styles.heroTitleBlue}>Lebih Cerdas.</span>
              Lebih Cepat.
            </h1>
            <p className={styles.heroDescription}>
              Tingkatkan disiplin dan produktivitas perusahaan dengan sistem
              absensi digital yang mencatat foto, koordinat GPS, approval, dan
              ringkasan aktivitas tim dalam satu platform.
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
                Masuk ke akun
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
              <Link href="#fitur" className={styles.secondaryButton}>
                Jelajahi fitur <span aria-hidden="true">↓</span>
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
                <p className={styles.floatingLabel}>Panel perusahaan</p>
                <p className={styles.floatingTitle}>Pantau kehadiran tim</p>
              </div>
            </div>
            <div className={styles.floatingBadge}>
              <p className={styles.floatingLabel}>Alur kerja</p>
              <p className={styles.badgeTitle}>Presensi sampai laporan</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statistics} aria-label="Keunggulan sistem">
        <div className={styles.statisticsGrid}>
          {statistics.map((item) => (
            <div
              key={item.label}
              className={styles.statistic}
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
          <div className={styles.featureList}>
            {features.map((feature) => (
              <article className={styles.featureRow} key={feature.number}>
                <span
                  className={`${styles.featureIcon} ${feature.color}`}
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <div className={styles.featureCopy}>
                  <span className={styles.featureNumber}>{feature.number}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <div className={styles.ctaContent}>
            <span className={styles.ctaEyebrow}>
              SVARA · PRESENSI DAN AKTIVITAS TIM
            </span>
            <h2>
              Mulai dari kehadiran
              <span>sampai aktivitas tim.</span>
            </h2>
            <p>
              Catat presensi, tinjau pengajuan, dan lihat ringkasan pekerjaan
              tim dalam satu tempat.
            </p>
            <Link href="/login" className={styles.ctaButton}>
              Buka sistem <span aria-hidden="true">→</span>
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
          <p>
            © {new Date().getFullYear()} SVARA INNOVATION. Hak cipta dilindungi.
          </p>
        </div>
      </footer>
    </main>
  );
}
