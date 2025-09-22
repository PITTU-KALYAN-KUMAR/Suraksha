// Translation data structure for the Disaster Management App
// This defines all text strings that need to be translated across the application

export interface UIText {
  // Navigation and Header
  appTitle: string;
  home: string;
  dashboard: string;
  profile: string;
  contacts: string;
  admin: string;
  login: string;
  signup: string;
  logout: string;
  
  // Emergency Controls
  emergencyControls: string;
  sosButton: string;
  callEmergency: string;
  reportIncident: string;
  voiceSos: string;
  quickActions: string;
  
  // Dashboard Components
  safetyIndex: string;
  currentSafetyLevel: string;
  alertsFeed: string;
  recentAlerts: string;
  communityHelp: string;
  mapView: string;
  safePath: string;
  photoReporter: string;
  
  // Safety Levels
  low: string;
  moderate: string;
  high: string;
  critical: string;
  
  // Alert Types
  earthquake: string;
  flood: string;
  fire: string;
  cyclone: string;
  landslide: string;
  tsunami: string;
  accident: string;
  medicalEmergency: string;
  
  // Common Actions
  send: string;
  cancel: string;
  save: string;
  edit: string;
  delete: string;
  confirm: string;
  close: string;
  next: string;
  previous: string;
  submit: string;
  
  // Form Labels
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  address: string;
  location: string;
  message: string;
  description: string;
  
  // Status Messages
  loading: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  noData: string;
  tryAgain: string;
  
  // Photo Reporter
  takePhoto: string;
  uploadPhoto: string;
  captureIncident: string;
  addDescription: string;
  reportLocation: string;
  
  // Voice SOS
  recordMessage: string;
  stopRecording: string;
  playRecording: string;
  sendVoiceMessage: string;
  speakNow: string;
  
  // Admin Panel
  adminDashboard: string;
  userManagement: string;
  alertManagement: string;
  reportManagement: string;
  broadcastAlert: string;
  removeAlert: string;
  userStatus: string;
  
  // Map and Location
  yourLocation: string;
  safeRoute: string;
  nearbyHelp: string;
  evacuationRoute: string;
  shelterLocations: string;
  hospitalLocations: string;
  
  // Community Features
  helpRequests: string;
  offerHelp: string;
  communityUpdates: string;
  localContacts: string;
  emergencyContacts: string;
  
  // Settings and Profile
  settings: string;
  personalInfo: string;
  emergencyInfo: string;
  notifications: string;
  language: string;
  theme: string;
  privacy: string;
  
  // Time and Date
  now: string;
  today: string;
  yesterday: string;
  lastWeek: string;
  lastMonth: string;
  
  // Distance and Units
  meters: string;
  kilometers: string;
  minutes: string;
  hours: string;
  
  // Weather Related
  weather: string;
  temperature: string;
  humidity: string;
  windSpeed: string;
  visibility: string;
  
  // Safety Instructions
  safetyTips: string;
  emergencyProcedures: string;
  evacuationPlan: string;
  firstAid: string;
  stayCalm: string;
  followInstructions: string;
  
  // Landing Page Specific
  governmentOfIndia: string;
  nationalDisasterManagementAuthority: string;
  lastUpdated: string;
  nationalEmergencyResponsePortal: string;
  officialEmergencyResponse: string;
  ensuringSafety: string;
  keyServices: string;
  comprehensiveEmergencyServices: string;
  immediateAlertSystem: string;
  realTimeSafetyConfirmation: string;
  governmentIssuedAlerts: string;
  impactAndReach: string;
  registeredCitizens: string;
  districtsCovered: string;
  emergencySupport: string;
  responseRate: string;
  quickAccess: string;
  registerNow: string;
  joinNationalNetwork: string;
  emergencyHelpline: string;
  callForAssistance: string;
  downloadApp: string;
  getMobileApp: string;
  trainingResources: string;
  learnEmergencyPreparedness: string;
  quickLinks: string;
  disasterGuidelines: string;
  regionalOffices: string;
  contactInformation: string;
  emergency: string;
  helpline: string;
  allRightsReserved: string;
  
