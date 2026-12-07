/**
 * CHUSEOK — Korea's Harvest Festival
 * Primary Cultural Content & Documentary Configuration
 *
 * All cultural descriptions, historical facts, food varieties, instruments,
 * modern developments, and academic references are faithfully preserved from
 * the primary Chuseok essay by Tamang Nisesh (Student ID: 2530129).
 */

export const SITE_META = {
  brand: 'CHUSEOK',
  hangul: '추석',
  title: "KOREA'S HARVEST FESTIVAL",
  subtitle: 'A Celebration of Family, Tradition and Gratitude.',
  heroIntro:
    'An autumn celebration that brings families together, honors ancestors and welcomes the harvest.',
  studentName: 'Tamang Nisesh',
  studentId: '2530129',
  projectLabel: 'Educational Cultural Project',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'history', label: 'History' },
  { id: 'traditions', label: 'Traditions' },
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'modern', label: 'Modern Chuseok' },
  { id: 'references', label: 'References' },
];

export const FOOTER_LINKS = [
  { id: 'history', label: 'History' },
  { id: 'traditions', label: 'Traditions' },
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'references', label: 'References' },
];

/**
 * Easy-to-replace Documentary Configuration
 * Swap `src` or replace `/public/videos/chuseok-documentary.mp4` directly
 * without modifying any component layout.
 */
export const DOCUMENTARY_CONFIG = {
  label: 'FEATURED DOCUMENTARY',
  sectionHeading: 'THE STORY OF CHUSEOK',
  sectionSubtitle:
    "Discover the traditions, history and meaning behind Korea's harvest festival.",
  videoSrc: '/videos/chuseok-documentary.mp4',
  posterSrc: '/images/documentary-poster.jpg',
  title: 'Chuseok — The Soul of Korea',
  description:
    "A visual journey through Korea's harvest season, tracing Chuseok from the ancient Silla weaving festival of Gabae to the nationwide homecoming, ancestral Charye and Seongmyo rites, Songpyeon craftsmanship, folk traditions, and modern celebrations.",
  defaultDuration: '07:40',
  formatLabel: 'HD 1080P · BILINGUAL EN / KR',
  chapters: [
    { num: '01', title: 'Autumn Homecoming', time: 0, display: '00:00' },
    { num: '02', title: 'What Is Hangawi?', time: 54, display: '00:54' },
    { num: '03', title: 'Silla & Gabae Origins', time: 101, display: '01:41' },
    { num: '04', title: 'Charye & Seongmyo', time: 158, display: '02:38' },
    { num: '05', title: 'Songpyeon & Harvest Table', time: 213, display: '03:33' },
    { num: '06', title: 'Folk Games & Modern Korea', time: 264, display: '04:24' },
  ],
};

