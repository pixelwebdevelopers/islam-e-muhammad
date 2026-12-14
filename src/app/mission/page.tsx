import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function MissionPage() {
  return (
    <InfoPageLayout
      title="Mission"
      titleUr="مشن"
      subtitle="Preserving and disseminating authentic Islamic literature using modern technology."
      image="/slider/mission.jpg"
      paragraphs={[
        "Our mission is to organize classical Islamic texts—Quranic verses, Tafaseer, root-word lexicons, and canonical Hadith collections—into a fast, searchable, and mobile-friendly web platform.",
        "By combining traditional scholarly accuracy with modern search and audio tools, we strive to remove barriers to learning the Deen.",
      ]}
      paragraphsUr={[
        "ہمارا مشن جدید ٹیکنالوجی کے ذریعے قرآنِ حکیم، تفاسیر، لغتِ قرآن اور مستند کتبِ حدیث کو ایک تیز رفتار اور آسان سرچ انجن کے ساتھ ہر قاری کی دسترس میں لانا ہے۔",
      ]}
    />
  );
}
