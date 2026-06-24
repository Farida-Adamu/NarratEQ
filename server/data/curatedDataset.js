// Curated gender-equality data on Nigeria. The /api/search endpoint is
// constrained to these entries only — it never reaches out to the open web.

const topics = [
  {
    id: 'girls-schooling',
    keywords: ['school', 'education', 'secondary', 'girls', 'finish', 'complete', 'literacy', 'enrol'],
    answer: [
      {
        text: "Yes — and the gap is stark. Girls in Nigeria's North East and North West are far less likely to finish senior secondary school than girls in the South.",
        source: 'NBS 2024',
      },
      {
        text: 'Nationally, around 1 in 4 girls who start primary school never reach senior secondary,',
        source: 'NDHS 2023',
      },
      {
        text: 'but in the North West that figure approaches 1 in 2.',
        source: 'UNICEF 2022',
      },
    ],
    answerParagraph2: [
      {
        text: 'The drivers compound one another. Early marriage pulls girls out before completion — about 30% marry before 18',
        source: 'UNICEF / NDHS 2023',
      },
      {
        text: 'while distance to schools, direct cost, and insecurity weigh most heavily on northern households.',
        source: 'World Bank 2023',
      },
      {
        text: 'Where girls stay enrolled, completion climbs sharply with household income.',
        source: 'NBS 2024',
      },
    ],
    relatedPoints: [
      { value: '76%', label: 'of out-of-school girls in Nigeria live in the North East and North West', source: 'UNICEF, 2022' },
      { value: '2.3×', label: 'a girl in the North West is more likely to never attend school than one in the South East', source: 'NBS / MICS, 2021' },
    ],
  },
  {
    id: 'elected-office',
    keywords: ['elected', 'office', 'parliament', 'assembly', 'politic', 'representation', 'government', 'vote'],
    answer: [
      {
        text: "Women remain sharply underrepresented in Nigeria's elected offices. Only a small fraction of National Assembly seats are held by women.",
        source: 'IPU 2024',
      },
      {
        text: 'The share has stayed roughly flat across recent election cycles, despite higher female voter turnout in several states.',
        source: 'NDHS 2023',
      },
    ],
    answerParagraph2: [
      {
        text: 'Party gatekeeping and the cost of campaigning are the most frequently cited barriers to women winning party nominations,',
        source: 'World Bank 2023',
      },
      {
        text: 'and quota proposals have repeatedly stalled in the National Assembly.',
        source: 'NBS 2024',
      },
    ],
    relatedPoints: [
      { value: '4.4%', label: 'of seats in the National Assembly are held by women', source: 'IPU, 2024' },
      { value: '1', label: 'of 36 state governors elected has been a woman since 1999', source: 'IPU, 2024' },
    ],
  },
  {
    id: 'maternal-mortality',
    keywords: ['maternal', 'mortality', 'childbirth', 'pregnan', 'death', 'health', 'birth'],
    answer: [
      {
        text: "Nigeria's maternal mortality rate is among the highest in the world, and it varies sharply by state.",
        source: 'NBS 2024',
      },
      {
        text: 'Women in the North East and North West face substantially higher risk than those in the South West and South East.',
        source: 'NDHS 2023',
      },
    ],
    answerParagraph2: [
      {
        text: 'Distance to a health facility and the density of skilled health workers explain much of the gap,',
        source: 'World Bank 2023',
      },
      {
        text: 'and antenatal-care coverage is the strongest single predictor of safer outcomes.',
        source: 'UNICEF / NDHS 2023',
      },
    ],
    relatedPoints: [
      { value: '1,047', label: 'maternal deaths per 100,000 live births nationally — among the world’s highest', source: 'WHO, 2023' },
      { value: '3×', label: 'higher maternal mortality risk in the North West than the South West', source: 'NDHS, 2023' },
    ],
  },
];

const defaultTopic = topics[0];

function findTopic(query) {
  const q = (query || '').toLowerCase();
  const match = topics.find((t) => t.keywords.some((k) => q.includes(k)));
  return match || defaultTopic;
}

module.exports = { topics, findTopic };
