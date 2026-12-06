import type { L10n } from './i18n'

export type CategoryId = 'tractor' | 'jcb' | 'labour' | 'harvester' | 'machines'
export type Unit = 'hour' | 'acre' | 'day' | 'trip' | 'tree'

export type Category = {
  id: CategoryId
  name: L10n
  tag: L10n
  image: string
  tint: string
}

export const categories: Category[] = [
  {
    id: 'tractor',
    name: { en: 'Tractor services', kn: 'ಟ್ರಾಕ್ಟರ್ ಸೇವೆಗಳು' },
    tag: { en: 'Rotavator, paddy cutting, harvesting & trailer', kn: 'ರೋಟವೇಟರ್, ಭತ್ತ ಕಟಾವು, ಕೊಯ್ಲು ಮತ್ತು ಟ್ರಾಲಿ' },
    image: '/images/svc-tractor.jpg',
    tint: '#3f8f4f',
  },
  {
    id: 'jcb',
    name: { en: 'JCB services', kn: 'ಜೆಸಿಬಿ ಸೇವೆ' },
    tag: { en: 'Digging, trenches, pond work & levelling', kn: 'ಅಗೆತ, ಕಾಲುವೆ, ಕೊಳ ಮತ್ತು ಸಮತಟ್ಟು' },
    image: '/images/svc-jcb.jpg',
    tint: '#b8862f',
  },
  {
    id: 'labour',
    name: { en: 'Labourers', kn: 'ಕಾರ್ಮಿಕರು' },
    tag: { en: 'General labour, climbers, paddy cutters & groups', kn: 'ಸಾಮಾನ್ಯ ಕಾರ್ಮಿಕ, ಹತ್ತುವವರು, ಭತ್ತ ಕಟಾವು ಗುಂಪು' },
    image: '/images/svc-labour.jpg',
    tint: '#2d7e6f',
  },
  {
    id: 'harvester',
    name: { en: 'Harvesting machines', kn: 'ಕೊಯ್ಲು ಯಂತ್ರಗಳು' },
    tag: { en: 'Combine, sugarcane and maize shellers', kn: 'ಕಂಬೈನ್, ಕಬ್ಬು ಮತ್ತು ಮೆಕ್ಕೆಜೋಳ ಯಂತ್ರ' },
    image: '/images/svc-harvester.jpg',
    tint: '#a9722f',
  },
  {
    id: 'machines',
    name: { en: 'Other machines', kn: 'ಇತರ ಯಂತ್ರಗಳು' },
    tag: { en: 'Drone spraying, coconut pickers & sprayers', kn: 'ಡ್ರೋನ್ ಸಿಂಪರಣೆ, ತೆಂಗು ಬಿಡಿಸುವ ಯಂತ್ರ' },
    image: '/images/svc-drone.jpg',
    tint: '#3b7d9c',
  },
]

export type Service = {
  id: string
  category: CategoryId
  name: L10n
  blurb: L10n
  price: number
  unit: Unit
  popular?: boolean
}

