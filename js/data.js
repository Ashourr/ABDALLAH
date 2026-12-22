/* ==========================================================================
   ABDALLAH PORTFOLIO — CENTRALIZED DATA
   20 Projects across 5 Categories + Testimonials + Pricing Packages
   ========================================================================== */

window.PORTFOLIO_DATA = {
  categories: [
    { id: 'all', label: 'All Works', short: 'All Works', count: 20 },
    { id: 'photography', label: '01. Photography', short: 'Photography', count: 4 },
    { id: 'videography', label: '02. Videography', short: 'Videography', count: 4 },
    { id: 'graphic-design', label: '03. Graphic Design', short: 'Graphic Design', count: 4 },
    { id: 'branding', label: '04. Branding & Identity', short: 'Branding & Identity', count: 4 },
    { id: 'manipulation', label: '05. Photo Manipulation & Retouching', short: 'Manipulation & Retouching', count: 4 }
  ],

  projects: [
    // ==================== 01. PHOTOGRAPHY (4) ====================
    {
      id: 1,
      num: '01',
      category: 'photography',
      categoryLabel: 'Photography',
      subCategory: 'Automotive Photography',
      title: 'Midnight Apex — Porsche 911 GT3',
      client: 'Apex Motors Cairo',
      year: '2026',
      tools: 'Sony A7R V, Adobe Lightroom, Photoshop',
      deliverables: '24 Retouched Stills, Rolling Shots, Light Painting',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85',
      description: 'Low-key nocturnal automotive shoot in New Cairo combining precision LED light painting with wet-asphalt reflections to accentuate sculptural carbon lines.'
    },
    {
      id: 2,
      num: '02',
      category: 'photography',
      categoryLabel: 'Photography',
      subCategory: 'Portrait Photography',
      title: 'Golden Chiaroscuro Editorial',
      client: 'Nile Vogue Collective',
      year: '2026',
      tools: '85mm f/1.4 GM, Profoto Strobe, Lightroom',
      deliverables: 'Editorial Portrait Series, Magazine Cover',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
      description: 'Dramatic studio portrait session sculpted with warm amber key lighting and deep shadow falloff, celebrating authentic expression and timeless elegance.'
    },
    {
      id: 3,
      num: '03',
      category: 'photography',
      categoryLabel: 'Photography',
      subCategory: 'Product Photography',
      title: 'Obsidian Noir — Luxury Fragrance',
      client: 'Aurelia Parfums Egypt',
      year: '2025',
      tools: '90mm Macro, Optical Snoot, Photoshop',
      deliverables: 'E-Commerce Hero Shots, Billboard Key Visual',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=85',
      description: 'High-contrast luxury product photography featuring dark volcanic stone, suspended gold mist, and razor-sharp glass specular control.'
    },
    {
      id: 4,
      num: '04',
      category: 'photography',
      categoryLabel: 'Photography',
      subCategory: 'Event Photography',
      title: 'Cairo Luxury Gala Night',
      client: 'Grand Nile Pavilion',
      year: '2025',
      tools: 'Dual-Body Full Frame, 24-70mm f/2.8, Lightroom',
      deliverables: 'Full VIP Coverage, Same-Night Press Selects',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85',
      description: 'Atmospheric black-tie gala documentation capturing keynote moments, architectural lighting design, and candid VIP storytelling.'
    },

    // ==================== 02. VIDEOGRAPHY (4) ====================
    {
      id: 5,
      num: '05',
      category: 'videography',
      categoryLabel: 'Videography',
      subCategory: 'Commercial Film',
      title: 'Chronos Heritage — Luxury Watch Film',
      client: 'Chronos Maison',
      year: '2026',
      tools: 'FX3 Cinema Line, Premiere Pro, After Effects',
      deliverables: '60s Hero Commercial, 15s Cutdowns, Sound Design',
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85',
      description: 'A moody 4K anamorphic commercial film exploring horological craftsmanship through macro motion control, bespoke foley, and rich gold-teal grading.'
    },
    {
      id: 6,
      num: '06',
      category: 'videography',
      categoryLabel: 'Videography',
      subCategory: 'Reels & Short-Form',
      title: 'Hyper-Cut Supercar Reels Campaign',
      client: 'Velocity Club MENA',
      year: '2026',
      tools: 'Gimbal RS4 Pro, Premiere Pro, After Effects',
      deliverables: '8 Vertical 9:16 Reels, Speed-Ramp Edits',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85',
      description: 'High-octane vertical reel series engineered with beat-synced speed ramps, whip-pan transitions, and punchy exhaust sound design generating 2.4M+ views.'
    },
    {
      id: 7,
      num: '07',
      category: 'videography',
      categoryLabel: 'Videography',
      subCategory: 'Cinematic Video',
      title: 'Dunes of Gold — Desert Short Film',
      client: 'Red Sea Expeditions',
      year: '2025',
      tools: 'Cinema Camera, FPV Drone, DaVinci & Premiere',
      deliverables: '3-Minute Cinematic Travel Film, Teaser Trailer',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=85',
      description: 'Sweeping aerial cinematography and intimate handheld frames capturing sunrise over the Egyptian Western Desert with orchestral score integration.'
    },
    {
      id: 8,
      num: '08',
      category: 'videography',
      categoryLabel: 'Videography',
      subCategory: 'Promotional Content',
      title: 'Kairo Roasters — Brand Launch Promo',
      client: 'Kairo Specialty Coffee',
      year: '2025',
      tools: '120fps Slow Motion, Premiere Pro, After Effects',
      deliverables: 'Launch Promo Video, Social Teasers, Menu Loops',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
      description: 'Sensory slow-motion promotional film highlighting freshly roasted beans, crema swirls, and warm artisanal cafe ambiance.'
    },

    // ==================== 03. GRAPHIC DESIGN (4) ====================
    {
      id: 9,
      num: '09',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      subCategory: 'Poster Design',
      title: 'Echoes of Cairo — Film Festival Poster',
      client: 'Independent Cinema Collective',
      year: '2026',
      tools: 'Adobe Photoshop, Illustrator',
      deliverables: 'Key Art Poster, Digital Billboards, Print Series',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1000&q=85',
      description: 'Bold editorial theatrical poster blending architectural silhouettes, metallic typography, and atmospheric film-grain depth.'
    },
    {
      id: 10,
      num: '10',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      subCategory: 'Social Media Designs',
      title: 'Aura Luxe — Ramadan Campaign Grid',
      client: 'Aura Jewelry Cairo',
      year: '2026',
      tools: 'Photoshop, Illustrator',
      deliverables: '30-Post Cohesive Grid, Story Templates, Ad Banners',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=85',
      description: 'Cohesive dark-gold social media art direction built to elevate engagement and conversion across Instagram, Facebook, and paid placements.'
    },
    {
      id: 11,
      num: '11',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      subCategory: 'Advertising Visuals',
      title: 'Volt Energy — Outdoor Billboard Series',
      client: 'Volt Beverage Co.',
      year: '2025',
      tools: 'Photoshop, Illustrator',
      deliverables: 'Highway Billboards, Point-of-Sale Displays',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85',
      description: 'High-impact advertising key visuals featuring kinetic typography, electric lighting accents, and ultra-crisp product integration.'
    },
    {
      id: 12,
      num: '12',
      category: 'graphic-design',
      categoryLabel: 'Graphic Design',
      subCategory: 'Creative Artwork',
      title: 'Monolith — Album Cover & Visual Kit',
      client: 'Kareem Synth (Music Artist)',
      year: '2025',
      tools: 'Photoshop, Illustrator, After Effects',
      deliverables: 'Cover Artwork, Spotify Canvas, Merch Graphics',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85',
      description: 'Abstract sculptural metallic artwork crafted for an electronic music EP, merging fluid gold geometry with obsidian shadows.'
    },

    // ==================== 04. BRANDING & IDENTITY (4) ====================
    {
      id: 13,
      num: '13',
      category: 'branding',
      categoryLabel: 'Branding & Identity',
      subCategory: 'Logo Design',
      title: 'Valkyrie — Luxury Architecture Mark',
      client: 'Valkyrie Studio Giza',
      year: '2026',
      tools: 'Adobe Illustrator, Photoshop',
      deliverables: 'Primary Monogram, Wordmark, Foil Mockups',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=85',
      description: 'Precision-constructed geometric monogram designed on a golden-ratio grid for a high-end architectural consultancy.'
    },
    {
      id: 14,
      num: '14',
      category: 'branding',
      categoryLabel: 'Branding & Identity',
      subCategory: 'Brand Identity',
      title: 'Saffron & Slate — Fine Dining Identity',
      client: 'Saffron Hospitality Group',
      year: '2026',
      tools: 'Illustrator, Photoshop',
      deliverables: 'Full Identity, Embossed Menus, Signage, Stationery',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
      description: 'Complete luxury hospitality identity pairing serif elegance with brushed gold foil textures across print and physical touchpoints.'
    },
    {
      id: 15,
      num: '15',
      category: 'branding',
      categoryLabel: 'Branding & Identity',
      subCategory: 'Visual Systems',
      title: 'NovaTech — Modern Corporate System',
      client: 'NovaTech Ventures',
      year: '2025',
      tools: 'Illustrator, Photoshop',
      deliverables: 'Brand Book (48 Pages), Iconography, Deck System',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=85',
      description: 'Scalable digital-first visual identity system engineered for consistency across web platforms, investor decks, and conference booths.'
    },
    {
      id: 16,
      num: '16',
      category: 'branding',
      categoryLabel: 'Branding & Identity',
      subCategory: 'Packaging & Guidelines',
      title: 'Elixir — Botanical Skincare Packaging',
      client: 'Elixir Botanics',
      year: '2025',
      tools: 'Illustrator, Photoshop',
      deliverables: 'Box Dielines, Bottle Labels, 3D Product Visuals',
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
      description: 'Minimalist matte-black and gold-foil packaging architecture crafted to command shelf presence in luxury beauty retail.'
    },

    // ==================== 05. PHOTO MANIPULATION & RETOUCHING (4) ====================
    {
      id: 17,
      num: '17',
      category: 'manipulation',
      categoryLabel: 'Photo Manipulation & Retouching',
      subCategory: 'Digital Art',
      title: 'Eclipse Over Alexandria — Surreal Concept',
      client: 'Personal Exhibition Piece',
      year: '2026',
      tools: 'Adobe Photoshop, Lightroom',
      deliverables: '8K Fine-Art Print, Process Breakdown Reel',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85',
      description: 'Atmospheric surreal digital artwork combining 14 raw plates, volumetric lighting, and custom atmospheric fog into a cinematic sci-fi scene.'
    },
    {
      id: 18,
      num: '18',
      category: 'manipulation',
      categoryLabel: 'Photo Manipulation & Retouching',
      subCategory: 'Photo Compositing',
      title: 'Gravity Defied — Sneaker Commercial Composite',
      client: 'Stride Urbanwear',
      year: '2026',
      tools: 'Adobe Photoshop',
      deliverables: 'Hero Campaign Composite, Layered PSD Master',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
      description: 'Multi-element commercial composite blending suspended footwear, shattering obsidian debris, and studio-matched rim light.'
    },
    {
      id: 19,
      num: '19',
      category: 'manipulation',
      categoryLabel: 'Photo Manipulation & Retouching',
      subCategory: 'Creative Manipulation',
      title: 'Sands of Time — Watch Key Visual',
      client: 'Solis Horology',
      year: '2025',
      tools: 'Adobe Photoshop, Camera Raw',
      deliverables: 'Print Campaign Key Visual, Digital Banners',
      image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1000&q=85',
      description: 'Imaginative commercial manipulation fusing macro timepiece photography with sculpted golden sand waves and dramatic chiaroscuro.'
    },
    {
      id: 20,
      num: '20',
      category: 'manipulation',
      categoryLabel: 'Photo Manipulation & Retouching',
      subCategory: 'Advanced Retouching',
      title: 'Lumiere — High-End Beauty Retouching',
      client: 'Lumiere Cosmetics MENA',
      year: '2025',
      tools: 'Photoshop (Frequency Separation, Dodge & Burn)',
      deliverables: '12 Billboard-Ready Retouched Beauty Portraits',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1000&q=85',
      description: 'Micro-level skin texture preservation, precision color harmony, and luminous highlight sculpting for a luxury cosmetics launch.'
    }
  ],

  testimonials: [
    {
      quote: 'Abdallah transformed our entire automotive launch into a cinematic spectacle. Every frame felt like a European luxury campaign, delivered ahead of schedule with extraordinary attention to detail.',
      name: 'Karim El-Masry',
      role: 'Marketing Director, Apex Motors Cairo',
      service: 'Automotive Photography & Film',
      initials: 'KM',
      rating: 5
    },
    {
      quote: 'His eye for lighting, color grading, and storytelling is unmatched. Our fragrance campaign visuals doubled our online conversion rate within the very first week of launch.',
      name: 'Nourhan Mansour',
      role: 'Founder, Aurelia Parfums Egypt',
      service: 'Product Photography & Retouching',
      initials: 'NM',
      rating: 5
    },
    {
      quote: 'From brand identity to social media motion reels, Abdallah brought a rare combination of artistic vision and business clarity. He truly turns ideas into unforgettable visual stories.',
      name: 'Tarek Hassan',
      role: 'CEO, Saffron Hospitality Group',
      service: 'Branding & Visual Identity',
      initials: 'TH',
      rating: 5
    },
    {
      quote: 'Working with Abdallah on our commercial short film was effortless. His direction on set, pacing in Premiere Pro, and final sound design elevated our brand far beyond expectations.',
      name: 'Salma El-Sherif',
      role: 'Creative Producer, Red Sea Expeditions',
      service: 'Videography & Video Editing',
      initials: 'SE',
      rating: 5
    },
    {
      quote: 'The photo manipulation key visuals he created for our sneaker drop stopped traffic on every feed. Pixel-accurate lighting and jaw-dropping creativity.',
      name: 'Youssef Abdelrahman',
      role: 'Brand Manager, Stride Urbanwear',
      service: 'Photo Manipulation & Design',
      initials: 'YA',
      rating: 5
    },
    {
      quote: 'Professional, punctual, and deeply passionate about his craft. Abdallah captured the soul of our gala event and delivered magazine-grade images the very same night.',
      name: 'Dina Farouk',
      role: 'Events Lead, Grand Nile Pavilion',
      service: 'Event Photography',
      initials: 'DF',
      rating: 5
    }
  ]
};
