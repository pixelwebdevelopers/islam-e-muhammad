import React from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function VisionPage() {
  return (
    <InfoPageLayout
      title="Vision"
      titleUr="ویژن"
      subtitle="Illuminating lives globally through verified Quranic and Prophetic wisdom."
      image="/slider/vision.jpg"
      paragraphs={[
        "Our vision is to build a globally trusted Islamic digital encyclopedia where anyone, anywhere in the world, can explore the depth of the Quran and Hadith with ease, speed, and linguistic clarity.",
        "We envision a community united by authentic knowledge, thoughtful reflection (Tadabbur), and adherence to the noble character of Prophet Muhammad ﷺ.",
      ]}
      paragraphsUr={[
        "ہمارا ویژن ایک ایسا عالمی علمی مرکز قائم کرنا ہے جہاں دنیا بھر کے لوگ قرآنِ کریم اور احادیثِ مبارکہ کا گہرا مطالعہ کر سکیں اور اپنی زندگیوں کو نبوی تعلیمات کے مطابق سنوار سکیں۔",
      ]}
    />
  );
}
