-- Database schema for Islamic Muhammad (islamemuhammad.com)
-- Charset utf8mb4 ensures full support for Arabic diacritics, Urdu Nastaliq, and English.

CREATE TABLE IF NOT EXISTS surahs (
  id INT NOT NULL PRIMARY KEY,
  name_ar VARCHAR(100) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_translit VARCHAR(100) NOT NULL,
  revelation_place VARCHAR(30) NOT NULL DEFAULT 'makkah',
  verses_count INT NOT NULL DEFAULT 0,
  audio_url VARCHAR(500) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS verses (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  surah_id INT NOT NULL,
  verse_number INT NOT NULL,
  verse_key VARCHAR(20) NOT NULL,
  text_ar LONGTEXT NOT NULL,
  text_en LONGTEXT NULL,
  text_ur LONGTEXT NULL,
  audio_url VARCHAR(500) NULL,
  tafsir_en LONGTEXT NULL,
  tafsir_ur LONGTEXT NULL,
  words_json JSON NULL,
  UNIQUE KEY uq_surah_verse (surah_id, verse_number),
  KEY idx_verse_key (verse_key),
  FULLTEXT KEY ft_verse_text (text_en, text_ur, text_ar)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS hadith_books (
  slug VARCHAR(64) NOT NULL PRIMARY KEY,
  name_en VARCHAR(150) NOT NULL,
  name_ur VARCHAR(150) NULL,
  name_ar VARCHAR(150) NULL,
  total_hadiths INT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS hadith_chapters (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  book_slug VARCHAR(64) NOT NULL,
  chapter_number INT NOT NULL,
  title_en VARCHAR(500) NULL,
  title_ur VARCHAR(500) NULL,
  title_ar VARCHAR(500) NULL,
  hadith_count INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_book_chapter (book_slug, chapter_number),
  KEY idx_book_slug (book_slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS hadiths (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  book_slug VARCHAR(64) NOT NULL,
  chapter_number INT NOT NULL DEFAULT 0,
  hadith_number INT NOT NULL,
  text_ar LONGTEXT NULL,
  text_en LONGTEXT NULL,
  text_ur LONGTEXT NULL,
  grade VARCHAR(150) NULL,
  reference_text VARCHAR(255) NULL,
  UNIQUE KEY uq_book_hadith (book_slug, hadith_number),
  KEY idx_book_chapter (book_slug, chapter_number),
  FULLTEXT KEY ft_hadith_text (text_en, text_ur, text_ar)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS names_of_allah (
  id INT NOT NULL PRIMARY KEY,
  name_ar VARCHAR(100) NOT NULL,
  transliteration VARCHAR(100) NOT NULL,
  meaning_en VARCHAR(255) NOT NULL,
  meaning_ur VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