export const HISTORY_DATA = {
  eyebrow: 'CHAPTER 01 · HISTORY OF CHUSEOK',
  hangul: '한가위 · 신라',
  heading: 'WHERE THE TRADITION BEGAN',
  lead: 'The 15th day of the eighth lunar month marks the Korean harvest festival known as Chuseok. Alongside Seollal (Lunar New Year), it stands as Korea’s most significant traditional holiday.',
  paragraphs: [
    'Chuseok is observed on the 15th day of the eighth lunar month—falling on September 10 in the Gregorian calendar in the essay’s reference year—and is celebrated through a three-day legal holiday encompassing the days immediately before and after. When the day following Chuseok falls on a Sunday, already a legal holiday, the observance extends across four days as the holiday shifts to the next day.',
    'The origins of Chuseok can be traced back to the ancient Silla kingdom some two thousand years ago. Another name for the festival is Hangawi, a term of pure Korean etymology composed of two parts: han (“great”) and gawi, a transformation of gabae, a word anchored in Korea’s earliest written history.',
    'The classical historical chronicle Samguk Sagi (Records of the Three Kingdoms) records that women in the Silla capital were divided into two teams that competed against one another in weaving contests during the gabae holiday. Beginning on the 16th day of the seventh lunar month and lasting a full month, the contest culminated in a grand festival on the 15th day of the eighth lunar month, when the losing team treated the winners to food and drinks in a jubilant celebration of music and dance.',
  ],
  image: '/images/history-gyeongju-silla.jpg',
  imageAlt:
    'Sunset over the historic grounds of Gyeongju, ancient capital of the Silla Kingdom in South Korea',
  imageCaption: 'Gyeongju Historic Area — Ancient Capital of Silla',
  imageCredit: 'Silla Heritage · Two Millennia of Tradition',
  etymology: [
    {
      hangul: '한',
      roman: 'Han',
      meaning: '“Great” — signifying the scale and abundance of the autumn harvest.',
    },
    {
      hangul: '가위',
      roman: 'Gawi (← Gabae)',
      meaning:
        'A transformation of gabae, recalling the ancient Silla weaving festival recorded in Samguk Sagi.',
    },
  ],
  timeline: [
    {
      era: '~2,000 Years Ago',
      title: 'Ancient Silla Kingdom',
      detail:
        'The roots of Chuseok emerge during the ancient Silla kingdom, establishing harvest gratitude as a defining Korean cultural observance.',
    },
    {
      era: '16th Day · 7th Lunar Month',
      title: 'The Royal Weaving Competition',
      detail:
        'As recorded in Samguk Sagi, women in the Silla capital divide into two teams for a month-long weaving contest during the gabae season.',
    },
    {
      era: '15th Day · 8th Lunar Month',
      title: 'The Gabae Feast & Full Moon',
      detail:
        'The month-long contest concludes under the harvest full moon; the losing team hosts the winners with food, drinks, music, and dance.',
    },
    {
      era: 'National Tradition',
      title: 'Three-Day Legal Holiday',
      detail:
        'Observed alongside Seollal as a three-day legal holiday (extending to four days when overlapping Sunday), uniting generations across Korea.',
    },
  ],
};

export const GWISEONG_DATA = {
  eyebrow: 'CHAPTER 02 · GWISEONG',
  hangul: '귀성 · 고향',
  heading: 'THE JOURNEY BACK HOME',
  lead: 'Chuseok triggers one of the largest mass movements of people in the world for its size, as millions of Koreans travel back to their hometowns in a homecoming known as gwiseong (귀성).',
  paragraphs: [
    'During this annual migration, Korea’s holiday traffic reaches its peak—a drive that normally takes only a few hours can stretch to twelve hours or more. Yet despite the congestion and exhaustion, the journey remains an essential part of the holiday: being with family matters more than convenience.',
    'There is no direct English equivalent for the Korean concept of gogyang (고향). While it can refer to a person’s birthplace or parents’ home, gogyang is far more deeply tied to one’s ancestral roots—the place where ancestors are buried and where the charye offering table will be laid. Beyond a family gathering, Chuseok offers a moment to spiritually reconnect with one’s hometown, otherwise held at a distance by modern city-based working life.',
    'Both train and bus tickets departing from Seoul can sell out months in advance, while expressways exiting the capital become heavily congested. Every year, some travelers set off as early as 2:00 AM to outrun the jams, while others wait until midnight to begin driving once traffic finally subsides.',
  ],
  quote:
    '“Being with family matters more than convenience—gogyang is where ancestors rest and where one reconnects with one’s roots.”',
  stats: [
    { value: 'Millions', label: 'Travelers Returning Home (Gwiseong)' },
    { value: '12+ Hours', label: 'Peak Holiday Highway Journeys' },
    { value: '2:00 AM', label: 'Early Departures Escaping Seoul Traffic' },
    { value: 'Months Prior', label: 'Train & Bus Tickets Booked Ahead' },
  ],
  images: {
    primary: {
      src: '/images/gwiseong-ktx-autumn.jpg',
      alt: 'High-speed Korean railway crossing golden autumn rice fields and rural hanok villages during the harvest homecoming',
      caption: 'High-speed rail across the autumn harvest valley',
      tag: '귀성길 · Gwiseong-gil',
    },
    secondary: {
      src: '/images/gwiseong-expressway.jpg',
      alt: 'Busy lanes on the Gyeongbu Expressway carrying holiday travelers departing Seoul',
      caption: 'Gyeongbu Expressway departing Seoul during peak holiday traffic',
      tag: '경부고속도로 · Expressway',
    },
    tertiary: {
      src: '/images/gwiseong-seoul-station.jpg',
      alt: 'KTX high-speed trains ready for departure at Seoul Station platform',
      caption: 'KTX platforms at Seoul Station — tickets booked months ahead',
      tag: '서울역 · Seoul Station',
    },
  },
};

