import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function GoalPage() {
  return (
    <InfoPageLayout
      title="Goal"
      titleUr="مقصد"
      subtitle="Making daily engagement with the Quran and Sunnah effortless and rewarding."
      image="/slider/goal.jpg"
      paragraphs={[
        "Our primary goal is to encourage daily reading, listening, and understanding of the Quran and Hadith.",
        "Whether someone is looking up a single verse, verifying a Hadith reference, or studying word-by-word Arabic roots, Islam e Muhammad aims to deliver exact, reliable results within seconds.",
      ]}
      paragraphsUr={[
        "ہمارا مقصد روزمرہ زندگی میں قرآن و حدیث سے مضبوط تعلق قائم کرنا ہے تاکہ ہر شخص بآسانی آیات و احادیث کو پڑھ، سن اور سمجھ سکے۔",
      ]}
    />
  );
}
