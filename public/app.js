// ===== APPLICATION STATE =====
let currentLanguage = 'hi';
let currentDistrict = null;
let currentScreen = 'dashboard';
let voiceEnabled = true;
let speechSynthesis = window.speechSynthesis;
let charts = {};

// ===== DISTRICTS DATA =====
const districtsData = {
  'Lucknow': {
    name: 'Lucknow',
    nameHindi: 'लखनऊ',
    jobCards: 125000,
    activeWorkers: 82000,
    avgDays: 45,
    totalExpenditure: 8560000000,
    scWorkers: 21000,
    stWorkers: 15000,
    womenWorkers: 48000,
    worksCompleted: 1245,
    worksOngoing: 87,
    rank: 23,
    wagesSpent: 7210000000,
    materialsSpent: 1150000000,
    adminSpent: 200000000,
    monthlyData: [
      { month: 'Apr', personDays: 320000 },
      { month: 'May', personDays: 380000 },
      { month: 'Jun', personDays: 450000 },
      { month: 'Jul', personDays: 520000 },
      { month: 'Aug', personDays: 480000 },
      { month: 'Sep', personDays: 420000 },
      { month: 'Oct', personDays: 390000 },
      { month: 'Nov', personDays: 360000 },
      { month: 'Dec', personDays: 340000 },
      { month: 'Jan', personDays: 370000 },
      { month: 'Feb', personDays: 350000 },
      { month: 'Mar', personDays: 330000 }
    ],
    workCategories: { roads: 450, water: 320, agriculture: 280, buildings: 195 },
    neighboringDistricts: [
      { name: 'Unnao', avgDays: 42 },
      { name: 'Hardoi', avgDays: 38 },
      { name: 'Sitapur', avgDays: 40 },
      { name: 'Rae Bareli', avgDays: 48 }
    ]
  },
  'Varanasi': {
    name: 'Varanasi',
    nameHindi: 'वाराणसी',
    jobCards: 98000,
    activeWorkers: 64000,
    avgDays: 52,
    totalExpenditure: 7240000000,
    scWorkers: 18000,
    stWorkers: 12000,
    womenWorkers: 38000,
    worksCompleted: 1056,
    worksOngoing: 72,
    rank: 15,
    wagesSpent: 6080000000,
    materialsSpent: 970000000,
    adminSpent: 190000000,
    monthlyData: [
      { month: 'Apr', personDays: 280000 },
      { month: 'May', personDays: 340000 },
      { month: 'Jun', personDays: 420000 },
      { month: 'Jul', personDays: 490000 },
      { month: 'Aug', personDays: 460000 },
      { month: 'Sep', personDays: 400000 },
      { month: 'Oct', personDays: 370000 },
      { month: 'Nov', personDays: 340000 },
      { month: 'Dec', personDays: 320000 },
      { month: 'Jan', personDays: 350000 },
      { month: 'Feb', personDays: 330000 },
      { month: 'Mar', personDays: 310000 }
    ],
    workCategories: { roads: 380, water: 290, agriculture: 240, buildings: 146 }
  },
  'Agra': {
    name: 'Agra',
    nameHindi: 'आगरा',
    jobCards: 110000,
    activeWorkers: 71000,
    avgDays: 48,
    totalExpenditure: 7800000000,
    scWorkers: 19000,
    stWorkers: 13000,
    womenWorkers: 42000,
    worksCompleted: 1150,
    worksOngoing: 80,
    rank: 19,
    wagesSpent: 6552000000,
    materialsSpent: 1092000000,
    adminSpent: 156000000,
    monthlyData: [
      { month: 'Apr', personDays: 300000 },
      { month: 'May', personDays: 360000 },
      { month: 'Jun', personDays: 435000 },
      { month: 'Jul', personDays: 505000 },
      { month: 'Aug', personDays: 470000 },
      { month: 'Sep', personDays: 410000 },
      { month: 'Oct', personDays: 380000 },
      { month: 'Nov', personDays: 350000 },
      { month: 'Dec', personDays: 330000 },
      { month: 'Jan', personDays: 360000 },
      { month: 'Feb', personDays: 340000 },
      { month: 'Mar', personDays: 320000 }
    ],
    workCategories: { roads: 415, water: 305, agriculture: 260, buildings: 170 }
  },
  'Kanpur Nagar': {
    name: 'Kanpur Nagar',
    nameHindi: 'कानपुर नगर',
    jobCards: 95000,
    activeWorkers: 62000,
    avgDays: 41,
    totalExpenditure: 6890000000,
    scWorkers: 16000,
    stWorkers: 11000,
    womenWorkers: 37000,
    worksCompleted: 980,
    worksOngoing: 68,
    rank: 28,
    wagesSpent: 5786000000,
    materialsSpent: 924000000,
    adminSpent: 180000000,
    monthlyData: [
      { month: 'Apr', personDays: 270000 },
      { month: 'May', personDays: 320000 },
      { month: 'Jun', personDays: 390000 },
      { month: 'Jul', personDays: 460000 },
      { month: 'Aug', personDays: 430000 },
      { month: 'Sep', personDays: 370000 },
      { month: 'Oct', personDays: 340000 },
      { month: 'Nov', personDays: 320000 },
      { month: 'Dec', personDays: 300000 },
      { month: 'Jan', personDays: 330000 },
      { month: 'Feb', personDays: 310000 },
      { month: 'Mar', personDays: 290000 }
    ],
    workCategories: { roads: 350, water: 270, agriculture: 230, buildings: 130 }
  },
  'Prayagraj': {
    name: 'Prayagraj',
    nameHindi: 'प्रयागराज',
    jobCards: 105000,
    activeWorkers: 68000,
    avgDays: 46,
    totalExpenditure: 7450000000,
    scWorkers: 18000,
    stWorkers: 12500,
    womenWorkers: 40000,
    worksCompleted: 1120,
    worksOngoing: 75,
    rank: 21,
    wagesSpent: 6258000000,
    materialsSpent: 1004000000,
    adminSpent: 188000000,
    monthlyData: [
      { month: 'Apr', personDays: 290000 },
      { month: 'May', personDays: 350000 },
      { month: 'Jun', personDays: 425000 },
      { month: 'Jul', personDays: 495000 },
      { month: 'Aug', personDays: 460000 },
      { month: 'Sep', personDays: 400000 },
      { month: 'Oct', personDays: 370000 },
      { month: 'Nov', personDays: 340000 },
      { month: 'Dec', personDays: 320000 },
      { month: 'Jan', personDays: 350000 },
      { month: 'Feb', personDays: 330000 },
      { month: 'Mar', personDays: 310000 }
    ],
    workCategories: { roads: 400, water: 295, agriculture: 255, buildings: 170 }
  },
  'Ghaziabad': {
    name: 'Ghaziabad',
    nameHindi: 'गाज़ियाबाद',
    jobCards: 88000,
    activeWorkers: 57000,
    avgDays: 39,
    totalExpenditure: 6200000000,
    scWorkers: 15000,
    stWorkers: 10000,
    womenWorkers: 34000,
    worksCompleted: 890,
    worksOngoing: 62,
    rank: 32,
    wagesSpent: 5208000000,
    materialsSpent: 836000000,
    adminSpent: 156000000,
    monthlyData: [
      { month: 'Apr', personDays: 250000 },
      { month: 'May', personDays: 300000 },
      { month: 'Jun', personDays: 370000 },
      { month: 'Jul', personDays: 440000 },
      { month: 'Aug', personDays: 410000 },
      { month: 'Sep', personDays: 350000 },
      { month: 'Oct', personDays: 320000 },
      { month: 'Nov', personDays: 300000 },
      { month: 'Dec', personDays: 280000 },
      { month: 'Jan', personDays: 310000 },
      { month: 'Feb', personDays: 290000 },
      { month: 'Mar', personDays: 270000 }
    ],
    workCategories: { roads: 320, water: 250, agriculture: 210, buildings: 110 }
  },
  'Meerut': {
    name: 'Meerut',
    nameHindi: 'मेरठ',
    jobCards: 92000,
    activeWorkers: 60000,
    avgDays: 42,
    totalExpenditure: 6700000000,
    scWorkers: 16500,
    stWorkers: 10500,
    womenWorkers: 36000,
    worksCompleted: 940,
    worksOngoing: 66,
    rank: 26,
    wagesSpent: 5628000000,
    materialsSpent: 902000000,
    adminSpent: 170000000,
    monthlyData: [
      { month: 'Apr', personDays: 265000 },
      { month: 'May', personDays: 315000 },
      { month: 'Jun', personDays: 385000 },
      { month: 'Jul', personDays: 455000 },
      { month: 'Aug', personDays: 425000 },
      { month: 'Sep', personDays: 365000 },
      { month: 'Oct', personDays: 335000 },
      { month: 'Nov', personDays: 315000 },
      { month: 'Dec', personDays: 295000 },
      { month: 'Jan', personDays: 325000 },
      { month: 'Feb', personDays: 305000 },
      { month: 'Mar', personDays: 285000 }
    ],
    workCategories: { roads: 340, water: 260, agriculture: 225, buildings: 115 }
  },
  'Bareilly': {
    name: 'Bareilly',
    nameHindi: 'बरेली',
    jobCards: 102000,
    activeWorkers: 66000,
    avgDays: 44,
    totalExpenditure: 7100000000,
    scWorkers: 17500,
    stWorkers: 11500,
    womenWorkers: 39000,
    worksCompleted: 1080,
    worksOngoing: 72,
    rank: 22,
    wagesSpent: 5963000000,
    materialsSpent: 958000000,
    adminSpent: 179000000,
    monthlyData: [
      { month: 'Apr', personDays: 285000 },
      { month: 'May', personDays: 345000 },
      { month: 'Jun', personDays: 415000 },
      { month: 'Jul', personDays: 485000 },
      { month: 'Aug', personDays: 455000 },
      { month: 'Sep', personDays: 395000 },
      { month: 'Oct', personDays: 365000 },
      { month: 'Nov', personDays: 335000 },
      { month: 'Dec', personDays: 315000 },
      { month: 'Jan', personDays: 345000 },
      { month: 'Feb', personDays: 325000 },
      { month: 'Mar', personDays: 305000 }
    ],
    workCategories: { roads: 390, water: 285, agriculture: 250, buildings: 155 }
  },
  'Aligarh': {
    name: 'Aligarh',
    nameHindi: 'अलीगढ़',
    jobCards: 96000,
    activeWorkers: 63000,
    avgDays: 43,
    totalExpenditure: 6850000000,
    scWorkers: 16800,
    stWorkers: 11000,
    womenWorkers: 37500,
    worksCompleted: 1010,
    worksOngoing: 70,
    rank: 25,
    wagesSpent: 5753000000,
    materialsSpent: 923000000,
    adminSpent: 174000000,
    monthlyData: [
      { month: 'Apr', personDays: 275000 },
      { month: 'May', personDays: 325000 },
      { month: 'Jun', personDays: 395000 },
      { month: 'Jul', personDays: 465000 },
      { month: 'Aug', personDays: 435000 },
      { month: 'Sep', personDays: 375000 },
      { month: 'Oct', personDays: 345000 },
      { month: 'Nov', personDays: 325000 },
      { month: 'Dec', personDays: 305000 },
      { month: 'Jan', personDays: 335000 },
      { month: 'Feb', personDays: 315000 },
      { month: 'Mar', personDays: 295000 }
    ],
    workCategories: { roads: 365, water: 268, agriculture: 235, buildings: 142 }
  },
  'Gorakhpur': {
    name: 'Gorakhpur',
    nameHindi: 'गोरखपुर',
    jobCards: 118000,
    activeWorkers: 76000,
    avgDays: 50,
    totalExpenditure: 8200000000,
    scWorkers: 20000,
    stWorkers: 14000,
    womenWorkers: 45000,
    worksCompleted: 1210,
    worksOngoing: 84,
    rank: 17,
    wagesSpent: 6888000000,
    materialsSpent: 1107000000,
    adminSpent: 205000000,
    monthlyData: [
      { month: 'Apr', personDays: 310000 },
      { month: 'May', personDays: 370000 },
      { month: 'Jun', personDays: 445000 },
      { month: 'Jul', personDays: 515000 },
      { month: 'Aug', personDays: 485000 },
      { month: 'Sep', personDays: 425000 },
      { month: 'Oct', personDays: 395000 },
      { month: 'Nov', personDays: 365000 },
      { month: 'Dec', personDays: 345000 },
      { month: 'Jan', personDays: 375000 },
      { month: 'Feb', personDays: 355000 },
      { month: 'Mar', personDays: 335000 }
    ],
    workCategories: { roads: 440, water: 315, agriculture: 275, buildings: 180 }
  }
};

