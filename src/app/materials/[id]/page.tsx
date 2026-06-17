import { MATERIALS } from "@/data/materials";
import { notFound } from "next/navigation";
import MaterialDetailsContent from "@/components/MaterialDetailsContent";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const material = MATERIALS.find((m) => m.id === parseInt(resolvedParams.id));
  if (!material) return { title: "Материал не найден" };
  return { title: `${material.title} | E-Inclusion` };
}

export default async function MaterialDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const material = MATERIALS.find((m) => m.id === parseInt(resolvedParams.id));

  if (!material) {
    notFound();
  }

  return <MaterialDetailsContent material={material} />;
}
