import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Linkedin } from "lucide-react";
import landingStyles from "./LandingPage.module.css";
import pricingStyles from "./PricingPage.module.css";
import styles from "./AboutPage.module.css";
import SiteFooter from "./SiteFooter";
import MarketingHeader from "./MarketingHeader";
import profileParamita from "../assets/profilephotos/tina.jfif";
import profileAngkon from "../assets/profilephotos/angkon.jpg";
import { ANDROID_URL, IOS_URL, trackDownloadClick } from "../constants/site";
import { openContactModal } from "./ContactModal";
import { usePublicPageMeta } from "../seo/usePublicPageMeta";
/** About page copy per marketing spec (About Page — RemiMinderAI). */
const AboutPage = () => {
  usePublicPageMeta("/about");
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const techStack = [
    {
      id: "mobile",
      name: "Mobile Interface",
      bio: "Built with Flutter for a high-performance, cross-platform experience (iOS/Android) with rapid feature parity across devices.",
    },
    {
      id: "docintel",
      name: "Document Intelligence",
      bio: "Google ML Kit for on-device OCR and Google Document AI for high-accuracy extraction of prescriptions, lab results, and complex medical documents.",
    },
    {
      id: "genai",
      name: "Generative AI",
      bio: "Powered by Google Gemini via Vertex AI for visit transcription, medical summarization, and personalized health action plans.",
    },
  ];

  const cloudInfrastructure = [
    {
      id: "be",
      name: "Backend",
      bio: "High-speed FastAPI (Python) services hosted on Google Cloud Run for serverless, auto-scaling performance.",
    },
    {
      id: "db",
      name: "Database",
      bio: "Google Cloud SQL (PostgreSQL) for robust, relational storage of patient records with automated backups.",
    },
    {
      id: "sec",
      name: "Security & Compliance",
      bio: "RemiMinderAI is built on Google Cloud's secure infrastructure with enterprise-grade encryption. We collect only the minimum information needed to use the app — your name, optional phone number, and email. We never ask for medical record numbers, dates of birth, or social security numbers. Recordings belong to you, and you choose whether to share them with a family caregiver.",
    },
  ];

  const dataControlItems = [
    "Encrypted. Recordings and summaries are encrypted in storage and in transit.",
    "Yours to share. You control whether to share with a caregiver.",
    "Minimal data. We don't ask for medical record numbers, dates of birth, or SSNs.",
    "Sign in with email, Google, or Apple on iPhone. Use the same method when you return.",
    "No selling, no ads. We don't sell user data. We don't serve ads. Our business model is the product, not the people using it.",
    "You control who sees what. Patients can grant full or partial access to caregivers and revoke it at any time. You decide what's shared, with whom, and for how long.",
  ];

  const roadmapItems = [
    "Provider documentation pilot and care team collaboration",
    "Healthcare organization integrations and API platform",
    "Expanded multilingual voice support, including RemiVox",
  ];

  const companyLines = [
    "Company Name: RemiMinderAI",
    "Industry: Digital Health / HealthTech",
    "Company Size: 2–10 employees",
    "Headquarters: Hollister, California",
    "Founded: 2025",
    "Email: team@remiminderai.com",
  ];

  return (
    <div className={`${landingStyles.container} ${styles.page}`}>
      <MarketingHeader
        scrolled={scrolled}
        headerExtraClass={pricingStyles.pricingHeader}
      />

      <section className={`${styles.section} ${styles.altWhite}`}>
        <div className={styles.sectionNarrow}>
          <h1 className={styles.heroTitle}>About RemiMinderAI</h1>
          <p className={styles.heroSub}>
            Family care, organized for the people doing the coordinating.
          </p>
          <div className={styles.prose}>
            <p>
              RemiMinderAI is a caregiver-first family care organization tool. It helps families
              record doctor visits with consent, review AI-generated visit summaries, scan
              prescriptions and documents, share care information with family, and set reminders
              through RemiVox.
            </p>
            <p>
              The iOS and Android apps are publicly available on the App Store and Google Play.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altCream}`}>
        <div className={styles.sectionNarrow}>
          <h2 className={styles.sectionHeading}>Why We Built This</h2>
          <div className={styles.prose}>
            <p>
              Anyone who has helped a parent, partner, or child navigate the healthcare system knows the
              feeling: you leave the doctor&apos;s office already forgetting half of what was said,
              juggling prescription names you can&apos;t pronounce, and wondering who else in the family
              needs to know what just happened.
            </p>
            <p>
              RemiMinderAI started with that exact problem. Care doesn&apos;t happen in a single
              appointment — it happens in the days and weeks after, across phone calls, pharmacies, and
              kitchen tables. We&apos;re building the platform that holds it all together.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altWhite}`}>
        <div className={styles.sectionWide}>
          <div className={styles.twoCol}>
            <div className={`${landingStyles.stepCard} ${styles.colCard}`}>
              <h2 className={styles.sectionHeading} style={{ fontSize: "1.65rem", marginBottom: "12px" }}>
                What We Do
              </h2>
              <div className={styles.prose}>
                <p>
                  RemiMinderAI helps caregivers and families keep important care information in one
                  place. With consent, you can record a doctor visit, get an AI-generated summary,
                  scan prescriptions and documents, share information with invited family members,
                  and set reminders.
                </p>
                <p>
                  RemiVox voice reminders are currently English-only. RemiMinderAI is not a
                  diagnostic or treatment tool. Summaries and transcriptions can be incomplete or
                  inaccurate and should be checked against what the clinician said.
                </p>
              </div>
            </div>
            <div className={`${landingStyles.stepCard} ${styles.colCard}`}>
              <h2 className={styles.sectionHeading} style={{ fontSize: "1.65rem", marginBottom: "12px" }}>
                Problems We Solve
              </h2>
              <ul className={styles.problemList}>
                <li>
                  Patients forget 40–80% of medical information immediately after a visit, and nearly half
                  of what&apos;s remembered is recalled incorrectly
                  <sup>1</sup>
                </li>
                <li>
                  Caregivers often lack a clear view of their loved ones&apos; health status and
                  appointments
                </li>
                <li>
                  Fragmented health records across multiple providers create dangerous gaps in care
                </li>
                <li>Seniors struggle with complex medication schedules and adherence</li>
                <li>
                  Families waste hours coordinating care through scattered phone calls, texts, and sticky
                  notes
                </li>
              </ul>
              <p className={styles.footnote}>
                <sup>1</sup> Kessels, R.P.C. Patients&apos; memory for medical information. Journal of the
                Royal Society of Medicine, 2003.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altCream}`}>
        <div className={styles.sectionNarrow}>
          <h2 className={styles.sectionHeading}>Your Data, Your Control</h2>
          <p className={styles.prose} style={{ marginBottom: "16px" }}>
            Healthcare data is the most sensitive information a person shares. We treat it that way.
          </p>
          <ul className={styles.dataList}>
            {dataControlItems.map((text) => (
              <li key={text.slice(0, 40)}>
                <span className={styles.dataBullet} aria-hidden="true">
                  •
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <Link to="/privacy" className={styles.privacyLink}>
            Read our full Privacy Policy →
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altWhite}`}>
        <div className={styles.sectionWide}>
          <div className={styles.centerTitle}>
            <h2 className={styles.sectionHeading}>Our Core Tech Stack</h2>
          </div>
          <div className={styles.cardGrid}>
            {techStack.map((item) => (
              <div key={item.id} className={landingStyles.stepCard}>
                <h3>{item.name}</h3>
                <p>{item.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altCream}`}>
        <div className={styles.sectionWide}>
          <div className={styles.centerTitle}>
            <h2 className={styles.sectionHeading}>Cloud Infrastructure</h2>
          </div>
          <div className={styles.cardGrid}>
            {cloudInfrastructure.map((item) => (
              <div key={item.id} className={landingStyles.stepCard}>
                <h3>{item.name}</h3>
                <p>{item.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altWhite}`}>
        <div className={styles.sectionWide}>
          <div className={styles.centerTitle}>
            <h2 className={styles.sectionHeading}>Our Team</h2>
          </div>
          <div className={styles.teamGrid}>
            <div className={`${landingStyles.personaCard} ${styles.teamCardInner}`}>
              <div className={styles.avatar}>
                <img
                  src={profileParamita}
                  alt="Paramita (Tina) Malakar"
                  className={styles.avatarImg}
                />
              </div>
              <h3 className={styles.teamName}>Paramita (Tina) Malakar</h3>
              <p className={styles.teamRole}>Founder &amp; CEO</p>
              <p className={styles.teamBio}>
                18+ years in enterprise delivery across federal IT and HealthTech. Founder of
                RemiMinderAI, now publicly available on iOS and Android.
              </p>
              <p className={styles.teamCreds}>
                BS Business Management &amp; E-Global Business · PMP · CSM · AIPM · Security+ CE
              </p>
              <a
                href="https://www.linkedin.com/in/paramitam/?skipRedirect=true"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkedinLink}
              >
                <Linkedin size={16} strokeWidth={1.75} />
                <span>LinkedIn →</span>
              </a>
            </div>

            <div className={`${landingStyles.personaCard} ${styles.teamCardInner}`}>
              <div className={styles.avatar}>
                <img src={profileAngkon} alt="Angkon Biswas" className={styles.avatarImg} />
              </div>
              <h3 className={styles.teamName}>Angkon Biswas</h3>
              <p className={styles.teamRole}>Co-Founder &amp; Mobile Engineering Lead</p>
              <p className={styles.teamBio}>
                Building and shipping the full mobile stack across iOS and Android using Flutter,
                Firebase, and GCP. Background in cloud infrastructure, IT operations, and agile
                delivery.
              </p>
              <p className={styles.teamCreds}>
                MBA in Systems · MS Cloud Computing · Azure Fundamentals · Google Advanced Data
                Analytics · Scrum Master · 6x Databricks Certified
              </p>
              <a
                href="https://www.linkedin.com/in/angkon-biswas-a13167214/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkedinLink}
              >
                <Linkedin size={16} strokeWidth={1.75} />
                <span>LinkedIn →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altCream}`}>
        <div className={styles.sectionWide}>
          <div className={styles.centerTitle}>
            <h2 className={styles.sectionHeading}>What&apos;s Next</h2>
          </div>
          <ul className={styles.roadmapList}>
            {roadmapItems.map((line) => (
              <li key={line} className={styles.roadItem}>
                <span className={styles.dataBullet} aria-hidden="true">
                  •
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altWhite}`}>
        <div className={styles.sectionNarrow}>
          <div className={landingStyles.stepCard}>
            <h2 className={styles.sectionHeading}>Company Information</h2>
            <ul className={styles.companyList}>
              {companyLines.map((line) => (
                <li key={line}>
                  <span className={styles.companyBullet} aria-hidden="true">
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
              <li>
                <span className={styles.companyBullet} aria-hidden="true">
                  •
                </span>
                <span>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/company/remiminderai/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/company/remiminderai
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altCream}`}>
        <div className={styles.sectionNarrow} style={{ textAlign: "center" }}>
          <p className={styles.prose} style={{ marginBottom: "22px" }}>
            RemiMinderAI is available now on iPhone and Android. Download the app from the App Store
            or Google Play. Questions? Contact the team.
          </p>
          <div className={landingStyles.heroDownloadRow} style={{ justifyContent: "center", marginBottom: "18px" }}>
            <a
              href={IOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackDownloadClick}
            >
              <img
                src="/images/app-store-badge.svg"
                alt="Download on the App Store"
                height={48}
              />
            </a>
            <a
              href={ANDROID_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackDownloadClick}
            >
              <img
                src="/images/google-play-badge.png"
                alt="Get it on Google Play"
                height={48}
              />
            </a>
          </div>
          <div className={styles.ctaRow}>
            <button
              type="button"
              className={landingStyles.androidButton}
              onClick={() => openContactModal()}
            >
              Contact the Team →
            </button>
          </div>
        </div>
      </section>

      <div className={styles.backHomeWrap}>
        <button type="button" className={styles.backHome} onClick={() => navigate("/")}>
          ← Back to Home
        </button>
      </div>

      <SiteFooter />
    </div>
  );
};

export default AboutPage;
