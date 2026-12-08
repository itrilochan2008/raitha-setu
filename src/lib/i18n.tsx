import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Lang = 'en' | 'kn'
export type L10n = { en: string; kn: string }

export const OWNER_EMAIL = 'itrilochan2008@gmail.com'
export const OWNER_PHONE = '8867565063'
export const COMMUNITY_URL = 'https://chat.whatsapp.com/B7HULDupfib4HJDaCtQDYC'

/** Only the owner identifiers unlock the owner console. */
export function isOwnerIdentifier(value: string) {
  const raw = value.trim().toLowerCase()
  const digits = raw.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
  return raw === OWNER_EMAIL || digits === OWNER_PHONE
}

const dict = {
  appName: { en: 'Raitha Setu', kn: 'ರೈತ ಸೇತು' },
  appTag: { en: 'Farm machines, labour & livestock', kn: 'ಯಂತ್ರ, ಕಾರ್ಮಿಕ ಮತ್ತು ಜಾನುವಾರು' },
  appSub: {
    en: 'One platform for tractors, JCB, harvesting, labour and agri trade across Mandya, Ramanagara and Bengaluru Rural.',
    kn: 'ಮಂಡ್ಯ, ರಾಮನಗರ ಮತ್ತು ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರದ ರೈತರಿಗೆ ಟ್ರಾಕ್ಟರ್, ಜೆಸಿಬಿ, ಕೊಯ್ಲು, ಕಾರ್ಮಿಕ ಮತ್ತು ಕೃಷಿ ವ್ಯಾಪಾರ — ಒಂದೇ ವೇದಿಕೆ.',
  },
  services: { en: 'Services', kn: 'ಸೇವೆಗಳು' },
  trade: { en: 'Agri Trade', kn: 'ಕೃಷಿ ವ್ಯಾಪಾರ' },
  operator: { en: 'Operator', kn: 'ಆಪರೇಟರ್' },
  owner: { en: 'Owner', kn: 'ಮಾಲೀಕ' },
  profile: { en: 'Profile', kn: 'ಪ್ರೊಫೈಲ್' },
  language: { en: 'Language', kn: 'ಭಾಷೆ' },
  english: { en: 'English', kn: 'English' },
  kannada: { en: 'Kannada', kn: 'ಕನ್ನಡ' },

  loginTitle: { en: 'Welcome back', kn: 'ಮತ್ತೆ ಸ್ವಾಗತ' },
  loginSub: { en: 'Sign in to book machines, labour and livestock.', kn: 'ಯಂತ್ರ, ಕಾರ್ಮಿಕ ಮತ್ತು ಜಾನುವಾರು ಬುಕ್ ಮಾಡಲು ಲಾಗಿನ್ ಆಗಿ.' },
  signupTitle: { en: 'Create your account', kn: 'ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ' },
  signupSub: { en: 'Your own password. Takes less than a minute.', kn: 'ನಿಮ್ಮದೇ ಪಾಸ್ವರ್ಡ್. ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.' },
  roleTitle: { en: 'How will you use Raitha Setu?', kn: 'ನೀವು ರೈತ ಸೇತು ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೀರಿ?' },
  roleSeeker: { en: 'I need farm services', kn: 'ನನಗೆ ಕೃಷಿ ಸೇವೆ ಬೇಕು' },
  roleSeekerSub: { en: 'Book tractors, JCB, labour and machines', kn: 'ಟ್ರಾಕ್ಟರ್, ಜೆಸಿಬಿ, ಕಾರ್ಮಿಕ ಮತ್ತು ಯಂತ್ರ ಬುಕ್ ಮಾಡಿ' },
  roleProvider: { en: 'I provide machines or labour', kn: 'ನಾನು ಯಂತ್ರ ಅಥವಾ ಕಾರ್ಮಿಕ ಒದಗಿಸುತ್ತೇನೆ' },
  roleProviderSub: { en: 'Go online, accept nearby work and earn', kn: 'ಆನ್ಲೈನ್ ಆಗಿ, ಹತ್ತಿರದ ಕೆಲಸ ಸ್ವೀಕರಿಸಿ ಮತ್ತು ಗಳಿಸಿ' },
  name: { en: 'Full name', kn: 'ಪೂರ್ಣ ಹೆಸರು' },
  phone: { en: 'Mobile number', kn: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
  email: { en: 'Email (optional)', kn: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ)' },
  password: { en: 'Password', kn: 'ಪಾಸ್ವರ್ಡ್' },
  village: { en: 'Village / Town', kn: 'ಹಳ್ಳಿ / ಪಟ್ಟಣ' },
  district: { en: 'District', kn: 'ಜಿಲ್ಲೆ' },
  address: { en: 'Address', kn: 'ವಿಳಾಸ' },
  login: { en: 'Sign in', kn: 'ಲಾಗಿನ್' },
  createAccount: { en: 'Create account', kn: 'ಖಾತೆ ತೆರೆಯಿರಿ' },
  switchLogin: { en: 'Already have an account? Sign in', kn: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಲಾಗಿನ್ ಆಗಿ' },
  switchSignup: { en: 'New here? Create an account', kn: 'ಹೊಸಬರೇ? ಖಾತೆ ತೆರೆಯಿರಿ' },
  show: { en: 'Show', kn: 'ತೋರಿಸಿ' },
  hide: { en: 'Hide', kn: 'ಮರೆಮಾಡಿ' },
  ownerDetected: { en: 'Owner access', kn: 'ಮಾಲೀಕ ಪ್ರವೇಶ' },
  ownerOnlyNote: { en: 'The owner console is reserved for the verified owner login.', kn: 'ಮಾಲೀಕ ವಿಭಾಗವು ಪರಿಶೀಲಿತ ಮಾಲೀಕ ಲಾಗಿನ್ಗೆ ಮಾತ್ರ.' },
  chooseRole: { en: 'Choose how you are signing in to continue.', kn: 'ಮುಂದುವರಿಯಲು ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.' },
  errName: { en: 'Enter your full name.', kn: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.' },
  errPhone: { en: 'Enter a valid 10-digit mobile number.', kn: 'ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.' },
  errPassword: { en: 'Password must be at least 6 characters.', kn: 'ಪಾಸ್ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರವಾಗಿರಬೇಕು.' },
  errRole: { en: 'Select customer or operator to continue.', kn: 'ಮುಂದುವರಿಯಲು ಗ್ರಾಹಕ ಅಥವಾ ಆಪರೇಟರ್ ಆಯ್ಕೆಮಾಡಿ.' },
  errCreds: { en: 'Phone/email or password is incorrect.', kn: 'ಮೊಬೈಲ್/ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.' },
  errExists: { en: 'An account already exists with this number or email.', kn: 'ಈ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ನೊಂದಿಗೆ ಖಾತೆ ಈಗಾಗಲೇ ಇದೆ.' },
  errOwnerFirst: { en: 'Create the owner account once with this email or mobile.', kn: 'ಈ ಇಮೇಲ್ ಅಥವಾ ಮೊಬೈಲ್ನೊಂದಿಗೆ ಒಮ್ಮೆ ಮಾಲೀಕ ಖಾತೆ ರಚಿಸಿ.' },
  errMismatch: {
    en: 'This number is registered with a different role. Pick the correct role above.',
    kn: 'ಈ ಸಂಖ್ಯೆ ಬೇರೆ ಪಾತ್ರದಲ್ಲಿ ನೋಂದಣಿಯಾಗಿದೆ. ಮೇಲೆ ಸರಿಯಾದ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.',
  },
  signingInAs: { en: 'Signing in as', kn: 'ಈ ಪಾತ್ರದಲ್ಲಿ ಲಾಗಿನ್' },
  chooseDistrict: { en: 'Choose your district', kn: 'ನಿಮ್ಮ ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ' },
  online: { en: 'Online', kn: 'ಆನ್ಲೈನ್' },
  live: { en: 'Live', kn: 'ಲೈವ್' },
  offline: { en: 'Offline', kn: 'ಆಫ್ಲೈನ್' },
  noOperatorsNear: { en: 'No operator is online near you right now.', kn: 'ಈ ಕ್ಷಣ ನಿಮ್ಮ ಹತ್ತಿರ ಯಾವ ಆಪರೇಟರ್ ಕೂಡ ಆನ್ಲೈನ್ನಲ್ಲಿಲ್ಲ.' },
  noLiveOperators: {
    en: 'No operator is online within 25 km right now. Requests only reach operators while they are switched on — book a scheduled slot or try again in a few minutes.',
    kn: 'ಈ ಕ್ಷಣ 25 ಕಿಮೀ ಒಳಗೆ ಯಾವ ಆಪರೇಟರ್ ಕೂಡ ಆನ್ಲೈನ್ನಲ್ಲಿಲ್ಲ. ಆಪರೇಟರ್ ಆನ್ಲೈನ್ನಲ್ಲಿದ್ದಾಗ ಮಾತ್ರ ಕೆಲಸ ತಲುಪುತ್ತದೆ — ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಬುಕ್ ಮಾಡಿ ಅಥವಾ ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
  },
  goOnlineForWork: {
    en: 'You get instant and scheduled work only while you are online.',
    kn: 'ನೀವು ಆನ್ಲೈನ್ನಲ್ಲಿದ್ದಾಗ ಮಾತ್ರ ತಕ್ಷಣದ ಮತ್ತು ನಿಗದಿತ ಕೆಲಸ ಸಿಗುತ್ತದೆ.',
  },
  pickLocation: { en: 'Pin the field on the map', kn: 'ನಕ್ಷೆಯಲ್ಲಿ ಹೊಲ ಗುರುತಿಸಿ' },
  otpVerified: { en: 'OTP verified', kn: 'OTP ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
  available: { en: 'Available', kn: 'ಲಭ್ಯ' },
  fieldLocation: { en: 'Field location', kn: 'ಹೊಲದ ಸ್ಥಳ' },
  availableNear: { en: 'Available near you', kn: 'ನಿಮ್ಮ ಹತ್ತಿರ ಲಭ್ಯ' },
  statusLive: { en: 'In progress', kn: 'ನಡೆಯುತ್ತಿದೆ' },
  enterOtpFirst: { en: 'Enter the 4-digit OTP.', kn: '4 ಅಂಕಿಯ OTP ನಮೂದಿಸಿ.' },
  orderCancelled: { en: 'Booking cancelled', kn: 'ಬುಕಿಂಗ್ ರದ್ದಾಗಿದೆ' },
  selectServiceFirst: { en: 'Select at least one service before going online.', kn: 'ಆನ್ಲೈನ್ ಆಗುವ ಮೊದಲು ಕನಿಷ್ಠ ಒಂದು ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ.' },
  savedPrice: { en: 'Price updated for all customers', kn: 'ಎಲ್ಲಾ ಗ್ರಾಹಕರಿಗೆ ಬೆಲೆ ನವೀಕರಿಸಲಾಗಿದೆ' },
  orderValue: { en: 'Order value', kn: 'ಆರ್ಡರ್ ಮೌಲ್ಯ' },
  myEarnings: { en: 'My earnings', kn: 'ನನ್ನ ಗಳಿಕೆ' },
  workDone: { en: 'jobs completed', kn: 'ಕೆಲಸ ಪೂರ್ಣ' },
  activeJobsCount: { en: 'active', kn: 'ಸಕ್ರಿಯ' },
  serviceSummary: { en: 'Service', kn: 'ಸೇವೆ' },
  bookingFor: { en: 'Booking for', kn: 'ಬುಕಿಂಗ್' },
  shareLocation: { en: 'Pin my field', kn: 'ನನ್ನ ಹೊಲ ಗುರುತಿಸಿ' },
  loginAsOwner: { en: 'Sign in as owner', kn: 'ಮಾಲೀಕರಾಗಿ ಲಾಗಿನ್' },
  ownerEmailPlaceholder: { en: 'Email or 10-digit mobile', kn: 'ಇಮೇಲ್ ಅಥವಾ 10 ಅಂಕಿಯ ಮೊಬೈಲ್' },
  secureNote: { en: 'Saved on this device. OTP protects every job.', kn: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಕೆಲಸಕ್ಕೂ OTP ರಕ್ಷಣೆ.' },

  greeting: { en: 'Namaskara', kn: 'ನಮಸ್ಕಾರ' },
  homeTitle: { en: 'What does your field need today?', kn: 'ಇಂದು ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಏನು ಬೇಕು?' },
  homeSub: { en: 'Book a machine now or plan the whole season.', kn: 'ಈಗಲೇ ಯಂತ್ರ ಬುಕ್ ಮಾಡಿ ಅಥವಾ ಇಡೀ ಋತು ಯೋಜಿಸಿ.' },
  allServices: { en: 'All services', kn: 'ಎಲ್ಲಾ ಸೇವೆಗಳು' },
  fiveCategories: { en: '5 categories', kn: '5 ವಿಭಾಗಗಳು' },
  from: { en: 'from', kn: 'ಇಂದಿನಿಂದ' },
  bookInstant: { en: 'Book instantly', kn: 'ತಕ್ಷಣ ಬುಕ್ ಮಾಡಿ' },
  scheduleLater: { en: 'Schedule', kn: 'ನಿಗದಿಪಡಿಸಿ' },
  instant: { en: 'Now', kn: 'ಈಗ' },
  scheduled: { en: 'Scheduled', kn: 'ನಿಗದಿತ' },
  perHour: { en: '/hour', kn: '/ಗಂಟೆ' },
  perAcre: { en: '/acre', kn: '/ಎಕರೆ' },
  perDay: { en: '/day', kn: '/ದಿನ' },
  perTrip: { en: '/trip', kn: '/ಪ್ರಯಾಣ' },
  perTree: { en: '/tree', kn: '/ಮರ' },
  verified: { en: 'Verified', kn: 'ಪರಿಶೀಲಿತ' },
  activeOrder: { en: 'Your active booking', kn: 'ನಿಮ್ಮ ಸಕ್ರಿಯ ಬುಕಿಂಗ್' },
  track: { en: 'Track', kn: 'ಟ್ರ್ಯಾಕ್' },
  packagesTitle: { en: 'Season packages', kn: 'ಋತು ಪ್ಯಾಕೇಜ್ಗಳು' },
  packagesSub: { en: 'Whole-season work at a fixed price, not hourly guesswork.', kn: 'ಗಂಟೆ ಲೆಕ್ಕವಲ್ಲ — ಇಡೀ ಋತುವಿಗೆ ನಿಗದಿತ ಬೆಲೆ.' },
  acresCovered: { en: 'acres covered', kn: 'ಎಕರೆ ಒಳಗೊಂಡಿದೆ' },
  duration: { en: 'Duration', kn: 'ಅವಧಿ' },
  bookPackage: { en: 'Book package', kn: 'ಪ್ಯಾಕೇಜ್ ಬುಕ್ ಮಾಡಿ' },
  includes: { en: 'Includes', kn: 'ಒಳಗೊಂಡಿದೆ' },
  nearbyTitle: { en: 'Machines near you', kn: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಯಂತ್ರಗಳು' },
  nearbySub: { en: 'Live partners around your field', kn: 'ನಿಮ್ಮ ಹೊಲದ ಸುತ್ತ ಇರುವ ಪಾಲುದಾರರು' },
  trustLine: { en: 'Verified partners · Transparent prices · OTP protected', kn: 'ಪರಿಶೀಲಿತ ಪಾಲುದಾರರು · ಸ್ಪಷ್ಟ ಬೆಲೆ · OTP ರಕ್ಷಣೆ' },
  goodMorning: { en: 'Good morning', kn: 'ಶುಭೋದಯ' },
  yourLocation: { en: 'Your location', kn: 'ನಿಮ್ಮ ಸ್ಥಳ' },
  change: { en: 'Change', kn: 'ಬದಲಿಸಿ' },
  useGps: { en: 'Use my GPS', kn: 'ನನ್ನ GPS ಬಳಸಿ' },
  gpsError: { en: 'GPS is unavailable. Pick your district and tap the map.', kn: 'GPS ಲಭ್ಯವಿಲ್ಲ. ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳ ಒತ್ತಿ.' },
  locationSet: { en: 'Field location pinned', kn: 'ಹೊಲದ ಸ್ಥಳ ಗುರುತಿಸಲಾಗಿದೆ' },
  mapHint: { en: 'Tap the map to move the field pin', kn: 'ಪಿನ್ ಸರಿಸಲು ನಕ್ಷೆಯಲ್ಲಿ ಒತ್ತಿ' },
  kmAway: { en: 'km away', kn: 'ಕಿಮೀ ದೂರ' },
  onlinePartners: { en: 'online now', kn: 'ಈಗ ಆನ್ಲೈನ್ನಲ್ಲಿ' },

  serviceDetails: { en: 'Service details', kn: 'ಸೇವಾ ವಿವರ' },
  bookThis: { en: 'Book this service', kn: 'ಈ ಸೇವೆ ಬುಕ್ ಮಾಡಿ' },
  quantity: { en: 'Quantity', kn: 'ಪ್ರಮಾಣ' },
  hoursNeeded: { en: 'Hours needed', kn: 'ಬೇಕಾದ ಗಂಟೆಗಳು' },
  acres: { en: 'Acres', kn: 'ಎಕರೆ' },
  days: { en: 'Days', kn: 'ದಿನಗಳು' },
  trees: { en: 'Trees', kn: 'ಮರಗಳು' },
  trips: { en: 'Trips', kn: 'ಪ್ರಯಾಣಗಳು' },
  date: { en: 'Date', kn: 'ದಿನಾಂಕ' },
  timeSlot: { en: 'Time slot', kn: 'ಸಮಯ' },
  fieldAddress: { en: 'Field address', kn: 'ಹೊಲದ ವಿಳಾಸ' },
  addressPlaceholder: { en: 'Survey no., village, landmark', kn: 'ಸರ್ವೆ ನಂ., ಹಳ್ಳಿ, ಗುರುತು' },
  summary: { en: 'Price summary', kn: 'ಬೆಲೆ ವಿವರ' },
  serviceCharge: { en: 'Service charge', kn: 'ಸೇವಾ ಶುಲ್ಕ' },
  platformFee: { en: 'Platform fee (8%, operator pays)', kn: 'ಪ್ಲಾಟ್ಫಾರ್ಮ್ ಶುಲ್ಕ (8%, ಆಪರೇಟರ್)' },
  total: { en: 'Total', kn: 'ಒಟ್ಟು' },
  confirmBooking: { en: 'Confirm booking', kn: 'ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಿ' },
  findOperator: { en: 'Find operator now', kn: 'ಈಗಲೇ ಆಪರೇಟರ್ ಹುಡುಕಿ' },
  detailsTitle: { en: 'Your field details', kn: 'ನಿಮ್ಮ ಹೊಲದ ವಿವರ' },
  detailsSub: { en: 'We share these only with the partner who accepts.', kn: 'ಸ್ವೀಕರಿಸುವ ಪಾಲುದಾರರಿಗೆ ಮಾತ್ರ ಇದನ್ನು ನೀಡುತ್ತೇವೆ.' },
  searchTitle: { en: 'Finding the nearest machine', kn: 'ಹತ್ತಿರದ ಯಂತ್ರ ಹುಡುಕುತ್ತಿದೆ' },
  searchSub: { en: 'Only partners within 25 km of your field can accept.', kn: 'ನಿಮ್ಮ ಹೊಲದ 25 ಕಿಮೀ ಒಳಗಿನ ಪಾಲುದಾರರಿಗೆ ಮಾತ್ರ ಕೆಲಸ ಸಿಗುತ್ತದೆ.' },
  noPartnerYet: { en: 'No operator has accepted yet', kn: 'ಇನ್ನೂ ಯಾರೂ ಸ್ವೀಕರಿಸಿಲ್ಲ' },
  waitingAccept: { en: 'Waiting for an operator to accept', kn: 'ಆಪರೇಟರ್ ಸ್ವೀಕರಿಸಲು ಕಾಯುತ್ತಿದೆ' },
  cancelBooking: { en: 'Cancel booking', kn: 'ಬುಕಿಂಗ್ ರದ್ದುಮಾಡಿ' },
  callPartner: { en: 'Call', kn: 'ಕರೆ' },
  yourPartner: { en: 'Your operator', kn: 'ನಿಮ್ಮ ಆಪರೇಟರ್' },
  orderId: { en: 'Booking', kn: 'ಬುಕಿಂಗ್' },
  statusSearching: { en: 'Searching', kn: 'ಹುಡುಕುತ್ತಿದೆ' },
  statusRequested: { en: 'Awaiting operator', kn: 'ಆಪರೇಟರ್ಗೆ ಕಾಯುತ್ತಿದೆ' },
  statusAccepted: { en: 'Operator accepted', kn: 'ಆಪರೇಟರ್ ಸ್ವೀಕರಿಸಿದ್ದಾರೆ' },
  statusArrived: { en: 'Operator arrived', kn: 'ಆಪರೇಟರ್ ತಲುಪಿದ್ದಾರೆ' },
  statusWorking: { en: 'Work in progress', kn: 'ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ' },
  statusCompleted: { en: 'Completed', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ' },
  statusCancelled: { en: 'Cancelled', kn: 'ರದ್ದಾಗಿದೆ' },
  otpStart: { en: 'Start OTP', kn: 'ಪ್ರಾರಂಭ OTP' },
  otpStartNote: { en: 'Share this with the operator when they reach your field.', kn: 'ಆಪರೇಟರ್ ಹೊಲಕ್ಕೆ ಬಂದಾಗ ಇದನ್ನು ಹೇಳಿ.' },
  otpEnd: { en: 'Completion OTP', kn: 'ಪೂರ್ಣ OTP' },
  otpEndNote: { en: 'Share only after the work is finished to your satisfaction.', kn: 'ಕೆಲಸ ತೃಪ್ತಿಕರವಾಗಿ ಮುಗಿದ ನಂತರ ಮಾತ್ರ ಹೇಳಿ.' },
  otpLocked: { en: 'The start OTP is generated only after an operator accepts your booking.', kn: 'ಆಪರೇಟರ್ ಬುಕಿಂಗ್ ಸ್ವೀಕರಿಸಿದ ನಂತರವೇ ಪ್ರಾರಂಭ OTP ರಚನೆಯಾಗುತ್ತದೆ.' },
  progress: { en: 'Progress', kn: 'ಪ್ರಗತಿ' },
  completedOn: { en: 'Completed on', kn: 'ಪೂರ್ಣಗೊಂಡ ದಿನ' },
  bookAgain: { en: 'Book again', kn: 'ಮತ್ತೆ ಬುಕ್ ಮಾಡಿ' },
  paymentNote: { en: 'Pay the operator directly after completion. Raitha Setu never holds your money.', kn: 'ಮುಗಿದ ನಂತರ ನೇರವಾಗಿ ಆಪರೇಟರ್ಗೆ ಪಾವತಿಸಿ. ರೈತ ಸೇತು ಹಣವನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ.' },

  operatorTitle: { en: 'Operator workspace', kn: 'ಆಪರೇಟರ್ ಕಾರ್ಯಕ್ಷೇತ್ರ' },
  operatorSub: { en: 'Go online for instant work, or pick a scheduled job nearby.', kn: 'ತಕ್ಷಣದ ಕೆಲಸಕ್ಕೆ ಆನ್ಲೈನ್ ಆಗಿ, ಅಥವಾ ಹತ್ತಿರದ ನಿಗದಿತ ಕೆಲಸ ಆಯ್ಕೆಮಾಡಿ.' },
  goOnline: { en: 'Go online', kn: 'ಆನ್ಲೈನ್ ಆಗಿ' },
  goOffline: { en: 'Go offline', kn: 'ಆಫ್ಲೈನ್ ಆಗಿ' },
  onlineNowLabel: { en: 'You are online — instant requests will ring here', kn: 'ನೀವು ಆನ್ಲೈನ್ನಲ್ಲಿದ್ದೀರಿ — ತಕ್ಷಣದ ಕೆಲಸ ಇಲ್ಲಿ ಬರುತ್ತದೆ' },
  offlineNowLabel: { en: 'You are offline. Switch on to receive instant work.', kn: 'ನೀವು ಆಫ್ಲೈನ್ನಲ್ಲಿದ್ದೀರಿ. ತಕ್ಷಣದ ಕೆಲಸ ಬೇಕಾದರೆ ಆನ್ ಮಾಡಿ.' },
  incomingTitle: { en: 'Instant request', kn: 'ತಕ್ಷಣದ ಕೆಲಸ' },
  incomingSub: { en: 'Accept before the timer runs out.', kn: 'ಸಮಯ ಮುಗಿಯುವ ಮೊದಲು ಸ್ವೀಕರಿಸಿ.' },
  accept: { en: 'Accept', kn: 'ಸ್ವೀಕರಿಸಿ' },
  decline: { en: 'Decline', kn: 'ಬೇಡ' },
  availableWork: { en: 'Scheduled work nearby', kn: 'ಹತ್ತಿರದ ನಿಗದಿತ ಕೆಲಸ' },
  myActiveJobs: { en: 'My active jobs', kn: 'ನನ್ನ ಸಕ್ರಿಯ ಕೆಲಸ' },
  completedJobs: { en: 'Completed jobs', kn: 'ಪೂರ್ಣಗೊಂಡ ಕೆಲಸ' },
  earnings: { en: 'Earnings', kn: 'ಗಳಿಕೆ' },
  noIncoming: { en: 'No instant requests right now.', kn: 'ಈಗ ತಕ್ಷಣದ ಕೆಲಸ ಇಲ್ಲ.' },
  noAvailable: { en: 'No scheduled work within 25 km yet.', kn: '25 ಕಿಮೀ ಒಳಗೆ ನಿಗದಿತ ಕೆಲಸ ಇಲ್ಲ.' },
  noActive: { en: 'No job in progress.', kn: 'ನಡೆಯುತ್ತಿರುವ ಕೆಲಸ ಇಲ್ಲ.' },
  arrivedBtn: { en: 'I have arrived', kn: 'ನಾನು ತಲುಪಿದ್ದೇನೆ' },
  verifyStart: { en: 'Verify start OTP', kn: 'ಪ್ರಾರಂಭ OTP ಪರಿಶೀಲಿಸಿ' },
  finishJob: { en: 'Finish & verify completion OTP', kn: 'ಮುಗಿಸಿ ಮತ್ತು ಪೂರ್ಣ OTP ಪರಿಶೀಲಿಸಿ' },
  enterStartOtp: { en: 'Customer start OTP', kn: 'ಗ್ರಾಹಕರ ಪ್ರಾರಂಭ OTP' },
  enterEndOtp: { en: 'Customer completion OTP', kn: 'ಗ್ರಾಹಕರ ಪೂರ್ಣ OTP' },
  invalidOtp: { en: 'That OTP does not match. Ask the customer again.', kn: 'OTP ಹೊಂದುತ್ತಿಲ್ಲ. ಗ್ರಾಹಕರನ್ನು ಮತ್ತೆ ಕೇಳಿ.' },
  verify: { en: 'Verify', kn: 'ಪರಿಶೀಲಿಸಿ' },
  started: { en: 'Job started', kn: 'ಕೆಲಸ ಪ್ರಾರಂಭವಾಗಿದೆ' },
  jobCompleted: { en: 'Job completed', kn: 'ಕೆಲಸ ಪೂರ್ಣಗೊಂಡಿದೆ' },
  operatorServices: { en: 'Services I provide', kn: 'ನಾನು ಒದಗಿಸುವ ಸೇವೆಗಳು' },
  machineName: { en: 'Machine / team name', kn: 'ಯಂತ್ರ / ತಂಡದ ಹೆಸರು' },
  saveServices: { en: 'Save availability', kn: 'ಲಭ್ಯತೆ ಉಳಿಸಿ' },
  operatorDetails: { en: 'Operator setup', kn: 'ಆಪರೇಟರ್ ಸಿದ್ಧತೆ' },
  newPartner: { en: 'New partner', kn: 'ಹೊಸ ಪಾಲುದಾರ' },
  noFake: { en: 'New profile · completed jobs count only real trips', kn: 'ಹೊಸ ಪ್ರೊಫೈಲ್ · ಪೂರ್ಣಗೊಂಡ ಎಣಿಕೆ ನಿಜವಾದ ಕೆಲಸಕ್ಕೆ ಮಾತ್ರ' },
  workRadius: { en: 'Work radius', kn: 'ಕೆಲಸದ ವ್ಯಾಪ್ತಿ' },
  perJobEarning: { en: 'You keep 92% of every job', kn: 'ಪ್ರತಿ ಕೆಲಸದ 92% ನಿಮಗೆ' },
  thisMonth: { en: 'Total earned', kn: 'ಒಟ್ಟು ಗಳಿಕೆ' },
  customer: { en: 'Customer', kn: 'ಗ್ರಾಹಕ' },
  newRequest: { en: 'New', kn: 'ಹೊಸದು' },
  expires: { en: 'Expires in', kn: 'ಮುಗಿಯುವ ಸಮಯ' },
  acceptJob: { en: 'Accept job', kn: 'ಕೆಲಸ ಸ್ವೀಕರಿಸಿ' },
  jobAccepted: { en: 'Job accepted. Head to the field.', kn: 'ಕೆಲಸ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಹೊಲಕ್ಕೆ ಹೋಗಿ.' },
  scheduledFor: { en: 'Scheduled for', kn: 'ನಿಗದಿತ ಸಮಯ' },
  today: { en: 'Today', kn: 'ಇಂದು' },

  ownerTitle: { en: 'Owner console', kn: 'ಮಾಲೀಕ ಕನ್ಸೋಲ್' },
  ownerSub: { en: 'Live orders, operators, pricing and inventory.', kn: 'ಲೈವ್ ಆರ್ಡರ್, ಆಪರೇಟರ್, ಬೆಲೆ ಮತ್ತು ದಾಸ್ತಾನು.' },
  ownerOnlyTitle: { en: 'Owner access only', kn: 'ಮಾಲೀಕರಿಗೆ ಮಾತ್ರ' },
  ownerOnlySub: { en: 'This console opens only for the registered owner email or mobile number.', kn: 'ನೋಂದಾಯಿತ ಮಾಲೀಕರ ಇಮೇಲ್ ಅಥವಾ ಮೊಬೈಲ್ಗೆ ಮಾತ್ರ ಈ ವಿಭಾಗ ತೆರೆಯುತ್ತದೆ.' },
  ordersPlaced: { en: 'Orders placed', kn: 'ಒಟ್ಟು ಆರ್ಡರ್' },
  operatorsOnline: { en: 'Operators online', kn: 'ಆನ್ಲೈನ್ ಆಪರೇಟರ್' },
  registeredOperators: { en: 'Registered operators', kn: 'ನೋಂದಾಯಿತ ಆಪರೇಟರ್' },
  commissionEarned: { en: 'Platform commission', kn: 'ಪ್ಲಾಟ್ಫಾರ್ಮ್ ಶುಲ್ಕ' },
  liveOrders: { en: 'All service orders', kn: 'ಎಲ್ಲಾ ಸೇವಾ ಆರ್ಡರ್' },
  priceList: { en: 'Service prices', kn: 'ಸೇವಾ ಬೆಲೆಗಳು' },
  priceHint: { en: 'Editing a price updates it for every customer instantly.', kn: 'ಬೆಲೆ ಬದಲಿಸಿದರೆ ಎಲ್ಲಾ ಗ್ರಾಹಕರಿಗೂ ತಕ್ಷಣ ಅನ್ವಯವಾಗುತ್ತದೆ.' },
  inventory: { en: 'Live inventory', kn: 'ಲೈವ್ ದಾಸ್ತಾನು' },
  tradeOrdersAdmin: { en: 'Agri trade orders', kn: 'ಕೃಷಿ ವ್ಯಾಪಾರ ಆರ್ಡರ್' },
  stockLeft: { en: 'left', kn: 'ಉಳಿದಿದೆ' },
  save: { en: 'Save', kn: 'ಉಳಿಸಿ' },
  saved: { en: 'Saved', kn: 'ಉಳಿಸಲಾಗಿದೆ' },
  noOrders: { en: 'No orders yet.', kn: 'ಇನ್ನೂ ಆರ್ಡರ್ ಇಲ್ಲ.' },
  status: { en: 'Status', kn: 'ಸ್ಥಿತಿ' },
  amount: { en: 'Amount', kn: 'ಮೊತ್ತ' },
  registeredOn: { en: 'Registered', kn: 'ನೋಂದಣಿ' },
  totalServiceOrders: { en: 'service orders', kn: 'ಸೇವಾ ಆರ್ಡರ್' },
  totalTradeRevenue: { en: 'Trade order value', kn: 'ವ್ಯಾಪಾರ ಆರ್ಡರ್ ಮೌಲ್ಯ' },

  tradeTitle: { en: 'Agri trade', kn: 'ಕೃಷಿ ವ್ಯಾಪಾರ' },
  tradeSub: { en: 'Livestock, saplings and seeds at today’s local market rate.', kn: 'ಇಂದಿನ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ದರದಲ್ಲಿ ಜಾನುವಾರು, ಸಸಿ ಮತ್ತು ಬೀಜ.' },
  all: { en: 'All', kn: 'ಎಲ್ಲಾ' },
  cattle: { en: 'Cattle', kn: 'ದನ' },
  small: { en: 'Goat, sheep & hen', kn: 'ಆಡು, ಕುರಿ ಮತ್ತು ಕೋಳಿ' },
  seeds: { en: 'Seeds', kn: 'ಬೀಜ' },
  saplings: { en: 'Saplings', kn: 'ಸಸಿ' },
  search: { en: 'Search cattle, seeds, saplings', kn: 'ಜಾನುವಾರು, ಬೀಜ, ಸಸಿ ಹುಡುಕಿ' },
  todayRate: { en: 'Today’s rate', kn: 'ಇಂದಿನ ದರ' },
  marketNote: { en: 'Updated today · local market', kn: 'ಇಂದು ನವೀಕರಿಸಲಾಗಿದೆ · ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ' },
  addToOrder: { en: 'Place order', kn: 'ಆರ್ಡರ್ ಮಾಡಿ' },
  placeOrder: { en: 'Confirm order', kn: 'ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ' },
  myOrders: { en: 'My orders', kn: 'ನನ್ನ ಆರ್ಡರ್' },
  noTradeOrders: { en: 'You have not ordered anything yet.', kn: 'ನೀವು ಇನ್ನೂ ಏನನ್ನೂ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.' },
  orderPlaced: { en: 'Order placed', kn: 'ಆರ್ಡರ್ ಆಗಿದೆ' },
  deliveryAddress: { en: 'Delivery address', kn: 'ತಲುಪಿಸುವ ವಿಳಾಸ' },
  orderedOn: { en: 'Ordered', kn: 'ಆರ್ಡರ್ ದಿನ' },
  statusPlaced: { en: 'Placed', kn: 'ಆರ್ಡರ್ ಆಗಿದೆ' },
  statusConfirmed: { en: 'Confirmed', kn: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ' },
  statusDelivered: { en: 'Delivered', kn: 'ತಲುಪಿಸಲಾಗಿದೆ' },
  sellerNote: { en: 'Verified local seller · delivery arranged by phone', kn: 'ಪರಿಶೀಲಿತ ಸ್ಥಳೀಯ ಮಾರಾಟಗಾರ · ಫೋನ್ ಮೂಲಕ ವಿತರಣೆ' },
  breed: { en: 'Breed', kn: 'ತಳಿ' },
  age: { en: 'Age', kn: 'ವಯಸ್ಸು' },
  perAnimal: { en: '/animal', kn: '/ಪ್ರಾಣಿ' },
  perKg: { en: '/kg', kn: '/ಕೆ.ಜಿ' },
  perSapling: { en: '/sapling', kn: '/ಸಸಿ' },
  perTray: { en: '/tray', kn: '/ಟ್ರೇ' },
  stock: { en: 'In stock', kn: 'ದಾಸ್ತಾನು' },
  outOfStock: { en: 'Out of stock', kn: 'ದಾಸ್ತಾನು ಮುಗಿದಿದೆ' },
  lowStock: { en: 'Only a few left', kn: 'ಕೆಲವೇ ಉಳಿದಿವೆ' },
  marketUp: { en: 'up', kn: 'ಏರಿಕೆ' },
  marketDown: { en: 'down', kn: 'ಇಳಿಕೆ' },

  profileTitle: { en: 'My profile', kn: 'ನನ್ನ ಪ್ರೊಫೈಲ್' },
  personalDetails: { en: 'Personal details', kn: 'ವೈಯಕ್ತಿಕ ವಿವರ' },
  saveChanges: { en: 'Save changes', kn: 'ಬದಲಾವಣೆ ಉಳಿಸಿ' },
  photo: { en: 'Photo', kn: 'ಫೋಟೋ' },
  uploadPhoto: { en: 'Upload photo', kn: 'ಫೋಟೋ ಅಪ್ಲೋಡ್' },
  removePhoto: { en: 'Remove', kn: 'ತೆಗೆದುಹಾಕಿ' },
  offlineSync: { en: 'Offline sync', kn: 'ಆಫ್ಲೈನ್ ಸಿಂಕ್' },
  offlineSyncSub: { en: 'Bookings and trade orders save on this phone first, then sync.', kn: 'ಬುಕಿಂಗ್ ಮತ್ತು ಆರ್ಡರ್ ಮೊದಲು ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿದು ನಂತರ ಸಿಂಕ್ ಆಗುತ್ತದೆ.' },
  pendingChanges: { en: 'changes waiting to sync', kn: 'ಬದಲಾವಣೆ ಸಿಂಕ್ ಬಾಕಿ' },
  allSynced: { en: 'Everything is synced', kn: 'ಎಲ್ಲವೂ ಸಿಂಕ್ ಆಗಿದೆ' },
  lastSynced: { en: 'Last synced', kn: 'ಕೊನೆ ಸಿಂಕ್' },
  syncNow: { en: 'Sync now', kn: 'ಈಗ ಸಿಂಕ್ ಮಾಡಿ' },
  offlineBanner: { en: 'Offline — new actions are queued and will sync when you reconnect.', kn: 'ಆಫ್ಲೈನ್ — ಹೊಸ ಬದಲಾವಣೆಗಳು ಸರದಿಯಲ್ಲಿವೆ, ಮತ್ತೆ ಸಂಪರ್ಕ ಬಂದಾಗ ಸಿಂಕ್ ಆಗುತ್ತದೆ.' },
  syncedToast: { en: 'Offline changes synced', kn: 'ಆಫ್ಲೈನ್ ಬದಲಾವಣೆ ಸಿಂಕ್ ಆಗಿದೆ' },
  joinedOn: { en: 'Member since', kn: 'ಸದಸ್ಯರಾದ ದಿನ' },
  community: { en: 'Join the WhatsApp community', kn: 'WhatsApp ಸಮುದಾಯ ಸೇರಿ' },
  communitySub: { en: 'Coordination, updates and help from other farmers.', kn: 'ಸಮನ್ವಯ, ಮಾಹಿತಿ ಮತ್ತು ಇತರ ರೈತರ ಸಹಾಯ.' },
  ownerTools: { en: 'Owner console', kn: 'ಮಾಲೀಕ ಕನ್ಸೋಲ್' },
  operatorTools: { en: 'Operator workspace', kn: 'ಆಪರೇಟರ್ ಕಾರ್ಯಕ್ಷೇತ್ರ' },
  logout: { en: 'Log out', kn: 'ಲಾಗ್ ಔಟ್' },
  roleCustomer: { en: 'Customer', kn: 'ಗ್ರಾಹಕ' },
  roleOperator: { en: 'Operator', kn: 'ಆಪರೇಟರ್' },
  roleOwner: { en: 'Owner', kn: 'ಮಾಲೀಕ' },
  about: { en: 'About', kn: 'ಬಗ್ಗೆ' },
  aboutText: {
    en: 'A local-first platform connecting farmers with machine owners, operators and farm labour in Mandya, Ramanagara and Bengaluru Rural.',
    kn: 'ಮಂಡ್ಯ, ರಾಮನಗರ ಮತ್ತು ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರದ ರೈತರನ್ನು ಯಂತ್ರ ಮಾಲೀಕರು, ಆಪರೇಟರ್ ಮತ್ತು ಕಾರ್ಮಿಕರೊಂದಿಗೆ ಬೆಸೆಯುವ ಸ್ಥಳೀಯ ವೇದಿಕೆ.',
  },
  version: { en: 'Version', kn: 'ಆವೃತ್ತಿ' },

  back: { en: 'Back', kn: 'ಹಿಂದೆ' },
  close: { en: 'Close', kn: 'ಮುಚ್ಚಿ' },
  continue: { en: 'Continue', kn: 'ಮುಂದುವರಿಸಿ' },
  cancel: { en: 'Cancel', kn: 'ರದ್ದುಮಾಡಿ' },
  confirm: { en: 'Confirm', kn: 'ದೃಢೀಕರಿಸಿ' },
  optional: { en: 'optional', kn: 'ಐಚ್ಛಿಕ' },
  next: { en: 'Next', kn: 'ಮುಂದೆ' },
  viewAll: { en: 'View all', kn: 'ಎಲ್ಲಾ ನೋಡಿ' },
  noResults: { en: 'Nothing matches that search.', kn: 'ಆ ಹುಡುಕಾಟಕ್ಕೆ ಏನೂ ಸಿಗಲಿಲ್ಲ.' },
  loading: { en: 'Getting things ready', kn: 'ಸಿದ್ಧಗೊಳಿಸುತ್ತಿದೆ' },
  selectService: { en: 'Select a service', kn: 'ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ' },
  reviewTitle: { en: 'Review booking', kn: 'ಬುಕಿಂಗ್ ಪರಿಶೀಲಿಸಿ' },
  backToServices: { en: 'Back to services', kn: 'ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' },
  perUnit: { en: 'per', kn: 'ಪ್ರತಿ' },
  todayTradeCount: { en: 'orders today', kn: 'ಇಂದಿನ ಆರ್ಡರ್' },
  savedOnDevice: { en: 'Saved on this device', kn: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ' },
} as const

type Key = keyof typeof dict

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: Key) => string
  l: (value: L10n) => string
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = typeof localStorage === 'undefined' ? null : localStorage.getItem('rs.lang')
    return stored === 'kn' ? 'kn' : 'en'
  })
  const setLang = (next: Lang) => setLangState(next)

  useEffect(() => {
    try {
      localStorage.setItem('rs.lang', lang)
    } catch {
      /* storage may be blocked */
    }
    document.documentElement.lang = lang
    document.body.dataset.lang = lang
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t: (key) => dict[key][lang], l: (entry) => entry[lang] }),
    [lang],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

export function formatDate(iso: string, lang: Lang) {
  try {
    return new Date(iso).toLocaleDateString(lang === 'kn' ? 'kn-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

export function inr(value: number) {
  return '₹' + Math.round(value).toLocaleString('en-IN')
}