  // Dashboard Specific
  emergencyDashboard: string;
  monitorSafetyStatus: string;
  alertsAndNotifications: string;
  viewEmergencyAlerts: string;
  myReports: string;
  viewManageReports: string;
  safetyCenter: string;
  accessSafetyResources: string;
  safePathGuide: string;
  getSafeRouteRecommendations: string;
  connectCommunity: string;
  profileSettings: string;
  manageProfileSettings: string;
  
  // Profile Page Specific
  myProfile: string;
  viewUpdatePersonalInfo: string;
  fullName: string;
  phoneNumber: string;
  homeAddress: string;
  phoneNumberPlaceholder: string;
  homeAddressPlaceholder: string;
  saving: string;
  saveChanges: string;
  profileUpdated: string;
  informationSavedSuccessfully: string;
  profileUpdateFailed: string;
  couldNotSaveProfile: string;
  userNotFound: string;
  failedToLoadProfile: string;
  
  mainNavigation: string;
  toolsAndFeatures: string;
  dashboardNavigation: string;
  suraksha: string;
  emergencyResponsePortal: string;
  verified: string;
  unknownUser: string;
  notLoggedIn: string;
  loadingDotDotDot: string;
  allSafeNoActiveAlerts: string;
  voiceAssistance: string;
  aiSafetyIndex: string;
  comingSoon: string;
  police: string;
  medical: string;
  menu: string;
  
  // Emergency Controls Specific
  useButtonsToReport: string;
  iAmSafe: string;
  statusUpdated: string;
  markedAsSafe: string;
  sosSignalSent: string;
  locationSentToEmergency: string;
  notAuthenticated: string;
  mustBeLoggedIn: string;
  statusUpdateFailed: string;
  couldNotUpdateStatus: string;
  confirmSOS: string;
  sendLocationToOfficials: string;
  
  // Voice SOS Specific
  voiceActivatedSOS: string;
  pressButtonSayHelp: string;
  listeningDotDotDot: string;
  activateVoiceSOS: string;
  sayYourCommand: string;
  awaitingVoiceCommand: string;
  sosTriggered: string;
  noSOS: string;
  voiceRecognitionError: string;
  notSupported: string;
  voiceRecognitionNotSupported: string;
  voiceSOSTriggered: string;
  commandAlertSent: string;
  aiError: string;
  couldNotProcessVoiceCommand: string;
  command: string;
  
  // SafetyIndex Component
  safetyIndexDescription: string;
  couldNotLoadSafety: string;
  couldNotAssessSafety: string;
  
  // AlertsFeed Component
  officialAlerts: string;
  liveUpdatesDescription: string;
  noAlertsAtMoment: string;
  justNow: string;
  ago: string;
  
  // CommunityHelp Component
  communityHelpDescription: string;
  iCanHelp: string;
  iNeedHelp: string;
  describeHowHelp: string;
  describeWhatHelp: string;
  posting: string;
  postOffer: string;
  postRequest: string;
  recentCommunityPosts: string;
  noPostsYet: string;
  offerToHelp: string;
  requestForHelp: string;
  openMapView: string;
  helpOffered: string;
  requestSent: string;
  postVisibleToCommunity: string;
  couldNotSubmit: string;
  communityHelpMap: string;
  
  // Map Components
  helpCenter: string;
  exampleMarker: string;
  
  // SafePath Component
  safePathGuidance: string;
  aiPoweredEvacuationRoutes: string;
  currentLocation: string;
  useMyLocation: string;
  locationPlaceholder: string;
  disaster: string;
  selectType: string;
  wildfire: string;
  severity: string;
  selectSeverity: string;
  generating: string;
  findSafePath: string;
  recommendedEvacuationRoute: string;
  destination: string;
  path: string;
  estimatedTime: string;
  riskLevel: string;
  invalidCoordinates: string;
  coordinatesFormatMessage: string;
  noHelpCentres: string;
  noHelpCentresFound: string;
  couldNotGenerateSafePath: string;
  useMyLocationButton: string;
  
