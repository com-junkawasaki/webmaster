import { defineCollection, z } from 'astro:content';
import { defaultContentLocales, locales, type Locale } from '../i18n/locales';

const localizedObject = z.object({
  en: z.string(),
  ja: z.string(),
  es: z.string().optional(),
  'zh-hans': z.string().optional(),
});
const localizedString = z.union([z.string(), localizedObject]);
const contentLocales = z.array(z.enum(locales)).min(1).refine(
  (available) => new Set(available).size === available.length,
  'Content locales must be unique',
).optional();

type LocalizedText = z.infer<typeof localizedString>;

function checkTranslations(
  data: { locales?: Locale[]; title: LocalizedText; excerpt: LocalizedText; topic?: LocalizedText },
  context: z.RefinementCtx,
) {
  const fields = { title: data.title, excerpt: data.excerpt, topic: data.topic };
  for (const locale of data.locales ?? defaultContentLocales) {
    if (defaultContentLocales.includes(locale)) continue;
    for (const [key, text] of Object.entries(fields)) {
      if (text === undefined) continue;
      if (typeof text === 'string' || !text[locale]?.trim()) {
        context.addIssue({ code: 'custom', path: [key, locale], message: `Missing ${locale} translation` });
      }
    }
  }
}

const writingSchema = z.object({
  title: localizedObject,
  excerpt: localizedObject,
  topic: localizedObject,
  date: z.string().date(),
  locales: contentLocales,
}).superRefine(checkTranslations);

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: localizedString,
    date: z.string(),
    author: z.object({
      name: z.string(),
      picture: z.string(),
    }),
    excerpt: localizedString,
    coverImage: z.string(),
    ogImage: z.object({
      url: z.string(),
    }),
    locales: contentLocales,
  }).superRefine(checkTranslations),
});

export const collections = {
  posts: postsCollection,
  notes: defineCollection({ type: 'content', schema: writingSchema }),
  research: defineCollection({ type: 'content', schema: writingSchema }),
};

export default collections;