export const TRADITIONS_DATA = {
  eyebrow: 'CHAPTER 03 · CHUSEOK TRADITIONS',
  hangul: '차례 · 성묘 · 가족',
  heading: 'TRADITIONS THAT CONNECT GENERATIONS',
  subtitle:
    'From dawn ancestral offerings and quiet mountain visits to multi-generational tables beneath the harvest moon, Chuseok anchors Korean family life in remembrance and gratitude.',
  items: [
    {
      id: 'charye',
      index: '01',
      hangul: '차례',
      title: 'Charye — The Ancestral Memorial Rite',
      lead: 'On the morning of Chuseok, families perform a traditional rite called charye (차례) to honor deceased ancestors—an observance shared with Seollal (Lunar New Year).',
      paragraphs: [
        'During charye, families prepare an elaborate ceremonial spread of food and wine made from fresh fruits and newly harvested crops, offering formal bows before ancestral tablets as expressions of filial gratitude and remembrance.',
        'The arrangement of the ceremonial table is remarkably precise: each dish occupies a specific traditional position, though exact rules vary slightly by region and family lineage. Rather than a somber ritual, charye is warmly understood as inviting ancestors to symbolically join the living family for a holiday meal.',
      ],
      highlights: [
        'Performed on Chuseok morning with newly harvested crops and fresh fruits',
        'Food, wine offerings, and formal bows before ancestral tablets',
        'Precise ceremonial table placement varying by region and family',
      ],
      image: '/images/tradition-charye.jpg',
      imageAlt:
        'Traditional Korean Charye ancestral ceremonial table arranged with seasonal fruits, jeon, songpyeon, namul, candles, and folding screen',
      caption: 'Charye Table — Offering of the New Harvest',
    },
    {
      id: 'seongmyo',
      index: '02',
      hangul: '성묘',
      title: 'Seongmyo — Visiting Ancestral Graves',
      lead: 'Alongside the morning memorial rite, many families travel into the hills to visit and tend ancestral burial sites, a time-honored custom known as seongmyo (성묘).',
      paragraphs: [
        'Seongmyo typically involves clearing away overgrown grass and weeds that have accumulated around the burial mound over the summer months, restoring order and care to the resting place of forebears.',
        'Following this tending of the grounds, family members pause together in a quiet moment of respect—a living act of stewardship that preserves the unbroken bond between past, present, and future generations.',
      ],
      highlights: [
        'Visiting ancestral burial grounds in family hometowns',
        'Clearing overgrown grass and weeds from the gravesite',
        'Offering quiet gratitude to preserve intergenerational bonds',
      ],
      image: '/images/tradition-seongmyo.jpg',
      imageAlt:
        'Serene traditional Korean ancestral hillside burial mound surrounded by autumn maples and red pine trees in soft morning sunlight',
      caption: 'Seongmyo — Quiet Remembrance Among Autumn Pines',
    },
    {
      id: 'family',
      index: '03',
      hangul: '가족 모임',
      title: 'Family Gatherings & Full Moon Wishes',
      lead: 'At the heart of Chuseok is the reunion of extended family—grandparents, parents, and children coming together beneath one roof.',
      paragraphs: [
        'Preparing Chuseok foods side by side turns the kitchen and living room into spaces of shared memory, where elders pass recipes and stories to younger generations while everyone participates in honoring ancestors and setting the festive table.',
        'As dusk settles over the holiday, families step outside to gaze upward and make wishes on the autumn full moon at its brightest—celebrating abundance, togetherness, and hope for the year ahead.',
      ],
      highlights: [
        'Multi-generational preparation of festive dishes and songpyeon',
        'Shared meals celebrating newly harvested crops and gratitude',
        'Evening tradition of making wishes beneath the brightest full moon',
      ],
      image: '/images/tradition-family.jpg',
      imageAlt:
        'Three generations of a Korean family dressed in traditional Hanbok gathered around a wooden table shaping songpyeon with pine needles',
      caption: 'Generations Gathered — Preparing for the Harvest Feast',
    },
  ],
};

