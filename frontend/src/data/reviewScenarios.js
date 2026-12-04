export const REVIEW_SCENARIOS = [
  { id: 'TR-01', category: 'Positive', title: 'Heritage & Great Hospitality', text: 'Visiting the ancient palaces and temples was an unforgettable journey. The architecture took our breath away, local food was delicious, and the tour guides showed extraordinary hospitality throughout our stay.' },
  { id: 'TR-02', category: 'Negative', title: 'Cleanliness & Taxi Overcharging', text: 'Extremely disappointed. Public restrooms lacked basic cleanliness, taxi drivers charged exorbitant fares without meters, and aggressive vendors constantly harassed tourists.' },
  { id: 'TR-03', category: 'Mixed', title: 'Majestic Sights but Severe Crowds', text: 'The monument was breathtaking and majestic, but surrounding streets were dirty, entry tickets were expensive, and overwhelming queues tested our patience.' },
  { id: 'TR-04', category: 'Accommodation', title: 'Boutique Hotel Comfort & Noise', text: 'Spotless hotel rooms with crisp linens and warm reception staff, though street traffic noise persisted late into the evening.' },
  { id: 'TR-05', category: 'Food Quality', title: 'Authentic Street Cuisine Highlight', text: 'Local thali and freshly brewed filter coffee near the old market were flavorful, hygienic, and reasonably priced.' },
  { id: 'TR-06', category: 'Cleanliness', title: 'Spotless Park & Waste Management', text: 'Botanical gardens were remarkably clean with clear recycling bins, shaded benches, and well-kept drinking water stations.' },
  { id: 'TR-07', category: 'Transportation', title: 'Smooth Metro & Shuttle Connectivity', text: 'Airport express metro and electric feeder shuttles arrived every 8 minutes, making sightseeing effortless without private cabs.' },
  { id: 'TR-08', category: 'Accessibility', title: 'Step-Free Ramps & Tactile Signage', text: 'Museum entrances featured gentle wheelchair ramps, clean accessible elevators, and clear multilingual audio guides.' },
  { id: 'TR-09', category: 'Staff Behavior', title: 'Helpful Ranger & Ticket Counter Staff', text: 'Park rangers patiently guided senior visitors along the shaded trail and helped recover a misplaced camera bag within ten minutes.' },
  { id: 'TR-10', category: 'Cost & Value', title: 'Overpriced Tourist Boat Ticket', text: 'Ferry ticket cost three times the posted rate and lasted barely fifteen minutes with obstructed seating.' },
  { id: 'TR-11', category: 'Safety', title: 'Well-Lit Promenade & Visible Patrols', text: 'Evening waterfront promenade felt safe and family-friendly with bright lighting, clear emergency kiosks, and helpful tourist police.' },
  { id: 'TR-12', category: 'Crowd Levels', title: 'Quiet Sunrise Visit Before Rush', text: 'Arriving at 6:30 AM gave us peaceful courtyard views and unhurried photography before tour buses arrived at 10 AM.' },
  { id: 'TR-13', category: 'Weather', title: 'Monsoon Mist & Slippery Steps', text: 'Dramatic valley mist made the waterfall trek scenic, though heavy rain made stone steps slippery and delayed viewpoints.' },
  { id: 'TR-14', category: 'Family Travel', title: 'Kid-Friendly Science & Aquarium Day', text: 'Interactive exhibits kept children engaged for hours, with clean nursing rooms and shaded picnic lawns.' },
  { id: 'TR-15', category: 'Solo Travel', title: 'Safe Hostel & Walking Tour Community', text: 'As a solo traveler, the heritage walking tour was easy to join, social, and informative without feeling rushed.' },
  { id: 'TR-16', category: 'Adventure', title: 'Scenic Ridge Trek & Clear Trail Markers', text: 'Well-marked alpine ridge trail offered sweeping valley panoramas; bring windproof layers for the summit pass.' },
  { id: 'TR-17', category: 'Heritage', title: 'Restored Stepwell & Architectural Craft', text: 'Intricate stone carvings and quiet subterranean acoustics made this centuries-old stepwell an extraordinary heritage site.' },
  { id: 'TR-18', category: 'Beach', title: 'Clean Shoreline & Lifeguard Towers', text: 'Soft sand, clear shallow water, and attentive lifeguards made for a relaxing coastal afternoon despite warm humidity.' },
  { id: 'TR-19', category: 'Mountain', title: 'Crisp Pine Air & Cable Car Views', text: 'Morning cable car ride above the cedar canopy revealed snow peaks, though afternoon fog reduced visibility.' },
  { id: 'TR-20', category: 'Wildlife', title: 'Ethical Safari & Naturalist Briefing', text: 'Naturalist guide enforced strict vehicle distance rules during wildlife sightings while explaining local habitat conservation.' },
  { id: 'TR-21', category: 'Cultural', title: 'Evening Folk Music & Craft Bazaar', text: 'Live acoustic folk performance in the courtyard was captivating, and artisan workshops showed genuine handloom heritage.' },
  { id: 'TR-22', category: 'Shopping', title: 'Fixed-Price Emporium vs Haggling', text: 'Government craft emporium offered transparent fixed pricing and quality certificates, unlike chaotic souvenir stalls outside.' },
  { id: 'TR-23', category: 'Short Review', title: 'Concise Positive Summary', text: 'Great views, friendly staff, clean pathways, easy parking.' },
  { id: 'TR-24', category: 'Multi-Aspect', title: 'Detailed Multi-Aspect Resort Stay', text: 'Check-in was fast and rooms overlooked the bay, breakfast buffet had fresh fruit though coffee was lukewarm, and shuttle timing was punctual.' },
  { id: 'TR-25', category: 'Neutral / Ambiguous', title: 'Standard Transit Stopover', text: 'The monument was decent and standard for a quick afternoon stop; local bus transport was acceptable and food was average.' },
];

const DESTINATIONS = ['Jaipur Heritage Circuit', 'Goa Coastal Belt', 'Munnar Tea Hills', 'Varanasi Ghats', 'Rishikesh Valley', 'Hampi Ruins'];

export const SYNTHETIC_REVIEWS_150 = Array.from({ length: 150 }, (_, idx) => {
  const sc = REVIEW_SCENARIOS[idx % REVIEW_SCENARIOS.length];
  return {
    id: `SYN-REV-${String(idx + 1).padStart(3, '0')}`,
    destination: DESTINATIONS[idx % DESTINATIONS.length],
    category: sc.category,
    title: sc.title,
    text: sc.text,
    synthetic: true,
  };
});