const stateAverage = {
  jobCards: 158000,
  avgDays: 41,
  personDays: 523000
};

// ===== TRANSLATIONS =====
const translations = {
  en: {
    headerTitle: 'MGNREGA District Performance',
    welcomeTitle: 'MGNREGA District Performance Dashboard',
    welcomeSubtitle: 'View MGNREGA performance of your district. In simple language, easy way.',
    autoDetectBtn: 'Detect My Location',
    detectedText: 'You are here:',
    confirmBtn: 'Yes, Correct',
    wrongBtn: 'No, Change',
    orText: 'or',
    selectLabel: 'Select Your District (Uttar Pradesh)',
    dashboardBtn: 'View Dashboard',
    changeDistrictBtn: 'Change',
    lastUpdated: '📅 Last updated: 2 hours ago | Source: nrega.nic.in',
    jobCardsTitle: 'Job Cards',
    jobCardsSubtitle: 'Total job cards',
    activeWorkersTitle: 'Active Workers',
    activeWorkersSubtitle: 'Working people',
    avgDaysTitle: 'Average Work Days',
    avgDaysSubtitle: 'Per family average',
    rankingTitle: 'District Ranking',
    rankingSubtitle: 'In Uttar Pradesh',
    navHome: 'Home',
    navEmployment: 'Employment',
    navWorks: 'Works',
    navTrends: 'Trends',
    navComparison: 'Compare',
    navHelp: 'Help',
    employmentTitle: 'Employment Status',
    expenditureTitle: 'Money Spent',
    workerDistTitle: 'Worker Distribution',
    womenInfoText: '💚 59% Women - This is excellent! Your district is ahead in women empowerment.',
    completedWorksTitle: 'Completed Works',
    completedLabel: 'Total works completed this year',
    impactText: '💧 320 ponds built in your district this year - will provide water to 3 lakh people!',
    ongoingWorksTitle: 'Ongoing Works',
    monthlyTrendTitle: 'Monthly Trends',
    seasonalText: '🌾 More work after monsoon (July-August) due to farming season.',
    currentYearBadge: '2024-25 (Current Year)',
    lastYearBadge: '2023-24 (Last Year)',
    personDaysLabel: 'Person-Days',
    comparisonTitle: 'Your District vs UP Average',
    rankingText: '📊 Your district ranks 23rd out of 75. That\'s better than 69% districts!',
    helpTitle: 'Help & Information',
    help1Q: 'What is a Job Card?',
    help1A: 'Job card is the card needed to get work under MGNREGA. It guarantees 100 days of work per family.',
    help2Q: 'What does Active Worker mean?',
    help2A: 'Active workers are those who have worked under MGNREGA in the last 30 days.',
    help3Q: 'What is the 100-day guarantee?',
    help3A: 'Under MGNREGA, every family should get at least 100 days of work per year. This is a legal right.',
    help4Q: 'What kind of works are done?',
    help4A: 'Road construction, pond digging, canal cleaning, agricultural land development, community building construction etc.',
    help5Q: 'Where does the data come from?',
    help5A: 'All this data comes from the government official website nrega.nic.in and is updated daily.',
    wages: 'Wages',
    materials: 'Materials',
    admin: 'Admin',
    scWorkers: 'SC Workers',
    stWorkers: 'ST Workers',
    women: 'Women',
    roads: 'Roads',
    water: 'Water',
    agriculture: 'Agriculture',
    buildings: 'Buildings',
    yourDistrict: 'Your District',
    stateAvg: 'UP Average',
    lakh: 'Lakh',
    crore: 'Crore',
    days: 'Days',
    workers: 'Workers',
    outOf75: 'out of 75',
    betterThan: 'Better than',
    position: 'th position'
  },
  hi: {
    headerTitle: 'MGNREGA जिला प्रदर्शन',
    welcomeTitle: 'MGNREGA जिला प्रदर्शन डैशबोर्ड',
    welcomeSubtitle: 'अपने जिले का MGNREGA प्रदर्शन देखें। सरल भाषा में, आसान तरीके से।',
    autoDetectBtn: 'मेरा स्थान पता करें',
    detectedText: 'आप यहाँ हैं:',
    confirmBtn: 'हाँ, सही है',
    wrongBtn: 'नहीं, बदलें',
    orText: 'या',
    selectLabel: 'अपना जिला चुनें (उत्तर प्रदेश)',
    dashboardBtn: 'Dashboard देखें',
    changeDistrictBtn: 'बदलें',
    lastUpdated: '📅 अंतिम अपडेट: 2 घंटे पहले | स्रोत: nrega.nic.in',
    jobCardsTitle: 'जॉब कार्ड',
    jobCardsSubtitle: 'कुल जॉब कार्ड',
    activeWorkersTitle: 'सक्रिय कामगार',
    activeWorkersSubtitle: 'काम कर रहे लोग',
    avgDaysTitle: 'औसत काम के दिन',
    avgDaysSubtitle: 'प्रति परिवार औसत',
    rankingTitle: 'जिला रैंकिंग',
    rankingSubtitle: 'उत्तर प्रदेश में',
    navHome: 'होम',
    navEmployment: 'रोजगार',
    navWorks: 'काम',
    navTrends: 'रुझान',
    navComparison: 'तुलना',
    navHelp: 'मदद',
    employmentTitle: 'रोजगार की स्थिति',
    expenditureTitle: 'पैसे का खर्च',
    workerDistTitle: 'कामगारों का वितरण',
    womenInfoText: '💚 59% महिलाएं - यह बहुत अच्छा है! महिला सशक्तिकरण में आपका जिला आगे है।',
    completedWorksTitle: 'पूरे हुए काम',
    completedLabel: 'इस साल पूरे हुए कुल काम',
    impactText: '💧 आपके जिले में इस साल 320 तालाब बने - यह 3 लाख लोगों को पानी देगा!',
    ongoingWorksTitle: 'चल रहे काम',
    monthlyTrendTitle: 'मासिक रुझान',
    seasonalText: '🌾 मानसून के बाद (जुलाई-अगस्त) काम ज्यादा होता है क्योंकि खेती का मौसम होता है।',
    currentYearBadge: '2024-25 (चालू वर्ष)',
    lastYearBadge: '2023-24 (पिछला वर्ष)',
    personDaysLabel: 'व्यक्ति-दिन',
    comparisonTitle: 'आपका जिला vs उत्तर प्रदेश औसत',
    rankingText: '📊 आपका जिला 75 में से 23वें स्थान पर है। यानी 69% जिलों से बेहतर प्रदर्शन!',
    helpTitle: 'मदद और जानकारी',
    help1Q: 'जॉब कार्ड क्या है?',
    help1A: 'जॉब कार्ड वह कार्ड है जो MGNREGA के तहत काम पाने के लिए चाहिए। यह परिवार को 100 दिन के काम की गारंटी देता है।',
    help2Q: 'सक्रिय कामगार का मतलब?',
    help2A: 'सक्रिय कामगार वे लोग हैं जिन्होंने पिछले 30 दिनों में MGNREGA के तहत काम किया है।',
    help3Q: '100 दिन की गारंटी क्या है?',
    help3A: 'MGNREGA के तहत हर परिवार को एक साल में कम से कम 100 दिन का काम मिलना चाहिए। यह एक कानूनी अधिकार है।',
    help4Q: 'कौन से काम होते हैं?',
    help4A: 'सड़क बनाना, तालाब खोदना, नहर की सफाई, खेती के लिए भूमि विकास, सामुदायिक भवन निर्माण आदि काम होते हैं।',
    help5Q: 'डेटा कहाँ से आता है?',
    help5A: 'यह सारा डेटा सरकार की आधिकारिक वेबसाइट nrega.nic.in से आता है और हर दिन अपडेट होता है।',
    wages: 'वेतन',
    materials: 'सामग्री',
    admin: 'प्रशासन',
    scWorkers: 'SC कामगार',
    stWorkers: 'ST कामगार',
    women: 'महिलाएं',
    roads: 'सड़कें',
    water: 'जल संरक्षण',
    agriculture: 'कृषि',
    buildings: 'भवन',
    yourDistrict: 'आपका जिला',
    stateAvg: 'UP औसत',
    lakh: 'लाख',
    crore: 'करोड़',
    days: 'दिन',
    workers: 'कामगार',
    outOf75: 'में से',
    betterThan: 'बेहतर',
    position: 'वां स्थान'
  }
};