export const SONGPYEON_DATA = {
  eyebrow: 'CHAPTER 04 · THE ICONIC RICE CAKE',
  hangul: '송편',
  heading: 'A TASTE OF CHUSEOK',
  lead: 'No Chuseok is complete without songpyeon (송편)—small, delicate half-moon-shaped rice cakes that carry the aroma of autumn pine and the warmth of family hands.',
  paragraphs: [
    'Shaped like a crescent or half-moon, songpyeon are filled with traditional autumn ingredients including sweetened sesame seeds, chestnuts, sweet red beans, or mung beans. Once formed, the cakes are steamed over a bed of fresh pine needles, imbuing every bite with a faint, unmistakable woodland fragrance.',
    'Making songpyeon is as meaningful as eating it. Gathering around the table to knead rice dough and seal each crescent brings the whole family together, with even young children eagerly joining in to shape their own rice cakes.',
  ],
  proverb:
    '“Whoever shapes a pretty songpyeon will have a beautiful daughter or meet a good spouse.”',
  proverbNote: 'Traditional Korean Chuseok Saying',
  details: [
    { label: 'Shape', value: 'Half-Moon (Crescent)' },
    { label: 'Classic Fillings', value: 'Sesame Seeds, Chestnuts, Sweet Red Beans & Mung Beans' },
    { label: 'Steaming Method', value: 'Steamed Over Fresh Pine Needles' },
    { label: 'Family Craft', value: 'Made Together Across Generations, Including Children' },
  ],
  image: '/images/songpyeon-feature.jpg',
  imageAlt:
    'Close-up of hands delicately shaping half-moon songpyeon rice cakes over fresh green pine needles in a steaming wooden bamboo basket',
  caption: 'Hand-shaped Songpyeon resting on fresh pine needles before steaming',
};

