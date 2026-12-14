import { query, queryOne } from "./db";

export interface Surah {
  id: number;
  name_ar: string;
  name_en: string;
  name_translit: string;
  revelation_place: string;
  verses_count: number;
  audio_url: string | null;
}

export interface WordItem {
  position: number;
  text_ar: string;
  transliteration?: string;
  translation_en?: string;
  root_ar?: string;
  lemma_ar?: string;
}

export interface Verse {
  id: number;
  surah_id: number;
  verse_number: number;
  verse_key: string;
  text_ar: string;
  text_en: string | null;
  text_ur: string | null;
  audio_url: string | null;
  tafsir_en: string | null;
  tafsir_ur: string | null;
  words_json: string | WordItem[] | null;
}

export interface HadithBook {
  slug: string;
  name_en: string;
  name_ur: string | null;
  name_ar: string | null;
  total_hadiths: number;
  sort_order: number;
}

export interface HadithChapter {
  id: number;
  book_slug: string;
  chapter_number: number;
  title_en: string | null;
  title_ur: string | null;
  title_ar: string | null;
  hadith_count: number;
}

export interface Hadith {
  id: number;
  book_slug: string;
  chapter_number: number;
  hadith_number: number;
  text_ar: string | null;
  text_en: string | null;
  text_ur: string | null;
  grade: string | null;
  reference_text: string | null;
}

export interface NameOfAllah {
  id: number;
  name_ar: string;
  transliteration: string;
  meaning_en: string;
  meaning_ur: string | null;
}

export async function getAllSurahs(): Promise<Surah[]> {
  return query<Surah>("SELECT * FROM surahs ORDER BY id ASC");
}

export async function getSurahById(id: number): Promise<Surah | null> {
  return queryOne<Surah>("SELECT * FROM surahs WHERE id = ?", [id]);
}

export async function getVersesBySurah(surahId: number): Promise<Verse[]> {
  return query<Verse>(
    "SELECT * FROM verses WHERE surah_id = ? ORDER BY verse_number ASC",
    [surahId]
  );
}

export async function getVerse(surahId: number, verseNumber: number): Promise<Verse | null> {
  return queryOne<Verse>(
    "SELECT * FROM verses WHERE surah_id = ? AND verse_number = ?",
    [surahId, verseNumber]
  );
}

