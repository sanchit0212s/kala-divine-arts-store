import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p-ganesh",
    handle: "ganesh-brass-murti",
    title: "Ganesh Brass Murti",
    tagline: "Remover of Obstacles",
    deityName: "Ganesh",
    mantra: "Om Gam Ganapataye Namaha",
    description:
      "Hand-cast in the Dhokra tradition of Haridwar artisans. Lord Ganesha blesses every threshold he guards.",
    longDescription:
      "Each Ganesh murti from Divine Arts is individually hand-cast by master brass artisans in the sacred city of Haridwar. The Dhokra lost-wax technique — unchanged for over 4,000 years — gives each piece its characteristic warmth and subtle surface texture. Ganesha, the elephant-headed son of Shiva and Parvati, is the lord of new beginnings, the remover of obstacles, and the deity of wisdom and intellect. His presence at your home's threshold or worship space opens pathways, clears obstructions, and invites auspicious energy into every aspect of life. This murti stands 8 inches tall and is finished in a rich antique brass patina.",
    tags: ["statue", "deity:Ganesh", "chakra:muladhara", "element:Earth"],
    images: [
      "https://picsum.photos/seed/ganesh-front/600/800",
      "https://picsum.photos/seed/ganesh-side/600/800",
      "https://picsum.photos/seed/ganesh-detail/600/800",
    ],
    variants: [
      {
        id: "v-ganesh-8",
        title: "8 inch — Antique Brass",
        priceINR: 14500,
        availableForSale: true,
        weight: "1.8 kg",
      },
    ],
    vastuPlacement:
      "Northeast corner (Ishaan) of home or entrance hall. Face the deity eastward. Ground floor preferred. Use elevated platform.",
    chakra: "Root (Muladhara)",
    element: "Earth",
    dimensions: { height: "8 in", width: "5 in", depth: "4 in" },
  },
  {
    id: "p-shiva",
    handle: "shiva-brass-murti",
    title: "Shiva Brass Murti",
    tagline: "Force of Transformation",
    deityName: "Shiva",
    mantra: "Om Namah Shivaya",
    description:
      "The Nataraja form — cosmic dancer at the center of existence. Transformation made visible in solid brass.",
    longDescription:
      "Shiva in his Nataraja aspect — the Lord of the Cosmic Dance — captures the eternal rhythm of creation, preservation, and dissolution. This murti depicts him mid-dance within a ring of flame, one foot raised, one crushing the demon of ignorance. Cast entirely in solid brass by Haridwar artisans whose families have been crafting sacred forms for generations. The antique patina deepens over years of devotional care. Standing 10 inches, this is a commanding piece suited for a dedicated altar or meditation space.",
    tags: ["statue", "deity:Shiva", "chakra:ajna", "element:Ether"],
    images: [
      "https://picsum.photos/seed/shiva-nataraja/600/800",
      "https://picsum.photos/seed/shiva-detail/600/800",
    ],
    variants: [
      {
        id: "v-shiva-10",
        title: "10 inch — Antique Brass",
        priceINR: 18000,
        availableForSale: true,
        weight: "2.4 kg",
      },
    ],
    vastuPlacement:
      "Northeast corner of house, facing south. Ideal for dedicated meditation space. Place at eye level when seated.",
    chakra: "Third Eye (Ajna)",
    element: "Ether",
    dimensions: { height: "10 in", width: "7 in", depth: "4 in" },
  },
  {
    id: "p-vishnu",
    handle: "vishnu-brass-murti",
    title: "Vishnu Brass Murti",
    tagline: "Preserver of Stability",
    deityName: "Vishnu",
    mantra: "Om Namo Bhagavate Vasudevaya",
    description:
      "The four-armed preserver in eternal vigilance. Brings harmony and balance to every space he enters.",
    longDescription:
      "Lord Vishnu — the Sustainer of the cosmos — stands in this murti holding his four divine attributes: the Sudarshana Chakra, the Panchajanya conch, the Kaumodaki mace, and the lotus. His presence brings stability where there is chaos, and continuity where there is uncertainty. This piece is crafted in the Haridwar tradition of Pancha-Dhatu (five-metal) brass, giving the finished form a deep, lustrous warmth. Particularly suited to living rooms, family spaces, or the northeast section of your home.",
    tags: ["statue", "deity:Vishnu", "chakra:svadhisthana", "element:Water"],
    images: [
      "https://picsum.photos/seed/vishnu-main/600/800",
      "https://picsum.photos/seed/vishnu-back/600/800",
    ],
    variants: [
      {
        id: "v-vishnu-9",
        title: "9 inch — Antique Brass",
        priceINR: 16500,
        availableForSale: true,
        weight: "2.1 kg",
      },
    ],
    vastuPlacement:
      "Northeast or north wall of main living area, facing east. Best in meditation room or prayer space.",
    chakra: "Sacral (Svadhisthana)",
    element: "Water",
    dimensions: { height: "9 in", width: "5 in", depth: "3.5 in" },
  },
  {
    id: "p-buddha",
    handle: "buddha-brass-murti",
    title: "Buddha Brass Murti",
    tagline: "Embodiment of Stillness",
    deityName: "Buddha",
    mantra: "Om Mani Padme Hum",
    description:
      "Stillness made solid. The meditating form that anchors any room and quiets the mind that enters it.",
    longDescription:
      "This meditating Buddha murti captures the essence of Dhyana — the state of pure, undisturbed awareness. Seated in the Padmasana (lotus position), hands folded in the Dhyana mudra, this form radiates the particular quality of stillness that has made the Buddha image universally recognizable across cultures. Cast in solid brass with a hand-applied patina that deepens over time, this murti is equally at home in a dedicated meditation room, a study, or any space where clarity and peace are sought.",
    tags: ["statue", "deity:Buddha", "chakra:sahasrara", "element:Air"],
    images: [
      "https://picsum.photos/seed/buddha-seated/600/800",
      "https://picsum.photos/seed/buddha-close/600/800",
    ],
    variants: [
      {
        id: "v-buddha-8",
        title: "8 inch — Antique Brass",
        priceINR: 13500,
        availableForSale: true,
        weight: "1.6 kg",
      },
    ],
    vastuPlacement:
      "Northeast section of meditation room or study, facing east. Elevated position — on shelf or altar at chest height or above.",
    chakra: "Crown (Sahasrara)",
    element: "Air",
    dimensions: { height: "8 in", width: "6 in", depth: "4 in" },
  },
  {
    id: "p-krishna",
    handle: "krishna-brass-murti",
    title: "Krishna Brass Murti",
    tagline: "Divine Joy & Love",
    deityName: "Krishna",
    mantra: "Om Kleem Krishnaya Namaha",
    description:
      "The flute-player, calling joy back into the room. Krishna's presence transforms the ordinary into the sacred.",
    longDescription:
      "Lord Krishna in his Venugopal aspect — the divine flute-player whose music dissolves all sorrow and fills every space with Ananda (divine bliss). This murti depicts him in the Tribhanga posture — the three-curve stance that conveys effortless grace — with his flute raised to his lips. The detail work on this piece is exceptional: note the peacock feather in his crown, the Pitambara (yellow dhoti), and the careful expression of serene absorption. Krishna's presence is particularly suited to family spaces and areas of gathering, where his energy of love and joy can permeate.",
    tags: ["statue", "deity:Krishna", "chakra:anahata", "element:Water"],
    images: [
      "https://picsum.photos/seed/krishna-flute/600/800",
      "https://picsum.photos/seed/krishna-side/600/800",
    ],
    variants: [
      {
        id: "v-krishna-9",
        title: "9 inch — Antique Brass",
        priceINR: 15000,
        availableForSale: true,
        weight: "2.0 kg",
      },
    ],
    vastuPlacement:
      "Northeast corner or living room facing east or north. Social area of home where family gathers.",
    chakra: "Heart (Anahata)",
    element: "Water",
    dimensions: { height: "9 in", width: "5 in", depth: "3.5 in" },
  },
  {
    id: "p-hanuman",
    handle: "hanuman-brass-murti",
    title: "Hanuman Brass Murti",
    tagline: "Protector & Strength",
    deityName: "Hanuman",
    mantra: "Om Hanumate Namaha",
    description:
      "The protector — fierce, devoted, present at the threshold. No fear enters where Hanuman stands guard.",
    longDescription:
      "Lord Hanuman — the incomparable devotee, the protector, the one whose strength is matched only by his selfless love — is depicted here in the Veerasana (hero's stance), mace in hand, chest open to show Ram and Sita within his heart. Placing Hanuman at your home's entrance or southern wall is one of the most powerful protective measures in Vastu Shastra. His energy is fierce and unwavering, yet fundamentally compassionate — the protector who acts from love, not fear. Cast in heavy-gauge solid brass, this 10-inch murti has considerable presence.",
    tags: ["statue", "deity:Hanuman", "chakra:anahata", "element:Air"],
    images: [
      "https://picsum.photos/seed/hanuman-stance/600/800",
      "https://picsum.photos/seed/hanuman-close/600/800",
    ],
    variants: [
      {
        id: "v-hanuman-10",
        title: "10 inch — Antique Brass",
        priceINR: 17500,
        availableForSale: true,
        weight: "2.6 kg",
      },
    ],
    vastuPlacement:
      "South wall facing north, or at main entrance facing inward. Height: above waist level.",
    chakra: "Heart (Anahata)",
    element: "Air",
    dimensions: { height: "10 in", width: "6 in", depth: "4 in" },
  },
  {
    id: "p-durga",
    handle: "durga-brass-murti",
    title: "Durga Brass Murti",
    tagline: "Invincible Protection",
    deityName: "Durga",
    mantra: "Om Dum Durgayei Namaha",
    description:
      "Invincible, multi-armed, riding the lion of fearlessness. The goddess who faces what cannot be fled.",
    longDescription:
      "Maa Durga — the invincible, the one beyond reach — is depicted here in her eight-armed form, seated upon her lion, each hand carrying a divine weapon gifted by the gods. This murti was commissioned specifically for households seeking protection, strength, and the dissolution of deep-rooted obstacles that gentler forms cannot resolve. Durga's energy is not mild — she is the concentrated force of all divine power assembled when the world requires it. Her presence in a home brings fearlessness and the knowledge that what needs to be faced can be faced. A commanding 10-inch piece in heavy brass.",
    tags: ["statue", "deity:Durga", "chakra:sahasrara", "element:Fire"],
    images: [
      "https://picsum.photos/seed/durga-front/600/800",
      "https://picsum.photos/seed/durga-detail/600/800",
    ],
    variants: [
      {
        id: "v-durga-10",
        title: "10 inch — Antique Brass",
        priceINR: 19500,
        availableForSale: true,
        weight: "2.8 kg",
      },
    ],
    vastuPlacement:
      "East or northeast wall of main hall. Face towards main door for protection. Well-lit, prominent position.",
    chakra: "Crown (Sahasrara)",
    element: "Fire",
    dimensions: { height: "10 in", width: "7 in", depth: "5 in" },
  },
  {
    id: "p-saraswati",
    handle: "saraswati-brass-murti",
    title: "Saraswati Brass Murti",
    tagline: "Flow of Knowledge",
    deityName: "Saraswati",
    mantra: "Om Aim Saraswatyai Namaha",
    description:
      "Seated on a lotus, veena in hand — knowledge flows where she is welcomed.",
    longDescription:
      "Goddess Saraswati — the embodiment of learning, music, art, and wisdom — is depicted here in her classical four-armed form: seated upon a white lotus, holding the veena (the instrument of creative intelligence), a manuscript (the Vedas), a rosary, and a water pot. Her presence in a study, library, or any space dedicated to learning and creative work is considered among the most auspicious in the Sanatana tradition. This 9-inch murti is finished in a lighter, more luminous brass patina that suits her association with purity and the Saraswati River.",
    tags: ["statue", "deity:Saraswati", "chakra:vishuddha", "element:Water"],
    images: [
      "https://picsum.photos/seed/saraswati-lotus/600/800",
      "https://picsum.photos/seed/saraswati-veena/600/800",
    ],
    variants: [
      {
        id: "v-saraswati-9",
        title: "9 inch — Antique Brass",
        priceINR: 15500,
        availableForSale: true,
        weight: "1.9 kg",
      },
    ],
    vastuPlacement:
      "Northeast corner of study room or library. Face east always. White cloth underneath. Keep learning materials nearby.",
    chakra: "Throat (Vishuddha)",
    element: "Water",
    dimensions: { height: "9 in", width: "6 in", depth: "4 in" },
  },
  {
    id: "p-ram-darbar",
    handle: "ram-darbar-brass-murti",
    title: "Ram Darbar Brass Murti",
    tagline: "Ideal Order & Harmony",
    deityName: "Ram Darbar",
    mantra: "Om Shri Ramaya Namaha",
    description:
      "The complete court of Ram — Sita, Lakshman, and Hanuman united in a single, harmonious composition.",
    longDescription:
      "The Ram Darbar depicts the ideal court of Lord Rama: Ram and Sita enthroned at the center, Lakshmana standing faithful to one side, and Hanuman kneeling in devotion at the base. This grouping is considered among the most auspicious household murtis in the Vaishnava tradition — it encompasses protection (Hanuman), divine love (Sita), loyalty (Lakshmana), and righteous leadership (Rama) in a single composition. At 12 inches, this is a substantial piece intended for a dedicated altar or prominent wall niche. The casting quality on this murti is particularly fine, with individuated expressions visible on each figure.",
    tags: ["statue", "deity:Ram Darbar", "chakra:manipura", "element:Fire"],
    images: [
      "https://picsum.photos/seed/ramdarbar-court/600/800",
      "https://picsum.photos/seed/ramdarbar-detail/600/800",
    ],
    variants: [
      {
        id: "v-ramdarbar-12",
        title: "12 inch — Antique Brass",
        priceINR: 22500,
        availableForSale: true,
        weight: "3.2 kg",
      },
    ],
    vastuPlacement:
      "East wall or northeast of main hall, facing west so family faces east while praying. Central location in home.",
    chakra: "Solar Plexus (Manipura)",
    element: "Fire",
    dimensions: { height: "12 in", width: "10 in", depth: "5 in" },
  },
  {
    id: "p-nandi",
    handle: "nandi-brass-murti",
    title: "Nandi Brass Murti",
    tagline: "Patience & Strength",
    deityName: "Nandi",
    mantra: "Om Vrishabhaya Namaha",
    description:
      "Patient, immovable, the sacred bull awaits at Shiva's threshold — steadfastness in solid form.",
    longDescription:
      "Nandi — the divine bull and Shiva's most devoted attendant — is the symbol of strength, patience, and the capacity to wait with complete faith. In temple architecture, Nandi always faces the Shiva linga, positioned as the eternal guardian and witness. In the home, Nandi brings the qualities of groundedness, unwavering dedication, and the kind of quiet strength that does not need to announce itself. This compact 6-inch murti in solid brass is an excellent complement to a Shivling or can stand independently at the entrance to a room or home.",
    tags: ["statue", "deity:Nandi", "chakra:muladhara", "element:Earth"],
    images: [
      "https://picsum.photos/seed/nandi-seated/600/800",
      "https://picsum.photos/seed/nandi-close/600/800",
    ],
    variants: [
      {
        id: "v-nandi-6",
        title: "6 inch — Antique Brass",
        priceINR: 12500,
        availableForSale: true,
        weight: "1.4 kg",
      },
    ],
    vastuPlacement:
      "Always facing Shivling directly, or independently facing east. Can be placed at entrance. Southwest sector for grounding.",
    chakra: "Root (Muladhara)",
    element: "Earth",
    dimensions: { height: "6 in", width: "8 in", depth: "4 in" },
  },
  {
    id: "p-shivling",
    handle: "shivling-brass",
    title: "Shivling — Brass",
    tagline: "Source of Creation",
    deityName: "Shivling",
    mantra: "Om Tryambakam Yajamahe",
    description:
      "The primal form. No face, no gesture — only presence. The Shivling is the most ancient and essential sacred form.",
    longDescription:
      "The Shivling is the original, formless representation of Shiva — not an anthropomorphic deity but the column of infinite light that Shiva revealed to Brahma and Vishnu as proof of his boundlessness. Of all sacred forms, the Shivling is considered the most powerful and the most demanding: it requires daily ritual care (Abhisheka — ritual bathing with milk, water, and bilva leaves) and should be housed in a dedicated worship space, ideally a separate room. This brass Shivling is cast with the traditional Argha (offering basin) base and stands 5 inches. It is provided pre-consecrated.",
    tags: ["statue", "deity:Shivling", "chakra:ajna", "element:Fire"],
    images: [
      "https://picsum.photos/seed/shivling-top/600/800",
      "https://picsum.photos/seed/shivling-angle/600/800",
    ],
    variants: [
      {
        id: "v-shivling-5",
        title: "5 inch with Argha — Antique Brass",
        priceINR: 13000,
        availableForSale: true,
        weight: "1.2 kg",
      },
    ],
    vastuPlacement:
      "Northeast corner, dedicated worship room only. Must be on marble or stone platform. Requires daily ritual care.",
    chakra: "Third Eye (Ajna)",
    element: "Fire",
    dimensions: { height: "5 in", width: "4 in", depth: "4 in" },
  },
  {
    id: "p-shiv-parvati",
    handle: "shiv-parvati-brass-murti",
    title: "Shiv-Parvati Brass Murti",
    tagline: "Union of Balance",
    deityName: "Shiv-Parvati",
    mantra: "Om Uma Maheshwaraya Namaha",
    description:
      "The divine couple — Shiva and Parvati — in an eternal embrace. The union of consciousness and nature.",
    longDescription:
      "The Shiv-Parvati murti depicts the divine couple — Shiva (pure consciousness) and Parvati (the creative power of nature) — united in a single form. This union, called Ardhanarishvara in its merged form, represents the fundamental truth that all creation arises from the marriage of awareness and energy. In the home, the Shiv-Parvati murti is considered among the most auspicious forms for harmonizing relationships, bringing balance between the masculine and feminine principles, and blessing the household with love and stability. This 9-inch murti is a particularly detailed casting, with Parvati's jewelry, Shiva's matted locks, and the trident rendered with great care.",
    tags: ["statue", "deity:Shiv-Parvati", "chakra:sahasrara", "element:Ether"],
    images: [
      "https://picsum.photos/seed/shivparvati-together/600/800",
      "https://picsum.photos/seed/shivparvati-detail/600/800",
    ],
    variants: [
      {
        id: "v-shivparvati-9",
        title: "9 inch — Antique Brass",
        priceINR: 17000,
        availableForSale: true,
        weight: "2.3 kg",
      },
    ],
    vastuPlacement:
      "Northeast or north section of master bedroom. Can be in main worship area facing east. Elevated shelf, soft lighting.",
    chakra: "Crown (Sahasrara)",
    element: "Ether",
    dimensions: { height: "9 in", width: "6 in", depth: "4 in" },
  },
  {
    id: "p-diya",
    handle: "traditional-brass-diya",
    title: "Traditional Brass Diya",
    tagline: "Light the Sacred Space",
    description:
      "Hand-cast five-wick diya for daily puja. Weighted base, antique finish, burns cotton wicks for hours.",
    longDescription:
      "The brass diya is the heart of any puja — the living flame that represents divine presence made tangible. This five-wick diya is hand-cast in solid brass with a weighted base that keeps it stable during worship. The antique finish deepens over time with regular use. Compatible with pure ghee or sesame oil. The five wicks correspond to the Pancha Tatva (five elements), making this an especially complete ritual object. Dimensions: 4 inches diameter, 2 inches height.",
    tags: ["accessory", "addon"],
    images: [
      "https://picsum.photos/seed/diya-top/600/800",
      "https://picsum.photos/seed/diya-lit/600/800",
    ],
    variants: [
      {
        id: "v-diya-1",
        title: "Five-Wick — Antique Brass",
        priceINR: 999,
        availableForSale: true,
      },
    ],
    isAddon: true,
  },
  {
    id: "p-consecration",
    handle: "shuddhi-poojan",
    title: "Shuddhi Poojan — Consecration Service",
    tagline: "Ritual Consecration Before Delivery",
    description:
      "Prana Pratishtha performed by our resident temple pandit before your murti ships. Transforms sacred metal into sacred presence.",
    longDescription:
      "Shuddhi Poojan (ritual purification) and Prana Pratishtha (consecration of life-force) are the Vedic ceremonies that transform a beautifully crafted object into a living sacred presence. Our resident pandit — a practitioner with over 20 years of continuous daily ritual practice in the Shaiva and Vaishnava traditions — performs a full ceremony specific to each deity before your murti is sealed and shipped. The ritual includes: purification of the murti with Pancha Amrit (five nectars), invocation of the deity's presence through specific mantras and Yantra-based protocols, completion of the Prana Pratishtha, and provision of a hand-written certificate of consecration with the ritual date. This service is highly recommended for murtis intended for a dedicated home altar or puja room.",
    tags: ["addon", "service"],
    images: ["https://picsum.photos/seed/poojan-ceremony/600/800"],
    variants: [
      {
        id: "v-consecration-1",
        title: "Full Prana Pratishtha Ceremony",
        priceINR: 2499,
        availableForSale: true,
      },
    ],
    isAddon: true,
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export const mainProducts = products.filter((p) => !p.isAddon);
export const addonProducts = products.filter((p) => p.isAddon);

export const DIYA_VARIANT_ID = "v-diya-1";
export const CONSECRATION_VARIANT_ID = "v-consecration-1";
