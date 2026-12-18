export type Lang = 'en' | 'am' | 'om' | 'ti'

export const languages: { code: Lang; label: string; native: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'am', label: 'አማ', native: 'አማርኛ' },
  { code: 'om', label: 'OM', native: 'Afaan Oromo' },
  { code: 'ti', label: 'ትግ', native: 'ትግርኛ' },
]

const dict = {
  // Nav
  getARide: {
    en: 'Get a ride',
    am: 'ጉዞ ይጠይቁ',
    om: 'Imala argadhu',
    ti: 'ጉዕዞ ሕተቱ',
  },
  rider: { en: 'Rider', am: 'ተሳፋሪ', om: 'Imaltoota', ti: 'ተሳፋራይ' },
  driver: { en: 'Driver', am: 'ሹፌር', om: 'Konkolaachisaa', ti: 'ሹፈር' },
  business: { en: 'Business', am: 'ንግድ', om: 'Daldala', ti: 'ንግዲ' },
  logIn: { en: 'Log in', am: 'ግባ', om: 'Seeni', ti: 'እተው' },
  signUp: { en: 'Sign up', am: 'ተመዝገብ', om: 'Galmaa\'i', ti: 'ተመዝገብ' },
  cities: { en: 'Cities', am: 'ከተሞች', om: 'Magaalota', ti: 'ከተማታት' },
  businessRides: {
    en: 'Business rides',
    am: 'የንግድ ጉዞዎች',
    om: 'Imala daldalaa',
    ti: 'ናይ ንግዲ ጉዕዞታት',
  },
  help: { en: 'Help', am: 'እገዛ', om: 'Gargaarsa', ti: 'ሓገዝ' },
  earnings: { en: 'Earnings', am: 'ገቢ', om: 'Galii', ti: 'ኣታዊ' },

  // Home
  worldAwaits: {
    en: 'Ethiopia awaits',
    am: 'ዓለም ትጠብቅዎታለች',
    om: 'Addunyaan si eeggati',
    ti: 'ዓለም ትጽበየካ ኣላ',
  },
  worldAwaitsBody: {
    en: "From Addis Ababa to Adama, Hawassa, Bahir Dar, Mekelle, and beyond — Joy Ride gets you there. On-demand, scheduled ahead, late night, or morning commute. Earn rewards on every ride.",
    am: 'ወደ የትም ቢሄዱ፣ እዚያ እንድትደርሱ እንረዳዎታለን። በፍላጎት፣ አስቀድሞ የታቀደ፣ ሌሊት ወይም የጠዋት ጉዞ። በተጨማሪ በእያንዳንዱ ጉዞ ሽልማት ያግኙ።',
    om: 'Eessa deemuu kee ta\'uu danda\'a — achi geessuu ni gargaarra. Yeroo barbaadde, dura qopheessuun, halkan, ykn ganama. Dabalees imala hundaa irratti badhaasa argadhu.',
    ti: 'ናብ ዝኾነ ቦታ እንተኪድካ፣ ክንበጽሓካ ንሕግዘካ። ብፍላጎት፣ ኣቐዲምካ ዝተመደበ፣ ለይቲ ወይ ንግሆ። እና ኣብ ነፍሲ ወከፍ ጉዕዞ ሽልማት ረኸብ።',
  },
  signUpToRide: {
    en: 'Sign up to ride',
    am: 'ለመጓዝ ይመዝገቡ',
    om: 'Imaluuf galmaa\'i',
    ti: 'ንምጉዓዝ ተመዝገብ',
  },
  shiftEarnings: {
    en: 'Shift into earnings mode',
    am: 'ወደ ገቢ ሁነታ ይግቡ',
    om: 'Gara haala galii seenaa',
    ti: 'ናብ ሁነታ ኣታዊ እተው',
  },
  shiftEarningsBody: {
    en: 'With Joy Ride, you can be your own boss, set your own schedule, and drive when it makes sense for you. You keep 100% of your tips, and can cash out instantly whenever you want.',
    am: 'ከጆይ ራይድ ጋር የራስዎ አለቃ መሆን፣ የራስዎን መርሃ ግብር ማስተካከል እና ለእርስዎ ሲመች መንዳት ይችላሉ። 100% ቲፕዎን ይይዛሉ፣ በማንኛውም ጊዜ በፍጥነት ገንዘብ ማውጣት ይችላሉ።',
    om: 'Joy Ride waliin ofii kee boss ta\'uu, yeroo kee mataan kee mijeessuu, fi yeroo siif mijatu konkolaachisuu dandeessa. Tip 100% ni qabda, yeroo barbaadde ammoo hattattamaan baasuu dandeessa.',
    ti: 'ምስ Joy Ride ናይ ገዛእ ርእስኻ ኣለቃ ክትከውን ትኽእል፣ ናይ ገዛእ ርእስኻ መደብ ትገብር፣ ንዓኻ ምስ ዝምችእ ትዝውር። 100% ቲፕካ ትሕዝ፣ ኣብ ዝደለኻዮ ግዜ ብቕልጡፍ ገንዘብ ክትወጽእ ትኽእል።',
  },
  applyToDrive: {
    en: 'Apply to drive',
    am: 'ለመንዳት ያመልክቱ',
    om: 'Konkolaachisuuf iyyadhu',
    ti: 'ንምዝዋር ኣመልክት',
  },
  learnMoreEarnings: {
    en: 'Learn more about earnings',
    am: 'ስለ ገቢ የበለጠ ይወቁ',
    om: 'Waa\'ee galii dabalataan baradhu',
    ti: 'ብዛዕባ ኣታዊ ተወሳኺ ፍለጥ',
  },

  // Rider
  oneApp: {
    en: 'One app. All the rides.',
    am: 'አንድ መተግበሪያ። ሁሉም ጉዞዎች።',
    om: 'App tokko. Imaloota hunda.',
    ti: 'ሓደ ኣፕ። ኩሎም ጉዕዞታት።',
  },
  placesToBe: {
    en: 'Places to be, people to see',
    am: 'መሄጃ ቦታዎች፣ የሚያዩ ሰዎች',
    om: 'Bakkeewwan deemuu, namoonni arguu',
    ti: 'ኣብ ዝኸድሉ ቦታታት፣ ዝርእዩ ሰባት',
  },
  chooseHow: {
    en: 'Choose how to ride',
    am: 'እንዴት እንደሚጓዙ ይምረጡ',
    om: 'Akkaataa imaluu filadhu',
    ti: 'ከመይ ከም እትጉዓዝ ምረጽ',
  },
  findRideMood: {
    en: 'Find a ride that suits your mood and budget.*',
    am: 'ከስሜትዎ እና ከበጀትዎ ጋር የሚጣጣም ጉዞ ያግኙ።*',
    om: 'Imala haala kee fi baajata kee wajjin wal-simatu argadhu.*',
    ti: 'ምስ ኩነታትካን በጀትካን ዝሰማማዕ ጉዕዞ ረኸብ።*',
  },
  scoreRewards: {
    en: 'Score rewards every time you ride',
    am: 'በእያንዳንዱ ጉዞ ሽልማት ያግኙ',
    om: 'Yeroo imaltu hundaa badhaasa argadhu',
    ti: 'ኣብ ነፍሲ ወከፍ ጉዕዞ ሽልማት ረኸብ',
  },
  memberBenefits: {
    en: 'Member benefits',
    am: 'የአባል ጥቅሞች',
    om: 'Faayidaa miseensaa',
    ti: 'ጥቕሚ ኣባል',
  },
  rewardsPrograms: {
    en: 'Rewards programs',
    am: 'የሽልማት ፕሮግራሞች',
    om: 'Sagantaa badhaasaa',
    ti: 'መደባት ሽልማት',
  },
  try1Month: {
    en: 'Try 1 month free',
    am: '1 ወር በነጻ ይሞክሩ',
    om: 'Ji\'a 1 bilisa ta\'ee yaali',
    ti: '1 ወርሒ ብነጻ ፈትን',
  },
  getStarted: {
    en: 'Get started',
    am: 'ጀምር',
    om: 'Eegali',
    ti: 'ጀምር',
  },
  learnMore: {
    en: 'Learn more',
    am: 'ተጨማሪ ይወቁ',
    om: 'Dabalataan baradhu',
    ti: 'ተወሳኺ ፍለጥ',
  },

  // Ride
  rideTapAway: {
    en: "Your ride's a tap away",
    am: 'ጉዞዎ በአንድ ንክኪ ርቀት ላይ ነው',
    om: 'Imalli kee tuqaa tokko qofa',
    ti: 'ጉዕዞኻ ብሓደ ንክኪ ይርከብ',
  },
  rideTapBody1: {
    en: "Whether you're catching a flight, commuting to work, or heading out with friends — request a ride in seconds.",
    am: 'በረራ እየያዙ፣ ወደ ሥራ እየሄዱ ወይም ከጓደኞች ጋር እየወጡ ቢሆን — ጉዞን በሰከንዶች ውስጥ ይጠይቁ።',
    om: 'Xiyyaara qabachuu, hojiitti deemuu, ykn hiriyoota waliin bahuu — imala sekondii keessatti gaafadhu.',
    ti: 'በረራ እንተሓዝካ፣ ናብ ስራሕ እንተኪድካ ወይ ምስ ኣዕሩኽትኻ እንተወጺእካ — ጉዕዞ ብሰከንድ ሕተት።',
  },
  rideTapBody2: {
    en: 'Enter your number to get the Joy Ride app and start riding.',
    am: 'የጆይ ራይድ መተግበሪያውን ለማግኘት እና መጓዝ ለመጀመር ቁጥርዎን ያስገቡ።',
    om: 'App Joy Ride argachuu fi imaluu jalqabuuf lakkoofsa kee galchi.',
    ti: 'ናይ Joy Ride ኣፕ ንምርካብን ጉዕዞ ንምጅማርን ቁጽርኻ ኣእቱ።',
  },
  enterPhone: {
    en: 'Enter mobile phone number*',
    am: 'የሞባይል ስልክ ቁጥር ያስገቡ*',
    om: 'Lakkoofsa bilbila mobaayilaa galchi*',
    ti: 'ቁጽሪ ሞባይል ኣእቱ*',
  },
  submit: { en: 'Submit', am: 'ላክ', om: 'Ergi', ti: 'ኣእቱ' },
  legalRide: {
    en: "By tapping Submit, you agree to Joy Ride's Terms of Service and acknowledge you have read the Privacy Policy. Message & data rates may apply.",
    am: 'ላክን በመጫን የጆይ ራይድ የአገልግሎት ውሎችን ይስማማሉ እና የግላዊነት ፖሊሲውን እንዳነበቡ ያረጋግጣሉ። የመልእክት እና የዳታ ክፍያ ሊኖር ይችላል።',
    om: 'Ergi tuquun, Haala Tajaajila Joy Ride ni fudhatta, Imaammata Dhuunfaa akka dubbistees ni mirkaneessa. Kaffaltiin ergaa fi daataa ni danda\'ama.',
    ti: 'ኣእቱ ብምጽቃጥ ናይ Joy Ride ውዕላት ኣገልግሎት ትሰማማዕ፣ ፖሊሲ ብሕታዊነት ከም ዘንበብካ ትኣምን። ክፍሊት መልእኽቲን ዳታን ክኸውን ይኽእል።',
  },

  // Business
  openDoor: {
    en: 'Open the door to smarter transportation',
    am: 'ወደ ብልህ ትራንስፖርት በሩን ይክፈቱ',
    om: 'Balbala geejjibaa ogummaa banadhu',
    ti: 'ናብ ብልሒ ትራንስፖርት ማዕጾ ክፈት',
  },
  openDoorBody: {
    en: 'Provide reliable rides for your company while controlling costs with a free Joy Ride Business account.',
    am: 'በነጻ የጆይ ራይድ ቢዝነስ መለያ ወጪዎችን በመቆጣጠር ለኩባንያዎ አስተማማኝ ጉዞዎችን ያቅርቡ።',
    om: 'Akaawuntii Joy Ride Business bilisaa waliin baasii to\'achuun dhaabbata keetiif imala amanamaa kenni.',
    ti: 'ብናጻ ናይ Joy Ride Business ኣካውንት ወጻኢታት እናተቆጻጸርካ ንኩባንያኻ እሙን ጉዕዞታት ኣቕርብ።',
  },
  workEmail: {
    en: 'Enter work email address*',
    am: 'የስራ ኢሜይል አድራሻ ያስገቡ*',
    om: 'Teessoo emailii hojii galchi*',
    ti: 'ናይ ስራሕ ኢመይል ኣእቱ*',
  },
  createAccount: {
    en: 'Create account',
    am: 'መለያ ፍጠር',
    om: 'Akaawuntii uumi',
    ti: 'ኣካውንት ፍጠር',
  },
  alreadyBusiness: {
    en: 'Already using Joy Ride Business?',
    am: 'ጆይ ራይድ ቢዝነስ አስቀድመው ይጠቀማሉ?',
    om: 'Joy Ride Business duraan fayyadamtaa?',
    ti: 'Joy Ride Business ቅድሚ ሕጂ ትጥቀም ዲኻ?',
  },
  rideReliably: {
    en: 'Ride reliably',
    am: 'በአስተማማኝነት ይጓዙ',
    om: 'Amanamaan imali',
    ti: 'ብእሙንነት ጉዓዝ',
  },
  saveTime: {
    en: 'Save time',
    am: 'ጊዜ ይቆጥቡ',
    om: 'Yeroo qusadhu',
    ti: 'ግዜ ኣድሕን',
  },
  manageCosts: {
    en: 'Manage costs',
    am: 'ወጪዎችን ያስተዳድሩ',
    om: 'Baasii bulchi',
    ti: 'ወጻኢታት ኣመሓድር',
  },
  solutions: { en: 'Solutions', am: 'መፍትሄዎች', om: 'Furmaatawwan', ti: 'ፍታሓት' },
  caseStudies: {
    en: 'Case Studies',
    am: 'የጉዳይ ጥናቶች',
    om: 'Qorannoo haalaa',
    ti: 'ጽንዓታት ጉዳይ',
  },
  getStartedToday: {
    en: 'Get started today',
    am: 'ዛሬ ይጀምሩ',
    om: 'Har\'a eegali',
    ti: 'ሎሚ ጀምር',
  },
  faqs: { en: 'FAQs', am: 'ተደጋጋሚ ጥያቄዎች', om: 'Gaaffilee yeroo baay\'ee', ti: 'ተደጋጋሚ ሕቶታት' },

  // Auth
  welcomeBack: {
    en: 'Welcome back to Joy Ride!',
    am: 'ወደ ጆይ ራይድ እንኳን ደህና መጡ!',
    om: 'Gara Joy Ride nagaa dhuftan!',
    ti: 'ናብ Joy Ride እንቋዕ ብደሓን መጻእኩም!',
  },
  textCode: {
    en: "We'll text a code to verify your phone.",
    am: 'ስልክዎን ለማረጋገጥ ኮድ እንልክልዎታለን።',
    om: 'Bilbila kee mirkaneessuuf koodii ergaa ni ergina.',
    ti: 'ስልክኻ ንምርግጋጽ ኮድ ክንልእከልካ ኢና።',
  },
  phoneNumber: {
    en: 'Phone number*',
    am: 'ስልክ ቁጥር*',
    om: 'Lakkoofsa bilbilaa*',
    ti: 'ቁጽሪ ስልኪ*',
  },
  keepSignedIn: {
    en: 'Keep me signed in',
    am: 'እንደገባኝ አቆይ',
    om: 'Seenanii na tursi',
    ti: 'እተዊየ ኣቐምጠኒ',
  },
  continuePhone: {
    en: 'Continue with Phone',
    am: 'በስልክ ቀጥል',
    om: 'Bilbilaan itti fufi',
    ti: 'ብስልኪ ቀጽል',
  },
  adminLogin: {
    en: 'Admin and coordinator login',
    am: 'የአስተዳዳሪ እና አስተባባሪ መግቢያ',
    om: 'Seensa adminii fi qindeessaa',
    ti: 'ናይ ኣድሚንን ኣስተባባሪን መእተዊ',
  },
  adminLoginBody: {
    en: "We'll email you a link to log in to Joy Ride Business. Link expires in 15 min.",
    am: 'ወደ ጆይ ራይድ ቢዝነስ ለመግባት ሊንክ በኢሜይል እንልክልዎታለን። ሊንኩ በ15 ደቂቃ ያበቃል።',
    om: 'Gara Joy Ride Business seenuuf linkii emailiin ni ergina. Linkiin daqiiqaa 15 keessatti ni dhaabbata.',
    ti: 'ናብ Joy Ride Business ንምእታው ሊንክ ብኢመይል ክንልእከልካ ኢና። ሊንክ ኣብ 15 ደቒቕ ይውዳእ።',
  },
  workEmailShort: {
    en: 'Work email*',
    am: 'የስራ ኢሜይል*',
    om: 'Emailii hojii*',
    ti: 'ናይ ስራሕ ኢመይል*',
  },
  keep30: {
    en: 'Keep me signed in for 30 days.',
    am: 'ለ30 ቀናት እንደገባኝ አቆይ።',
    om: 'Guyyaa 30f seenanii na tursi.',
    ti: 'ን30 መዓልቲ እተዊየ ኣቐምጠኒ።',
  },
  next: { en: 'Next', am: 'ቀጣይ', om: 'Itti aanee', ti: 'ቀጻሊ' },
  or: { en: 'OR', am: 'ወይም', om: 'YKN', ti: 'ወይ' },
  signInGoogle: {
    en: 'Sign in with Google',
    am: 'በጉግል ግባ',
    om: 'Google waliin seeni',
    ti: 'ብጉግል እተው',
  },
  createBizAccount: {
    en: 'Create a Joy Ride Business account for your organization',
    am: 'ለድርጅትዎ የጆይ ራይድ ቢዝነስ መለያ ይፍጠሩ',
    om: 'Dhaabbata keetiif akaawuntii Joy Ride Business uumi',
    ti: 'ንውድብካ ናይ Joy Ride Business ኣካውንት ፍጠር',
  },
  noSubscription: {
    en: 'No subscription. No minimum spend. Only pay for the cost of rides.',
    am: 'ምንም የደንበኝነት ምዝገባ የለም። ዝቅተኛ ወጪ የለም። ለጉዞዎች ወጪ ብቻ ይክፈሉ።',
    om: 'Subscribe hin jiru. Baasii xiqqaa hin jiru. Baasii imalaa qofa kaffali.',
    ti: 'ደንበኝነት የለን። ዝሑል ወጻኢ የለን። ንዋጋ ጉዕዞታት ጥራይ ክፈል።',
  },
  language: {
    en: 'Language',
    am: 'ቋንቋ',
    om: 'Afaan',
    ti: 'ቋንቋ',
  },
} as const

export type TranslationKey = keyof typeof dict

export function t(key: TranslationKey, lang: Lang): string {
  return dict[key][lang] ?? dict[key].en
}