export async function searchVerses(opts: {
  q?: string;
  surahId?: number;
  verseNumber?: number;
  limit?: number;
}): Promise<(Verse & { surah_name_en?: string; surah_name_ar?: string })[]> {
  const { q = "", surahId, verseNumber, limit = 40 } = opts;
  const conditions: string[] = [];
  const params: (string | number | null)[] = [];

  if (surahId && surahId > 0) {
    conditions.push("v.surah_id = ?");
    params.push(surahId);
  }
  if (verseNumber && verseNumber > 0) {
    conditions.push("v.verse_number = ?");
    params.push(verseNumber);
  }
  if (q.trim()) {
    const like = `%${q.trim()}%`;
    conditions.push("(v.text_en LIKE ? OR v.text_ur LIKE ? OR v.text_ar LIKE ?)");
    params.push(like, like, like);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  return query(
    `SELECT v.*, s.name_en AS surah_name_en, s.name_ar AS surah_name_ar
     FROM verses v
     JOIN surahs s ON s.id = v.surah_id
     ${where}
     ORDER BY v.surah_id ASC, v.verse_number ASC
     LIMIT ?`,
    [...params, limit]
  );
}

export async function getHadithBooks(): Promise<HadithBook[]> {
  return query<HadithBook>("SELECT * FROM hadith_books ORDER BY sort_order ASC, slug ASC");
}

export async function getHadithBook(slug: string): Promise<HadithBook | null> {
  return queryOne<HadithBook>("SELECT * FROM hadith_books WHERE slug = ?", [slug]);
}

export async function getHadithChapters(
  bookSlug: string,
  page = 1,
  pageSize = 25
): Promise<{ chapters: HadithChapter[]; total: number }> {
  const offset = Math.max(0, (page - 1) * pageSize);
  const chapters = await query<HadithChapter>(
    "SELECT * FROM hadith_chapters WHERE book_slug = ? ORDER BY chapter_number ASC LIMIT ? OFFSET ?",
    [bookSlug, pageSize, offset]
  );
  const countRow = await queryOne<{ total: number }>(
    "SELECT COUNT(*) AS total FROM hadith_chapters WHERE book_slug = ?",
    [bookSlug]
  );
  return { chapters, total: Number(countRow?.total ?? 0) };
}

export async function getHadithChapter(
  bookSlug: string,
  chapterNumber: number
): Promise<HadithChapter | null> {
  return queryOne<HadithChapter>(
    "SELECT * FROM hadith_chapters WHERE book_slug = ? AND chapter_number = ?",
    [bookSlug, chapterNumber]
  );
}

export async function getHadithsByChapter(
  bookSlug: string,
  chapterNumber: number
): Promise<Hadith[]> {
  return query<Hadith>(
    "SELECT * FROM hadiths WHERE book_slug = ? AND chapter_number = ? ORDER BY hadith_number ASC",
    [bookSlug, chapterNumber]
  );
}

export async function getHadithByNumber(
  bookSlug: string,
  hadithNumber: number
): Promise<Hadith | null> {
  return queryOne<Hadith>(
    "SELECT * FROM hadiths WHERE book_slug = ? AND hadith_number = ?",
    [bookSlug, hadithNumber]
  );
}

export async function searchHadiths(opts: {
  q: string;
  bookSlug?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ hadiths: (Hadith & { book_name_en?: string })[]; total: number }> {
  const { q, bookSlug, page = 1, pageSize = 25 } = opts;
  const offset = Math.max(0, (page - 1) * pageSize);
  const conditions: string[] = [];
  const params: (string | number | null)[] = [];

  if (bookSlug && bookSlug !== "all") {
    conditions.push("h.book_slug = ?");
    params.push(bookSlug);
  }
  if (q.trim()) {
    const like = `%${q.trim()}%`;
    conditions.push("(h.text_en LIKE ? OR h.text_ur LIKE ? OR h.text_ar LIKE ?)");
    params.push(like, like, like);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const hadiths = await query<Hadith & { book_name_en?: string }>(
    `SELECT h.*, b.name_en AS book_name_en
     FROM hadiths h
     JOIN hadith_books b ON b.slug = h.book_slug
     ${where}
     ORDER BY h.book_slug ASC, h.hadith_number ASC
     LIMIT ? OFFSET ?`,
    [...params, pageSize, offset]
  );

  const countRow = await queryOne<{ total: number }>(
    `SELECT COUNT(*) AS total FROM hadiths h ${where}`,
    params
  );

  return { hadiths, total: Number(countRow?.total ?? 0) };
}

export async function getDailyHighlights(): Promise<{
  verse: (Verse & { surah_name_en?: string; surah_name_ar?: string }) | null;
  hadith: (Hadith & { book_name_en?: string }) | null;
}> {
  const dayIndex = Math.floor(Date.now() / 86400000);

  const vCount = await queryOne<{ total: number }>("SELECT COUNT(*) AS total FROM verses");
  let verse: (Verse & { surah_name_en?: string; surah_name_ar?: string }) | null = null;
  if (vCount && vCount.total > 0) {
    const offset = dayIndex % Number(vCount.total);
    verse = await queryOne(
      `SELECT v.*, s.name_en AS surah_name_en, s.name_ar AS surah_name_ar
       FROM verses v JOIN surahs s ON s.id = v.surah_id
       LIMIT 1 OFFSET ?`,
      [offset]
    );
  }

  const hCount = await queryOne<{ total: number }>("SELECT COUNT(*) AS total FROM hadiths");
  let hadith: (Hadith & { book_name_en?: string }) | null = null;
  if (hCount && hCount.total > 0) {
    const offset = dayIndex % Number(hCount.total);
    hadith = await queryOne(
      `SELECT h.*, b.name_en AS book_name_en
       FROM hadiths h JOIN hadith_books b ON b.slug = h.book_slug
       LIMIT 1 OFFSET ?`,
      [offset]
    );
  }

  return { verse, hadith };
}

export async function getNamesOfAllah(): Promise<NameOfAllah[]> {
  return query<NameOfAllah>("SELECT * FROM names_of_allah ORDER BY id ASC");
}