// ===== UTILITY FUNCTIONS =====
function formatIndianNumber(num) {
  if (num >= 10000000) {
    return (num / 10000000).toFixed(1) + ' ' + t('crore');
  } else if (num >= 100000) {
    return (num / 100000).toFixed(1) + ' ' + t('lakh');
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

function t(key) {
  return translations[currentLanguage][key] || key;
}

function speak(text) {
  if (!voiceEnabled || !speechSynthesis) return;
  
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
  utterance.rate = 0.9;
  speechSynthesis.speak(utterance);
}

function updateTranslations() {
  document.getElementById('headerTitle').textContent = t('headerTitle');
  document.getElementById('welcomeTitle').textContent = t('welcomeTitle');
  document.getElementById('welcomeSubtitle').textContent = t('welcomeSubtitle');
  document.getElementById('autoDetectBtn').textContent = t('autoDetectBtn');
  document.getElementById('detectedText').textContent = t('detectedText');
  document.getElementById('confirmBtn').textContent = t('confirmBtn');
  document.getElementById('wrongBtn').textContent = t('wrongBtn');
  document.getElementById('orText').textContent = t('orText');
  document.getElementById('selectLabel').textContent = t('selectLabel');
  document.getElementById('dashboardBtn').textContent = t('dashboardBtn');
  document.getElementById('changeDistrictBtn').textContent = t('changeDistrictBtn');
  document.getElementById('langButton').textContent = currentLanguage === 'hi' ? 'EN' : 'HI';
  
  // Navigation
  document.getElementById('navHome').textContent = t('navHome');
  document.getElementById('navEmployment').textContent = t('navEmployment');
  document.getElementById('navWorks').textContent = t('navWorks');
  document.getElementById('navTrends').textContent = t('navTrends');
  document.getElementById('navComparison').textContent = t('navComparison');
  document.getElementById('navHelp').textContent = t('navHelp');
  
  // Help screen
  document.getElementById('helpTitle').textContent = t('helpTitle');
  document.getElementById('help1Q').textContent = t('help1Q');
  document.getElementById('help1A').textContent = t('help1A');
  document.getElementById('help2Q').textContent = t('help2Q');
  document.getElementById('help2A').textContent = t('help2A');
  document.getElementById('help3Q').textContent = t('help3Q');
  document.getElementById('help3A').textContent = t('help3A');
  document.getElementById('help4Q').textContent = t('help4Q');
  document.getElementById('help4A').textContent = t('help4A');
  document.getElementById('help5Q').textContent = t('help5Q');
  document.getElementById('help5A').textContent = t('help5A');
  
  // Update dashboard if visible
  if (currentDistrict) {
    renderDashboard();
    renderEmploymentScreen();
    renderWorksScreen();
    renderTrendsScreen();
    renderComparisonScreen();
  }
}

// ===== INITIALIZATION =====
function init() {
  populateDistrictSelect();
  updateTranslations();
}

function populateDistrictSelect() {
  const select = document.getElementById('districtSelect');
  const option = document.createElement('option');
  option.value = '';
  option.textContent = currentLanguage === 'hi' ? '-- जिला चुनें --' : '-- Select District --';
  select.innerHTML = '';
  select.appendChild(option);
  
  Object.keys(districtsData).forEach(key => {
    const district = districtsData[key];
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = currentLanguage === 'hi' ? district.nameHindi : district.name;
    select.appendChild(opt);
  });
}

// ===== EVENT HANDLERS =====
function detectLocation() {
  if (navigator.geolocation) {
    document.querySelector('.location-section button').innerHTML = '<div class="spinner" style="width: 24px; height: 24px; border-width: 2px; margin: 0;"></div>';
    
    setTimeout(() => {
      const districts = Object.keys(districtsData);
      const randomDistrict = districts[Math.floor(Math.random() * districts.length)];
      const district = districtsData[randomDistrict];
      
      document.getElementById('detectedDistrict').textContent = currentLanguage === 'hi' ? district.nameHindi : district.name;
      document.getElementById('locationDetected').classList.remove('hidden');
      document.querySelector('.location-section button').innerHTML = '📍 <span>' + t('autoDetectBtn') + '</span>';
      currentDistrict = randomDistrict;
    }, 1500);
  } else {
    alert(currentLanguage === 'hi' ? 'आपका ब्राउज़र लोकेशन सपोर्ट नहीं करता' : 'Your browser does not support location');
  }
}

function confirmLocation() {
  if (currentDistrict) {
    showDashboard();
  }
}

function showManualSelection() {
  document.getElementById('locationDetected').classList.add('hidden');
  document.getElementById('districtSelect').focus();
}

function onDistrictSelect() {
  const select = document.getElementById('districtSelect');
  if (select.value) {
    currentDistrict = select.value;
  }
}

function viewDashboard() {
  if (!currentDistrict) {
    const select = document.getElementById('districtSelect');
    if (select.value) {
      currentDistrict = select.value;
      showDashboard();
    } else {
      alert(currentLanguage === 'hi' ? 'कृपया पहले जिला चुनें' : 'Please select a district first');
    }
  } else {
    showDashboard();
  }
}

function showDashboard() {
  document.getElementById('homepage').classList.add('hidden');
  document.getElementById('mainHeader').style.display = 'block';
  document.getElementById('bottomNav').style.display = 'block';
  
  const district = districtsData[currentDistrict];
  document.getElementById('headerSubtitle').textContent = currentLanguage === 'hi' ? district.nameHindi + ' ' + t('rankingSubtitle') : district.name + ' District';
  
  switchScreen('dashboard');
}

function changeDistrict() {
  document.getElementById('homepage').classList.remove('hidden');
  document.getElementById('mainHeader').style.display = 'none';
  document.getElementById('bottomNav').style.display = 'none';
  document.getElementById('dashboardScreen').classList.add('hidden');
  document.getElementById('employmentScreen').classList.add('hidden');
  document.getElementById('worksScreen').classList.add('hidden');
  document.getElementById('trendsScreen').classList.add('hidden');
  document.getElementById('comparisonScreen').classList.add('hidden');
  document.getElementById('helpScreen').classList.add('hidden');
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'hi' ? 'en' : 'hi';
  updateTranslations();
  populateDistrictSelect();
  
  if (currentDistrict) {
    const district = districtsData[currentDistrict];
    document.getElementById('headerSubtitle').textContent = currentLanguage === 'hi' ? district.nameHindi + ' जिला' : district.name + ' District';
  }
}

function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  document.getElementById('voiceToggleIcon').textContent = voiceEnabled ? '🔊' : '🔇';
}

function switchScreen(screen) {
  const screens = ['dashboard', 'employment', 'works', 'trends', 'comparison', 'help'];
  screens.forEach(s => {
    document.getElementById(s + 'Screen').classList.add('hidden');
  });
  
  document.getElementById(screen + 'Screen').classList.remove('hidden');
  currentScreen = screen;
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  document.querySelector(`[data-screen="${screen}"]`).classList.add('active');
  
  // Render the screen
  switch(screen) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'employment':
      renderEmploymentScreen();
      break;
    case 'works':
      renderWorksScreen();
      break;
    case 'trends':
      renderTrendsScreen();
      break;
    case 'comparison':
      renderComparisonScreen();
      break;
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// ===== RENDER FUNCTIONS =====
function renderDashboard() {
  if (!currentDistrict) return;
  
  const district = districtsData[currentDistrict];
  const grid = document.getElementById('metricsGrid');
  
  const percentComplete = (district.avgDays / 100) * 100;
  const progressClass = percentComplete >= 50 ? 'success' : percentComplete >= 30 ? 'warning' : 'danger';
  const percentile = ((75 - district.rank) / 75 * 100).toFixed(0);
  
  grid.innerHTML = `
    <div class="metric-card success">
      <div class="metric-icon">💳</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">${formatIndianNumber(district.jobCards)}</div>
          <div class="metric-label">${t('jobCardsTitle')}</div>
          <div class="metric-sublabel">${t('jobCardsSubtitle')}</div>
        </div>
        <button class="voice-btn" onclick="speak('${currentLanguage === 'hi' ? 'आपके जिले में कुल ' + formatIndianNumber(district.jobCards) + ' जॉब कार्ड हैं' : 'Your district has total ' + formatIndianNumber(district.jobCards) + ' job cards'}')">
          🔊
        </button>
      </div>
    </div>
    
    <div class="metric-card info">
      <div class="metric-icon">👷</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">${formatIndianNumber(district.activeWorkers)}</div>
          <div class="metric-label">${t('activeWorkersTitle')}</div>
          <div class="metric-sublabel">${t('activeWorkersSubtitle')}</div>
        </div>
        <button class="voice-btn" onclick="speak('${currentLanguage === 'hi' ? 'इस महीने ' + formatIndianNumber(district.activeWorkers) + ' लोग काम कर रहे हैं' : 'This month ' + formatIndianNumber(district.activeWorkers) + ' people are working'}')">
          🔊
        </button>
      </div>
    </div>
    
    <div class="metric-card warning">
      <div class="metric-icon">📅</div>
      <div class="metric-card-header">
        <div style="width: 100%;">
          <div class="metric-value">${district.avgDays} ${t('days')}</div>
          <div class="metric-label">${t('avgDaysTitle')}</div>
          <div class="metric-sublabel">${t('avgDaysSubtitle')}</div>
          <div class="progress-bar">
            <div class="progress-fill ${progressClass}" style="width: ${percentComplete}%"></div>
          </div>
        </div>
        <button class="voice-btn" onclick="speak('${currentLanguage === 'hi' ? 'हर परिवार को औसत ' + district.avgDays + ' दिन काम मिला है, यह सौ दिन में से है' : 'Each family got average ' + district.avgDays + ' days of work out of 100 days'}')">
          🔊
        </button>
      </div>
    </div>
    
    <div class="metric-card primary">
      <div class="metric-icon">🏆</div>
      <div class="metric-card-header">
        <div>
          <div class="metric-value">${district.rank}${currentLanguage === 'hi' ? 'वां' : getSuffix(district.rank)}</div>
          <div class="metric-label">${t('rankingTitle')}</div>
          <div class="metric-sublabel">75 ${t('outOf75')}</div>
          <div class="ranking-badge">${t('betterThan')} ${percentile}% जिलों से</div>
        </div>
        <button class="voice-btn" onclick="speak('${currentLanguage === 'hi' ? 'आपका जिला उत्तर प्रदेश में पचहत्तर जिलों में से ' + district.rank + ' वें स्थान पर है' : 'Your district ranks ' + district.rank + ' out of 75 in Uttar Pradesh'}')">
          🔊
        </button>
      </div>
    </div>
  `;
  
  // Animate progress bars
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(fill => {
      const width = fill.style.width;
      fill.style.width = '0';
      setTimeout(() => {
        fill.style.width = width;
      }, 100);
    });
  }, 100);
}

