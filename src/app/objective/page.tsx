import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function ObjectivePage() {
  return (
    <InfoPageLayout
      title="Objective"
      titleUr="اہدف"
      subtitle="Clear, measurable milestones for authentic Islamic education and research."
      image="/slider/objective.jpg"
      paragraphs={[
        "Islam e Muhammad focuses on key educational objectives that serve both everyday readers and serious researchers of Islamic sciences.",
      ]}
      paragraphsUr={[
        "اسلامِ محمد کے بنیادی اہداف میں مستند اسلامی مواد کی فراہمی، تیز ترین تلاش کی سہولت اور اردو، عربی و انگریزی میں معیاری مطالعے کا ماحول فراہم کرنا شامل ہے۔",
      ]}
      highlights={[
        {
          heading: "Complete Quranic Study",
          text: "Provide 114 Surahs with audio recitations, translations, Tafseer, and root-word breakdowns.",
        },
        {
          heading: "Canonical Hadith Access",
          text: "Offer chapter-wise browsing, grading status, and instant cross-book search.",
        },
        {
          heading: "Accessible Design",
          text: "Support Light & Dark modes, adjustable font sizes, and responsive mobile reading.",
        },
        {
          heading: "Zero Distractions",
          text: "Maintain a clean, ad-free, respectful environment dedicated solely to sacred knowledge.",
        },
      ]}
    />
  );
}
