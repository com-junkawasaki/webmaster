export const languages = {
  en: 'English',
  ja: '日本語',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'en';

export const ui = {
  en: {
    'nav.writing': 'Sections',
    'research.title': 'Research',
    'research.description': 'Research questions, study designs, and progress.',
    'research.navigation': 'Research pages',
    'site.title': 'Jun Kawasaki',
    'site.tagline': 'Good Vibes For Children.',
    'nav.back': 'Jun Kawasaki.',
    'posts.latest': 'Latest',
    'posts.all': 'Posts',
    'notes.title': 'Learning Notes',
    'notes.description': 'A working notebook for comparisons, experiments, and diagrams worth revisiting.',
    'notes.navigation': 'Learning note navigation',
    'footer.rights': 'All rights reserved by Jun Kawasaki. @CC BY-NC-SA',
    'lang.switch': '日本語',
  },
  ja: {
    'nav.writing': 'サイトのセクション',
    'research.title': '研究',
    'research.description': '研究の問い、検証計画、進捗を記録しています。',
    'research.navigation': '研究の案内',
    'site.title': 'Jun Kawasaki',
    'site.tagline': 'Good Vibes For Children.',
    'nav.back': 'Jun Kawasaki.',
    'posts.latest': '最新',
    'posts.all': '記事一覧',
    'notes.title': '学習ノート',
    'notes.description': '調べたこと、試したこと、あとで見返したい図や比較を残すノート。',
    'notes.navigation': '学習ノートの案内',
    'footer.rights': 'All rights reserved by Jun Kawasaki. @CC BY-NC-SA',
    'lang.switch': 'English',
  },
} as const;

export const writingSections = ['research', 'notes'] as const;
export type WritingSection = (typeof writingSections)[number];
