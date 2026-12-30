import type { Metadata } from "next";
import { getSiteSettings } from "@/services/settings.service";
import { getPublishedProjects } from "@/services/project.service";
import { getPopularPosts, getPublishedPosts } from "@/services/post.service";
import { getPublishedTestimonials } from "@/services/experience.service";
import { getPublishedFaqs } from "@/services/faq.service";
import { getSiteUrl } from "@/lib/format";
import { QuickOrderProvider } from "@/components/public/QuickOrderModal";
import { Navbar } from "@/components/public/Navbar";
import { HeroSection } from "@/components/public/HeroSection";
import { ServicesOverviewStrip } from "@/components/public/ServicesOverviewStrip";
import { PortfolioSection } from "@/components/public/PortfolioSection";
import { ServicesBento } from "@/components/public/ServicesBento";
import { AboutStudioSection } from "@/components/public/AboutStudioSection";
import { CollaborationJourneySection } from "@/components/public/CollaborationJourneySection";
import { TestimonialsSection } from "@/components/public/TestimonialsSection";
import { FaqTestimonialsSection } from "@/components/public/FaqTestimonialsSection";
import { BlogSection } from "@/components/public/BlogSection";
import { ContactSection } from "@/components/public/ContactSection";
import { Footer } from "@/components/public/Footer";
import { Reveal } from "@/components/public/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = getSiteUrl();

  return {
    title: `${settings.brandName} | طراحی و ساخت اپلیکیشن موبایل و وب‌سایت اختصاصی`,
    description: settings.shortBio,
    alternates: { canonical: baseUrl },
    openGraph: {
      title: `${settings.brandName} | ${settings.headline}`,
      description: settings.shortBio,
      url: baseUrl,
      siteName: settings.brandName,
      locale: "fa_IR",
      type: "website",
    },
  };
}

export default async function HomePage() {
  const [
    settings,
    featuredProjects,
    allProjects,
    faqs,
    popularPosts,
    latestPosts,
    testimonials,
  ] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(true),
    getPublishedProjects(false),
    getPublishedFaqs(),
    getPopularPosts(3),
    getPublishedPosts(3),
    getPublishedTestimonials(),
  ]);

  const showcaseProjects = featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 6);
  const baseUrl = getSiteUrl();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.brandName,
    url: baseUrl,
    jobTitle: "Senior Mobile & Web Application Developer (Flutter, Android, Next.js)",
    description: settings.shortBio,
    knowsAbout: [
      "Flutter",
      "Dart",
      "Android Native Development",
      "Kotlin",
      "Next.js",
      "Clean Architecture",
      "Offline-First Mobile Architecture",
    ],
    sameAs: [settings.githubUrl, settings.linkedinUrl, settings.telegramUrl].filter(Boolean),
  };

  return (
    <QuickOrderProvider
      links={{
        telegramUrl: settings.telegramUrl,
        whatsappUrl: settings.whatsappUrl,
        phone: settings.phone,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <div className="studio-shell min-h-screen bg-[#FAF6F0] text-[#111827]">
        <Navbar brandName={settings.brandName} brandSubtitle={settings.brandSubtitle} />
        <main id="main-content">
          <HeroSection settings={settings} />
          <ServicesOverviewStrip />
          <Reveal><AboutStudioSection settings={settings} /></Reveal>
          <Reveal><ServicesBento /></Reveal>
          <Reveal><PortfolioSection projects={showcaseProjects} /></Reveal>
          <Reveal><CollaborationJourneySection brandName={settings.brandName} /></Reveal>
          <Reveal><TestimonialsSection testimonials={testimonials} /></Reveal>
          <Reveal><FaqTestimonialsSection faqs={faqs} /></Reveal>
          <Reveal><BlogSection popularPosts={popularPosts} latestPosts={latestPosts} /></Reveal>
          <Reveal><ContactSection settings={settings} /></Reveal>
        </main>
        <Footer settings={settings} />
      </div>
    </QuickOrderProvider>
  );
}
