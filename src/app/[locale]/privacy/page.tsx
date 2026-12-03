import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { PRIVACY, PRIVACY_VERSION } from "@/content/legal";
import DocumentoLegal from "@/components/DocumentoLegal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "es" ? "Privacidad" : "Privacy",
    description:
      locale === "es"
        ? "Cómo trata ART Foundation lo que envías por este sitio. Sin analítica ni rastreadores de anuncios."
        : "How ART Foundation handles what you send through this website. No analytics, no ad trackers.",
    alternates: alternatesFor(locale as Locale, "/privacy"),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  return (
    <DocumentoLegal
      locale={locale}
      titulo={locale === "es" ? "Privacidad" : "Privacy"}
      version={PRIVACY_VERSION}
      secciones={PRIVACY}
    />
  );
}
