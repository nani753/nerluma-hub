/*
  # Seed demo data for NerlumaHub

  1. Demo Products
    - 5 sample products across different categories
    - Complete specifications and affiliate links

  2. Demo Articles
    - 10 preloaded blog articles with full content
    - SEO metadata and categorization

  3. Demo Events
    - Sample events with registration links

  4. RSS Sources
    - 30 industry RSS sources across sound, lighting, and events

  5. Demo News Items
    - Sample news items to populate the news feed
*/

-- Insert demo products
INSERT INTO products (title, slug, category, brand, price, currency, specifications, images, affiliate_links, short_description, long_description, tags, featured, rating, review_count) VALUES
(
  'Q-Stage EVOLVE S12',
  'q-stage-evolve-s12',
  'sound-systems',
  'QSC',
  1299.00,
  'USD',
  '{"power": "200W", "type": "Column PA", "connectivity": ["Bluetooth", "XLR", "1/4 inch"], "weight": "28 lbs", "dimensions": "39.5 x 6.8 x 10.2 inches", "frequency_response": "68 Hz - 20 kHz", "max_spl": "125 dB"}'::jsonb,
  ARRAY['https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=300'],
  '{"amazon": "https://amazon.com/qsc-evolve", "manufacturer": "https://qsc.com/evolve-s12"}'::jsonb,
  'Column PA system with 200W power and Bluetooth connectivity, perfect for small gigs.',
  'The Q-Stage EVOLVE S12 represents a breakthrough in portable PA technology. This innovative column PA system delivers exceptional sound quality with its advanced driver array and integrated 200W amplifier. Perfect for small venues, presentations, and intimate performances, the EVOLVE S12 combines portability with professional-grade audio performance. Features include wireless Bluetooth connectivity, multiple input options, and an intuitive control interface. The sleek column design ensures even sound distribution while minimizing visual impact.',
  ARRAY['live', 'portable', 'bluetooth', 'column-pa'],
  true,
  4.5,
  23
),
(
  'JBL Pro XLR-12A',
  'jbl-pro-xlr-12a',
  'sound-systems',
  'JBL Professional',
  899.00,
  'USD',
  '{"power": "1000W Peak", "driver": "12 inch 2-way", "type": "Active Loudspeaker", "weight": "35 lbs", "dimensions": "15.6 x 13.7 x 24.8 inches", "frequency_response": "50 Hz - 20 kHz", "max_spl": "129 dB"}'::jsonb,
  ARRAY['https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500'],
  '{"amazon": "https://amazon.com/jbl-xlr-12a", "manufacturer": "https://jblpro.com/xlr-12a"}'::jsonb,
  '12" 2-way active loudspeaker with 1000W peak power for professional applications.',
  'The JBL Pro XLR-12A delivers professional-grade sound reinforcement in a versatile, portable package. Featuring a 12-inch low-frequency driver and precision high-frequency compression driver, this active loudspeaker provides exceptional clarity and power for live sound applications. The integrated amplifier delivers 1000W peak power, ensuring your audio cuts through even the most demanding environments.',
  ARRAY['live', 'professional', 'active', '2-way'],
  true,
  4.7,
  41
),
(
  'Robe BeamMaster 300',
  'robe-beammaster-300',
  'lighting-systems',
  'Robe Lighting',
  2499.00,
  'USD',
  '{"lamp": "300W", "type": "Moving Head", "zoom": "3-35 degrees", "pan": "540 degrees", "tilt": "270 degrees", "colors": "14 + open", "gobos": "17 + open", "ip_rating": "IP20"}'::jsonb,
  ARRAY['https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=500'],
  '{"manufacturer": "https://robe.cz/beammaster-300"}'::jsonb,
  'Moving head with 300W lamp and zoom range 3–35°, IP20 rated.',
  'The Robe BeamMaster 300 sets new standards in moving head technology. This professional lighting fixture features a powerful 300W lamp with exceptional zoom range from 3 to 35 degrees, making it perfect for both tight beam effects and wide wash applications. Advanced DMX control provides precise positioning and smooth movement.',
  ARRAY['moving-head', 'professional', 'zoom', 'dmx'],
  true,
  4.8,
  15
),
(
  'Elation PixelAura 18',
  'elation-pixelaura-18',
  'lighting-systems',
  'Elation Professional',
  1799.00,
  'USD',
  '{"type": "LED Wash", "leds": "18 x 15W RGBW", "beam_angle": "25 degrees", "pixel_mapping": true, "ip_rating": "IP20/IP65 option", "power": "270W", "dimensions": "11.8 x 11.8 x 15.4 inches"}'::jsonb,
  ARRAY['https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=500'],
  '{"manufacturer": "https://elationlighting.com/pixelaura-18"}'::jsonb,
  'LED wash light with pixel mapping and weather-resistant IP65 option.',
  'The Elation PixelAura 18 combines the power of LED wash lighting with advanced pixel mapping capabilities. Featuring 18 high-output RGBW LEDs, this fixture delivers exceptional color mixing and individual pixel control for stunning visual effects.',
  ARRAY['led', 'wash', 'pixel-mapping', 'weather-resistant'],
  false,
  4.6,
  28
),
(
  'Mackie MixStation 8',
  'mackie-mixstation-8',
  'event-gear',
  'Mackie',
  599.00,
  'USD',
  '{"channels": "8", "type": "Digital Mixer", "usb": "Recording/Playback", "effects": "Built-in reverb/delay", "phantom_power": true, "bluetooth": true, "dimensions": "12.6 x 10.2 x 3.9 inches"}'::jsonb,
  ARRAY['https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=500'],
  '{"amazon": "https://amazon.com/mackie-mixstation-8", "manufacturer": "https://mackie.com/mixstation-8"}'::jsonb,
  '8-channel mixer designed for live streaming and small events.',
  'The Mackie MixStation 8 is the perfect solution for content creators and small event organizers. This 8-channel digital mixer features USB recording/playback, built-in effects, and wireless Bluetooth connectivity.',
  ARRAY['mixer', 'streaming', 'small-events', 'usb'],
  false,
  4.4,
  35
);

