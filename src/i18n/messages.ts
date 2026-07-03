import type { Locale } from './locale';

export type TranslationParams = Record<string, string | number>;

export interface Messages {
  meta: { title: string; description: string };
  lang: { switchToEn: string; switchToFa: string; label: string };
  header: { kicker: string; title: string; lede: string };
  disclaimer: {
    title: string;
    body: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
  };
  footer: { session: string };
  share: {
    title: string;
    lead: string;
    button: string;
    copied: string;
    clipboard: string;
  };
  donate: {
    title: string;
    lead: string;
    copy: string;
    copied: string;
    rial: string;
    btc: string;
    usdtBep20: string;
    usdcPol: string;
    ton: string;
  };
  form: {
    email: string;
    password: string;
    dumpLabel: string;
    exportFormat: string;
    formatJson: string;
    formatCsv: string;
    formatBoth: string;
    showPassword: string;
    hidePassword: string;
    startMigration: string;
    verifying: string;
    tryAgainIn: string;
    footnote: string;
  };
  validation: {
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    checkTvtimeLogin: string;
    checkSerializdLogin: string;
  };
  errors: {
    tooManyAttempts: string;
    startFailed: string;
    requestFailed: string;
  };
  progress: {
    statusLabel: string;
    queuedTitle: string;
    runningTitle: string;
    job: string;
    copy: string;
    copied: string;
    alreadyInSerializd: string;
    notFoundOnSerializd: string;
    showLog: string;
    hideLog: string;
    verifyingCredentials: string;
  };
  queue: {
    waiting: string;
    position: string;
    slotsInUse: string;
    soon: string;
    waitSeconds: string;
    waitOneMin: string;
    waitMinutes: string;
  };
  steps: {
    ariaLabel: string;
    tvtimeLogin: string;
    serializdLogin: string;
    gatherShows: string;
    checkImport: string;
    summary: string;
    phaseFollows: string;
    phaseWatches: string;
    phaseEpisodes: string;
    phaseDump: string;
    checkingExisting: string;
    importing: string;
    loginFailedGeneric: string;
  };
  summary: {
    title: string;
    lead: string;
    totalTvtime: string;
    alreadyTracked: string;
    newlyAdded: string;
    notMatched: string;
    notFoundHeading: string;
    exportSnapshot: string;
    downloadJson: string;
    downloadCsv: string;
    migrateAnother: string;
  };
  failed: {
    title: string;
    lead: string;
    retry: string;
    loginTitle: string;
    loginLead: string;
    fixNow: string;
    returningToForm: string;
  };
}