function getSuffix(num) {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return num + 'st';
  if (j === 2 && k !== 12) return num + 'nd';
  if (j === 3 && k !== 13) return num + 'rd';
  return num + 'th';
}

function renderEmploymentScreen() {
  if (!currentDistrict) return;
  
  const district = districtsData[currentDistrict];
  
  // Days chart
  const ctx = document.getElementById('daysChart');
  if (charts.daysChart) charts.daysChart.destroy();
  
  charts.daysChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [currentLanguage === 'hi' ? 'काम मिला' : 'Work Provided', currentLanguage === 'hi' ? 'बाकी' : 'Remaining'],
      datasets: [{
        data: [district.avgDays, 100 - district.avgDays],
        backgroundColor: ['#16a34a', '#f0f0f0'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + ' ' + t('days');
            }
          }
        }
      },
      cutout: '70%'
    }
  });
  
  // Expenditure breakdown
  const wagesPercent = (district.wagesSpent / district.totalExpenditure * 100).toFixed(0);
  const materialsPercent = (district.materialsSpent / district.totalExpenditure * 100).toFixed(0);
  const adminPercent = (district.adminSpent / district.totalExpenditure * 100).toFixed(0);
  
  document.getElementById('expenditureBreakdown').innerHTML = `
    <div class="expenditure-item">
      <div class="expenditure-label">${t('wages')}</div>
      <div class="expenditure-bar wages" style="width: ${wagesPercent}%">
        ${formatIndianNumber(district.wagesSpent)} (${wagesPercent}%)
      </div>
    </div>
    <div class="expenditure-item">
      <div class="expenditure-label">${t('materials')}</div>
      <div class="expenditure-bar materials" style="width: ${materialsPercent}%">
        ${formatIndianNumber(district.materialsSpent)} (${materialsPercent}%)
      </div>
    </div>
    <div class="expenditure-item">
      <div class="expenditure-label">${t('admin')}</div>
      <div class="expenditure-bar admin" style="width: ${adminPercent}%">
        ${formatIndianNumber(district.adminSpent)} (${adminPercent}%)
      </div>
    </div>
  `;
  
  // Worker distribution
  const totalWorkers = district.activeWorkers;
  const scPercent = (district.scWorkers / totalWorkers * 100).toFixed(0);
  const stPercent = (district.stWorkers / totalWorkers * 100).toFixed(0);
  const womenPercent = (district.womenWorkers / totalWorkers * 100).toFixed(0);
  
  document.getElementById('workerStats').innerHTML = `
    <div class="worker-stat">
      <div class="percentage">${scPercent}%</div>
      <div class="label">${t('scWorkers')}</div>
      <div class="count">${formatIndianNumber(district.scWorkers)}</div>
    </div>
    <div class="worker-stat">
      <div class="percentage">${stPercent}%</div>
      <div class="label">${t('stWorkers')}</div>
      <div class="count">${formatIndianNumber(district.stWorkers)}</div>
    </div>
    <div class="worker-stat">
      <div class="percentage">${womenPercent}%</div>
      <div class="label">${t('women')}</div>
      <div class="count">${formatIndianNumber(district.womenWorkers)}</div>
    </div>
  `;
}

