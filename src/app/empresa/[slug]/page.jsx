import { notFound } from "next/navigation";
import { companies, getCompany } from "@/data/companies";
import CompanyExperience from "./layouts";

export function generateStaticParams() {
  return companies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) return {};

  return {
    title: company.name,
    description: company.description,
    openGraph: {
      title: company.name,
      description: company.description,
      images: [company.image],
    },
  };
}

export default async function CompanyPage({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) notFound();

  const phoneDigits = company.phone?.replace(/\\D/g, "") || "";
  const isPeruvianMobile =
    phoneDigits.length === 11 && phoneDigits.startsWith("51");

  const whatsapp = isPeruvianMobile
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
        "Hola, quisiera recibir información sobre " + company.name + ".",
      )}`
    : null;

  const map = company.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        company.address + ", " + company.city + ", " + company.region + ", Perú",
      )}`
    : null;

  return (
    <CompanyExperience
      company={company}
      whatsapp={whatsapp}
      map={map}
    />
  );
}
