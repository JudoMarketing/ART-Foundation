import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { ACCESSIBILITY, ACCESSIBILITY_VERSION } from "@/content/legal";
import DocumentoLegal from "@/components/DocumentoLegal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "es" ? "Accesibilidad" : "Accessibility",
    description:
      locale === "es"
        ? "Lo que hace este sitio para servirle a todo el mundo, lo que falta revisar, y a quién llamar si algo no funciona."
        : "What this website does to work for everyone, what is still being checked, and who to call if something does not work.",
    alternates: alternatesFor(locale as Locale, "/accessibility"),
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
      titulo={locale === "es" ? "Accesibilidad" : "Accessibility"}
      version={ACCESSIBILITY_VERSION}
      secciones={ACCESSIBILITY}
    />
  );
}