export const FOODS_DATA = {
  eyebrow: 'CHAPTER 05 · CULINARY HERITAGE',
  hangul: '추석 음식',
  heading: 'THE FLAVOURS OF THE HARVEST',
  subtitle:
    'Four cornerstone dishes of the Chuseok table, celebrating freshly harvested grains, autumn vegetables, pan-seared pancakes, and centuries-old Korean confections.',
  categories: [
    {
      index: '01',
      korean: '송편',
      english: 'Songpyeon',
      tagline: 'Iconic Half-Moon Rice Cakes',
      description:
        'Songpyeon is Chuseok’s iconic food—a small, crescent-shaped, often colorful rice cake filled with red beans, chestnuts, jujubes, powdered sesame, or brown sugar. Traditionally, families would gather round and make songpyeon by hand, though today they can also be purchased ready-made at the market.',
      varietiesLabel: 'Traditional Fillings',
      varieties: [
        { name: 'Red Beans', note: 'Sweet red bean filling' },
        { name: 'Chestnuts', note: 'Autumn harvest nut filling' },
        { name: 'Jujubes', note: 'Sweet dried Korean dates' },
        { name: 'Powdered Sesame', note: 'Nutty sweetened sesame' },
        { name: 'Brown Sugar', note: 'Simple caramelized sweetness' },
      ],
      image: '/images/food-songpyeon.jpg',
      imageAlt:
        'Colorful traditional Songpyeon crescent rice cakes arranged with fresh green pine needles in a wooden octagonal tray',
    },
    {
      index: '02',
      korean: '전',
      english: 'Jeon',
      tagline: 'Savory Korean Harvest Pancakes',
      description:
        'Jeon are savory pancakes prepared with either a flour batter or an egg batter, prized for their versatility across the Chuseok table. From scallions and garlic chives to potatoes and kimchi, the beauty of jeon is that you can make it with almost anything.',
      varietiesLabel: 'Classic Varieties',
      varieties: [
        { name: 'Pa-jeon (파전)', note: 'Scallions' },
        { name: 'Buchu-jeon (부추전)', note: 'Garlic chives' },
        { name: 'Gamja-jeon (감자전)', note: 'Potatoes' },
        { name: 'Kimchi-jeon (김치전)', note: 'Kimchi' },
      ],
      image: '/images/food-jeon.jpg',
      imageAlt:
        'Editorial presentation of traditional Korean Chuseok jeon pancakes including pajeon, buchu-jeon, gamja-jeon, and kimchi-jeon on dark stoneware',
    },
    {
      index: '03',
      korean: '한과',
      english: 'Hangwa',
      tagline: 'Eight Traditional Korean Confections',
      description:
        'Combining “han” (Korean) and “gwa” (confection), hangwa are traditional sweets served on Charye tables, at weddings, in tea houses, and across festive occasions. Korean culinary heritage recognizes eight distinct forms of hangwa.',
      varietiesLabel: 'Eight Traditional Kinds',
      varieties: [
        { name: 'Dasik (다식)', note: 'Accompanied with tea' },
        { name: 'Gwapyeon (과편)', note: 'Fruit jelly' },
        { name: 'Jeonggwa (정과)', note: 'Candied fruits' },
        { name: 'Suksilgwa (숙실과)', note: 'Sweetened and cooked fruit' },
        { name: 'Yeotgangjeong (엿강정)', note: 'Candy bar made of nuts or beans' },
        { name: 'Yugwa (유과)', note: 'Deep-fried glutinous rice puffs coated with honey and nuts' },
        { name: 'Yumilgwa (유밀과)', note: 'Honey cookies' },
        { name: 'Dang (당) & Yeot (엿)', note: 'Hard, sweet candies and traditional taffies' },
      ],
      image: '/images/food-hangwa.jpg',
      imageAlt:
        'Traditional Korean Hangwa confections including honey yakgwa, embossed dasik, white puffed yugwa, and nutty yeotgangjeong on celadon and lacquer',
    },
    {
      index: '04',
      korean: '나물',
      english: 'Namul',
      tagline: 'Seasoned Vegetable Banchan',
      description:
        'Namul refers to a broad family of Korean side dishes, or banchan (반찬), crafted primarily from vegetables, herbs, and wild greens—and often combined with meats or complementary vegetables to balance the richness of festive holiday fare.',
      varietiesLabel: 'Essential Chuseok Namul',
      varieties: [
        { name: 'Chwi-namul (취나물)', note: 'Aromatic mountain aster greens' },
        { name: 'Dot-namul (돋나물)', note: 'Delicate seasonal greens' },
        { name: 'Doraji-namul (도라지 나물)', note: 'Seasoned bellflower root' },
        { name: 'Sukju-namul (숙주나물)', note: 'Mung bean sprouts' },
        { name: 'Sigeumchi-namul (시금치 나물)', note: 'Seasoned spinach' },
      ],
      image: '/images/food-namul.jpg',
      imageAlt:
        'Traditional Korean Namul seasoned vegetable side dishes including spinach, bellflower root, mountain greens, and bean sprouts in dark stoneware bowls',
    },
  ],
};

