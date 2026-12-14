import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function ManifestoPage() {
  return (
    <InfoPageLayout
      title="Manifesto"
      titleUr="منشور"
      subtitle="Our guiding principles of authenticity, clarity, and service to the Ummah."
      image="/slider/manifesto.jpg"
      paragraphs={[
        "Our manifesto rests on unwavering commitment to the Quran and the authentic Sunnah of Prophet Muhammad ﷺ as understood by the righteous predecessors.",
        "We pledge to keep knowledge free, open, verifiable, and presented with the dignity and beauty that sacred texts deserve.",
      ]}
      paragraphsUr={[
        "ہمارا منشور کتاب و سنت کی بالادستی، علمی دیانتداری، اور امتِ مسلمہ کی بے لوث خدمت پر مبنی ہے۔ ہم اس بات کے پابند ہیں کہ دینِ اسلام کی تعلیمات کو خالص اور مستند انداز میں مفت فراہم کیا جائے۔",
      ]}
    />
  );
}