export const services: Service[] = [
  // Tractors
  {
    id: 'rotavator',
    category: 'tractor',
    name: { en: 'Rotavator tilling', kn: 'ರೋಟವೇಟರ್ ಮಣ್ಣು ಸಿದ್ಧತೆ' },
    blurb: { en: 'Deep rotary tilling that breaks clods and mixes stubble in one pass.', kn: 'ಒಂದೇ ಸುತ್ತಿನಲ್ಲಿ ಮಣ್ಣು ಪುಡಿ ಮಾಡಿ ಕೊಟ್ಟಿಗೆ ತ್ಯಾಜ್ಯ ಬೆರೆಸುತ್ತದೆ.' },
    price: 1400,
    unit: 'hour',
    popular: true,
  },
  {
    id: 'paddy-cutting',
    category: 'tractor',
    name: { en: 'Paddy cutting (machine)', kn: 'ಭತ್ತ ಕಟಾವು (ಯಂತ್ರ)' },
    blurb: { en: 'Tractor-mounted paddy cutter for wet fields, with two helpers.', kn: 'ಹಸಿ ಗದ್ದೆಗೆ ಟ್ರಾಕ್ಟರ್ ಭತ್ತ ಕಟಾವು ಯಂತ್ರ, ಇಬ್ಬರು ಸಹಾಯಕರೊಂದಿಗೆ.' },
    price: 1100,
    unit: 'hour',
  },
  {
    id: 'paddy-harvest',
    category: 'tractor',
    name: { en: 'Paddy harvesting (tractor)', kn: 'ಭತ್ತದ ಕೊಯ್ಲು (ಟ್ರಾಕ್ಟರ್)' },
    blurb: { en: 'Tractor-hauled harvesting unit that cuts, threshes and bags the grain.', kn: 'ಕಟಾವು, ಒಕ್ಕಣೆ ಮತ್ತು ಚೀಲ ತುಂಬಿಸುವ ಟ್ರಾಕ್ಟರ್ ಕೊಯ್ಲು ಘಟಕ.' },
    price: 2600,
    unit: 'acre',
  },
  {
    id: 'trailer',
    category: 'tractor',
    name: { en: 'Tractor trailer transport', kn: 'ಟ್ರಾಕ್ಟರ್ ಟ್ರಾಲಿ ಸಾಗಣೆ' },
    blurb: { en: 'Move paddy, sugarcane, manure or harvest produce to the mandi.', kn: 'ಭತ್ತ, ಕಬ್ಬು, ಗೊಬ್ಬರ ಅಥವಾ ಬೆಳೆ ಸಾಮಗ್ರಿ ಮಾರುಕಟ್ಟೆಗೆ ಸಾಗಿಸಿ.' },
    price: 900,
    unit: 'trip',
  },
  {
    id: 'seed-drill',
    category: 'tractor',
    name: { en: 'Seed drill sowing', kn: 'ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ' },
    blurb: { en: 'Even row sowing with adjustable spacing for ragi, maize and pulses.', kn: 'ರಾಗಿ, ಮೆಕ್ಕೆಜೋಳ ಮತ್ತು ಬೇಳೆಗೆ ಸಾಲು ಸಾಲು ಬಿತ್ತನೆ.' },
    price: 1200,
    unit: 'acre',
  },
  {
    id: 'power-tiller',
    category: 'tractor',
    name: { en: 'Power tiller', kn: 'ಪವರ್ ಟಿಲ್ಲರ್' },
    blurb: { en: 'Small machine for narrow plots, bunds and kitchen gardens.', kn: 'ಸಣ್ಣ ಜಮೀನು, ಮೇರೆ ಮತ್ತು ತರಕಾರಿ ತೋಟಕ್ಕೆ ಸಣ್ಣ ಯಂತ್ರ.' },
    price: 700,
    unit: 'hour',
  },
  // JCB
  {
    id: 'jcb-dig',
    category: 'jcb',
    name: { en: 'JCB earth digging', kn: 'ಜೆಸಿಬಿ ಅಗೆತ' },
    blurb: { en: 'Digging, loading and shifting soil with an experienced operator.', kn: 'ಅನುಭವಿ ಆಪರೇಟರ್ ಜೊತೆ ಅಗೆತ, ಲೋಡಿಂಗ್ ಮತ್ತು ಮಣ್ಣು ಸಾಗಣೆ.' },
    price: 1600,
    unit: 'hour',
    popular: true,
  },
  {
    id: 'jcb-trench',
    category: 'jcb',
    name: { en: 'Trench & channel digging', kn: 'ಕಾಲುವೆ ಅಗೆತ' },
    blurb: { en: 'Clean irrigation channels and cable trenches with exact depth.', kn: 'ನೀರಾವರಿ ಕಾಲುವೆ ಮತ್ತು ಕೇಬಲ್ ಕಂದಕ ನಿಖರ ಆಳದಲ್ಲಿ.' },
    price: 1500,
    unit: 'hour',
  },
  {
    id: 'jcb-pond',
    category: 'jcb',
    name: { en: 'Farm pond desilting', kn: 'ಕೊಳ ಸ್ವಚ್ಛಗೊಳಿಸುವಿಕೆ' },
    blurb: { en: 'Restore farm pond capacity by removing silt and strengthening the bund.', kn: 'ಹೂಳು ತೆಗೆದು ಕೊಳದ ಸಾಮರ್ಥ್ಯ ಹೆಚ್ಚಿಸಿ, ಮೇರೆ ಬಲಪಡಿಸಿ.' },
    price: 2000,
    unit: 'hour',
  },
  {
    id: 'jcb-levelling',
    category: 'jcb',
    name: { en: 'Land levelling', kn: 'ಭೂಮಿ ಸಮತಟ್ಟು' },
    blurb: { en: 'Laser-guided levelling so water spreads evenly across the field.', kn: 'ನೀರು ಸಮನಾಗಿ ಹರಿಯಲು ಲೇಸರ್ ಮಾರ್ಗದರ್ಶಿ ಸಮತಟ್ಟು.' },
    price: 1800,
    unit: 'hour',
  },
  // Labour
  {
    id: 'general-labour',
    category: 'labour',
    name: { en: 'General farm labour', kn: 'ಸಾಮಾನ್ಯ ಕೃಷಿ ಕಾರ್ಮಿಕ' },
    blurb: { en: 'One experienced worker for weeding, sowing, bund repair or harvest help.', kn: 'ಕಳೆ, ಬಿತ್ತನೆ, ಮೇರೆ ದುರಸ್ತಿ ಅಥವಾ ಕೊಯ್ಲಿಗೆ ಒಬ್ಬ ಅನುಭವಿ ಕಾರ್ಮಿಕ.' },
    price: 550,
    unit: 'day',
    popular: true,
  },
  {
    id: 'coconut-climber',
    category: 'labour',
    name: { en: 'Coconut climber', kn: 'ತೆಂಗು ಹತ್ತುವವರು' },
    blurb: { en: 'Trained climber to harvest coconuts and clear dry fronds safely.', kn: 'ತೆಂಗು ಬಿಡಿಸಿ ಒಣ ಗರಿ ಸ್ವಚ್ಛಗೊಳಿಸುವ ತರಬೇತಿ ಪಡೆದ ಕಾರ್ಮಿಕ.' },
    price: 90,
    unit: 'tree',
  },
  {
    id: 'arecanut-climber',
    category: 'labour',
    name: { en: 'Arecanut climber', kn: 'ಅಡಿಕೆ ಹತ್ತುವವರು' },
    blurb: { en: 'Arecanut harvesting and tree cleaning by an insured climber.', kn: 'ವಿಮೆ ಮಾಡಿದ ಕಾರ್ಮಿಕರಿಂದ ಅಡಿಕೆ ಕೊಯ್ಲು ಮತ್ತು ಮರ ಸ್ವಚ್ಛತೆ.' },
    price: 100,
    unit: 'tree',
  },
  {
    id: 'paddy-cutters',
    category: 'labour',
    name: { en: 'Paddy cutters (group)', kn: 'ಭತ್ತ ಕಟಾವು ಗುಂಪು' },
    blurb: { en: 'A six-person group that cuts and bundles paddy for one acre.', kn: 'ಒಂದು ಎಕರೆ ಭತ್ತ ಕಟಾವು ಮತ್ತು ಕಟ್ಟು ಕಟ್ಟುವ ಆರು ಜನರ ಗುಂಪು.' },
    price: 2000,
    unit: 'acre',
  },
  {
    id: 'weeding-group',
    category: 'labour',
    name: { en: 'Weeding group', kn: 'ಕಳೆ ತೆಗೆಯುವ ಗುಂಪು' },
    blurb: { en: 'Five-woman group for manual weeding without herbicide.', kn: 'ಸಸ್ಯನಾಶಕ ಇಲ್ಲದೆ ಕೈಯಿಂದ ಕಳೆ ತೆಗೆಯುವ ಐದು ಮಹಿಳೆಯರ ಗುಂಪು.' },
    price: 1800,
    unit: 'day',
  },
  {
    id: 'transplanting',
    category: 'labour',
    name: { en: 'Transplanting group', kn: 'ನಾಟಿ ಮಾಡುವ ಗುಂಪು' },
    blurb: { en: 'Paddy transplanting by a group trained for uniform spacing.', kn: 'ಸಮಾನ ಅಂತರದ ನಾಟಿಗೆ ತರಬೇತಿ ಪಡೆದ ಗುಂಪು.' },
    price: 2200,
    unit: 'acre',
  },
  // Harvesters
  {
    id: 'combine',
    category: 'harvester',
    name: { en: 'Combine harvester', kn: 'ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್' },
    blurb: { en: 'Self-propelled combine for paddy, with grain unloading to a trailer.', kn: 'ಭತ್ತಕ್ಕೆ ಸ್ವಯಂ ಚಾಲಿತ ಕಂಬೈನ್, ಟ್ರಾಲಿಗೆ ಧಾನ್ಯ ಸುರಿಯುತ್ತದೆ.' },
    price: 3000,
    unit: 'acre',
    popular: true,
  },
  {
    id: 'sugarcane-harvester',
    category: 'harvester',
    name: { en: 'Sugarcane harvester', kn: 'ಕಬ್ಬು ಕೊಯ್ಲು ಯಂತ್ರ' },
    blurb: { en: 'Mechanical cane cutting and billeting for factory supply.', kn: 'ಕಾರ್ಖಾನೆ ಪೂರೈಕೆಗೆ ಯಂತ್ರದಿಂದ ಕಬ್ಬು ಕೊಯ್ಲು ಮತ್ತು ತುಂಡರಿಸುವಿಕೆ.' },
    price: 4500,
    unit: 'acre',
  },
  {
    id: 'maize-sheller',
    category: 'harvester',
    name: { en: 'Maize sheller', kn: 'ಮೆಕ್ಕೆಜೋಳ ಒಡೆಯುವ ಯಂತ್ರ' },
    blurb: { en: 'High-capacity shelling with cleaning and bagging.', kn: 'ಹೆಚ್ಚಿನ ಸಾಮರ್ಥ್ಯದ ಒಡೆಯುವಿಕೆ, ಸ್ವಚ್ಛಗೊಳಿಸಿ ಚೀಲ ತುಂಬಿಸುವಿಕೆ.' },
    price: 1400,
    unit: 'hour',
  },
  {
    id: 'straw-baler',
    category: 'harvester',
    name: { en: 'Straw baler', kn: 'ಹುಲ್ಲಿನ ಬೇಲ್ ಯಂತ್ರ' },
    blurb: { en: 'Bale paddy straw for cattle feed or sale instead of burning it.', kn: 'ಸುಡುವ ಬದಲು ಜಾನುವಾರು ಮೇವು ಅಥವಾ ಮಾರಾಟಕ್ಕೆ ಹುಲ್ಲಿನ ಬೇಲ್.' },
    price: 1500,
    unit: 'hour',
  },
  // Other machines
  {
    id: 'drone-spray',
    category: 'machines',
    name: { en: 'Fertiliser & pesticide drone', kn: 'ಗೊಬ್ಬರ ಮತ್ತು ಸಿಂಪರಣೆ ಡ್ರೋನ್' },
    blurb: { en: 'Uniform drone spraying in minutes, with a certified pilot.', kn: 'ಪರವಾನಗಿ ಪಡೆದ ಪೈಲಟ್ನೊಂದಿಗೆ ನಿಮಿಷಗಳಲ್ಲಿ ಸಮನಾದ ಸಿಂಪರಣೆ.' },
    price: 700,
    unit: 'acre',
    popular: true,
  },
  {
    id: 'coconut-picker',
    category: 'machines',
    name: { en: 'Coconut picker machine', kn: 'ತೆಂಗು ಬಿಡಿಸುವ ಯಂತ್ರ' },
    blurb: { en: 'Pole-mounted cutter for tall coconut palms, no climbing.', kn: 'ಎತ್ತರದ ತೆಂಗಿನ ಮರಕ್ಕೆ ಹತ್ತದೆ ಕತ್ತರಿಸುವ ಯಂತ್ರ.' },
    price: 1200,
    unit: 'day',
  },
  {
    id: 'tree-climber',
    category: 'machines',
    name: { en: 'Tree climbing machine', kn: 'ಮರ ಹತ್ತುವ ಯಂತ್ರ' },
    blurb: { en: 'Motorised climber for arecanut and coconut with safety harness.', kn: 'ಸುರಕ್ಷತಾ ಬೆಲ್ಟ್ನೊಂದಿಗೆ ಅಡಿಕೆ ಮತ್ತು ತೆಂಗಿಗೆ ಯಂತ್ರದ ಆರೋಹಣ.' },
    price: 1000,
    unit: 'day',
  },
  {
    id: 'power-sprayer',
    category: 'machines',
    name: { en: 'Power sprayer', kn: 'ಪವರ್ ಸಿಂಪರಣೆ ಯಂತ್ರ' },
    blurb: { en: 'Knapsack power sprayer with operator for orchards and vegetables.', kn: 'ತೋಟ ಮತ್ತು ತರಕಾರಿಗೆ ಆಪರೇಟರ್ ಸಹಿತ ಪವರ್ ಸಿಂಪರಣೆ.' },
    price: 500,
    unit: 'day',
  },
  {
    id: 'mini-tiller',
    category: 'machines',
    name: { en: 'Mini tiller / inter-cultivator', kn: 'ಮಿನಿ ಟಿಲ್ಲರ್' },
    blurb: { en: 'Between-row cultivation for arecanut, sugarcane and vegetables.', kn: 'ಅಡಿಕೆ, ಕಬ್ಬು ಮತ್ತು ತರಕಾರಿ ಸಾಲುಗಳ ನಡುವೆ ಕೃಷಿ.' },
    price: 600,
    unit: 'hour',
  },
]