export const en: Messages = {
  meta: {
    title: 'TV Time → Serializd',
    description: 'Move your TV Time watch history to Serializd in one guided migration.',
  },
  lang: {
    switchToEn: 'English',
    switchToFa: 'فارسی',
    label: 'Language',
  },
  header: {
    kicker: 'TV Time to Serializd',
    title: 'Move your watch history before TV Time goes offline',
    lede: 'One session, both accounts verified up front. Watch live progress as your shows import, with the same yellow-bar feel you know from TV Time.',
  },
  disclaimer: {
    title: 'Privacy',
    body: 'We only keep what this migration needs to run. Nothing else is stored for other purposes.',
    bullet1: 'Email addresses are one-way hashed. We never store them in plain text.',
    bullet2: 'Session tokens are deleted as soon as the import finishes.',
    bullet3: 'Passwords are used once to verify your accounts and are not retained.',
  },
  footer: {
    session:
      'Progress resumes if you refresh. Switch language anytime, or share links with ?lang=fa or ?lang=en.',
  },
  share: {
    title: 'Share this tool',
    lead: 'Know someone still tracking shows on TV Time? Send them the link.',
    button: 'Copy message & link',
    copied: 'Copied. Paste anywhere',
    clipboard:
      'Move your TV Time library to Serializd before the app goes offline. Free, live progress, nothing kept after import.',
  },
  donate: {
    title: 'Support this tool',
    lead: 'If this saved you time, you can chip in. Crypto only on this page.',
    copy: 'Copy',
    copied: 'Copied',
    rial: 'Rial (Iran)',
    btc: 'BTC',
    usdtBep20: 'USDT/BEP20',
    usdcPol: 'USDC/POL',
    ton: 'TON',
  },
  form: {
    email: 'Email',
    password: 'Password',
    dumpLabel: 'Save a TV Time export snapshot during migration',
    exportFormat: 'Export format',
    formatJson: 'JSON',
    formatCsv: 'CSV',
    formatBoth: 'Both',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    startMigration: 'Start migration',
    verifying: 'Verifying and starting...',
    tryAgainIn: 'Try again in {{seconds}}s',
    footnote: 'Credentials are sent once to verify both accounts, then cleared from this page.',
  },
  validation: {
    emailRequired: 'Email is required',
    emailInvalid: 'Enter a valid email address',
    passwordRequired: 'Password is required',
    checkTvtimeLogin: 'Check your TV Time login',
    checkSerializdLogin: 'Check your Serializd login',
  },
  errors: {
    tooManyAttempts: 'Too many attempts. Try again in {{seconds}} seconds.',
    startFailed: 'Could not start migration. Try again.',
    requestFailed: 'Request failed ({{status}})',
  },
  progress: {
    statusLabel: 'Migration in progress',
    queuedTitle: 'Your library is in line',
    runningTitle: 'Moving your shows to Serializd',
    job: 'Job',
    copy: 'Copy',
    copied: 'Copied',
    alreadyInSerializd: '{{count}} already in Serializd',
    notFoundOnSerializd: '{{count}} not found on Serializd',
    showLog: 'Show log',
    hideLog: 'Hide log',
    verifyingCredentials: 'Verifying credentials with TV Time and Serializd...',
  },
  queue: {
    waiting: 'Waiting in queue',
    position: 'Position {{position}} · {{ahead}} ahead · {{wait}}',
    slotsInUse: '{{used}} of {{max}} migration slots in use',
    soon: 'soon',
    waitSeconds: '~{{seconds}}s',
    waitOneMin: '~1 min',
    waitMinutes: '~{{minutes}} min',
  },
  steps: {
    ariaLabel: 'Migration steps',
    tvtimeLogin: 'Signed in to TV Time',
    serializdLogin: 'Signed in to Serializd',
    gatherShows: 'Pulling your show list',
    checkImport: 'Checking and adding to Serializd',
    summary: 'Done',
    phaseFollows: 'Follows',
    phaseWatches: 'Watch history',
    phaseEpisodes: 'Episode details',
    phaseDump: 'Saving TV Time dump',
    checkingExisting: 'Checking duplicates',
    importing: 'Adding to Serializd',
    loginFailedGeneric: "Couldn't sign in — check your email and password",
  },
  summary: {
    title: 'Migration complete',
    lead: 'Your TV Time library has been processed. Review the breakdown below.',
    totalTvtime: 'Shows in your TV Time library',
    alreadyTracked: 'Already tracked in Serializd',
    newlyAdded: 'Newly added to Serializd',
    notMatched: 'Could not match on Serializd',
    notFoundHeading: 'Shows not found on Serializd',
    exportSnapshot: 'TV Time export snapshot',
    downloadJson: 'Download JSON',
    downloadCsv: 'Download CSV',
    migrateAnother: 'Migrate another account',
  },
  failed: {
    title: 'Migration stopped',
    lead: 'Something went wrong before your library could finish importing. Your credentials were not saved.',
    retry: 'Try again',
    loginTitle: 'Sign-in failed',
    loginLead: 'The account below could not be verified. You will return to the credential form in a moment.',
    fixNow: 'Fix credentials now',
    returningToForm: 'Opening credential form…',
  },
};