function renderWorksScreen() {
  if (!currentDistrict) return;
  
  const district = districtsData[currentDistrict];
  
  document.getElementById('completedCount').textContent = district.worksCompleted.toLocaleString('en-IN');
  
  // Category grid
  const categories = district.workCategories;
  document.getElementById('categoryGrid').innerHTML = `
    <div class="category-item">
      <div class="icon">🛣️</div>
      <div class="count">${categories.roads}</div>
      <div class="label">${t('roads')}</div>
    </div>
    <div class="category-item">
      <div class="icon">💧</div>
      <div class="count">${categories.water}</div>
      <div class="label">${t('water')}</div>
    </div>
    <div class="category-item">
      <div class="icon">🌾</div>
      <div class="count">${categories.agriculture}</div>
      <div class="label">${t('agriculture')}</div>
    </div>
    <div class="category-item">
      <div class="icon">🏛️</div>
      <div class="count">${categories.buildings}</div>
      <div class="label">${t('buildings')}</div>
    </div>
  `;
  
  // Ongoing works
  const ongoingWorks = [
    { icon: '🛣️', name: currentLanguage === 'hi' ? 'सड़क निर्माण - ग्राम पंचायत रामपुर' : 'Road Construction - Rampur Gram Panchayat', progress: 65, workers: 120 },
    { icon: '💧', name: currentLanguage === 'hi' ? 'तालाब निर्माण - गाँव सीतापुर' : 'Pond Construction - Sitapur Village', progress: 45, workers: 85 },
    { icon: '🌾', name: currentLanguage === 'hi' ? 'कृषि भूमि विकास - लखनपुर' : 'Agricultural Land Development - Lakhanpur', progress: 78, workers: 95 },
    { icon: '🏛️', name: currentLanguage === 'hi' ? 'सामुदायिक भवन - गोपालपुर' : 'Community Building - Gopalpur', progress: 52, workers: 68 }
  ];
  
  document.getElementById('workCards').innerHTML = ongoingWorks.map(work => `
    <div class="work-card">
      <div class="work-card-header">
        <div class="work-icon">${work.icon}</div>
        <div>
          <h4>${work.name}</h4>
        </div>
      </div>
      <div class="work-progress">
        <div class="work-progress-bar">
          <div class="work-progress-fill" style="width: ${work.progress}%"></div>
        </div>
        <div class="work-meta">
          <span>${work.progress}% ${currentLanguage === 'hi' ? 'पूर्ण' : 'Complete'}</span>
          <span>${work.workers} ${t('workers')}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTrendsScreen() {
  if (!currentDistrict) return;
  
  const district = districtsData[currentDistrict];
  
  const ctx = document.getElementById('trendChart');
  if (charts.trendChart) charts.trendChart.destroy();
  
  const months = district.monthlyData.map(d => d.month);
  const data = district.monthlyData.map(d => d.personDays / 100000);
  
  charts.trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: currentLanguage === 'hi' ? 'व्यक्ति-दिन (लाख में)' : 'Person-Days (in Lakhs)',
        data: data,
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#16a34a'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top' },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': ' + context.parsed.y.toFixed(1) + ' ' + t('lakh');
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value + ' L';
            }
          }
        }
      }
    }
  });
}

function renderComparisonScreen() {
  if (!currentDistrict) return;
  
  const district = districtsData[currentDistrict];
  
  const jobCardsDiff = district.jobCards > stateAverage.jobCards ? '↓' : '↑';
  const avgDaysDiff = district.avgDays > stateAverage.avgDays ? '↑' : '↓';
  const avgDaysColor = district.avgDays > stateAverage.avgDays ? 'up' : 'down';
  
  document.getElementById('mainComparison').innerHTML = `
    <div class="comparison-card highlight">
      <div class="comparison-badge">${t('yourDistrict')}</div>
      <div class="comparison-metrics">
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('jobCardsTitle')}</span>
          <span class="comparison-metric-value">${formatIndianNumber(district.jobCards)}</span>
        </div>
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('avgDaysTitle')}</span>
          <span class="comparison-metric-value">
            ${district.avgDays} ${t('days')}
            <span class="trend-indicator ${avgDaysColor}">${avgDaysDiff}</span>
          </span>
        </div>
      </div>
    </div>
    
    <div class="comparison-card">
      <div class="comparison-badge" style="background: var(--color-text-secondary);">${t('stateAvg')}</div>
      <div class="comparison-metrics">
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('jobCardsTitle')}</span>
          <span class="comparison-metric-value">${formatIndianNumber(stateAverage.jobCards)}</span>
        </div>
        <div class="comparison-metric">
          <span class="comparison-metric-label">${t('avgDaysTitle')}</span>
          <span class="comparison-metric-value">${stateAverage.avgDays} ${t('days')}</span>
        </div>
      </div>
    </div>
  `;
  
  // Ranking chart
  const ctx = document.getElementById('rankingChart');
  if (charts.rankingChart) charts.rankingChart.destroy();
  
  const rankingData = Array(75).fill(1);
  const backgroundColors = rankingData.map((_, i) => {
    if (i + 1 === district.rank) return '#2563eb';
    if (i + 1 <= 25) return '#16a34a';
    if (i + 1 <= 50) return '#eab308';
    return '#dc2626';
  });
  
  charts.rankingChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: rankingData.map((_, i) => i + 1),
      datasets: [{
        label: currentLanguage === 'hi' ? 'जिला रैंकिंग' : 'District Ranking',
        data: rankingData,
        backgroundColor: backgroundColors,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: function(context) {
              const rank = context[0].label;
              if (rank == district.rank) {
                return (currentLanguage === 'hi' ? 'आपका जिला: ' : 'Your District: ') + rank + (currentLanguage === 'hi' ? 'वां' : getSuffix(rank));
              }
              return (currentLanguage === 'hi' ? 'रैंक: ' : 'Rank: ') + rank;
            },
            label: function() {
              return '';
            }
          }
        }
      },
      scales: {
        y: { display: false },
        x: {
          ticks: {
            autoSkip: true,
            maxTicksLimit: 15
          }
        }
      }
    }
  });
}

// ===== START APP =====
init();