export const unitSuffix: Record<Unit, L10n> = {
  hour: { en: '/hour', kn: '/ಗಂಟೆ' },
  acre: { en: '/acre', kn: '/ಎಕರೆ' },
  day: { en: '/day', kn: '/ದಿನ' },
  trip: { en: '/trip', kn: '/ಪ್ರಯಾಣ' },
  tree: { en: '/tree', kn: '/ಮರ' },
}

export const unitFieldLabel: Record<Unit, L10n> = {
  hour: { en: 'Hours needed', kn: 'ಬೇಕಾದ ಗಂಟೆಗಳು' },
  acre: { en: 'Acres', kn: 'ಎಕರೆ' },
  day: { en: 'Days', kn: 'ದಿನಗಳು' },
  trip: { en: 'Trips', kn: 'ಪ್ರಯಾಣಗಳು' },
  tree: { en: 'Trees', kn: 'ಮರಗಳು' },
}

export function defaultQty(unit: Unit) {
  if (unit === 'hour') return 4
  if (unit === 'acre') return 2
  if (unit === 'tree') return 20
  if (unit === 'trip') return 1
  return 1
}

export type Package = {
  id: string
  name: L10n
  blurb: L10n
  price: number
  acres: number
  duration: L10n
  includes: L10n[]
  image: string
  badge: L10n
}

