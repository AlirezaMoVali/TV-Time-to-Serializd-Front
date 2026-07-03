import type { Locale } from "./locale";
import type { createTranslator } from "./messages";

type Translator = ReturnType<typeof createTranslator>;

interface PatternRule {
  re: RegExp;
  fa: (...args: string[]) => string;
}

const EXACT_FA: Record<string, string> = {
  "too many requests": "درخواست زیاد بود. کمی صبر کن.",
  "failed to start migration": "شروع نشد.",
  "invalid job id": "کد کار درست نیست.",
  "migration job not found": "این کار پیدا نشد.",
  "job not found": "کار پیدا نشد.",
  "tv time credentials verified": "TV Time اوکی بود.",
  "serializd credentials verified": "Serializd اوکی بود.",
  "tv time session refreshed": "وارد حساب TV Time شدیم.",
  "serializd session refreshed": "وارد حساب Serializd شدیم.",
  "starting migration…": "داریم شروع می‌کنیم…",
  "waiting in migration queue…": "تو صف منتظری…",
  "refreshing tv time session…": "داریم وارد TV Time می‌شیم…",
  "refreshing serializd session…": "داریم وارد Serializd می‌شیم…",
  "gathering shows and watch history from tv time…":
    "داریم لیست سریال‌هاتو از TV Time درمیاریم…",
  "reading serializd library and resolving show ids…":
    "داریم Serializd رو چک می‌کنیم و ID سریال‌ها رو پیدا می‌کنیم…",
  "fetching followed series and anime from tv time…":
    "داریم فالوها رو از TV Time می‌گیریم…",
  "fetching watch history from tv time…":
    "داریم تاریخچه تماشات رو می‌گیریم…",
  "fetching episode details…": "داریم جزئیات قسمت‌ها رو می‌گیریم…",
  "saving tv time dump to database…": "داریم کپی TV Time رو ذخیره می‌کنیم…",
};

const PATTERN_RULES: PatternRule[] = [
  {
    re: /^TV Time login failed: (.+)$/i,
    fa: (detail) => `TV Time: ورود نشد (${detail})`,
  },
  {
    re: /^Serializd login failed: (.+)$/i,
    fa: (detail) => `Serializd: ورود نشد (${detail})`,
  },
  {
    re: /^Gathered (\d+) shows from TV Time$/i,
    fa: (n) => `${n} سریال از TV Time گرفته شد`,
  },
  {
    re: /^Migration complete: (\d+) total, (\d+) already in Serializd, (\d+) newly added, (\d+) not found$/i,
    fa: (total, already, added, missing) =>
      `تمام: ${total} تا، ${already} از قبل تو Serializd، ${added} تازه اضافه شد، ${missing} پیدا نشد`,
  },
  {
    re: /^Waiting in migration queue \(position (\d+), (\d+) ahead, ~(\d+)m\)…?$/i,
    fa: (pos, ahead, mins) =>
      `تو صف: نفر ${pos}، ${ahead} نفر جلوتر، حدود ${mins} دقیقه`,
  },
  {
    re: /^Waiting in migration queue \(position (\d+), (\d+) ahead, ~(\d+)s\)…?$/i,
    fa: (pos, ahead, secs) =>
      `تو صف: نفر ${pos}، ${ahead} نفر جلوتر، حدود ${secs} ثانیه`,
  },
  {
    re: /^Request failed \((\d+)\)$/i,
    fa: (status) => `خطا (${status})`,
  },
  {
    re: /^Importing shows \((\d+)\/(\d+)\)$/i,
    fa: (done, total) => `داریم به Serializd اضافه می‌کنیم (${done}/${total})`,
  },
  {
    re: /^Adding to Serializd: (.+) \((\d+)\/(\d+)\)$/i,
    fa: (name, done, total) => `${name} (${done}/${total})`,
  },
  {
    re: /^Resolving TMDB IDs \((\d+)\/(\d+)\)$/i,
    fa: (done, total) => `داریم ID سریال‌ها رو پیدا می‌کنیم (${done}/${total})`,
  },
  {
    re: /^Checking: (.+) \((\d+)\/(\d+)\)$/i,
    fa: (name, done, total) => `داریم ${name} رو چک می‌کنیم (${done}/${total})`,
  },
  {
    re: /^Fetching episodes: (.+) \((\d+)\/(\d+)\)$/i,
    fa: (name, done, total) => `${name} (${done}/${total})`,
  },
  {
    re: /^Fetching episode details \((\d+)\/(\d+)\)$/i,
    fa: (done, total) => `جزئیات قسمت‌ها (${done}/${total})`,
  },
  {
    re: /^Fetched (\d+) series$/i,
    fa: (n) => `${n} سریال`,
  },
  {
    re: /^Fetched (\d+) anime$/i,
    fa: (n) => `${n} انیمه`,
  },
  {
    re: /^Found (\d+) followed shows$/i,
    fa: (n) => `${n} سریال فالو`,
  },
  {
    re: /^Fetched (\d+) watch records$/i,
    fa: (n) => `${n} رکورد تماشا`,
  },
  {
    re: /^Watch history page (\d+) \((\d+) records\)$/i,
    fa: (page, records) => `صفحه ${page} تماشا (${records} رکورد)`,
  },
  {
    re: /^Saving to database: (.+) \((\d+)\/(\d+)\)$/i,
    fa: (name, done, total) => `ذخیره ${name} (${done}/${total})`,
  },
  {
    re: /^Saving to database \((\d+)\/(\d+)\)$/i,
    fa: (done, total) => `ذخیره (${done}/${total})`,
  },
  {
    re: /^Imported to Serializd \((.+)\): (.+)$/i,
    fa: (_status, name) => `اضافه شد: ${name}`,
  },
  {
    re: /^Skipped already in Serializd: (.+) \(tvdb=(.+)\)$/i,
    fa: (name) => `از قبل بود: ${name}`,
  },
  {
    re: /^Import failed for (.+) \(tvdb=(.+)\): (.+)$/i,
    fa: (name) => `اضافه نشد: ${name}`,
  },
  {
    re: /^TMDB not found: (.+) \(tvdb=(.+)\)$/i,
    fa: (name) => `TMDB پیدا نشد: ${name}`,
  },
];

export function translateServerText(text: string, locale: Locale): string {
  if (!text || locale === "en") return text;

  const trimmed = text.trim();
  const exact = EXACT_FA[trimmed.toLowerCase()];
  if (exact) return exact;

  for (const rule of PATTERN_RULES) {
    const match = trimmed.match(rule.re);
    if (match) {
      return rule.fa(...match.slice(1));
    }
  }

  return trimmed;
}

export function localizedWaitLabel(
  seconds: number | undefined,
  t: Translator["t"],
  formatNumber: Translator["formatNumber"],
): string {
  if (!seconds || seconds <= 0) return t("queue.soon");
  if (seconds < 60) {
    return t("queue.waitSeconds", { seconds: formatNumber(seconds) });
  }
  const mins = Math.ceil(seconds / 60);
  if (mins === 1) return t("queue.waitOneMin");
  return t("queue.waitMinutes", { minutes: formatNumber(mins) });
}
