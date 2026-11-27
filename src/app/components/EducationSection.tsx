"use client";

import Image from "next/image";
import { useLanguage } from "../i18n/LanguageContext";

const certificates = [
  {
    title: "Fundamentals of Network Engineering",
    issuer: "Udemy",
    href: "https://drive.google.com/file/d/1GxZFw5JtjMAvkIt3duTsujwuD9XROp1U/view?usp=sharing",
    image: "/certificates/fundamentals-of-network-engineering.png",
    imageAlt: "Fundamentals of Network Engineering certificate from Udemy",
  },
  {
    title: "Linux Red Hat System Administration I",
    issuer: "Mahara Tech",
    href: "https://drive.google.com/file/d/12S64d4RWwQtESOru8c9Z9TBZNsjQ3FAl/view?usp=drive_link",
    image: "/certificates/linux-red-hat-system-administration.png",
    imageAlt: "Linux Red Hat System Administration I certificate from Mahara Tech",
  },
  {
    title: "Foundational C#",
    issuer: "freeCodeCamp & Microsoft",
    href: "https://freecodecamp.org/certification/abdulrahman_awwad/foundational-c-sharp-with-microsoft",
    image: "/certificates/foundational-c-sharp.png",
    imageAlt: "Foundational C# certificate from freeCodeCamp and Microsoft",
  },
  {
    title: "Database Fundamentals",
    issuer: "Mahara Tech",
    href: "https://drive.google.com/file/d/1Bp8yspG-WFlb2NArWshJxX21SKEME61A/view?usp=sharing",
    image: "/certificates/database-fundamentals.png",
    imageAlt: "Database Fundamentals certificate from Mahara Tech",
  },
  {
    title: "Cloud and Virtualization Concepts",
    issuer: "Mahara Tech",
    href: "https://drive.google.com/file/d/1u7DXZADnrxqy2uqeRpjbGN6Lut6aT_wf/view?usp=drive_link",
    image: "/certificates/cloud-and-virtualization.png",
    imageAlt: "Cloud and Virtualization Concepts certificate from Mahara Tech",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Simplilearn SkillUp",
    href: "https://drive.google.com/file/d/1tlqI4MMRT4mdCfTZEYjDFl-BudXyQrPX/view?usp=drive_link",
    image: "/certificates/introduction-to-cloud-computing-simplilearn.png",
    imageAlt: "Introduction to Cloud Computing certificate from Simplilearn SkillUp",
  },
];

export default function EducationSection() {
  const { t } = useLanguage();
  return (
    <>
      <section id="education" className="w-full py-20 sm:py-28">
        <div className="mx-auto w-full max-w-5xl px-4">
          <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t("edu.heading")}
            </h2>
          </div>
          
          <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 mx-auto mb-10 flex max-w-3xl items-start gap-4 rounded-2xl border border-border bg-card p-6" style={{"transitionDelay":"100ms"}}>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-school size-5">
                <path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"></path>
                <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"></path></svg></span>
            <div>
              <p className="font-semibold">{t("edu.degree")}</p>
              <p className="text-sm text-muted-foreground">
                {t("edu.university")}
              </p>
            </div>
          </div>
          
          <h3 className="mb-6 text-center text-lg font-semibold">{t("edu.certs")}</h3>
          <div className="mx-auto mb-16 grid max-w-4xl gap-5 sm:grid-cols-2">
            {certificates.map((certificate, index) => (
              <a
                key={certificate.title}
                href={certificate.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="relative aspect-[1.42] overflow-hidden border-b border-border bg-muted/40">
                  <Image
                    src={certificate.image}
                    alt={certificate.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute end-3 top-3 rounded-full border border-border/70 bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground backdrop-blur">
                    {certificate.issuer}
                  </span>
                </div>
                <div className="flex min-h-24 items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-sm font-semibold leading-snug transition-colors group-hover:text-primary" dir="ltr">
                      {certificate.title}
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">{certificate.issuer}</p>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  >
                    <path d="M12 6h6v6" />
                    <path d="m11 13 7-7" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
          
          <h3 className="mb-6 text-center text-lg font-semibold">{t("edu.volunteer.heading")}</h3>
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 flex items-center gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="text-sm font-semibold text-primary">{t("edu.volunteer.first")}</span>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{t("edu.volunteer.nasa.title")}</span>
                <span className="text-xs text-muted-foreground">{t("edu.volunteer.nasa.desc")}</span>
              </div>
            </div>
            <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 flex items-center gap-3 rounded-2xl border border-border bg-card p-5" style={{"transitionDelay":"50ms"}}>
              <span className="text-sm font-semibold text-primary">{t("edu.volunteer.trainer")}</span>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{t("edu.volunteer.oop.title")}</span>
                <span className="text-xs text-muted-foreground">{t("edu.volunteer.oop.desc")}</span>
              </div>
            </div>
            <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 flex items-center gap-3 rounded-2xl border border-border bg-card p-5" style={{"transitionDelay":"100ms"}}>
              <span className="text-sm font-semibold text-primary">{t("edu.volunteer.mentor")}</span>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{t("edu.volunteer.cpp.org")}</span>
                <span className="text-xs text-muted-foreground">{t("edu.volunteer.cpp.desc")}</span>
              </div>
            </div>
          </div>
          
          <h3 className="mb-6 mt-16 text-center text-lg font-semibold">{t("edu.languages.heading")}</h3>
          <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-4">
            <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-language size-4 text-muted-foreground">
                <path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629"></path>
                <path d="M4 6.371h7"></path>
                <path d="M5 9c0 2.144 2.252 3.908 6 4"></path>
                <path d="M12 20l4 -9l4 9"></path>
                <path d="M19.1 18h-6.2"></path>
                <path d="M6.694 3l.793 .582"></path></svg><span className="text-sm font-medium">{t("edu.languages.arabic")}</span><span className="text-sm text-muted-foreground">{t("edu.languages.arabic.level")}</span>
            </div>
            <div className="transition-all duration-500 ease-out motion-reduce:duration-300 opacity-100 translate-y-0 motion-reduce:translate-y-0 flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5" style={{"transitionDelay":"50ms"}}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-language size-4 text-muted-foreground">
                <path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629"></path>
                <path d="M4 6.371h7"></path>
                <path d="M5 9c0 2.144 2.252 3.908 6 4"></path>
                <path d="M12 20l4 -9l4 9"></path>
                <path d="M19.1 18h-6.2"></path>
                <path d="M6.694 3l.793 .582"></path></svg><span className="text-sm font-medium">{t("edu.languages.english")}</span><span className="text-sm text-muted-foreground">{t("edu.languages.english.level")}</span>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
}