  // Admin Components
  broadcastNewAlert: string;
  composeAlertDescription: string;
  alertTitle: string;
  alertTitlePlaceholder: string;
  severityLevel: string;
  generateWithAI: string;
  alertMessage: string;
  alertMessagePlaceholder: string;
  broadcasting: string;
  aiSuggestionGenerated: string;
  reviewSuggestionDescription: string;
  aiGenerationFailed: string;
  couldNotGenerateSuggestion: string;
  alertBroadcasted: string;
  sentToAllUsers: string;
  broadcastFailed: string;
  couldNotSendAlert: string;
  removing: string;
  userSubmittedReports: string;
  visualReportsDescription: string;
  noReportsSubmitted: string;
  locationNotProvided: string;
  incomingSOS: string;
  liveFeedSOSDescription: string;
  noActiveSOSSignals: string;
  userStatusOverview: string;
  manageUsersDescription: string;
  errorLoadingUsers: string;
  couldNotLoadUserData: string;
  userStatusUpdated: string;
  markedAsSafeSuccessfully: string;
  updateFailed: string;
  confirmRemoveUser: string;
  userRemoved: string;
  userRemovedSuccessfully: string;
  removeFailed: string;
  couldNotRemoveUser: string;
  noUsersRegistered: string;
  actions: string;
  noContactInfo: string;
  notSpecified: string;
  markAsSafe: string;
  rescued: string;
  
  // Services and Navigation
  services: string;
  resources: string;
  contact: string;
  
  // Login Page Specific
  surakshPortal: string;
  enterCredentials: string;
  emailAddress: string;
  loginToPortal: string;
  dontHaveAccount: string;
  emergencyHelplineLabel: string;
  forImmediateAssistance: string;
  disasterHelplineLabel: string;
  securedBySSL: string;
  invalidCredentials: string;
  checkPasswordTryAgain: string;
  accountNotFound: string;
  noAccountSignUpFirst: string;
  loginFailed: string;
  unexpectedErrorOccurred: string;
  
  // Signup Page Specific
  createAccount: string;
  joinAlertNet: string;
  firstName: string;
  lastName: string;
  firstNamePlaceholder: string;
  lastNamePlaceholder: string;
  emailPlaceholder: string;
  phoneNumberOptional: string;
  phonePlaceholder: string;
  addressOptional: string;
  addressPlaceholder: string;
  createAccountButton: string;
  alreadyHaveAccount: string;
  accountCreated: string;
  successfullyRegistered: string;
  signupFailed: string;
  couldNotCreateAccount: string;
  
  // Admin Login Page Specific
  officialAccess: string;
  enterAdminCredentials: string;
  adminEmailPlaceholder: string;
  loginAsAdmin: string;
  notAnAdmin: string;
  citizenLogin: string;
  adminAccessOnly: string;
  portalForOfficialsOnly: string;
  
  // Admin Dashboard Page Specific
  registerHelpCentre: string;
  registerHelpCentreModal: string;
  helpCentreNameRequired: string;
  locationAddressRequired: string;
  phoneNumberRequired: string;
  latitudeOptional: string;
  longitudeOptional: string;
  closeModal: string;
  register: string;
  registering: string;
  helpCentreRegisteredSuccessfully: string;
  failedToRegisterHelpCentre: string;
  nameLocationPhoneRequired: string;
  checkingAdminAccess: string;
  totalUsers: string;
  liveUserCount: string;
  activeSOSSignals: string;
  liveEmergencies: string;
  usersMarkedSafe: string;
  liveSafeUsers: string;
  userStatusOverviewChart: string;
  userStatusChartDescription: string;
  realTimeSummaryUserStatuses: string;
  
  // PhotoReporter Specific
  photoTextReporting: string;
  sendPhotoDescription: string;
  clickToUploadImage: string;
  fetchingLocation: string;
  fetchMyLocation: string;
  describeWhatYouSee: string;
  sending: string;
  sendReport: string;
  geolocationNotSupported: string;
  browserDoesntSupportLocation: string;
  locationFetched: string;
  currentLocationFilled: string;
  locationError: string;
  couldNotFetchLocation: string;
  mustBeLoggedInToSubmit: string;
  imageMissing: string;
  pleaseSelectImage: string;
  reportSent: string;
  photoDescriptionSent: string;
  submissionFailed: string;
  couldNotSendReport: string;
  
