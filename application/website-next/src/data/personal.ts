import type { Locale } from '@/i18n/types';

type Text = Record<Locale, string>;

export type Book = {
  title: string;
  author: string;
  year: number;
  /** Open Library cover id: https://covers.openlibrary.org/b/id/<id>-M.jpg */
  coverId: number;
  summary: Text;
};

export type Party = { name: string; where: Text; note: Text };

/** The political view shown in the Personal section. The view and the party choices are the site owner's. */
export const politics: {
  name: Text;
  intro: Text;
  what: Record<Locale, string[]>;
  goals: Record<Locale, string[]>;
  parties: Party[];
  partiesNote: Text;
} = {
  name: {
    en: 'Left-wing pragmatism',
    nl: 'Links pragmatisme',
    id: 'Pragmatisme kiri',
  },
  intro: {
    en: 'Left-wing goals, judged by what works. I care about fairness, public goods and the planet, and I would rather back a reform that measurably helps people than defend an ideology that sounds pure.',
    nl: 'Linkse doelen, beoordeeld op wat werkt. Ik geef om eerlijkheid, publieke voorzieningen en de planeet, en steun liever een hervorming die mensen aantoonbaar helpt dan een ideologie die zuiver klinkt.',
    id: 'Tujuan kiri, dinilai dari apa yang berhasil. Saya peduli pada keadilan, layanan publik, dan bumi, dan saya lebih memilih mendukung reformasi yang terbukti membantu orang daripada membela ideologi yang terdengar murni.',
  },
  what: {
    en: [
      'Progressive aims: less poverty and inequality, strong public services and a liveable planet.',
      'Evidence over dogma: policies are tested, measured and changed when the data say they do not work.',
      'Step-by-step reform through democratic institutions, not revolution or cynicism.',
      'Markets where they serve people, public action where they do not.',
    ],
    nl: [
      'Progressieve doelen: minder armoede en ongelijkheid, sterke publieke voorzieningen en een leefbare planeet.',
      'Bewijs boven dogma: beleid wordt getest, gemeten en aangepast als de data laten zien dat het niet werkt.',
      'Hervorming stap voor stap, via democratische instituties, niet via revolutie of cynisme.',
      'De markt waar die mensen dient, publiek ingrijpen waar dat niet zo is.',
    ],
    id: [
      'Tujuan progresif: kemiskinan dan ketimpangan yang lebih rendah, layanan publik yang kuat, dan bumi yang layak huni.',
      'Bukti di atas dogma: kebijakan diuji, diukur, dan diubah bila data menunjukkan kebijakan itu tidak berhasil.',
      'Reformasi bertahap melalui lembaga demokratis, bukan revolusi atau sinisme.',
      'Pasar ketika pasar melayani orang, tindakan publik ketika tidak.',
    ],
  },
  goals: {
    en: [
      'Universal healthcare, education and public transport.',
      'Climate and nature protection with a just transition for workers and communities.',
      'Fair work and a real safety net, open to tested ideas such as basic income.',
      'Inclusive institutions: rule of law, a free press and fighting corruption.',
      'Liveable, walkable cities that can pay for themselves.',
    ],
    nl: [
      'Toegankelijke zorg, onderwijs en openbaar vervoer voor iedereen.',
      'Bescherming van klimaat en natuur, met een rechtvaardige transitie voor werkenden en gemeenschappen.',
      'Eerlijk werk en een echt sociaal vangnet, met ruimte voor geteste ideeën zoals een basisinkomen.',
      'Inclusieve instituties: rechtsstaat, vrije pers en strijd tegen corruptie.',
      'Leefbare, beloopbare steden die financieel op eigen benen staan.',
    ],
    id: [
      'Layanan kesehatan, pendidikan, dan transportasi umum untuk semua.',
      'Perlindungan iklim dan alam dengan transisi yang adil bagi pekerja dan masyarakat.',
      'Pekerjaan yang layak dan jaring pengaman sosial yang nyata, terbuka pada gagasan yang teruji seperti pendapatan dasar.',
      'Lembaga yang inklusif: negara hukum, pers yang bebas, dan pemberantasan korupsi.',
      'Kota yang layak huni dan ramah pejalan kaki, yang mampu membiayai dirinya sendiri.',
    ],
  },
  parties: [
    {
      name: 'PDI Perjuangan',
      where: { en: 'Indonesia', nl: 'Indonesië', id: 'Indonesia' },
      note: {
        en: 'The largest party usually placed on the centre-left, with a nationalist, Marhaenist base.',
        nl: 'De grootste partij die meestal centrumlinks wordt geplaatst, met een nationalistische, marhaenistische basis.',
        id: 'Partai terbesar yang biasanya ditempatkan di kiri-tengah, dengan basis nasionalis dan Marhaenis.',
      },
    },
    {
      name: 'Progressief Nederland (PRO)',
      where: { en: 'Netherlands', nl: 'Nederland', id: 'Belanda' },
      note: {
        en: 'Formerly GroenLinks-PvdA. Green and social democratic: climate action together with fair work and public services.',
        nl: 'Voorheen GroenLinks-PvdA. Groen en sociaaldemocratisch: klimaatbeleid samen met eerlijk werk en publieke voorzieningen.',
        id: 'Sebelumnya GroenLinks-PvdA. Hijau dan sosial demokrat: aksi iklim bersama pekerjaan yang adil dan layanan publik.',
      },
    },
    {
      name: 'Social democratic and labour parties',
      where: { en: 'Worldwide', nl: 'Wereldwijd', id: 'Dunia' },
      note: {
        en: 'Such as the Nordic social democrats and the Australian Labor Party: reformist, in government, judged on results.',
        nl: 'Zoals de Scandinavische sociaaldemocraten en de Australian Labor Party: hervormingsgezind, regeringspartijen, afgerekend op resultaten.',
        id: 'Seperti partai sosial demokrat di negara Nordik dan Australian Labor Party: reformis, berpengalaman memerintah, dinilai dari hasil.',
      },
    },
  ],
  partiesNote: {
    en: 'Closest in my view, not a membership. Indonesian parties differ less by ideology than European ones, so the match there is loose.',
    nl: 'Het dichtst bij, naar mijn mening; geen lidmaatschap. Indonesische partijen verschillen minder in ideologie dan Europese, dus die vergelijking is los.',
    id: 'Paling dekat menurut saya, bukan keanggotaan. Partai di Indonesia tidak terlalu berbeda secara ideologi dibanding partai di Eropa, jadi kecocokannya longgar.',
  },
};