export const fa: Messages = {
  meta: {
    title: 'TV Time → Serializd',
    description: 'سریال‌هات رو از TV Time به Serializd ببر.',
  },
  lang: {
    switchToEn: 'English',
    switchToFa: 'فارسی',
    label: 'زبان',
  },
  header: {
    kicker: 'TV Time به Serializd',
    title: 'قبل از بسته شدن TV Time، سریال‌هات رو ببر Serializd',
    lede: 'یک‌بار هر دو اکانتت رو چک می‌کنیم. بعد پیشرفت رو زنده می‌بینی، با همون رنگ زرد آشنای TV Time.',
  },
  disclaimer: {
    title: 'حریم خصوصی',
    body: 'فقط چیزایی که برای این کار لازمه رو نگه می‌داریم. بقیه رو ذخیره نمی‌کنیم.',
    bullet1: 'ایمیل‌ها ذخیره نمی‌شن و فقط یه طرفه hashed می‌شن. (برای تکراری انجام ندادن کار)',
    bullet2: 'توکن‌ها هر بار که کار تموم شد به صورت خودکار پاک می‌شن.',
    bullet3: 'رمز فقط یک بار برای ورود به هر دو اکانت استفاده می‌شه و نگه داشته نمی‌شه.',
  },
  footer: {
    session: 'با رفرش کار از همون‌جا ادامه پیدا می‌کنه. میتونی این صفحه رو ببندی و بعدا باز کنی.',
  },
  share: {
    title: 'به بقیه هم بگو',
    lead: 'یکی دیگه هم TV Time داره؟ این لینک رو براش بفرست.',
    button: 'کپی متن + لینک',
    copied: 'کپی شد. هر جا خواستی paste کن',
    clipboard:
      'سریال‌هات رو قبل از بسته شدن TV Time ببر Serializd. رایگانه، پیشرفتش رو زنده می‌بینی.',
  },
  donate: {
    title: 'حمایت',
    lead: 'اگه به دردت خورد، می‌تونی حمایت کنی.',
    copy: 'کپی',
    copied: 'کپی شد',
    rial: 'ریالی',
    btc: 'BTC',
    usdtBep20: 'USDT/BEP20',
    usdcPol: 'USDC/POL',
    ton: 'TON',
  },
  form: {
    email: 'ایمیل',
    password: 'رمز',
    dumpLabel: 'کپی TV Time هم ذخیره بشه',
    exportFormat: 'فرمت فایل',
    formatJson: 'JSON',
    formatCsv: 'CSV',
    formatBoth: 'هر دو',
    showPassword: 'نمایش رمز',
    hidePassword: 'پنهان کردن رمز',
    startMigration: 'شروع',
    verifying: 'داره چک می‌کنه...',
    tryAgainIn: '{{seconds}} ثانیه دیگه دوباره امتحان کن',
    footnote:
      'ایمیل و رمز یه‌بار برای login به TV Time و Serializd فرستاده می‌شه و بعد از این صفحه پاک می‌شه.',
  },
  validation: {
    emailRequired: 'ایمیل رو بنویس',
    emailInvalid: 'ایمیل درست نیست',
    passwordRequired: 'رمز رو بنویس',
    checkTvtimeLogin: 'TV Time: ایمیل یا رمز غلطه',
    checkSerializdLogin: 'Serializd: ایمیل یا رمز غلطه',
  },
  errors: {
    tooManyAttempts: 'زیاد امتحان کردی. {{seconds}} ثانیه صبر کن.',
    startFailed: 'شروع نشد. دوباره امتحان کن.',
    requestFailed: 'خطا ({{status}})',
  },
  progress: {
    statusLabel: 'داره انجام می‌شه',
    queuedTitle: 'الان نوبتت نیست، تو صفی',
    runningTitle: 'داریم سریال‌هات رو می‌بریم Serializd',
    job: 'شناسه عملیات',
    copy: 'کپی',
    copied: 'کپی شد',
    alreadyInSerializd: '{{count}} تا از قبل تو Serializd بود',
    notFoundOnSerializd: '{{count}} تا تو Serializd پیدا نشد',
    showLog: 'لاگ',
    hideLog: 'بستن لاگ',
    verifyingCredentials: 'داریم TV Time و Serializd رو چک می‌کنیم...',
  },
  queue: {
    waiting: 'تو صف',
    position: 'نفر {{position}} · {{ahead}} نفر جلوتر · {{wait}}',
    slotsInUse: '{{used}} از {{max}} slot پره',
    soon: 'الان',
    waitSeconds: 'حدود {{seconds}} ثانیه',
    waitOneMin: 'حدود ۱ دقیقه',
    waitMinutes: 'حدود {{minutes}} دقیقه',
  },
  steps: {
    ariaLabel: 'مراحل',
    tvtimeLogin: 'وارد حساب TV Time ات شدیم',
    serializdLogin: 'وارد حساب Serializd ات شدیم',
    gatherShows: 'داریم لیست سریال‌هاتو درمیاریم',
    checkImport: 'داریم بررسی و به Serializd اضافه می‌کنیم',
    summary: 'تموم شد',
    phaseFollows: 'سریال‌هایی که دنبال می‌کنی',
    phaseWatches: 'تاریخچه تماشا',
    phaseEpisodes: 'جزئیات قسمت‌ها',
    phaseDump: 'کپی کردن تاریخچه TV Time',
    checkingExisting: 'چک کردن تکراری‌ها',
    importing: 'اضافه کردن به Serializd',
    loginFailedGeneric: 'ورود نشد — ایمیل یا رمز رو چک کن',
  },
  summary: {
    title: 'تموم شد',
    lead: 'کارت با TV Time تموم شد. خلاصه‌ش رو این پایین ببین.',
    totalTvtime: 'کل سریال‌های TV Time',
    alreadyTracked: 'از قبل تو Serializd بودن',
    newlyAdded: 'تازه اضافه شدن',
    notMatched: 'پیدا نشدن',
    notFoundHeading: 'سریال‌هایی که تو Serializd پیدا نشدن',
    exportSnapshot: 'کپی TV Time',
    downloadJson: 'دانلود JSON',
    downloadCsv: 'دانلود CSV',
    migrateAnother: 'یه اکانت دیگه',
  },
  failed: {
    title: 'قطع شد',
    lead: 'وسط کار خطا داد. ایمیل و رمز ذخیره نشده.',
    retry: 'دوباره',
    loginTitle: 'ورود نشد',
    loginLead: 'اکانت پایین تأیید نشد. چند لحظه دیگه برمی‌گردی به فرم.',
    fixNow: 'الان درستش کن',
    returningToForm: 'داریم فرم ورود رو باز می‌کنیم…',
  },
};

export const messages = { en, fa } as const;

type PathImpl<T, K extends keyof T> = K extends string
  ? T[K] extends string
    ? K
    : T[K] extends readonly string[]
      ? K
      : T[K] extends Record<string, unknown>
        ? `${K}.${PathImpl<T[K], keyof T[K]> & string}`
        : never
  : never;

export type MessageKey = PathImpl<Messages, keyof Messages>;

function getNested(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const value = params[key];
    return value === undefined ? `{{${key}}}` : String(value);
  });
}

export function createTranslator(locale: Locale) {
  const dict = messages[locale];

  function t(key: MessageKey, params?: TranslationParams): string {
    const value = getNested(dict as unknown as Record<string, unknown>, key);
    if (typeof value === 'string') return interpolate(value, params);
    return key;
  }

  function formatNumber(value: number): string {
    return value.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en');
  }

  return { t, formatNumber, locale };
}
