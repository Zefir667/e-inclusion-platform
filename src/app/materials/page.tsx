import React from "react"
import { Metadata } from "next"
import MaterialsPageContent from "@/components/MaterialsPageContent"

export const metadata: Metadata = {
  title: "Учебные материалы | E-Inclusion",
  description: "Каталог инклюзивных учебных материалов и курсов.",
}

export default function MaterialsPage() {
  return <MaterialsPageContent />
}