-- Insert demo articles (10 preloaded blog posts)
INSERT INTO articles (title, slug, excerpt, content, hero_image, category, tags, author, featured, seo_title, seo_description) VALUES
(
  'Trends in Professional Sound Systems for 2025',
  'trends-professional-sound-systems-2025',
  'The year 2025 is proving to be transformative for sound systems. Manufacturers are moving toward AI-assisted mixing, immersive 3D sound, and wireless freedom.',
  'The year 2025 is proving to be transformative for sound systems. Manufacturers are moving toward AI-assisted mixing, immersive 3D sound, and wireless freedom. Professional venues now integrate "smart speakers" with onboard DSP that can auto-tune themselves to the room. Line-array systems are becoming lighter, modular, and more power-efficient, reducing setup times for live engineers. In addition, spatial audio — once a niche in film — is now standard in concerts and corporate events, creating 360° soundscapes. For event planners, investing in gear that supports Dante or AV-over-IP is essential, as networked audio has replaced legacy cabling in many venues. Future-proofing means choosing scalable systems that support software updates, AI processing, and remote monitoring.',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['sound-systems', 'trends', '2025', 'ai', 'spatial-audio'],
  'NerlumaHub Editorial Team',
  true,
  'Professional Sound System Trends 2025 - Latest Audio Technology',
  'Discover the latest trends in professional sound systems for 2025, including AI-assisted mixing, 3D spatial audio, and wireless freedom.'
),
(
  'How Smart Lighting is Transforming Live Events',
  'smart-lighting-transforming-live-events',
  'Lighting is no longer just a stage accent — it is the centerpiece of live event storytelling. With DMX automation and AI-powered control consoles, designers can now choreograph lights in real-time.',
  'Lighting is no longer just a stage accent — it is the centerpiece of live event storytelling. With DMX automation and AI-powered control consoles, designers can now choreograph lights in real-time with music and live inputs. LEDs dominate the market, consuming less energy while delivering higher brightness and color accuracy. Wireless DMX has freed event spaces from cabling nightmares. Meanwhile, augmented reality previews allow planners to design shows virtually before installation. For smaller venues, budget-friendly smart fixtures give access to professional-grade effects once reserved for concerts. The future lies in adaptive lighting — fixtures that "read the room" and adjust automatically to crowd energy, mood, and theme.',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['lighting', 'smart-lighting', 'dmx', 'led', 'live-events'],
  'NerlumaHub Editorial Team',
  true,
  'Smart Lighting Technology for Live Events - DMX and LED Systems',
  'Learn how smart lighting technology is revolutionizing live events with DMX automation, LED systems, and AI-powered control consoles.'
),
(
  'Best Compact Speakers for DJs and Small Gigs',
  'best-compact-speakers-djs-small-gigs',
  'Not every gig needs a massive PA. DJs and small event organizers are increasingly turning to compact active speakers that balance portability and sound quality.',
  'Not every gig needs a massive PA. DJs and small event organizers are increasingly turning to compact active speakers that balance portability and sound quality. Models like the JBL EON One and Bose S1 Pro+ offer battery-powered mobility, Bluetooth connectivity, and surprisingly strong bass response. When choosing compact speakers, prioritize weight, SPL (sound pressure level), and input options. Many units now include built-in mixers and streaming capability, perfect for quick setups. For weddings, corporate events, and cafes, compact speakers provide excellent coverage without the hassle of heavy rigs. Always check whether the system is expandable — some compact models allow linking multiple units for larger coverage.',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['speakers', 'portable', 'dj', 'compact', 'active-speakers'],
  'NerlumaHub Editorial Team',
  false,
  'Best Compact Speakers for DJs 2025 - Portable PA Systems',
  'Find the best compact speakers for DJs and small gigs. Compare portable PA systems with Bluetooth, battery power, and professional features.'
),
(
  'Guide to Choosing the Right Stage Lights',
  'guide-choosing-right-stage-lights',
  'Stage lighting can make or break the atmosphere of an event. The three most common fixture types — PAR cans, moving heads, and washes — each serve unique purposes.',
  'Stage lighting can make or break the atmosphere of an event. The three most common fixture types — PAR cans, moving heads, and washes — each serve unique purposes. PAR lights are versatile and budget-friendly, great for uplighting and static washes. Moving heads, with their motorized tilt and pan, create dynamic effects, spotlights, and aerial beams. Wash lights cover wide areas with soft, diffused light. For larger events, strobes and lasers add drama, but require safety compliance. When buying, check brightness (lumens), beam angle, IP rating (for outdoor use), and DMX compatibility. Pair fixtures with a reliable control console or software like MA Lighting or Onyx.',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['stage-lighting', 'par-cans', 'moving-heads', 'wash-lights', 'dmx'],
  'NerlumaHub Editorial Team',
  false,
  'Stage Lighting Guide - PAR Cans, Moving Heads & Wash Lights',
  'Complete guide to choosing stage lights including PAR cans, moving heads, and wash lights. Learn about DMX, lumens, and control consoles.'
),
(
  'Innovations in Wireless Audio Technology',
  'innovations-wireless-audio-technology',
  'Wireless audio has moved beyond convenience into professional-grade reliability. With Bluetooth 5.3 and Wi-Fi 6E, latency has dropped to imperceptible levels.',
  'Wireless audio has moved beyond convenience into professional-grade reliability. With Bluetooth 5.3 and Wi-Fi 6E, latency has dropped to imperceptible levels, enabling real-time monitoring and performance. Event professionals are adopting wireless IEMs (in-ear monitors) with customizable EQ, ensuring performers hear exactly what they need. RF spectrum efficiency is critical: as governments reallocate frequency bands, modern wireless gear automatically scans and adapts to interference. Dante-over-Wi-Fi is emerging, promising scalable wireless audio networking for live venues. The next frontier is fully software-defined wireless systems, which dynamically adapt protocols and codecs to conditions, ensuring flawless transmission even in crowded RF environments.',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['wireless-audio', 'bluetooth', 'rf-spectrum', 'dante', 'iem'],
  'NerlumaHub Editorial Team',
  false,
  'Wireless Audio Technology Innovations - Bluetooth 5.3 and RF Systems',
  'Explore the latest innovations in wireless audio technology including Bluetooth 5.3, RF spectrum efficiency, and Dante-over-Wi-Fi systems.'
),
(
  'Cost-Effective Lighting Ideas for Corporate Events',
  'cost-effective-lighting-corporate-events',
  'Corporate events demand professionalism without blowing the budget. Uplighting remains the most cost-effective way to transform a venue.',
  'Corporate events demand professionalism without blowing the budget. Uplighting remains the most cost-effective way to transform a venue; simple LED uplights can add color and branding. GOBO projectors are another budget-friendly tool, allowing logos or themes to be projected on walls and stages. Wireless battery-powered fixtures cut labor and rental costs by eliminating cables. For small to mid-size events, all-in-one lighting bars (with integrated DMX control) provide multiple effects at a fraction of the cost of separate fixtures. Always consider reusability: investing in versatile RGBW fixtures ensures you can adapt them to future events with minimal extra spend.',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['corporate-events', 'budget-lighting', 'uplighting', 'gobo', 'led'],
  'NerlumaHub Editorial Team',
  false,
  'Budget Lighting Ideas for Corporate Events - Cost-Effective Solutions',
  'Discover cost-effective lighting solutions for corporate events including uplighting, GOBO projectors, and wireless LED fixtures.'
),
(
  'Building the Perfect Sound System Setup for Weddings',
  'perfect-sound-system-setup-weddings',
  'Weddings are unique because they require sound coverage for multiple environments: the ceremony, cocktail hour, and reception.',
  'Weddings are unique because they require sound coverage for multiple environments: the ceremony, cocktail hour, and reception. For ceremonies, discreet column-array speakers provide even coverage without being visually intrusive. Cocktail hours benefit from smaller satellite speakers with background music capability. Receptions demand powerful full-range speakers with subwoofers for the dance floor. Wireless microphones are a must for vows and speeches — always keep a backup handheld ready. DJs and planners should test the sound levels in advance to avoid noise complaints. Ultimately, a wedding sound setup balances clarity, portability, and aesthetics — ensuring the focus remains on the couple.',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['weddings', 'sound-system', 'wireless-microphones', 'ceremony-audio', 'reception'],
  'NerlumaHub Editorial Team',
  false,
  'Wedding Sound System Setup Guide - Ceremony to Reception Audio',
  'Complete guide to wedding sound systems covering ceremony, cocktail hour, and reception audio needs with equipment recommendations.'
),
(
  'Future of Laser Shows in Live Concerts',
  'future-laser-shows-live-concerts',
  'Lasers are evolving into high-resolution storytelling tools for concerts. Beyond traditional beam shows, lasers can now project detailed animations and synchronized 3D effects.',
  'Lasers are evolving into high-resolution storytelling tools for concerts. Beyond traditional beam shows, lasers can now project detailed animations and synchronized 3D effects. Advances in diode technology make systems more compact, powerful, and energy-efficient. Software like Pangolin allows seamless synchronization with music tracks and lighting rigs. Safety remains paramount: certified operators must ensure compliance with international standards (ANSI, IEC). For festivals, lasers provide massive impact with minimal rigging compared to LED walls. The future is hybrid shows: lasers layered with video projection, AR, and drones, creating immersive experiences that push live entertainment into a new era.',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['laser-shows', 'concerts', 'diode-technology', 'pangolin', 'safety'],
  'NerlumaHub Editorial Team',
  false,
  'Future of Laser Shows in Concerts - Technology and Safety Guide',
  'Explore the future of laser shows in live concerts including diode technology, 3D effects, and safety compliance standards.'
),
(
  'Tips for Maintaining Audio Equipment for Longevity',
  'maintaining-audio-equipment-longevity',
  'Professional audio equipment is a major investment — proper care extends its lifespan. Always store gear in dry, temperature-controlled environments.',
  'Professional audio equipment is a major investment — proper care extends its lifespan. Always store gear in dry, temperature-controlled environments; humidity is the enemy of electronics. Clean connectors and contacts with isopropyl alcohol to prevent signal loss. Keep speakers dust-free and cover them when not in use. For mixers and controllers, avoid food/drink near setups and use fader cleaners sparingly. Coiling cables properly prevents internal wire damage. Transport gear in padded flight cases to avoid knocks and vibrations. Schedule routine maintenance checks every 6–12 months. A small investment in care prevents costly repairs and downtime at critical events.',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['equipment-maintenance', 'audio-care', 'storage', 'cables', 'flight-cases'],
  'NerlumaHub Editorial Team',
  false,
  'Audio Equipment Maintenance Guide - Extend Your Gear Lifespan',
  'Learn how to maintain professional audio equipment for longevity including storage, cleaning, and transport best practices.'
),
(
  'How to Plan a Sound & Lighting Setup for Outdoor Festivals',
  'sound-lighting-setup-outdoor-festivals',
  'Outdoor festivals present unique challenges: weather, scale, and power distribution. Start with a detailed site survey to map audience areas and stage positions.',
  'Outdoor festivals present unique challenges: weather, scale, and power distribution. Start with a detailed site survey to map audience areas and stage positions. Line-array speakers are essential for covering large crowds; supplement with delay towers for distant zones. Lighting should prioritize IP65-rated fixtures to withstand rain and dust. Power planning is critical — always overspec generators and ensure redundancy. Factor in wind for rigging structures and trusses. Coordinate with local authorities on noise limits and safety guidelines. Finally, rehearse at night to balance audio-visual impact. A successful outdoor festival setup merges technical planning with creative execution.',
  'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
  'guides',
  ARRAY['outdoor-festivals', 'line-arrays', 'weather-protection', 'power-planning', 'ip65'],
  'NerlumaHub Editorial Team',
  false,
  'Outdoor Festival Sound & Lighting Setup Guide - Weather-Proof Solutions',
  'Complete guide to planning sound and lighting for outdoor festivals including weather protection, power distribution, and safety.'
);

