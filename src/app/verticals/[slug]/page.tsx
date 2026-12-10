import { notFound } from "next/navigation";
import VerticalDetailView from "@/components/verticals/VerticalDetailView";
import { getVerticalDetail } from "@/data/verticalDetails";

export default async function VerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getVerticalDetail(slug);
  if (!vertical) {
    notFound();
  }

  return (
    <VerticalDetailView
      vertical={vertical}
      subPage={vertical.subPages?.[0]}
    />
  );
}
