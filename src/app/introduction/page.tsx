import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function IntroductionPage() {
  return (
    <InfoPageLayout
      title="Introduction"
      titleUr="تعارف"
      subtitle="An authentic digital gateway to the Holy Quran and Sunnah of Prophet Muhammad ﷺ."
      image="/slider/introduction.jpg"
      paragraphs={[
        "Islam e Muhammad is a comprehensive Islamic knowledge portal dedicated to making the teachings of the Holy Quran and authentic Hadith collections accessible to every reader in Arabic, Urdu, and English.",
        "Designed with clarity and scholarly accuracy, the platform brings together complete Quranic recitations, translations, Tafseer, word-by-word meanings, root morphology, and major Hadith books under one unified, easy-to-navigate interface.",
      ]}
      paragraphsUr={[
        "اسلامِ محمد قرآنِ مجید اور احادیثِ نبوی ﷺ کی مستند تعلیمات کو عربی، اردو اور انگریزی زبانوں میں عام فہم اور منظم انداز میں پیش کرنے کا ایک جامع علمی پلیٹ فارم ہے۔",
      ]}
      highlights={[
        {
          heading: "Authentic Sources",
          text: "Verified Quranic text, recognized translations, and authenticated Hadith collections.",
        },
        {
          heading: "Multi-Language Access",
          text: "Read side-by-side in Arabic, Nastaliq Urdu, and English with adjustable typography.",
        },
      ]}
    />
  );
}
