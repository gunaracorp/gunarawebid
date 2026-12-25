import { PanggungMemuat, SkPanelDasbor } from "@/components/gunara/loading/skeleton-blok";

/**
 * Skeleton fallback seluruh panel internal (grup route (panel)).
 * Segmen dengan loading.tsx spesifik (analitik, cms) memakai rangkanya
 * sendiri; segmen lain (buletin, dokumen, identitas, observabilitas,
 * roadmap) jatuh ke rangka dasbor generik ini.
 */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat dasbor…" className="py-16">
      <SkPanelDasbor />
    </PanggungMemuat>
  );
}