export const packages: Package[] = [
  {
    id: 'land-prep',
    name: { en: 'Land preparation', kn: 'ಭೂಮಿ ಸಿದ್ಧತೆ' },
    blurb: { en: 'Ploughing to sowing, ready for your paddy or ragi crop.', kn: 'ಉಳುಮೆಯಿಂದ ಬಿತ್ತನೆವರೆಗೆ, ಭತ್ತ ಅಥವಾ ರಾಗಿ ಬೆಳೆಗೆ ಸಿದ್ಧ.' },
    price: 28000,
    acres: 5,
    duration: { en: '45 days', kn: '45 ದಿನ' },
    includes: [
      { en: '2 deep ploughing passes', kn: '2 ಆಳದ ಉಳುಮೆ' },
      { en: 'Rotavator + levelling', kn: 'ರೋಟವೇಟರ್ + ಸಮತಟ್ಟು' },
      { en: 'Seed drill sowing', kn: 'ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ' },
      { en: 'Bund repair labour', kn: 'ಮೇರೆ ದುರಸ್ತಿ ಕಾರ್ಮಿಕ' },
    ],
    image: '/images/svc-tractor.jpg',
    badge: { en: 'Best value', kn: 'ಉತ್ತಮ ಮೌಲ್ಯ' },
  },
  {
    id: 'crop-care',
    name: { en: 'Crop protection', kn: 'ಬೆಳೆ ರಕ್ಷಣೆ' },
    blurb: { en: 'Drone sprays and weeding through the growing season.', kn: 'ಬೆಳವಣಿಗೆಯ ಋತುವಿನಲ್ಲಿ ಡ್ರೋನ್ ಸಿಂಪರಣೆ ಮತ್ತು ಕಳೆ ನಿಯಂತ್ರಣ.' },
    price: 9500,
    acres: 1,
    duration: { en: '3 months', kn: '3 ತಿಂಗಳು' },
    includes: [
      { en: '4 drone spray rounds', kn: '4 ಡ್ರೋನ್ ಸಿಂಪರಣೆ' },
      { en: '2 manual weeding rounds', kn: '2 ಕೈ ಕಳೆ ತೆಗೆಯುವಿಕೆ' },
      { en: 'Agronomist visit', kn: 'ಕೃಷಿ ತಜ್ಞರ ಭೇಟಿ' },
      { en: 'Pest monitoring alerts', kn: 'ಕೀಟ ಮೇಲ್ವಿಚಾರಣೆ ಎಚ್ಚರಿಕೆ' },
    ],
    image: '/images/svc-drone.jpg',
    badge: { en: 'Per acre', kn: 'ಪ್ರತಿ ಎಕರೆ' },
  },
  {
    id: 'harvest-haul',
    name: { en: 'Harvest & haul', kn: 'ಕೊಯ್ಲು ಮತ್ತು ಸಾಗಣೆ' },
    blurb: { en: 'Combine harvesting, trailer trips and a cutting crew.', kn: 'ಕಂಬೈನ್ ಕೊಯ್ಲು, ಟ್ರಾಲಿ ಸಾಗಣೆ ಮತ್ತು ಕಟಾವು ಗುಂಪು.' },
    price: 18000,
    acres: 3,
    duration: { en: '1 week', kn: '1 ವಾರ' },
    includes: [
      { en: 'Combine harvester', kn: 'ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್' },
      { en: '2 tractor trailer trips', kn: '2 ಟ್ರಾಲಿ ಪ್ರಯಾಣ' },
      { en: '6-person cutting crew', kn: '6 ಜನರ ಕಟಾವು ಗುಂಪು' },
      { en: 'Grain bagging', kn: 'ಧಾನ್ಯ ಚೀಲ ತುಂಬಿಸುವಿಕೆ' },
    ],
    image: '/images/svc-harvester.jpg',
    badge: { en: 'Most booked', kn: 'ಹೆಚ್ಚು ಬುಕ್' },
  },
  {
    id: 'full-season',
    name: { en: 'Full season', kn: 'ಪೂರ್ಣ ಋತು' },
    blurb: { en: 'Land preparation to harvest, one fixed price, one coordinator.', kn: 'ಭೂಮಿ ಸಿದ್ಧತೆಯಿಂದ ಕೊಯ್ಲುವರೆಗೆ, ಒಂದೇ ಬೆಲೆ, ಒಬ್ಬ ಸಂಯೋಜಕ.' },
    price: 46000,
    acres: 5,
    duration: { en: '5 months', kn: '5 ತಿಂಗಳು' },
    includes: [
      { en: 'Everything in land preparation', kn: 'ಭೂಮಿ ಸಿದ್ಧತೆಯ ಎಲ್ಲವೂ' },
      { en: 'Crop protection package', kn: 'ಬೆಳೆ ರಕ್ಷಣೆ ಪ್ಯಾಕೇಜ್' },
      { en: 'Harvest & haul package', kn: 'ಕೊಯ್ಲು ಮತ್ತು ಸಾಗಣೆ ಪ್ಯಾಕೇಜ್' },
      { en: 'Dedicated field coordinator', kn: 'ಮೀಸಲಾದ ಹೊಲ ಸಂಯೋಜಕ' },
    ],
    image: '/images/svc-labour.jpg',
    badge: { en: 'Full season', kn: 'ಪೂರ್ಣ ಋತು' },
  },
]