export const HANBOK_DATA = {
  eyebrow: 'CHAPTER 06 · HANBOK',
  hangul: '한복',
  heading: 'THE BEAUTY OF KOREAN TRADITION',
  lead: 'Hanbok is traditional Korean attire whose lineage stretches back to the Three Kingdoms period—an architectural harmony of flat-cut textiles and flowing movement.',
  paragraphs: [
    'Traditional Hanbok consists of a jeogori (top jacket) paired with either a chima (full wrap skirt) or baji (loose trousers), with a durumagi (outer overcoat) completing the ensemble. Though the fabric is cut flat and sewn along clean planes, the moment Hanbok is worn it transforms into graceful curves that come alive with every step.',
    'Today, Hanbok is worn primarily on life’s most meaningful occasions: traditional holidays such as Chuseok (especially for the charye ceremony and family photographs), weddings, a baby’s first birthday celebration, and ancestral rites. Visitors and residents alike can also experience the garment through Hanbok rentals located near royal palaces, hanok villages, and historic attractions.',
  ],
  quote:
    '“The fabric is cut flat and sewn, but when worn, it creates graceful curves that come to life.”',
  garments: [
    {
      korean: '저고리',
      name: 'Jeogori',
      role: 'Traditional Upper Jacket',
      detail: 'The fitted top worn across both women’s and men’s Hanbok, framing the silhouette with crisp collar lines and ribbon ties.',
    },
    {
      korean: '치마',
      name: 'Chima',
      role: 'Voluminous Wrap Skirt',
      detail: 'Worn with the jeogori, draping downward in soft, sculptural folds that move fluidly with the wearer.',
    },
    {
      korean: '바지',
      name: 'Baji',
      role: 'Traditional Loose Trousers',
      detail: 'Generously tailored trousers cut flat and gathered neatly to allow comfort, poise, and ease of seating during rites.',
    },
    {
      korean: '두루마기',
      name: 'Durumagi',
      role: 'Ceremonial Overcoat',
      detail: 'The full-length traditional overcoat worn over the ensemble to complete formal holiday and seasonal attire.',
    },
  ],
  occasions: [
    'Traditional Holidays & Charye',
    'Family Holiday Portraits',
    'Weddings',
    "Baby's First Birthday Party",
    'Ancestral Rites',
    'Palaces & Hanok Villages',
  ],
  image: '/images/hanbok-editorial.jpg',
  imageAlt:
    'Traditional Korean Hanbok worn in a historic palace courtyard showcasing graceful silk layers and curved lines',
  caption: 'Traditional Hanbok — Flat-Cut Geometry Transformed Into Living Curves',
};

export const CULTURE_DATA = {
  eyebrow: 'CHAPTER 07 · REGIONAL TRADITIONS & FOLK GAMES',
  hangul: '민속놀이 · 전통문화',
  heading: 'CELEBRATION THROUGH CULTURE',
  subtitle:
    'Because Chuseok celebrates harvest and abundance, regions across Korea have long filled the holiday with circle dances beneath the moon, rhythmic folk music, mask drama, and spirited traditional games.',
  activities: [
    {
      id: 'ganggangsullae',
      index: '01',
      korean: '강강술래',
      title: 'Ganggangsullae',
      category: 'Moonlit Circle Dance',
      region: 'Southwestern Coastal Regions',
      paragraphs: [
        'Historically associated with Korea’s southwestern coastal regions, Ganggangsullae is performed during both Jeongwol Daeboreum (the 15th day of the first lunar month) and Chuseok. Dressed in hanbok, women join hands in a wide circle, singing and moving together beneath the night of the full moon.',
        'Several stories surround its origins. Among the most renowned accounts is that coastal women once dressed in military uniforms and circled hills in unison to deceive approaching enemies into believing they were vastly outnumbered.',
      ],
      image: '/images/folk-ganggangsullae.jpg',
      imageAlt:
        'Korean women dressed in traditional Hanbok joining hands in a large Ganggangsullae circle dance under a glowing autumn full moon',
      caption: 'Ganggangsullae beneath the harvest full moon',
    },
    {
      id: 'jegichagi',
      index: '02',
      korean: '제기차기',
      title: 'Jegichagi',
      category: 'Traditional Shuttlecock Game',
      region: 'Nationwide Folk Game',
      paragraphs: [
        'Jegichagi is a lively Korean folk game played with a jegi—a handmade shuttlecock crafted from a coin wrapped in cloth or paper, with finely torn ends that flutter lightly in the air.',
        'Using agile kicks with the foot, players strive to keep the jegi airborne for as many consecutive touches as possible, preventing it from touching the ground in playful holiday competition.',
      ],
      image: '/images/folk-jegichagi.jpg',
      imageAlt:
        'Traditional handmade Korean jegi shuttlecocks crafted with wrapped paper and torn fluttering tassels',
      caption: 'Traditional handmade jegi shuttlecocks with fluttering paper tails',
    },
    {
      id: 'pungmulnori',
      index: '03',
      korean: '풍물놀이',
      title: 'Pungmulnori',
      category: 'Community Music & Dance',
      region: 'Rooted in Nongak',
      paragraphs: [
        'Rooted in nongak—traditional rural community band music, dance, and agricultural rituals—Pungmulnori brings exhilarating rhythm and dynamic choreography to harvest celebrations.',
        'Performers combine energetic group formations with five signature traditional Korean instruments that fill autumn courtyards with thunderous percussion and soaring melody.',
      ],
      instruments: [
        { korean: '꽹과리', name: 'Kkwaenggwari', role: 'Hand-held gong' },
        { korean: '장구', name: 'Janggu', role: 'Hourglass drum' },
        { korean: '북', name: 'Buk', role: 'Barrel drum' },
        { korean: '징', name: 'Jing', role: 'Large gong' },
        { korean: '태평소', name: 'Taepyeongso', role: 'Conical oboe' },
      ],
      image: '/images/folk-pungmulnori.jpg',
      imageAlt:
        'Traditional Korean Pungmulnori folk musicians playing janggu hourglass drums, buk barrel drums, and kkwaenggwari hand gongs with swirling ribbons',
      caption: 'Pungmulnori — Five voices of the rural harvest band',
    },
    {
      id: 'talchum',
      index: '04',
      korean: '탈춤',
      title: 'Talchum',
      category: 'Mask Dance Drama',
      region: 'Traditional Performing Art',
      paragraphs: [
        'Talchum is a cherished traditional Korean performing art—a vibrant mask dance drama in which performers don expressive carved masks, dance with sweeping stylized movements, and act out satirical stories before gathered audiences.',
        'Blending music, comedy, choreography, and theatrical storytelling, Talchum transforms festive harvest gatherings into communal theater shared across all walks of life.',
      ],
      image: '/images/folk-talchum.jpg',
      imageAlt:
        'Traditional Korean Talchum performers wearing expressive wooden masks and sweeping long silk sleeves dancing in warm twilight lantern light',
      caption: 'Talchum — Mask, gesture, and dramatic storytelling',
    },
  ],
};

