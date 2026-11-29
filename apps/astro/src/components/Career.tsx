import type { Locale } from '../i18n/locales';

const careerData = [
  {
    period: "2024 - Present",
    company: "Niigata University Graduate School of Medical and Dental Sciences Department of Biofunction Regulation and Systems Brain Pathology",
    description: "Medical Doctoral Course",
  },
  {
    period: "2017 - 2022",
    company: "Kyoto - Tendai, Enryakuji Temple on Mount Hiei, Mana, Daishuji Temple",
    description: "Buddhist Scholar",
  },
  {
    period: "2010 - 2014",
    company: "Keio University",
    description: "Faculty of Letters, Department of Philosophy, Philosophy of Science",
  }
];

const translations = {
  es: {
    heading: "Trayectoria",
    entries: [
      {
        period: "2024 – actualidad",
        company: "Universidad de Niigata, Escuela de Posgrado de Ciencias Médicas y Odontológicas, Departamento de Regulación Biofuncional y Patología Cerebral de Sistemas",
        description: "Doctorado en Medicina",
      },
      {
        period: "2017–2022",
        company: "Kioto · Escuela Tendai, Enryaku-ji en el monte Hiei, Mana y Daishu-ji",
        description: "Estudioso del budismo",
      },
      {
        period: "2010–2014",
        company: "Universidad de Keiō",
        description: "Facultad de Letras, Departamento de Filosofía, Filosofía de la Ciencia",
      },
    ],
  },
  'zh-hans': {
    heading: "经历",
    entries: [
      {
        period: "2024 年至今",
        company: "新潟大学医齿学综合研究科 · 生物功能调控与系统脑病理学",
        description: "医学博士课程",
      },
      {
        period: "2017–2022 年",
        company: "京都 · 天台宗、比叡山延历寺、Mana、大寿寺",
        description: "佛教学者",
      },
      {
        period: "2010–2014 年",
        company: "庆应义塾大学",
        description: "文学部哲学系 · 科学哲学",
      },
    ],
  },
};

export default function Career({ locale }: { locale: Locale }) {
  const copy = locale === 'es' || locale === 'zh-hans'
    ? translations[locale]
    : { heading: "Career", entries: careerData };
  return (
    <section lang={locale === "ja" ? "en" : undefined}>
      <h2
        style={{
          fontSize: '1.5em',
          fontWeight: 600,
          paddingBottom: '0.3em',
          borderBottom: '1px solid #d0d7de',
          marginTop: 0,
          marginBottom: '1em',
          fontFamily: "'Noto Sans JP', 'Poppins', ui-sans-serif, system-ui, sans-serif",
        }}
        className="md-career-heading"
      >
        {copy.heading}
      </h2>

      <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
        {copy.entries.map((item, index) => (
          <li
            key={index}
            style={{
              padding: '0.75em 0',
              borderBottom: index < careerData.length - 1 ? '1px solid #d8dee4' : 'none',
            }}
            className="md-career-item"
          >
            <strong
              style={{
                fontWeight: 600,
                fontFamily: "'Noto Sans JP', 'Poppins', ui-sans-serif, system-ui, sans-serif",
              }}
            >
              {item.company}
            </strong>
            <br />
            <span
              style={{
                color: '#57606a',
                fontSize: '0.875em',
                fontFamily: "'Poppins', 'Noto Sans JP', ui-sans-serif, system-ui, sans-serif",
              }}
              className="md-career-meta"
            >
              {item.period} &mdash; {item.description}
            </span>
          </li>
        ))}
      </ul>

      <style>{`
        body[data-mode="dark"] .md-career-heading {
          border-bottom-color: #30363d !important;
        }
        body[data-mode="dark"] .md-career-item {
          border-bottom-color: #21262d !important;
        }
        body[data-mode="dark"] .md-career-meta {
          color: #8b949e !important;
        }
      `}</style>
    </section>
  );
}
