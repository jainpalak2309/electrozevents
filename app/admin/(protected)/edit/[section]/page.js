import { notFound } from "next/navigation";
import { getSection } from "../../../../../lib/admin-sections";
import SectionEditor from "../../../../../components/admin/SectionEditor";

export default async function EditSectionPage({ params }) {
  const { section: slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();

  return (
    <div className="admin-page">
      <h1>{section.label}</h1>
      <p className="admin-lede">{section.description}</p>
      {section.note && <p className="admin-note">{section.note}</p>}
      <SectionEditor section={section} />
    </div>
  );
}