export const MODERN_DATA = {
  eyebrow: 'CHAPTER 08 · MODERN CHUSEOK',
  hangul: '오늘날의 추석',
  heading: 'HOW CHUSEOK IS CHANGING',
  subtitle:
    'As Korean society urbanizes and contemporary work schedules reshape daily life, the outward forms of Chuseok continue to evolve—even as its core spirit of appreciation endures.',
  comparisons: [
    {
      topic: 'Ancestral Ceremonies',
      traditional:
        'Full, elaborate multi-dish Charye memorial tables prepared from dawn according to strict ancestral placement customs.',
      modern:
        'Fewer households perform the complete Charye ceremony; many families simplify and modify the ritual to suit contemporary schedules.',
    },
    {
      topic: 'Folk Entertainment',
      traditional:
        'Spontaneous village-wide folk games, music, and circle dances celebrated across neighborhoods throughout the harvest.',
      modern:
        'Traditional performances and games are now organized mainly for dedicated cultural festivals and special heritage occasions.',
    },
    {
      topic: 'How the Holiday Is Spent',
      traditional:
        'Extended multi-day stays devoted almost entirely to hometown reunions, cooking, and formal kin visits.',
      modern:
        'Young Koreans increasingly use the long holiday weekend for travel or much-needed rest—welcome respite within a work culture that rarely permits extended breaks.',
    },
    {
      topic: 'The Culture of Gift-Giving',
      traditional:
        'Early Chuseok gifts consisted of everyday household staples such as sugar, cooking oil, and soap.',
      modern:
        'A refined, sophisticated exchange of curated premium gift boxes featuring Korean beef, heirloom rice, fermented products, fresh autumn fruits, and personalized items.',
    },
  ],
  giftFeature: {
    eyebrow: 'CONTEMPORARY EXCHANGE',
    title: 'From Everyday Staples to Curated Gift Boxes',
    paragraphs: [
      'While some traditional rituals have simplified, the custom of exchanging Chuseok gifts has grown even more elaborate. Where families once exchanged practical necessities like sugar, cooking oil, and soap, modern Korea has cultivated a highly refined gift-giving culture.',
      'Today, premium gift boxes showcase prized Korean beef, rice, assorted fermented specialties, and orchard fruits—alongside distinctive items chosen to express the specific relationship between giver and recipient. Gifts flow across every sphere of society: from companies to staff, from children to parents, and among neighbors, often left thoughtfully on a doorstep.',
    ],
    givers: [
      { label: 'Workplaces', detail: 'Companies presenting holiday sets to staff' },
      { label: 'Families', detail: 'Adult children honoring parents with fine foods' },
      { label: 'Neighbors', detail: 'Thoughtful tokens left quietly on doorsteps' },
    ],
    image: '/images/modern-chuseok-gifts.jpg',
    imageAlt:
      'Korean woman in traditional Hanbok selecting neatly packaged golden Korean pear gift boxes ahead of Chuseok',
    caption: 'Modern Chuseok Gift Boxes — Korean Beef, Rice, Ferments & Autumn Fruit',
  },
};