-- Insert demo event
INSERT INTO events (title, slug, description, start_date, end_date, location, registration_url, tags, featured) VALUES
(
  'Nerluma Stage Expo 2026',
  'nerluma-stage-expo-2026',
  'Premier showcase of sound, lighting, and event technology with live demonstrations, networking opportunities, and hands-on workshops. Join industry professionals for three days of cutting-edge product launches, educational sessions, and business connections.',
  '2026-01-20 09:00:00+00',
  '2026-01-22 18:00:00+00',
  'Hyderabad Convention Center',
  'https://example.com/register-nerluma-expo-2026',
  ARRAY['exhibition', 'networking', 'demo', 'conference'],
  true
);

-- Insert RSS sources (30 industry sources)
INSERT INTO rss_sources (name, url, category, logo_url, active) VALUES
-- Sound & Pro Audio (10)
('QSC', 'https://www.qsc.com/news-and-events/news/feed/', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('JBL Professional', 'https://jblpro.com/en/news-feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Yamaha Pro Audio', 'https://usa.yamaha.com/news_events/news/rss.xml', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Shure', 'https://www.shure.com/feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Electro-Voice', 'https://www.electrovoice.com/news/feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Mackie', 'https://mackie.com/news/feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Sennheiser Pro', 'https://www.sennheiser.com/rss/news-en', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Bose Professional', 'https://pro.bose.com/en_us/news/feed.xml', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Behringer', 'https://www.behringer.com/news/feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('RCF', 'https://www.rcf.it/en/news/feed', 'sound', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100', true),

-- Lighting & Stage (10)
('Robe Lighting', 'https://www.robe.cz/rss/news.xml', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Martin Professional', 'https://martin.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Chauvet Professional', 'https://www.chauvetprofessional.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Elation Professional', 'https://www.elationlighting.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Claypaky', 'https://www.claypaky.it/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('ADJ', 'https://www.adj.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('ETC', 'https://www.etcconnect.com/News/RSS-News-Feed.xml', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Signify Pro', 'https://www.signify.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('High End Systems', 'https://www.highend.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('PRG', 'https://prg.com/news/feed', 'lighting', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100', true),

-- Events / Expos / Trade Shows (10)
('NAMM Show', 'https://www.namm.org/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Prolight + Sound', 'https://www.prolight-sound.com/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('InfoComm', 'https://www.infocomm.org/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('ISE', 'https://www.iseurope.org/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Musikmesse', 'https://www.musikmesse.com/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('PLASA', 'https://www.plasa.org/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('AES', 'https://www.aes.org/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Sound & Light India', 'https://www.soundandlightindia.com/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('EventTech Live', 'https://www.eventtechlive.com/news/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true),
('Event Industry News', 'https://www.eventindustrynews.com/feed', 'events', 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100', true);

-- Insert demo news items
INSERT INTO news_items (title, excerpt, url, source, source_logo, published_date, featured, guid, tags) VALUES
(
  'QSC Unveils Revolutionary K.2 Series Active Loudspeakers',
  'The new K.2 series features enhanced DSP processing and improved driver technology for exceptional sound quality in live sound applications.',
  'https://example.com/news/qsc-k2-series',
  'QSC',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-20 10:30:00+00',
  true,
  'qsc-k2-series-2025-01-20',
  ARRAY['qsc', 'active-speakers', 'k-series', 'dsp']
),
(
  'Martin Professional Launches New Era of Moving Head Technology',
  'MAC Encore Performance brings professional-grade features to mid-range market with innovative LED technology and wireless DMX capabilities.',
  'https://example.com/news/martin-mac-encore',
  'Martin Professional',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-20 08:15:00+00',
  true,
  'martin-mac-encore-2025-01-20',
  ARRAY['martin', 'moving-head', 'led', 'wireless-dmx']
),
(
  'NAMM 2025: Top Innovations in Professional Audio',
  'Highlights from this year''s NAMM Show including breakthrough audio technologies, wireless systems, and sustainable manufacturing practices.',
  'https://example.com/news/namm-2025-highlights',
  'NAMM Show',
  'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-19 16:45:00+00',
  false,
  'namm-2025-highlights',
  ARRAY['namm', 'innovations', 'wireless', 'sustainability']
),
(
  'Wireless Audio Technology Reaches New Milestone',
  'Latest developments in RF spectrum efficiency enable more channels with better quality for professional wireless microphone systems.',
  'https://example.com/news/wireless-audio-milestone',
  'Audio Engineering Society',
  'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-19 14:20:00+00',
  false,
  'wireless-audio-milestone-2025',
  ARRAY['wireless', 'rf-spectrum', 'microphones', 'aes']
),
(
  'LED Lighting Efficiency Breaks 200 Lumens Per Watt Barrier',
  'New generation of LED fixtures delivers unprecedented efficiency while maintaining color accuracy crucial for professional stage applications.',
  'https://example.com/news/led-efficiency-breakthrough',
  'Lighting Technology News',
  'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-19 11:30:00+00',
  false,
  'led-efficiency-breakthrough-2025',
  ARRAY['led', 'efficiency', 'lumens', 'stage-lighting']
),
(
  'AI-Powered Mixing Consoles Transform Live Sound',
  'Machine learning algorithms now assist sound engineers with automatic gain staging and frequency response optimization in real-time.',
  'https://example.com/news/ai-mixing-consoles',
  'Pro Sound News',
  'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100',
  '2025-01-18 15:00:00+00',
  false,
  'ai-mixing-consoles-2025',
  ARRAY['ai', 'mixing-consoles', 'machine-learning', 'live-sound']
);