export const books: Book[] = [
  {
    title: 'Revolusi: Indonesia and the Birth of the Modern World',
    author: 'David Van Reybrouck',
    year: 2020,
    coverId: 14612410,
    summary: {
      en: "A history of Indonesia's fight for independence, from colonial rule through the revolution of 1945 to 1949 and the Bandung Conference, told through interviews with the last eyewitnesses.",
      nl: 'De geschiedenis van de Indonesische onafhankelijkheidsstrijd, van het koloniale bewind via de revolutie van 1945 tot 1949 tot de Conferentie van Bandung, verteld via interviews met de laatste ooggetuigen.',
      id: 'Sejarah perjuangan kemerdekaan Indonesia, dari masa kolonial, revolusi 1945 sampai 1949, hingga Konferensi Asia-Afrika di Bandung, dituturkan melalui wawancara dengan para saksi mata terakhir.',
    },
  },
  {
    title: 'Utopia for Realists',
    author: 'Rutger Bregman',
    year: 2016,
    coverId: 12684144,
    summary: {
      en: 'Makes the case, with history and experiments, for a universal basic income, a shorter working week and open borders.',
      nl: 'Pleit met geschiedenis en experimenten voor een universeel basisinkomen, een kortere werkweek en open grenzen.',
      id: 'Dengan sejarah dan eksperimen, buku ini memperjuangkan pendapatan dasar universal, minggu kerja yang lebih pendek, dan perbatasan terbuka.',
    },
  },
  {
    title: 'Factfulness',
    author: 'Hans Rosling, Ola Rosling and Anna Rosling Rönnlund',
    year: 2018,
    coverId: 8186237,
    summary: {
      en: 'The world is better than most people think. Ten instincts that distort our view of it, and how to look at the data instead.',
      nl: 'De wereld is beter dan de meeste mensen denken. Tien instincten die ons beeld vertekenen, en hoe je in plaats daarvan naar de data kijkt.',
      id: 'Dunia lebih baik daripada yang dipikirkan kebanyakan orang. Sepuluh naluri yang mendistorsi pandangan kita, dan cara melihat data sebagai gantinya.',
    },
  },
  {
    title: 'The Dawn of Everything',
    author: 'David Graeber and David Wengrow',
    year: 2021,
    coverId: 11359192,
    summary: {
      en: 'Archaeology and anthropology show that early societies tried many ways of organising themselves, which upends the simple story from small bands to states.',
      nl: 'Archeologie en antropologie laten zien dat vroege samenlevingen zich op veel manieren organiseerden, wat het eenvoudige verhaal van kleine groepen naar staten onderuithaalt.',
      id: 'Arkeologi dan antropologi menunjukkan bahwa masyarakat awal mencoba banyak cara untuk mengatur diri, sehingga membantah kisah sederhana dari kelompok kecil menuju negara.',
    },
  },
  {
    title: 'Bullshit Jobs',
    author: 'David Graeber',
    year: 2018,
    coverId: 8798647,
    summary: {
      en: 'Why so many people do jobs that they themselves think are pointless, and what that says about how we value work.',
      nl: 'Waarom zoveel mensen werk doen dat ze zelf zinloos vinden, en wat dat zegt over hoe we werk waarderen.',
      id: 'Mengapa begitu banyak orang mengerjakan pekerjaan yang mereka sendiri anggap tidak berguna, dan apa artinya bagi cara kita menghargai kerja.',
    },
  },
  {
    title: 'Debt: The First 5,000 Years',
    author: 'David Graeber',
    year: 2011,
    coverId: 6299464,
    summary: {
      en: 'A history of debt and credit that challenges the myth that money grew out of barter, and shows debt as a moral and political relationship.',
      nl: 'Een geschiedenis van schuld en krediet die de mythe bestrijdt dat geld uit ruilhandel ontstond, en schuld laat zien als een morele en politieke relatie.',
      id: 'Sejarah utang dan kredit yang membantah mitos bahwa uang lahir dari barter, dan menunjukkan utang sebagai hubungan moral dan politik.',
    },
  },
  {
    title: 'Strong Towns',
    author: 'Charles L. Marohn Jr.',
    year: 2019,
    coverId: 15251198,
    summary: {
      en: 'Why the post-war pattern of suburban growth in North America cannot pay for itself, and how towns can grow back to prosperity bottom-up, in small steps.',
      nl: 'Waarom de naoorlogse suburbane groei in Noord-Amerika zichzelf niet kan bekostigen, en hoe steden van onderop, in kleine stappen, weer welvarend kunnen worden.',
      id: 'Mengapa pola pertumbuhan pinggiran kota pascaperang di Amerika Utara tidak mampu membiayai dirinya sendiri, dan bagaimana kota bisa kembali makmur dari bawah, selangkah demi selangkah.',
    },
  },
  {
    title: 'Why Nations Fail',
    author: 'Daron Acemoglu and James A. Robinson',
    year: 2012,
    coverId: 7253519,
    summary: {
      en: 'Nations prosper or fail because of their institutions: inclusive political and economic institutions build wealth, extractive ones hold it back.',
      nl: 'Landen worden welvarend of falen door hun instituties: inclusieve politieke en economische instituties bouwen welvaart op, extractieve houden die tegen.',
      id: 'Negara makmur atau gagal karena lembaganya: lembaga politik dan ekonomi yang inklusif membangun kemakmuran, sedangkan yang ekstraktif menghambatnya.',
    },
  },
  {
    title: 'Morele ambitie',
    author: 'Rutger Bregman',
    year: 2024,
    coverId: 15221130,
    summary: {
      en: 'A call to spend talent and careers on the biggest problems of our time instead of on work that does not matter. Published in English as Moral Ambition.',
      nl: 'Een oproep om talent en loopbaan te besteden aan de grootste problemen van onze tijd in plaats van aan werk dat er niet toe doet.',
      id: 'Seruan untuk mencurahkan bakat dan karier pada masalah terbesar zaman ini, bukan pada pekerjaan yang tidak berarti. Terbit dalam bahasa Inggris sebagai Moral Ambition.',
    },
  },
  {
    title: 'Humankind',
    author: 'Rutger Bregman',
    year: 2019,
    coverId: 9410738,
    summary: {
      en: 'Most people are decent. Re-examines famous experiments and stories that claim the opposite. First published in Dutch as De meeste mensen deugen.',
      nl: 'De meeste mensen deugen. Bekijkt bekende experimenten en verhalen die het tegendeel beweren opnieuw. Oorspronkelijk verschenen als De meeste mensen deugen.',
      id: 'Kebanyakan orang pada dasarnya baik. Menelaah ulang eksperimen dan kisah terkenal yang menyatakan sebaliknya. Terbit pertama kali dalam bahasa Belanda sebagai De meeste mensen deugen.',
    },
  },
  {
    title: 'Chronicles of the Avatar: the Kyoshi novels',
    author: 'F. C. Yee and Michael Dante DiMartino',
    year: 2019,
    coverId: 13269393,
    summary: {
      en: 'The Rise of Kyoshi and The Shadow of Kyoshi: how a servant girl becomes the Avatar Kyoshi, in the world of Avatar: The Last Airbender.',
      nl: 'The Rise of Kyoshi en The Shadow of Kyoshi: hoe een dienstmeisje de Avatar Kyoshi wordt, in de wereld van Avatar: The Last Airbender.',
      id: 'The Rise of Kyoshi dan The Shadow of Kyoshi: kisah seorang gadis pelayan yang menjadi Avatar Kyoshi, di dunia Avatar: The Last Airbender.',
    },
  },
  {
    title: 'Cantik Itu Luka',
    author: 'Eka Kurniawan',
    year: 2002,
    coverId: 13903116,
    summary: {
      en: 'A novel of the family of Dewi Ayu in the fictional town of Halimunda, through Dutch rule, the Japanese occupation, independence and 1965, in a magical realist style. In English: Beauty Is a Wound.',
      nl: 'Een roman over de familie van Dewi Ayu in het fictieve stadje Halimunda, door het Nederlandse bewind, de Japanse bezetting, de onafhankelijkheid en 1965 heen, in magisch-realistische stijl. In het Engels: Beauty Is a Wound.',
      id: 'Novel tentang keluarga Dewi Ayu di kota fiktif Halimunda, melintasi masa Belanda, pendudukan Jepang, kemerdekaan, dan 1965, dengan gaya realisme magis.',
    },
  },
];