export const CONCLUSION_DATA = {
  eyebrow: 'EPILOGUE · ENDURING SPIRIT',
  hangul: '이어지는 전통',
  heading: 'A TRADITION THAT CONTINUES',
  statement:
    'Despite the changes of modern life, Chuseok remains a meaningful time for family, tradition and gratitude.',
  essayClosing:
    'Despite the aforementioned alterations, motorways continue to become congested. As ever, tickets continue to be snapped up and basic (but still) dining tables are laid for people who are no longer present. And, as ever, fresh rice is served.',
  image: '/images/conclusion-autumn-korea.jpg',
  imageAlt:
    'Golden autumn sunrise breaking across misty Korean mountain ridges and traditional tiled rooftops surrounded by crimson and amber foliage',
};

export const REFERENCES_DATA = {
  eyebrow: 'ACADEMIC SOURCES & BIBLIOGRAPHY',
  heading: 'REFERENCES',
  subtitle:
    'Primary cultural, museum, and institutional sources consulted for the Chuseok research essay and documentary project.',
  items: [
    {
      index: '01',
      source: 'Korean Heritage',
      title: 'Chuseok Feature Article (Article No. 221)',
      meta: 'n.d.',
      url: 'https://www.koreanheritage.kr/feature/view.jsp?articleNo=221',
    },
    {
      index: '02',
      source: 'Smithsonian National Museum of Asian Art',
      title: 'Chuseok',
      meta: 'n.d.',
      url: 'https://asia.si.edu/whats-on/events/celebrations/chuseok/',
    },
    {
      index: '03',
      source: 'Kowork',
      title: 'Chuseok in Korea: Traditions, Customs, and Workplace Culture',
      meta: 'September 24, 2026',
      url: 'https://kowork.kr/en/blog/chuseok-in-Korea',
    },
    {
      index: '04',
      source: 'VISITKOREA — Korea Tourism Organization (KTO)',
      title: 'Chuseok Cultural Overview (German Edition, Content ID 231314)',
      meta: 'Korea Tourism Organization',
      url: 'https://german.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=231314',
    },
    {
      index: '05',
      source: 'Korea Tourism Organization (VISITKOREA)',
      title: 'Chuseok Cultural Overview (French Edition, Content ID 231314)',
      meta: 'Korea Tourism Organization',
      url: 'https://french.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=231314',
    },
    {
      index: '06',
      source: 'Chuseok.info',
      title: 'Chuseok — Typical Chuseok Foods',
      meta: 'Food Reference',
      url: 'https://www.chuseok.info/foods',
    },
    {
      index: '07',
      source: "Kim'C Market",
      title: "Chuseok: Korea's Harvest Festival, Food, and the Full Moon (All About Chuseok, Korea's Most Celebrated Holiday)",
      meta: 'Korean Food Blog',
      url: 'https://kimcmarket.com/blogs/korean-food-blog/all-about-chuseok-koreas-most-celebrated-holiday',
    },
  ],
};
