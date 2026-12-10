import { notFound } from "next/navigation";
import VerticalDetailView from "@/components/verticals/VerticalDetailView";
import { getAquaconsSubPage, getVerticalDetail } from "@/data/verticalDetails";

export default async function VerticalSubPage({
  params,
}: {
  params: Promise<{ slug: string; subslug: string }>;
}) {
  const { slug, subslug } = await params;
  const vertical = getVerticalDetail(slug);
  if (!vertical || slug !== "aquacons") {
    notFound();
  }

  const subPage = getAquaconsSubPage(subslug);
  if (!subPage) {
    notFound();
  }

  return <VerticalDetailView vertical={vertical} subPage={subPage} />;
}
