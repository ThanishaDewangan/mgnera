// Central application state

window.appState = {
  currentLanguage: 'hi',
  currentDistrictKey: null,
  currentScreen: 'dashboard',
  voiceEnabled: true,
  charts: {},
  districtsByKey: {},  // filled from API or fallback
  stateAverage: null   // filled from API or fallback
};