export const districts = [
  {
    id: 'mandya',
    name: { en: 'Mandya', kn: 'ಮಂಡ್ಯ' },
    center: [12.5223, 76.8951] as [number, number],
    villages: ['Mandya', 'Srirangapatna', 'Maddur', 'Malavalli', 'Nagamangala', 'Pandavapura'],
  },
  {
    id: 'ramanagara',
    name: { en: 'Ramanagara', kn: 'ರಾಮನಗರ' },
    center: [12.7111, 77.281] as [number, number],
    villages: ['Ramanagara', 'Channapatna', 'Magadi', 'Kanakapura', 'Harohalli', 'Bidadi'],
  },
  {
    id: 'bengaluru-rural',
    name: { en: 'Bengaluru Rural', kn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ' },
    center: [13.2437, 77.7135] as [number, number],
    villages: ['Devanahalli', 'Doddaballapura', 'Nelamangala', 'Hoskote', 'Vijayapura', 'Tubagere'],
  },
]

export type Partner = {
  id: string
  name: string
  phone: string
  village: string
  district: string
  lat: number
  lng: number
  categories: CategoryId[]
  machine: L10n
  online: boolean
  demo: boolean
}

/** Seeded dispatch fleet used on the map and for demo matching. */
export const demoPartners: Partner[] = [
  {
    id: 'p-ramesh',
    name: 'Ramesh Gowda',
    phone: '98450 11221',
    village: 'Mandya',
    district: 'mandya',
    lat: 12.5278,
    lng: 76.9008,
    categories: ['tractor', 'harvester'],
    machine: { en: 'Green tractor · rotavator', kn: 'ಹಸಿರು ಟ್ರಾಕ್ಟರ್ · ರೋಟವೇಟರ್' },
    online: true,
    demo: true,
  },
  {
    id: 'p-mahadeva',
    name: 'Mahadeva',
    phone: '98860 44532',
    village: 'Maddur',
    district: 'mandya',
    lat: 12.5832,
    lng: 77.0569,
    categories: ['jcb'],
    machine: { en: 'JCB 3DX backhoe', kn: 'ಜೆಸಿಬಿ 3DX ಬ್ಯಾಕ್ಹೋ' },
    online: true,
    demo: true,
  },
  {
    id: 'p-lakshmi',
    name: 'Lakshmi Devi',
    phone: '99860 77341',
    village: 'Srirangapatna',
    district: 'mandya',
    lat: 12.4209,
    lng: 76.6943,
    categories: ['harvester'],
    machine: { en: 'Combine harvester', kn: 'ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್' },
    online: true,
    demo: true,
  },
  {
    id: 'p-shivanna',
    name: 'Shivanna',
    phone: '97420 21908',
    village: 'Ramanagara',
    district: 'ramanagara',
    lat: 12.7163,
    lng: 77.2854,
    categories: ['tractor', 'machines'],
    machine: { en: 'Red tractor · trailer', kn: 'ಕೆಂಪು ಟ್ರಾಕ್ಟರ್ · ಟ್ರಾಲಿ' },
    online: true,
    demo: true,
  },
  {
    id: 'p-kempamma',
    name: 'Kempamma',
    phone: '99640 55412',
    village: 'Channapatna',
    district: 'ramanagara',
    lat: 12.6514,
    lng: 77.2065,
    categories: ['labour'],
    machine: { en: 'Labour group · 8 members', kn: 'ಕಾರ್ಮಿಕ ಗುಂಪು · 8 ಸದಸ್ಯರು' },
    online: true,
    demo: true,
  },
  {
    id: 'p-yellappa',
    name: 'Yellappa',
    phone: '99001 87234',
    village: 'Devanahalli',
    district: 'bengaluru-rural',
    lat: 13.2463,
    lng: 77.7121,
    categories: ['machines', 'tractor'],
    machine: { en: 'Agri spray drone', kn: 'ಕೃಷಿ ಸಿಂಪರಣೆ ಡ್ರೋನ್' },
    online: true,
    demo: true,
  },
  {
    id: 'p-nagaraj',
    name: 'Nagaraj',
    phone: '97433 41028',
    village: 'Doddaballapura',
    district: 'bengaluru-rural',
    lat: 13.2945,
    lng: 77.5372,
    categories: ['harvester', 'tractor'],
    machine: { en: 'Combine harvester', kn: 'ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್' },
    online: false,
    demo: true,
  },
  {
    id: 'p-bhagyamma',
    name: 'Bhagyamma',
    phone: '98412 66390',
    village: 'Hoskote',
    district: 'bengaluru-rural',
    lat: 13.0706,
    lng: 77.7953,
    categories: ['labour'],
    machine: { en: 'Coconut climbers · 3', kn: 'ತೆಂಗು ಹತ್ತುವವರು · 3' },
    online: true,
    demo: true,
  },
]

export type TradeGroup = 'cattle' | 'small' | 'seeds' | 'saplings'

export type TradeItem = {
  id: string
  group: TradeGroup
  name: L10n
  breed: L10n
  detail: L10n
  price: number
  unit: L10n
  stock: number
  image: string
  age?: L10n
  change: number
}

export const tradeItems: TradeItem[] = [
  {
    id: 'hallikar-cow',
    group: 'cattle',
    name: { en: 'Hallikar cow', kn: 'ಹಳ್ಳಿಕಾರ್ ಹಸು' },
    breed: { en: 'Hallikar · Mysuru', kn: 'ಹಳ್ಳಿಕಾರ್ · ಮೈಸೂರು' },
    detail: { en: 'Drought-hardy native milch cow, second calving, vaccinated.', kn: 'ಬರ ಸಹಿಷ್ಣು ದೇಸಿ ಹಾಲಿನ ಹಸು, ಎರಡನೇ ಹಾಲು, ಲಸಿಕೆ ಪಡೆದಿದೆ.' },
    price: 38000,
    unit: { en: '/animal', kn: '/ಪ್ರಾಣಿ' },
    stock: 6,
    image: '/images/trade-cow.jpg',
    age: { en: '4 years', kn: '4 ವರ್ಷ' },
    change: 2.4,
  },
  {
    id: 'plough-ox',
    group: 'cattle',
    name: { en: 'Trained plough ox', kn: 'ನೇಗಿಲ ಎತ್ತು (ತರಬೇತಿ)' },
    breed: { en: 'Hallikar pair, yoked', kn: 'ಹಳ್ಳಿಕಾರ್ ಜೋಡಿ, ನೊಗ ಸಿದ್ಧ' },
    detail: { en: 'Working pair trained for ploughing and cart work. Healthy hooves.', kn: 'ಉಳುಮೆ ಮತ್ತು ಬಂಡಿ ಕೆಲಸಕ್ಕೆ ತರಬೇತಿ ಪಡೆದ ಜೋಡಿ. ಆರೋಗ್ಯಕರ ಗೊರಸು.' },
    price: 52000,
    unit: { en: '/pair', kn: '/ಜೋಡಿ' },
    stock: 4,
    image: '/images/trade-ox.jpg',
    age: { en: '5 years', kn: '5 ವರ್ಷ' },
    change: 1.1,
  },
  {
    id: 'murrah-buffalo',
    group: 'cattle',
    name: { en: 'Murrah buffalo', kn: 'ಮುರ್ರಾ ಎಮ್ಮೆ' },
    breed: { en: 'Murrah · high yield', kn: 'ಮುರ್ರಾ · ಹೆಚ್ಚು ಹಾಲು' },
    detail: { en: '12–14 litres per day, third lactation, milk record available.', kn: 'ದಿನಕ್ಕೆ 12–14 ಲೀಟರ್, ಮೂರನೇ ಹಾಲು, ಹಾಲಿನ ದಾಖಲೆ ಲಭ್ಯ.' },
    price: 62000,
    unit: { en: '/animal', kn: '/ಪ್ರಾಣಿ' },
    stock: 5,
    image: '/images/trade-buffalo.jpg',
    age: { en: '6 years', kn: '6 ವರ್ಷ' },
    change: 3.2,
  },
  {
    id: 'osmanabadi-goat',
    group: 'small',
    name: { en: 'Osmanabadi goat', kn: 'ಒಸ್ಮಾನಾಬಾದಿ ಆಡು' },
    breed: { en: 'Osmanabadi · Maharashtra', kn: 'ಒಸ್ಮಾನಾಬಾದಿ · ಮಹಾರಾಷ್ಟ್ರ' },
    detail: { en: 'Fast-growing meat breed, 6 months, dewormed and tagged.', kn: 'ಬೇಗ ಬೆಳೆಯುವ ಮಾಂಸ ತಳಿ, 6 ತಿಂಗಳು, ಜಂತುನಾಶಕ ಮತ್ತು ಟ್ಯಾಗ್.' },
    price: 9500,
    unit: { en: '/animal', kn: '/ಪ್ರಾಣಿ' },
    stock: 14,
    image: '/images/trade-goat.jpg',
    age: { en: '6 months', kn: '6 ತಿಂಗಳು' },
    change: -1.2,
  },
  {
    id: 'bandur-sheep',
    group: 'small',
    name: { en: 'Bandur sheep', kn: 'ಬಂದೂರ್ ಕುರಿ' },
    breed: { en: 'Bandur · Mandya belt', kn: 'ಬಂದೂರ್ · ಮಂಡ್ಯ ಭಾಗ' },
    detail: { en: 'Local wool and meat sheep, vaccinated flock, sold in pairs.', kn: 'ಸ್ಥಳೀಯ ಉಣ್ಣೆ ಮತ್ತು ಮಾಂಸ ಕುರಿ, ಲಸಿಕೆ ಪಡೆದ ಹಿಂಡು, ಜೋಡಿಯಲ್ಲಿ.' },
    price: 11000,
    unit: { en: '/animal', kn: '/ಪ್ರಾಣಿ' },
    stock: 9,
    image: '/images/trade-sheep.jpg',
    age: { en: '10 months', kn: '10 ತಿಂಗಳು' },
    change: 0.8,
  },
  {
    id: 'giriraja-hen',
    group: 'small',
    name: { en: 'Giriraja hen', kn: 'ಗಿರಿರಾಜ ಕೋಳಿ' },
    breed: { en: 'Giriraja · dual purpose', kn: 'ಗಿರಿರಾಜ · ಮೊಟ್ಟೆ ಮತ್ತು ಮಾಂಸ' },
    detail: { en: 'Native breed, 4 months, free-range reared. Sold per bird.', kn: 'ದೇಸಿ ತಳಿ, 4 ತಿಂಗಳು, ಮುಕ್ತ ಮೇವಿನಲ್ಲಿ ಸಾಕಿದೆ. ಪ್ರತಿ ಹಕ್ಕಿಗೆ.' },
    price: 450,
    unit: { en: '/bird', kn: '/ಹಕ್ಕಿ' },
    stock: 40,
    image: '/images/trade-hen.jpg',
    age: { en: '4 months', kn: '4 ತಿಂಗಳು' },
    change: 4.5,
  },
  {
    id: 'paddy-jyothi',
    group: 'seeds',
    name: { en: 'Jyothi paddy seeds', kn: 'ಜ್ಯೋತಿ ಭತ್ತದ ಬೀಜ' },
    breed: { en: 'Jyothi · 125 days', kn: 'ಜ್ಯೋತಿ · 125 ದಿನ' },
    detail: { en: 'Certified, treated seed with 98% germination. Mandya suiting.', kn: 'ಪ್ರಮಾಣೀಕೃತ, ಸಂಸ್ಕರಿಸಿದ ಬೀಜ, 98% ಮೊಳಕೆ. ಮಂಡ್ಯಕ್ಕೆ ಸೂಕ್ತ.' },
    price: 45,
    unit: { en: '/kg', kn: '/ಕೆ.ಜಿ' },
    stock: 120,
    image: '/images/seed-paddy.jpg',
    change: 1.6,
  },
  {
    id: 'ragi-gpu28',
    group: 'seeds',
    name: { en: 'Ragi seeds · GPU 28', kn: 'ರಾಗಿ ಬೀಜ · ಜಿಪಿಯು 28' },
    breed: { en: 'GPU 28 · 105 days', kn: 'ಜಿಪಿಯು 28 · 105 ದಿನ' },
    detail: { en: 'High-yield finger millet suited to red soil and rainfed plots.', kn: 'ಕೆಂಪು ಮಣ್ಣು ಮತ್ತು ಮಳೆ ಆಧಾರಿತ ಜಮೀನಿಗೆ ಹೆಚ್ಚು ಇಳುವರಿ ರಾಗಿ.' },
    price: 38,
    unit: { en: '/kg', kn: '/ಕೆ.ಜಿ' },
    stock: 90,
    image: '/images/seed-ragi.jpg',
    change: 0.4,
  },
  {
    id: 'maize-seed',
    group: 'seeds',
    name: { en: 'Single cross maize', kn: 'ಮೆಕ್ಕೆಜೋಳ ಬೀಜ' },
    breed: { en: 'Single cross hybrid', kn: 'ಸಿಂಗಲ್ ಕ್ರಾಸ್ ಹೈಬ್ರಿಡ್' },
    detail: { en: 'Bold yellow grain hybrid, 110 days, good for poultry feed.', kn: 'ದೊಡ್ಡ ಹಳದಿ ಕಾಳು ತಳಿ, 110 ದಿನ, ಕೋಳಿ ಮೇವಿಗೆ ಉತ್ತಮ.' },
    price: 70,
    unit: { en: '/kg', kn: '/ಕೆ.ಜಿ' },
    stock: 60,
    image: '/images/seed-maize.jpg',
    change: 2.9,
  },
  {
    id: 'coconut-sapling',
    group: 'saplings',
    name: { en: 'Tiptur tall coconut', kn: 'ತಿಪಟೂರು ಎತ್ತರ ತೆಂಗು' },
    breed: { en: 'Tiptur tall · 8 months', kn: 'ತಿಪಟೂರು ಎತ್ತರ · 8 ತಿಂಗಳು' },
    detail: { en: 'Nursery-raised sapling, 8 months, disease-free mother palms.', kn: 'ನರ್ಸರಿಯಲ್ಲಿ ಬೆಳೆದ ಸಸಿ, 8 ತಿಂಗಳು, ರೋಗಮುಕ್ತ ತಾಯಿ ಮರ.' },
    price: 120,
    unit: { en: '/sapling', kn: '/ಸಸಿ' },
    stock: 200,
    image: '/images/seed-coconut.jpg',
    age: { en: '8 months', kn: '8 ತಿಂಗಳು' },
    change: 0,
  },
  {
    id: 'arecanut-sapling',
    group: 'saplings',
    name: { en: 'Arecanut sapling', kn: 'ಅಡಿಕೆ ಸಸಿ' },
    breed: { en: 'Mangala · local', kn: 'ಮಂಗಳ · ಸ್ಥಳೀಯ' },
    detail: { en: 'Healthy polybag sapling ready for transplant this monsoon.', kn: 'ಈ ಮಳೆಗಾಲದ ನಾಟಿಗೆ ಸಿದ್ಧವಾದ ಆರೋಗ್ಯಕರ ಪಾಲಿಬ್ಯಾಗ್ ಸಸಿ.' },
    price: 60,
    unit: { en: '/sapling', kn: '/ಸಸಿ' },
    stock: 300,
    image: '/images/seed-arecanut.jpg',
    age: { en: '1 year', kn: '1 ವರ್ಷ' },
    change: -0.5,
  },
  {
    id: 'tomato-seedling',
    group: 'saplings',
    name: { en: 'Tomato seedlings', kn: 'ಟೊಮ್ಯಾಟೊ ಸಸಿ' },
    breed: { en: 'Abhinav · tray of 100', kn: 'ಅಭಿನವ್ · 100 ಸಸಿ ಟ್ರೇ' },
    detail: { en: 'Grafted, virus-resistant seedlings in cocopeat trays.', kn: 'ಕಾಯಿಲೆ ನಿರೋಧಕ ಗ್ರಾಫ್ಟ್ ಸಸಿ, ಕೋಕೋಪೀಟ್ ಟ್ರೇನಲ್ಲಿ.' },
    price: 180,
    unit: { en: '/tray', kn: '/ಟ್ರೇ' },
    stock: 25,
    image: '/images/seed-tomato.jpg',
    age: { en: '25 days', kn: '25 ದಿನ' },
    change: 5.1,
  },
]

export const marketUpdated = {
  en: 'Updated today, 9:20 AM',
  kn: 'ಇಂದು 9:20 ಕ್ಕೆ ನವೀಕರಿಸಲಾಗಿದೆ',
}

export const timeSlots = [
  '07:00 – 08:00',
  '08:00 – 09:00',
  '09:00 – 10:00',
  '10:00 – 11:00',
  '11:00 – 12:00',
  '12:00 – 13:00',
  '13:00 – 14:00',
  '14:00 – 15:00',
  '15:00 – 16:00',
  '16:00 – 17:00',
]

export function todayISO() {
  const d = new Date()
  const tz = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - tz).toISOString().slice(0, 10)
}

export function haversineKm(a: [number, number], b: [number, number]) {
  const R = 6371
  const dLat = ((b[0] - a[0]) * Math.PI) / 180
  const dLng = ((b[1] - a[1]) * Math.PI) / 180
  const lat1 = (a[0] * Math.PI) / 180
  const lat2 = (b[0] * Math.PI) / 180
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function serviceById(id: string) {
  return services.find((s) => s.id === id)
}

export function categoryOf(serviceId: string): CategoryId | null {
  return serviceById(serviceId)?.category ?? null
}

export function districtById(id: string) {
  return districts.find((d) => d.id === id) ?? districts[0]
}

export function packageById(id: string) {
  return packages.find((p) => p.id === id)
}

export function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`
}