  // Contacts Page Specific
  emergencyContactsTitle: string;
  comprehensiveServicesList: string;
  goBack: string;
  visitWebsite: string;
  nationalDisasterResponse: string;
  emergencyMedicalServices: string;
  localPoliceDepartment: string;
  cityServicesInformation: string;
  localRedCross: string;
  nationalWeatherService: string;
  poisonControlCenter: string;
  gasLeakEmergency: string;
  mountainRescue: string;
  animalControl: string;
  nonEmergencyInformation: string;
  publicHealthDepartment: string;
  mentalHealthCrisisLine: string;
  consularServicesForeignNationals: string;
  reportPriceGouging: string;
}

// Default English text - this serves as the base for all translations
export const defaultUIText: UIText = {
  // Navigation and Header
  appTitle: "Disaster Management",
  home: "Home",
  dashboard: "Dashboard", 
  profile: "Profile",
  contacts: "Contacts",
  admin: "Admin",
  login: "Login",
  signup: "Sign Up",
  logout: "Logout",
  
  // Emergency Controls
  emergencyControls: "Emergency Controls",
  sosButton: "SOS",
  callEmergency: "Call Emergency",
  reportIncident: "Report Incident",
  voiceSos: "Voice SOS",
  quickActions: "Quick Actions",
  
  // Dashboard Components
  safetyIndex: "Safety Index",
  currentSafetyLevel: "Current Safety Level",
  alertsFeed: "Alerts Feed",
  recentAlerts: "Recent Alerts",
  communityHelp: "Community Help",
  mapView: "Map View",
  safePath: "Safe Path",
  photoReporter: "Photo Reporter",
  
  // Safety Levels
  low: "Low",
  moderate: "Moderate", 
  high: "High",
  critical: "Critical",
  
  // Alert Types
  earthquake: "Earthquake",
  flood: "Flood",
  fire: "Fire",
  cyclone: "Cyclone",
  landslide: "Landslide",
  tsunami: "Tsunami",
  accident: "Accident",
  medicalEmergency: "Medical Emergency",
  
  // Common Actions
  send: "Send",
  cancel: "Cancel",
  save: "Save",
  edit: "Edit",
  delete: "Delete",
  confirm: "Confirm",
  close: "Close",
  next: "Next",
  previous: "Previous",
  submit: "Submit",
  
  // Form Labels
  name: "Name",
  email: "Email",
  phone: "Phone",
  password: "Password",
  confirmPassword: "Confirm Password",
  address: "Address",
  location: "Location",
  message: "Message",
  description: "Description",
  
  // Status Messages
  loading: "Loading...",
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Information",
  noData: "No data available",
  tryAgain: "Try Again",
  
  // Photo Reporter
  takePhoto: "Take Photo",
  uploadPhoto: "Upload Photo",
  captureIncident: "Capture Incident",
  addDescription: "Add Description",
  reportLocation: "Report Location",
  
  // Voice SOS
  recordMessage: "Record Message",
  stopRecording: "Stop Recording",
  playRecording: "Play Recording",
  sendVoiceMessage: "Send Voice Message",
  speakNow: "Speak Now",
  
  // Admin Panel
  adminDashboard: "Admin Dashboard",
  userManagement: "User Management",
  alertManagement: "Alert Management",
  reportManagement: "Report Management",
  broadcastAlert: "Broadcast Alert",
  removeAlert: "Remove Alert",
  userStatus: "User Status",
  
  // Map and Location
  yourLocation: "Your Location",
  safeRoute: "Safe Route",
  nearbyHelp: "Nearby Help",
  evacuationRoute: "Evacuation Route",
  shelterLocations: "Shelter Locations",
  hospitalLocations: "Hospital Locations",
  
  // Community Features
  helpRequests: "Help Requests",
  offerHelp: "Offer Help",
  communityUpdates: "Community Updates",
  localContacts: "Local Contacts",
  emergencyContacts: "Emergency Contacts",
  
  // Settings and Profile
  settings: "Settings",
  personalInfo: "Personal Information",
  emergencyInfo: "Emergency Information",
  notifications: "Notifications",
  language: "Language",
  theme: "Theme",
  privacy: "Privacy",
  
  // Time and Date
  now: "Now",
  today: "Today",
  yesterday: "Yesterday",
  lastWeek: "Last Week",
  lastMonth: "Last Month",
  
  // Distance and Units
  meters: "meters",
  kilometers: "kilometers",
  minutes: "minutes",
  hours: "hours",
  
  // Weather Related
  weather: "Weather",
  temperature: "Temperature",
  humidity: "Humidity",
  windSpeed: "Wind Speed",
  visibility: "Visibility",
  
  // Safety Instructions
  safetyTips: "Safety Tips",
  emergencyProcedures: "Emergency Procedures",
  evacuationPlan: "Evacuation Plan",
  firstAid: "First Aid",
  stayCalm: "Stay Calm",
  followInstructions: "Follow Instructions",
  
  // Landing Page Specific
  governmentOfIndia: "Government of India",
  nationalDisasterManagementAuthority: "National Disaster Management Authority",
  lastUpdated: "Last Updated",
  nationalEmergencyResponsePortal: "National Emergency Response Portal",
  officialEmergencyResponse: "Official Emergency Response and Disaster Management System by the Government of India",
  ensuringSafety: "Ensuring citizen safety through technology and coordinated response mechanisms",
  keyServices: "Key Services",
  comprehensiveEmergencyServices: "Comprehensive emergency response services designed to protect and serve our citizens",
  immediateAlertSystem: "Immediate alert system to notify emergency services with precise location and incident details for rapid response",
  realTimeSafetyConfirmation: "Real-time safety confirmation system allowing citizens to update their status during emergencies and disasters",
  governmentIssuedAlerts: "Government-issued emergency alerts, weather warnings, and safety advisories delivered instantly to registered users",
  impactAndReach: "Impact & Reach",
  registeredCitizens: "Registered Citizens",
  districtsCovered: "Districts Covered",
  emergencySupport: "Emergency Support",
  responseRate: "Response Rate",
  quickAccess: "Quick Access",
  registerNow: "Register Now",
  joinNationalNetwork: "Join the national emergency response network",
  emergencyHelpline: "Emergency Helpline",
  callForAssistance: "Call 112 for immediate assistance",
  downloadApp: "Download App",
  getMobileApp: "Get mobile app for instant access",
  trainingResources: "Training Resources",
  learnEmergencyPreparedness: "Learn emergency preparedness",
  quickLinks: "Quick Links",
  disasterGuidelines: "Disaster Guidelines",
  regionalOffices: "Regional Offices",
  contactInformation: "Contact Information",
  emergency: "Emergency",
  helpline: "Helpline",
  allRightsReserved: "All rights reserved",
  
  // Dashboard Specific
  emergencyDashboard: "Emergency Dashboard",
  monitorSafetyStatus: "Monitor your safety status and access emergency services",
  alertsAndNotifications: "Alerts & Notifications",
  viewEmergencyAlerts: "View all emergency alerts and notifications",
  myReports: "My Reports",
  viewManageReports: "View and manage your submitted reports",
  safetyCenter: "Safety Center",
  accessSafetyResources: "Access safety resources and tips",
  safePathGuide: "Safe Path Guide",
  getSafeRouteRecommendations: "Get safe route recommendations for your journey",
  connectCommunity: "Connect with your community for help and support",
  profileSettings: "Profile Settings",
  manageProfileSettings: "Manage your profile and account settings",
  
  // Profile Page Specific
  myProfile: "My Profile",
  viewUpdatePersonalInfo: "View and update your personal information.",
  fullName: "Full Name",
  phoneNumber: "Phone Number",
  homeAddress: "Home Address",
  phoneNumberPlaceholder: "e.g., 555-123-4567",
  homeAddressPlaceholder: "e.g., 123 Main St, Anytown, USA",
  saving: "Saving...",
  saveChanges: "Save Changes",
  profileUpdated: "Profile Updated",
  informationSavedSuccessfully: "Your information has been successfully saved.",
  profileUpdateFailed: "Update Failed",
  couldNotSaveProfile: "Could not save your profile. Please try again.",
  userNotFound: "User not found",
  failedToLoadProfile: "Failed to load profile",
  
  mainNavigation: "Main Navigation",
  toolsAndFeatures: "Tools & Features",
  dashboardNavigation: "Dashboard Navigation",
  suraksha: "Suraksha",
  emergencyResponsePortal: "Emergency Response Portal",
  verified: "Verified",
  unknownUser: "Unknown User",
  notLoggedIn: "Not logged in",
  loadingDotDotDot: "Loading...",
  allSafeNoActiveAlerts: "All Safe. No active alerts",
  voiceAssistance: "Voice Assistance",
  aiSafetyIndex: "AI Safety Index",
  comingSoon: "Coming soon",
  police: "Police",
  medical: "Medical",
  menu: "Menu",
  
  // Emergency Controls Specific
  useButtonsToReport: "Use these buttons to report your status or get help",
  iAmSafe: "I Am Safe",
  statusUpdated: "Status Updated",
  markedAsSafe: "You have been marked as safe. Officials have been notified",
  sosSignalSent: "SOS Signal Sent!",
  locationSentToEmergency: "Your location and details have been sent to emergency services",
  notAuthenticated: "Not Authenticated",
  mustBeLoggedIn: "You must be logged in to update your status",
  statusUpdateFailed: "Status Update Failed",
  couldNotUpdateStatus: "Could not update your status. Please try again",
  confirmSOS: "Confirm SOS",
  sendLocationToOfficials: "This will immediately send your location and details to emergency officials. Are you sure you want to proceed?",
  
  // Voice SOS Specific
  voiceActivatedSOS: "Voice-Activated SOS",
  pressButtonSayHelp: "Press the button and say a keyword like \"Help\"",
  listeningDotDotDot: "Listening...",
  activateVoiceSOS: "Activate Voice SOS",
  sayYourCommand: "Say your command...",
  awaitingVoiceCommand: "Awaiting voice command...",
  sosTriggered: "SOS TRIGGERED",
  noSOS: "NO SOS",
  voiceRecognitionError: "Voice Recognition Error",
  notSupported: "Not Supported",
  voiceRecognitionNotSupported: "Voice recognition is not supported on this browser",
  voiceSOSTriggered: "Voice SOS Triggered!",
  commandAlertSent: "Alert sent",
  aiError: "AI Error",
  couldNotProcessVoiceCommand: "Could not process voice command",
  command: "Command",
  
  // SafetyIndex Component
  safetyIndexDescription: "Predicted risk level for your current location.",
  couldNotLoadSafety: "Could not load safety index.",
  couldNotAssessSafety: "Could not assess safety risk.",
  
  // AlertsFeed Component
  officialAlerts: "Official Alerts",
  liveUpdatesDescription: "Live updates and alerts from emergency officials.",
  noAlertsAtMoment: "No alerts at the moment.",
  justNow: "Just now",
  ago: "ago",
  
  // CommunityHelp Component
  communityHelpDescription: "Offer or request help from your community. Posts are visible to all users.",
  iCanHelp: "I Can Help",
  iNeedHelp: "I Need Help",
  describeHowHelp: "Describe how you can help...",
  describeWhatHelp: "Describe what help you need...",
  posting: "Posting...",
  postOffer: "Post Offer",
  postRequest: "Post Request",
  recentCommunityPosts: "Recent Community Posts",
  noPostsYet: "No posts yet.",
  offerToHelp: "Offer to Help",
  requestForHelp: "Request for Help",
  openMapView: "Open Map View",
  helpOffered: "Help Offered",
  requestSent: "Request Sent",
  postVisibleToCommunity: "Your post is now visible to the community.",
  couldNotSubmit: "Could not submit. Please try again.",
  communityHelpMap: "Community Help Map",
  
  // Map Components
  helpCenter: "Help Center",
  exampleMarker: "Example marker (India center)",
  
  // SafePath Component
  safePathGuidance: "Safe Path Guidance",
  aiPoweredEvacuationRoutes: "AI-powered dynamic evacuation routes to the nearest help center.",
  currentLocation: "Current Location",
  useMyLocation: "Use My Location",
  locationPlaceholder: "e.g., 12.97° N, 77.59° E",
  disaster: "Disaster",
  selectType: "Select type",
  wildfire: "Wildfire",
  severity: "Severity",
  selectSeverity: "Select severity",
  generating: "Generating...",
  findSafePath: "Find Safe Path",
  recommendedEvacuationRoute: "Recommended Evacuation Route:",
  destination: "Destination:",
  path: "Path:",
  estimatedTime: "Est. Time:",
  riskLevel: "Risk Level:",
  invalidCoordinates: "Invalid Coordinates",
  coordinatesFormatMessage: "Please enter coordinates in the format '12.97° N, 77.59° E'",
  noHelpCentres: "No Help Centres",
  noHelpCentresFound: "No help centres found in the system.",
  couldNotGenerateSafePath: "Could not generate a safe path.",
  useMyLocationButton: "Use My Location",
  
  // Admin Components
  broadcastNewAlert: "Broadcast New Alert",
  composeAlertDescription: "Compose and send a new alert to all users. This action is immediate.",
  alertTitle: "Alert Title",
  alertTitlePlaceholder: "e.g., Evacuation Order Issued",
  severityLevel: "Severity Level",
  generateWithAI: "Generate with AI",
  alertMessage: "Alert Message",
  alertMessagePlaceholder: "Provide clear instructions and details about the situation...",
  broadcasting: "Broadcasting...",
  aiSuggestionGenerated: "AI Suggestion Generated",
  reviewSuggestionDescription: "Review and edit the suggested alert before broadcasting.",
  aiGenerationFailed: "AI Generation Failed",
  couldNotGenerateSuggestion: "Could not generate a suggestion. Please try again.",
  alertBroadcasted: "Alert Broadcasted",
  sentToAllUsers: "has been sent to all users.",
  broadcastFailed: "Broadcast Failed",
  couldNotSendAlert: "Could not send the alert. Please try again.",
  removing: "Removing...",
  userSubmittedReports: "User-Submitted Reports",
  visualReportsDescription: "Visual reports and descriptions from users on the ground.",
  noReportsSubmitted: "No reports have been submitted yet.",
  locationNotProvided: "Location not provided",
  incomingSOS: "Incoming SOS",
  liveFeedSOSDescription: "Live feed of user-initiated SOS signals.",
  noActiveSOSSignals: "No active SOS signals.",
  userStatusOverview: "User Status Overview",
  manageUsersDescription: "Manage and view the status of all registered users in the affected area.",
  errorLoadingUsers: "Error Loading Users",
  couldNotLoadUserData: "Could not load user data. Please refresh the page.",
  userStatusUpdated: "User Status Updated",
  markedAsSafeSuccessfully: "The user has been successfully marked as safe.",
  updateFailed: "Update Failed",
  confirmRemoveUser: "Are you sure you want to remove this user? This action cannot be undone.",
  userRemoved: "User Removed",
  userRemovedSuccessfully: "The user has been successfully removed from the system.",
  removeFailed: "Remove Failed",
  couldNotRemoveUser: "Could not remove the user. Please try again.",
  noUsersRegistered: "No users have registered yet.",
  actions: "Actions",
  noContactInfo: "No contact info",
  notSpecified: "Not specified",
  markAsSafe: "Mark as Safe",
  rescued: "Rescued",
  
  // Services and Navigation
  services: "Services",
  resources: "Resources",
  contact: "Contact",
  
  // Login Page Specific
  surakshPortal: "Suraksha Portal",
  enterCredentials: "Enter your credentials to access emergency services",
  emailAddress: "Email Address",
  loginToPortal: "Login to Portal",
  dontHaveAccount: "Don't have an account?",
  emergencyHelplineLabel: "Emergency Helpline",
  forImmediateAssistance: "For immediate assistance",
  disasterHelplineLabel: "Disaster Helpline",
  securedBySSL: "Secured by SSL encryption",
  invalidCredentials: "Invalid Credentials",
  checkPasswordTryAgain: "Please check your password and try again",
  accountNotFound: "Account Not Found",
  noAccountSignUpFirst: "No account found with this email. Please sign up first",
  loginFailed: "Login Failed",
  unexpectedErrorOccurred: "An unexpected error occurred. Please try again",
  
  // Signup Page Specific
  createAccount: "Create an Account",
  joinAlertNet: "Join AlertNet to stay safe and connected.",
  firstName: "First Name",
  lastName: "Last Name",
  firstNamePlaceholder: "John",
  lastNamePlaceholder: "Doe",
  emailPlaceholder: "m@example.com",
  phoneNumberOptional: "Phone Number (Optional)",
  phonePlaceholder: "555-123-4567",
  addressOptional: "Address (Optional)",
  addressPlaceholder: "123 Main St, Anytown, USA",
  createAccountButton: "Create Account",
  alreadyHaveAccount: "Already have an account?",
  accountCreated: "Account Created",
  successfullyRegistered: "You have been successfully registered.",
  signupFailed: "Signup Failed",
  couldNotCreateAccount: "Could not create your account. Please try again.",
  
  // Admin Login Page Specific
  officialAccess: "Official Access",
  enterAdminCredentials: "Enter your admin credentials to access the admin dashboard",
  adminEmailPlaceholder: "official@gov.in",
  loginAsAdmin: "Login as Admin",
  notAnAdmin: "Not an admin?",
  citizenLogin: "Citizen Login",
  adminAccessOnly: "Admin Access Only",
  portalForOfficialsOnly: "This portal is for officials only. Please use the citizen login if you are not an admin.",
  
  // Admin Dashboard Page Specific
  registerHelpCentre: "Register Help Centre",
  registerHelpCentreModal: "Register Help Centre",
  helpCentreNameRequired: "Name",
  locationAddressRequired: "Location/Address",
  phoneNumberRequired: "Phone Number",
  latitudeOptional: "Latitude (optional)",
  longitudeOptional: "Longitude (optional)",
  closeModal: "Close",
  register: "Register",
  registering: "Registering...",
  helpCentreRegisteredSuccessfully: "Help centre registered successfully!",
  failedToRegisterHelpCentre: "Failed to register help centre. Try again.",
  nameLocationPhoneRequired: "Name, location, and phone are required.",
  checkingAdminAccess: "Checking admin access...",
  totalUsers: "Total Users",
  liveUserCount: "Live user count",
  activeSOSSignals: "Active SOS Signals",
  liveEmergencies: "Live emergencies",
  usersMarkedSafe: "Users Marked Safe",
  liveSafeUsers: "Live safe users",
  userStatusOverviewChart: "User Status Overview",
  userStatusChartDescription: "A real-time summary of user-reported statuses.",
  realTimeSummaryUserStatuses: "A real-time summary of user-reported statuses.",
  
  // PhotoReporter Specific
  photoTextReporting: "Photo & Text Reporting",
  sendPhotoDescription: "Send a photo and description to officials",
  clickToUploadImage: "Click to upload image",
  fetchingLocation: "Fetching location...",
  fetchMyLocation: "Fetch My Location",
  describeWhatYouSee: "Describe what you see...",
  sending: "Sending...",
  sendReport: "Send Report",
  geolocationNotSupported: "Geolocation Not Supported",
  browserDoesntSupportLocation: "Your browser doesn't support location services",
  locationFetched: "Location Fetched",
  currentLocationFilled: "Your current location has been filled in",
  locationError: "Location Error",
  couldNotFetchLocation: "Could not fetch location. Please grant permission or enter it manually",
  mustBeLoggedInToSubmit: "You must be logged in to submit a report",
  imageMissing: "Image Missing",
  pleaseSelectImage: "Please select an image before submitting",
  reportSent: "Report Sent",
  photoDescriptionSent: "Your photo and description have been sent to officials",
  submissionFailed: "Submission Failed",
  couldNotSendReport: "Could not send your report. Please try again",
  
  // Contacts Page Specific
  emergencyContactsTitle: "Emergency Contacts",
  comprehensiveServicesList: "A comprehensive list of essential services for various emergencies.",
  goBack: "Go back",
  visitWebsite: "Visit Website",
  nationalDisasterResponse: "National Disaster Response",
  emergencyMedicalServices: "Emergency Medical Services",
  localPoliceDepartment: "Local Police Department",
  cityServicesInformation: "City Services & Information",
  localRedCross: "Local Red Cross",
  nationalWeatherService: "National Weather Service",
  poisonControlCenter: "Poison Control Center",
  gasLeakEmergency: "Gas Leak Emergency",
  mountainRescue: "Mountain Rescue",
  animalControl: "Animal Control",
  nonEmergencyInformation: "Non-Emergency Information",
  publicHealthDepartment: "Public Health Department",
  mentalHealthCrisisLine: "Mental Health Crisis Line",
  consularServicesForeignNationals: "Consular Services for Foreign Nationals",
  reportPriceGouging: "Report Price Gouging",
};