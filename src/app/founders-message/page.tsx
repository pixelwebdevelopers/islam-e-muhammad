import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function FoundersMessagePage() {
  return (
    <InfoPageLayout
      title="Founder's Message"
      titleUr="پیغامِ بانی"
      subtitle="Serving the Ummah through accessible, authentic, and timeless Islamic knowledge."
      image="/slider/founders-message.jpg"
      paragraphs={[
        "In the name of Allah, the Most Gracious, the Most Merciful. Islam e Muhammad was envisioned with a humble yet profound purpose: to connect hearts and minds directly with the Book of Allah and the blessed sayings of His Messenger ﷺ.",
        "In a fast-paced digital world, seekers of truth deserve a distraction-free, trustworthy, and beautifully structured platform where they can study, reflect, and apply divine guidance in their daily lives.",
      ]}
      paragraphsUr={[
        "بسم اللہ الرحمن الرحیم۔ اسلامِ محمد کا بنیادی مقصد ہر مسلمان تک قرآن و سنت کی خالص اور مستند روشنی کو آسان اور جدید ذرائع کے ذریعے پہنچانا ہے تاکہ علمِ دین ہر گھر اور ہر دل تک پہنچ سکے۔",
      ]}
      highlights={[
        {
          heading: "Sincerity & Purity",
          text: "Committed to presenting the Quran and Sunnah without distortion or sectarian bias.",
        },
        {
          heading: "For Every Generation",
          text: "Built for students, scholars, families, and seekers of knowledge worldwide.",
        },
      ]}
    />
  );
}
