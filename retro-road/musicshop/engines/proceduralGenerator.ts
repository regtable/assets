import { BinCategory } from "./types";

export const GENRE_VOCABULARIES: Record<
  string,
  { prefixes: string[]; nouns: string[]; suffixes: string[] }
> = {
  // --- ERA BINS (Rich, distinct, era-accurate culture and technology) ---
  era_1800s: {
    prefixes: [
      "Viennese", "Danubian", "Tuscan", "Florentine",
      "Austrian", "Bohemian", "Prussian", "Bavarian",
      "Saxon", "Hungarian", "Burgundian", "Regency",
      "Biedermeier", "Rococo", "Victorian", "Gilded",
      "Gilded", "Alabaster", "Garnet", "Amethyst",
      "Mahogany", "Ebony", "Filigreed", "Brocaded",
      "Damask", "Lustrous", "Burnished", "Opaline",
      "Sable", "Auburn", "Russet", "Cerulean",
      "Verdant", "Imperial", "Aristocratic", "Sepia",
      "Antique", "Porcelain", "Sapphire", "Sentimental"
    ],
    nouns: [
      "Virtuosi", "Maestros", "Composers", "Conductors",
      "Violinists", "Cellists", "Violists", "Pianists",
      "Harpists", "Organists", "Flutists", "Oboists",
      "Clarinetists", "Bassoonists", "Hornists", "Trumpeters",
      "Trombonists", "Cornetists", "Timpanists", "Lutenists",
      "Sopranos", "Contraltos", "Tenors", "Baritones",
      "Basses", "Cantors", "Balladeers", "Songsters",
      "Melodists", "Librettists", "Reciters", "Impresarios",
      "Songwriters", "Pianofortists", "Harmonists", "Cantatrices",
      "Accompanists", "Recitalists", "Vocalists", "Soloists"
    ],
    suffixes: [
      "Philharmonic Society", "Chamber Ensemble",
      "Royal Orchestra", "Court Quartet",
      "String Consort", "Choral Fellowship",
      "Musical Academy", "Concert Association",
      "Opera Company", "Instrumental Guild",
      "Symphonic Circle", "Festival Troupe"
    ]
  },
  era_1900s: {
    prefixes: [
      "Gilded", "Amber", "Sepia", "Lacquered",
      "Satin", "Burgundy", "Ashen", "Blueglass",
      "Cedar", "Copperplate", "Crescent", "Dappled",
      "Duskbound", "Elmwood", "Fallow", "Flint",
      "Fogbound", "Gossamer", "Hearthside", "Honeyed",
      "Ironclad", "Juniper", "Lamplit", "Lattice",
      "Marquetry", "Mossbank", "Nickel-plated", "Oaklined",
      "Opaline", "Overland", "Pearlescent", "Porcelain",
      "Rainwashed", "Rivermist", "Roseate", "Sable",
      "Saffron", "Umber", "Wicker", "Windward"
    ],
    nouns: [
      "Vaudevillians", "Pianists", "Banjoists", "Mandolinists",
      "Cornetists", "Fiddlers", "Serenaders", "Melodists",
      "Syncopators", "Songsmiths", "Balladeers", "Reedmen",
      "Stringsmen", "Accordionists", "Patterers", "Comedians",
      "Impersonators", "Instrumentalists", "Vocalists", "Cakewalkers",
      "Ragtimers", "Trombonists", "Clarinetists", "Cellists",
      "Violinists", "Contraltos", "Sopranos", "Tenors",
      "Baritones", "Reciters", "Whistlers", "Melodeonists",
      "Dramatists", "Monologists", "Harpists", "Organists",
      "Flutists", "Oboists", "Bassoonists", "Xylophonists"
    ],
    suffixes: [
      "Orchestra", "Dance Band", "Concert Ensemble",
      "Musical Society", "Variety Company", "Theatre Troupe",
      "Music-Hall Revue", "Vaudeville Cast", "Salon Circle",
      "Operatic Guild", "Instrumental League", "Stage Fellowship"
    ]
  },
  era_1910s: {
    prefixes: [
      "Genteel", "Ivory", "Sepia", "Brassbound",
      "Garnet", "Clover", "Porcelain", "Walnut",
      "Gossamer", "Wainscoted", "Carmine", "Pewter",
      "Rainlit", "Cobblestone", "Hushed", "Gilded",
      "Linen", "Pinewood", "Dappled", "Ambergris",
      "Hearthlit", "Brocaded", "Cinder", "Marigold",
      "Riveted", "Moonwashed", "Sundrenched", "Frosted",
      "Coppersmith", "Woolen", "Flaxen", "Rosewood",
      "Tarnished", "Bracken", "Lakeside", "Chalkwhite",
      "Burlap", "Thistledown", "Lamplighter", "Weathered"
    ],
    nouns: [
      "Pianists", "Banjoists", "Mandolinists", "Cornetists",
      "Clarinetists", "Trombonists", "Fiddlers", "Cellists",
      "Harpists", "Organists", "Whistlers", "Songwriters",
      "Balladeers", "Vaudevillians", "Ragtime Players", "Serenaders",
      "Monologists", "Impersonators", "Sopranos", "Contraltos",
      "Tenors", "Baritones", "Melodeonists", "Accordionists",
      "Xylophonists", "Percussionists", "Choristers", "Reciters",
      "Comedians", "Dramatists", "Songsters", "Reedmen",
      "Flautists", "Oboists", "Bassoonists", "Violinists",
      "Vocalists", "Novelty Artists", "Cakewalkers", "Syncopators"
    ],
    suffixes: [
      "Dance Band", "Concert Orchestra", "Salon Ensemble",
      "Vaudeville Company", "Theatre Revue", "Ragtime Society",
      "Parlour Orchestra", "Musical Troupe", "Opera Company",
      "Instrumental Circle", "Grand Revue", "Novelty Quartet"
    ]
  },
  era_1920s: {
    prefixes: [
      "Harlem Renaissance", "Lenox Avenue", "Cotton Club", "Savoy Ballroom",
      "Chicago", "Kansas City", "Greenwich Village", "Midtown",
      "Uptown", "Speakeasy", "Moonshine", "Gotham",
      "Art Deco", "Streamline", "Gilded", "Platinum",
      "Champagne", "Velvet", "Ivory", "Copper",
      "Starlit", "Rooftop", "Midnight", "Whispering",
      "Smoky", "Electric", "Roaring", "Modernist",
      "Silver Screen", "After Hours", "Neon", "Palm Court",
      "Marquee", "Black Tie", "Checkered", "Pearl",
      "Crystal", "Sunburst", "Manhattan", "Park Avenue"
    ],
    nouns: [
      "Trumpeters", "Trombonists", "Clarinetists", "Saxophonists",
      "Cornetists", "Pianists", "Drummers", "Banjoists",
      "Guitarists", "Bassists", "Violinists", "Crooners",
      "Scat Singers", "Strutters", "Charlestoners", "Hotshots",
      "Improvisers", "Riffers", "Soloists", "Showmen",
      "Songsters", "Bluesmen", "Blueswomen", "Shouters",
      "Howlers", "Jivers", "Tapsters", "Patterers",
      "Balladeers", "Tenors", "Baritones", "Contraltos",
      "Sopranos", "Whistlers", "Songwriters", "Fiddlers",
      "Mandolinists", "Tubists", "Vibraphonists", "Washboarders"
    ],
    suffixes: [
      "Five", "Six", "Seven", "Jazz Band",
      "Dance Band", "Orchestra", "Jazz Orchestra", "Musical Society",
      "Recording Company", "Cabaret Revue", "Concert Ensemble", "Theatre Company"
    ]
  },
  era_1930s: {
    prefixes: [
      "Cottonfield", "Savannah", "Storyville", "Bayou-Born",
      "Savoy", "Palomar", "Ritz", "Wilshire",
      "Midtown", "Park Avenue", "Radio City", "Metropolitan",
      "Gold Coast", "Crystal Ballroom", "Civic Hall", "Grand Hotel",
      "Bandstand", "Broadcast", "Brassline", "Continental",
      "Grandstand", "Blue Room", "Dancehall", "Bandleader",
      "Satinwood", "Orchestra Pit", "Sunday Matinee", "Riverside",
      "Cotillion", "Stardust", "Broadway", "Moonrise",
      "Silver Screen", "Palm Court", "Starlit", "Midnight",
      "Velvet", "Ivory", "Platinum", "Champagne"
    ],
    nouns: [
      "Swingmakers", "Reed Section", "Rhythm Assembly", "Brass Company",
      "Dance Orchestra", "Stompers", "Bandleaders", "Four-to-the-Bar",
      "Saxophone Society", "Swing Quartet", "Horn Collective", "Ballroom Five",
      "Rhythm Section", "Trombone Club", "The Arrangers", "Bandstand Players",
      "Big Band Society", "Foxtrotters", "Dancefloor Artists", "Jazz Artisans",
      "Swing Architects", "Brass Ensemble", "Rhythm Players", "Reed Quartet",
      "Orchestra Men", "Harmony Section", "Ballroom Orchestra", "Hot Dance Players",
      "Saxophone Assembly", "Swing Musicians", "Trumpeters", "Trombonists",
      "Saxophonists", "Clarinetists", "Pianists", "Arrangers",
      "Crooners", "Song Stylists", "Bandmasters", "Showmen"
    ],
    suffixes: [
      "Orchestra", "Dance Band", "Ensemble", "Society",
      "Band", "Quartet", "Players", "Revue",
      "Big Band", "Rhythm Company", "Ballroom Orchestra", "Musical Assembly",
      "Swing Orchestra", "Broadcast Orchestra", "Grand Orchestra", "Civic Orchestra"
    ]
  },
  era_1940s: {
    prefixes: [
      "Aragon Ballroom", "Rainbow Room", "Coconut Grove", "Roseland Ballroom",
      "Manhattan", "Chicagoan", "Broadway", "Hollywood", "Savoy",
      "Kansas City", "Detroit", "Pittsburgh", "New Orleans",
      "Los Angeles", "San Francisco", "Crescent City", "West Coast",
      "East Coast", "Riverside", "Uptown", "Downtown",
      "Victory", "Homefront", "Ration Book", "War Bond",
      "Assembly Line", "Factory Shift", "Riviera", "Canteen",
      "Grand Central", "Ballroom", "Blue Note", "Velvet",
      "Satin", "Polished Brass", "Moonlit", "Starlit",
      "Rainwashed", "After Hours", "Midnight", "Heartland"
    ],
    nouns: [
      "Trumpeters", "Trombonists", "Clarinetists", "Saxophonists",
      "Cornetists", "Pianists", "Drummers", "Guitarists",
      "Bassists", "Violinists", "Cellists", "Vibraphonists",
      "Accordionists", "Harmonicists", "Fiddlers", "Crooners",
      "Scat Singers", "Songsters", "Bluesmen", "Blueswomen",
      "Shouters", "Howlers", "Improvisers", "Arrangers",
      "Composers", "Lyricists", "Conductors", "Soloists",
      "Tenors", "Baritones", "Contraltos", "Sopranos",
      "Balladeers", "Whistlers", "Songwriters", "Entertainers",
      "Torch Singers", "Yodelers", "Reedmen", "Hornblowers"
    ],
    suffixes: [
      "Five", "Six", "Seven", "Swing Orchestra",
      "Dance Band", "Jazz Orchestra", "Big Band", "Rhythm Quartet",
      "Vocal Trio", "Concert Orchestra", "Musical Society", "Service Revue"
    ]
  },
  era_1950s: {
    prefixes: [
      "Rockabilly", "Doo-Wop", "Jukebox", "Sock-Hop", "Bobby-Soxer",
      "Broadway", "Tin Pan Alley", "Brill Building", "Motown",
      "Memphis", "Nashville", "New Orleans", "Chicago",
      "Detroit", "Philadelphia", "Cleveland", "Atlantic City",
      "South Pacific", "Route 66", "Highway", "Drive-In",
      "Sock Hop", "Jukebox", "Record Hop", "Peppermint",
      "Hot Rod", "Southside", "Blue Suede", "Checkerboard",
      "Chrome", "Pastel", "Neon", "Atomic Age",
      "Space Age", "Futurama", "Sunburst", "Polka-Dot",
      "Leather Jacket", "Greaser", "Boulevard", "After School"
    ],
    nouns: [
      "Trumpeters", "Trombonists", "Saxophonists", "Clarinetists",
      "Pianists", "Drummers", "Guitarists", "Bassists",
      "Vibraphonists", "Accordionists", "Crooners", "Twangsters",
      "Choristers", "Shouters", "Songsters", "Bluesmen",
      "Blueswomen", "Tenors", "Baritones", "Contraltos",
      "Sopranos", "Balladeers", "Songwriters", "Composers",
      "Lyricists", "Arrangers", "Improvisers", "Soloists",
      "Whistlers", "Yodelers", "Guitar Pickers", "Piano Pounders",
      "Jive Talkers", "Patterers", "Teen Idols", "Torch Singers",
      "Harmony Singers", "Beboppers", "Scat Singers", "Record Spinners"
    ],
    suffixes: [
      "Five", "Six", "Seven", "Rock and Roll Band",
      "Vocal Ensemble", "Blues Orchestra", "Dance Band", "Jazz Orchestra",
      "Vocal Quartet", "Vocal Trio", "Combo", "Revue"
    ]
  },
  era_1960s: {
    prefixes: [
      "Merseybeat", "British-Invasion", "Motown", "Stax", "Garage",
      "King's Road", "Liverpool", "Manchester", "Birmingham",
      "Detroit", "Memphis", "Nashville", "Chicago",
      "New Orleans", "San Francisco", "Los Angeles", "New York",
      "Motor City", "Bluff City", "Muscle Shoals", "Laurel Canyon",
      "Fillmore", "Golden Gate", "Boutique", "Surfside",
      "Boardwalk", "Flower Power", "Fuzz-Tone", "Paisley",
      "Tie-Dye", "Velvet", "Satin", "Silver Screen",
      "Soho", "Electric", "Underground", "Counterculture",
      "Free Speech", "Civil Rights", "Space Race", "Summer of Love"
    ],
    nouns: [
      "Guitarists", "Bassists", "Drummers", "Organists",
      "Keyboardists", "Saxophonists", "Trumpeters", "Trombonists",
      "Flutists", "Percussionists", "Songwriters", "Lyricists",
      "Composers", "Arrangers", "Improvisers", "Soloists",
      "Vocalists", "Tenors", "Baritones", "Sopranos",
      "Contraltos", "Crooners", "Soul Singers", "Folk Singers",
      "Bluesmen", "Blueswomen", "Shouters", "Harmonizers",
      "Balladeers", "Troubadours", "Beat Poets", "Storytellers",
      "Whistlers", "Yodelers", "Fiddlers", "Mandolinists",
      "Harmonicists", "Vibraphonists", "Beboppers", "Showmen"
    ],
    suffixes: [
      "Five", "Six", "Seven", "Rock Band",
      "Soul Revue", "Folk Ensemble", "Blues Orchestra", "Vocal Quartet",
      "Vocal Trio", "Jazz Combo", "Psychedelic Ensemble", "Dance Orchestra"
    ]
  },
  era_1970s: {
    prefixes: [
      "Progressive-Rock", "Art-Rock", "Glam-Rock", "Arena-Rock", "Southern-Rock",
      "Soft-Rock", "Yacht-Rock", "Pub-Rock", "Krautrock", "Canterbury",
      "Jazz-Fusion", "Jazz-Funk", "Afro-Rock", "Disco", "Philly-Soul",
      "P-Funk", "Funk-Rock", "Latin-Rock", "Salsa", "Reggae",
      "Dub", "Lovers-Rock", "Roots-Reggae", "Punk-Rock", "Proto-Punk",
      "New-Wave", "Power-Pop", "Heartland-Rock", "Outlaw-Country", "Cosmic-Country",
      "Bluegrass-Revival", "Gospel-Soul", "Quiet-Storm", "Samba-Fusion", "Bebop-Revival",
      "Minimalism", "Electronic", "Synth-Pop", "No-Wave", "Disco-Funk"
    ],
    nouns: [
      "Mellotronists", "Moogists", "Clavinetists", "Vocoderists", "Sequencerists",
      "Tubists", "Saxophonists", "Trumpeters", "Trombonists", "Pedal-Steelers",
      "Dobroists", "Banjoists", "Timbaleros", "Steelpanists", "Dubmasters",
      "Turntablists", "Funkateers", "Punkettes", "Roadies", "Showrunners",
      "Songsmiths", "Riffmakers", "Jammasters", "Shredders", "Falsettists",
      "Chantresses", "Scatters", "Conductors", "Multi-instrumentalists", "Sessioneers",
      "Synthesists", "Disco-divas", "Glitterati", "Rastafarians", "Skankers",
      "Riddim-makers", "Zappateers", "Buskers", "Keytarists", "Song-pluggers"
    ],
    suffixes: [
      "Progressive Ensemble", "Jazz Fusion Group", "Glam Rock Band", "Disco Orchestra",
      "Funk Collective", "Reggae Sound System", "Dub Unit", "Punk Quartet",
      "Country Rock Band", "Southern Rock Outfit", "Art Rock Ensemble", "Synth Duo"
    ]
  },
  era_80s: {
    prefixes: [
      "Danceteria", "The Ritz", "The Limelight", "Palladium New York",
      "Mud Club", "Area Club", "Paradise Garage", "Hacienda Manchester",
      "Batcave London", "Whisky a Go Go", "Roxy Los Angeles", "First Avenue Minneapolis",
      "Peppermint Lounge", "CBGB 80s", "Hurrah New York", "Heaven London",
      "Blitz Club Soho", "Club 57", "Uncle Sam's Minneapolis", "Spiegeltent",
      "Pyramid Club", "Numbers Houston", "The Saint New York", "Cat Club West Hollywood",
      "Max's Kansas City 80s", "The Underground Chicago", "Medusa's Chicago", "Wave London",
      "Dingwalls London", "The Venue London", "Camden Palace", "Marquee Club 80s",
      "Tiffanys Manchester", "Rotters Manchester", "The Leadmill Sheffield", "Rock City Nottingham",
      "L'Amour Brooklyn", "CBGB Hardcore", "The Channel Boston", "City Gardens Trenton"
    ],
    nouns: [
      "Synthpop Duo", "New Wave Quartet", "Post-Punk Assembly", "Hair Metal Shredders",
      "Thrash Metal Battalion", "Hardcore Punk Crew", "Goth Rock Order", "Darkwave Unit",
      "Industrial Noise Front", "EBM Machine", "Italo Disco Syndicate", "Hi-NRG Ensemble",
      "Freestyle Vocalists", "Old School Hip-Hop Posse", "Electro-Funk Collective", "No-Wave Visionaries",
      "Sophisti-Pop Society", "Jangle Pop Troupe", "Cowpunk Outlaws", "Roots Rock Revivalists",
      "Heartland Rockers", "Arena Rock Veterans", "Power Pop Hitmakers", "Dance-Punk Alliance",
      "Coldwave Section", "Minimale Electronic Crew", "Acid House Movement", "Second Summer Seekers",
      "Balearic Beat Unit", "Madchester Sound System", "Shoegaze Pioneers", "Dream Pop Ensemble",
      "Alternative Rock Division", "Funk Metal Outfit", "Ska Revival Brigade", "Hard Rock Quintet",
      "Boogaloo Funksters", "Synth-Metal Fusionists", "Cassette Underground", "College Radio Darlings"
    ],
    suffixes: [
      "Collective", "Ensemble", "Society", "Project",
      "Band", "Players", "Division", "Assembly",
      "Dance Company", "Sound Unit", "Studio Group",
      "Electronic Orchestra"
    ]
  },
  era_90s: {
    prefixes: [
      "Seattle Grunge", "Alternative Rock", "Indie Rock", "Post-Grunge", "Britpop",
      "Shoegaze", "Dream Pop", "Noise Rock", "Slacker Rock", "College Rock",
      "Riot Grrrl", "Industrial Rock", "Industrial Metal", "Alternative Metal", "Rap Rock",
      "Funk Metal", "Nu Metal", "Hardcore Punk", "Pop Punk", "Skate Punk",
      "Emo", "Post-Hardcore", "Math Rock", "Slowcore", "Sadcore",
      "Lo-Fi", "Twee Pop", "Jangle Pop", "Cuddlecore", "Madchester",
      "Baggy", "Trip Hop", "Bristol Sound", "Big Beat", "Downtempo",
      "Alternative Dance", "Electronica", "Jungle", "Drum and Bass", "Breakbeat"
    ],
    nouns: [
      "Grunge Vocalists", "Indie Songwriters", "Alt-Rock Guitarists", "Bassists",
      "Drummers", "Lead Singers", "Backing Vocalists", "Riff Writers",
      "Feedback Artists", "Noise Makers", "Fuzz Guitarists", "Distortionists",
      "Melody Makers", "Bedroom Musicians", "Tape Traders", "Lo-Fi Producers",
      "Home Recordists", "Demo Collectors", "College DJs", "Zine Editors",
      "Riot Grrrls", "Punk Poets", "Hardcore Singers", "Mosh-Pit Regulars",
      "Skate-Punk Drummers", "Britpop Crooners", "Shoegaze Guitarists", "Dream Pop Singers",
      "Trip-Hop Producers", "Breakbeat Drummers", "Sampler Artists", "Turntablists",
      "Synth Programmers", "Industrial Percussionists", "Rap-Rock MCs", "Funk Bassists",
      "Power-Trio Players", "Touring Musicians", "Underground Performers", "Songcraft Rebels"
    ],
    suffixes: [
      "Grunge Trio", "Alternative Rock Band", "Indie Rock Collective",
      "Noise Rock Outfit", "Shoegaze Ensemble", "Dream Pop Duo",
      "Britpop Group", "Riot Grrrl Band", "Post-Grunge Quartet",
      "Industrial Rock Project", "Alternative Metal Crew", "Pop Punk Outfit"
    ]
  },
  era_2000s: {
    prefixes: [
      "Sidekick", "Camcorder", "Cassette-Deck", "Warped", "Basement",
      "Backstage", "Blacktop", "Sidewalk", "Amplified", "Bleacher",
      "Boardwalk", "Parking-Lot", "Fishnet", "Rooftop", "Cinderblock",
      "Chrome", "Safety-Pin", "Lowrise", "Checkered", "Velcro",
      "Polaroid", "Disposable", "Oversized", "Underground", "Westside",
      "Eastside", "Sublevel", "Deadbolt", "Subwoofer", "Kickflip",
      "Skatepark", "Bargain-Bin", "Glitterbomb", "Nightshift", "Crashpad",
      "Duct-Tape", "Punkhouse", "Red-Eye", "Pager", "Overpass"
    ],
    nouns: [
      "Dropouts", "Vandals", "Renegades", "Loudmouths", "Troublemakers",
      "Outcasts", "Firebrands", "Wildcards", "Deadbeats", "Daredevils",
      "Schemers", "Hooligans", "Underdogs", "Hellraisers", "Drifters",
      "Nightcrawlers", "Rulebreakers", "Sweethearts", "Mavericks", "Doomsayers",
      "Hotshots", "Lowlifes", "Stargazers", "Underachievers", "Cutthroats",
      "Daytrippers", "Scenesters", "Gloryhounds", "Sidewinders", "Dirtbags",
      "Misbehavers", "Showoffs", "Outliers", "Smartasses", "Heartthrobs",
      "Slackers", "Ringers", "Roughnecks", "Insomniacs", "Joyriders"
    ],
    suffixes: [
      "Project", "Syndicate", "Apparatus", "Sound System",
      "Alliance", "Movement", "Brigade", "Department",
      "Experiment", "Division", "Operation", "Collective"
    ]
  },
  era_2010s: {
    prefixes: [
      "Chillwave", "Future-Bass", "Pastel", "Washed-Out", "Neon",
      "Sub-Bass", "Analog", "Glitch", "Golden-Hour", "Cloud-Rap",
      "Tape-Loop", "Vaporwave", "Dream-Pop", "Low-Poly", "Holographic",
      "Deep-House", "Synthwave", "Sidechain", "Pixel", "Prismatic",
      "Ambient", "Nightcore", "Bassline", "Monochrome", "Soft-Focus",
      "Airbrush", "Hyperpop", "Dawless", "Modular", "Oversaturated",
      "Viral", "Post-Internet", "Chroma", "Bit-Crushed", "Waveform",
      "Cyber-Pop", "Lo-Fi", "Filter-Sweep", "Sub-Zero", "Static-Age"
    ],
    nouns: [
      "Dreamers", "Drifters", "Voyagers", "Nostalgics", "Vagabonds",
      "Wanderers", "Explorers", "Nightwalkers", "Strangers", "Pilgrims",
      "Visionaries", "Nomads", "Ghosts", "Astronauts", "Loners",
      "Collectibles", "Freestylers", "Disciples", "Rebels", "Believers",
      "Wayfarers", "Minimalists", "Seekers", "Outsiders", "Architects",
      "Alchemists", "Futurists", "Curators", "Pioneers", "Paragons",
      "Navigators", "Synthesists", "Acrobats", "Sleepwalkers", "Wave-Riders",
      "Drop-Chasers", "Vapor-Kids", "Modulators", "Transmitters", "Cartographers"
    ],
    suffixes: [
      "Project", "Collective", "Duo", "Sound",
      "Records", "Lab", "Syndicate", "Network",
      "Unit", "Alliance", "Experience", "Assembly"
    ]
  },
  era_2020s: {
    prefixes: [
      "Jersey-Bounce", "Tempo-Surge", "Drift-Phonk", "Acid-Green", "Pitch-Shifted",
      "Max-Clocked", "Bass-Boosted", "Digicore", "Club-Pressure", "Thermal-Vision",
      "Auto-Tuned", "Zero-Latency", "Data-Bending", "Maximum-Drive", "Turbo-Charged",
      "Glitchcore", "Strobe-Laced", "Distortion-Max", "Viral-Core", "Heavy-808",
      "Kick-Saturated", "Laser-Sighted", "Cybernetic", "Hard-Limited", "Night-Drive",
      "Slowed-Reverb", "Rave-Ready", "Sub-Bending", "Vocal-Chopped", "Pixel-Punk",
      "Voltage-Spiked", "Digital-Decay", "Future-Raw", "Neon-Acid", "Overdriven",
      "Frequency-Locked", "Drop-Tuned", "Hyper-Active", "Ultra-Sonic", "Super-Charged"
    ],
    nouns: [
      "Sprites", "Avatars", "Phantoms", "Glitch-Kids", "Monarchs",
      "Vampires", "Goblins", "Cyborgs", "Speedsters", "Anomalies",
      "Ravers", "Replicants", "Mutants", "Cyberpunks", "Gremlins",
      "Shapeshifters", "Saboteurs", "Nightstalkers", "Cryptids", "Demons",
      "Warlocks", "Androids", "Specters", "Marauders", "Disruptors",
      "Scavengers", "Invaders", "Wraiths", "Raiders", "Speed-Demons",
      "Drift-Racers", "Vanguards", "Beatmakers", "Streamers", "Glitch-Makers",
      "Bass-Junkies", "Rave-Runners", "Bass-Heads", "Club-Killers", "Night-Riders"
    ],
    suffixes: [
      "Mob", "Protocol", "Collective", "Syndicate",
      "Order", "Squad", "Network", "Cartel",
      "Unit", "Lab", "Guild", "Brigade"
    ]
  },
  era_future: {
    prefixes: [
      "Quantum-Core", "Cybernetic-Link", "Tachyon-Field", "Holo-Matrix", "Void-Walker",
      "Zero-Point", "Vector-Field", "Bio-Synthetic", "Orbital-Class", "Dyson-Swarm",
      "Sub-Atomic", "Antimatter-Flux", "Warp-Core", "Dark-Energy", "Bio-Mechanical",
      "Neutrino-Beam", "Chronometric", "Plasma-Forge", "Graviton-Pulse", "Cryogenic-Sleep",
      "Hyperdimensional", "Neural-Linked", "Stellar-Engine", "Photonic-Drive", "Magnetar-Flare",
      "Exospheric", "Singularity-Fed", "Interstellar-Arc", "Nanoforged", "Event-Horizon",
      "Femtosecond", "Transhumanist", "Void-Borne", "Quark-Gluon", "Heliospheric",
      "Plasmatic-Wave", "Metamaterial", "Wormhole-Tether", "Post-Biological", "Cosmogenic"
    ],
    nouns: [
      "Constructs", "Cortices", "Grids", "Matrices", "Nodes",
      "Beacons", "Colossi", "Prophets", "Transmissions", "Bastions",
      "Cyborgs", "Synthetics", "Simulacra", "Replicants", "Sentinels",
      "Architects", "Omniscients", "Vanguards", "Conduits", "Phantoms",
      "Titans", "Custodians", "Overseers", "Exarchs", "Engines",
      "Monoliths", "Avatars", "Mimics", "Swarmforms", "Navigators",
      "Descendants", "Intelligences", "Aggregates", "Harbingers", "Gatekeepers",
      "Ascendants", "Automata", "Cyber-Lords", "Chrono-Walkers", "Void-Dwellers"
    ],
    suffixes: [
      "System", "Protocol-X", "Module", "Unit",
      "Initiative", "Network", "Array", "Command",
      "Nexus-Core", "Division", "Collective", "Syndicate"
    ]
  },

  // --- GENRE BINS ---
  genre_ambient: {
    prefixes: ["Biosphere", "Celestial", "Subconscious", "Silent-Ocean", "Ethereal", "Infinite", "Tape-Loop", "Faded", "Stillness", "Deep-Chamber", "Solar-Wind", "Solitude", "Hollow-Wind", "Misty", "Drifting", "Resonant", "Plateau", "Sanctuary", "Twilight", "Satie", "Slow-Moving"],
    nouns: ["Tides", "Atmosphere", "Drone", "Expanse", "Tape", "Sleep", "Plateau", "Horizon", "Frequencies", "Waves", "Sanctuary", "Silence", "Aura", "Vapor", "Contours", "Monolith", "Stillness", "Echoes", "Murmurs"],
    suffixes: ["Ensemble", "Collective", "Project", "Research", "Sound", "Studies"]
  },
  genre_lofi: {
    prefixes: [
      "Dusty", "Tape-Worn", "Muffled", "Crackle-Threaded", "Rain-Soaked",
      "Sepia-Toned", "Woolen", "Analog", "Felt-Lined", "Window-Fogged",
      "Candlelit", "Coffee-Stained", "Pencil-Sketched", "Fireside", "Attic-Born",
      "Sleepless", "Wistful", "Hand-Me-Down", "Weathered", "Soft-Focus",
      "Hearthside", "Bookbound", "Moss-Covered", "Porcelain", "Cotton-Soft",
      "Lamplight", "Homespun", "Drowsy", "Raincloud", "Amber-Hued",
      "Velour", "Hushed", "Parchment", "Slow-Burning", "Faded",
      "Creaking", "Moonwashed", "Pillow-Soft", "Honeyed", "Half-Asleep"
    ],
    nouns: [
      "Wayfarers", "Daydreamers", "Nightwalkers", "Drifters", "Wanderers",
      "Storytellers", "Windowwatchers", "Insomniacs", "Homebodies", "Cloudgazers",
      "Bookworms", "Lonewolves", "Stargazers", "Slowdancers", "Murmurers",
      "Keepsakes", "Pennywhistles", "Lanterns", "Postcards", "Paperboats",
      "Teacups", "Thimblefuls", "Rainmakers", "Hearthkeepers", "Dustbunnies",
      "Mothwings", "Sleepwalkers", "Whisperers", "Memorials", "Solitudes",
      "Footprints", "Fablemakers", "Tinkerers", "Woolgatherers", "Oldtimers",
      "Hummingbirds", "Mementos", "Daybreakers", "Nostalgists", "Afterhours"
    ],
    suffixes: [
      "Study Group", "Listening Club", "Tape Society", "Room Collective",
      "Memory Archive", "Night Assembly", "Coffee Circle", "Attic Sessions",
      "Window Bureau", "Rain Council", "Lantern Union", "Quiet Department"
    ]
  },
  genre_synthwave: {
    prefixes: ["Vector", "Turbo", "Miami-Vice", "Telemetry", "Interceptor", "Radar", "Aerodynamic", "Chrome-Bumper", "Highway-One", "Sunset-Cruiser", "Retro-Drive", "Grid-Runner", "Pacific-Coast", "Outrun-86", "Lupin", "Analog-Dream", "Testarossa", "Laser-Beam", "Overdrive", "Night-Drive"],
    nouns: ["Horizon", "Roadster", "Skyline", "Pursuit", "Frequency", "Dashboard", "Mirage", "Circuit", "Velocity", "Arcade", "Overdrive", "Rider", "Cruiser", "Speedway", "Starlight", "Sunset", "Throttle", "Voltage"],
    suffixes: ["Project", "Machine", "Syndicate", "Duo", "Sound", "Division"]
  },
  genre_punk: {
    prefixes: ["Anarchy", "Rotten", "Dead-End", "Riot-Squad", "Public-Nuisance", "Toxic-Waste", "Negative-Approach", "Broken-Bottle", "Safety-Pin", "Sewer-Rat", "Blitz-Krieg", "Raw-Power", "Leather-Jacket", "Chainsaw", "Feedback", "Spit-Shine", "Distortion", "Clash", "Strikebreaker", "No-Future"],
    nouns: ["Rats", "Punks", "Brigade", "Bastards", "Threat", "Spits", "Chains", "Clowns", "Rejects", "Youth", "Wreck", "Scum", "Outcasts", "Vandals", "Riots", "Chaos", "Sabotage", "Strikers", "Misfits"],
    suffixes: ["Crew", "Mob", "Battalion", "Army", "Posse", "Front"]
  },
  genre_hiphop: {
    prefixes: ["Grandmaster", "Boom-Bap", "Crate-Digger", "Cipher", "Concrete-Jungle", "Raw-Poet", "Uptown", "Heavyweight", "Borough", "Beatmaker", "Slick-Rhyme", "Turntable", "Cartridge", "Golden-Era", "SP-1200", "Iron-Mic", "Stash-Box", "Wax-Cut", "Block-Party", "Vinyl-Scratch"],
    nouns: ["Syndicate", "Dynasty", "Knights", "Monarchs", "Breakers", "Boombox", "Cadence", "Anthem", "Alchemist", "Lyricists", "Cipher", "Tribe", "Poets", "Empire", "Crate", "Borough", "Prophets", "Flow"],
    suffixes: ["Crew", "Posse", "Collective", "Mob", "Syndicate", "Family"]
  },
  genre_disco: {
    prefixes: ["Studio-54", "Satin-Sheets", "Mirrored-Ball", "Glitter-Dust", "Discotheque", "Hustle", "Champagne-Flute", "Sensation", "Fever-Pitch", "Silver-Sequin", "Electric-Slide", "Starlight-Express", "Velvet-Rope", "Funky-Strut", "Four-On-Floor", "Orchestral-Strings", "Boogieman", "Soul-Train"],
    nouns: ["Sensation", "Fever", "Express", "Dancers", "Magic", "Groove", "Symphony", "Starlight", "Hustle", "Extravaganza", "Inferno", "Rhythm", "Dynasty", "Strut", "Fantasy", "Glow", "Nightclub"],
    suffixes: ["Orchestra", "Ensemble", "Band", "Experience", "Machine", "Show"]
  },
  genre_metal: {
    prefixes: ["Obsidian", "Ironclad", "Sulfur", "Abyssal", "Cinder", "Cryptic", "Dread", "Morbid", "Savage", "Crimson-Tide", "Torment", "Carrion", "Chasm", "Necro", "Blasphemous", "Venomous", "Doom-Hammer", "Grim-Reaper", "Hell-Forge", "Blood-Moon", "Frost-Giant", "Steel-Fang", "Thunder-Strike"],
    nouns: ["Colossus", "Leviathan", "Bastion", "Altar", "Tyrant", "Forge", "Grimoire", "Sigil", "Reaper", "Scythe", "Sepulcher", "Warlord", "Crypt", "Beast", "Throne", "Hammer", "Wrath", "Fang", "Eclipse", "Serpent"],
    suffixes: ["Legion", "Battalion", "Syndicate", "Brigade", "Horde", "Cult", "Order"]
  },
  genre_house: {
    prefixes: ["Warehouse-Party", "Jackin'-Groove", "Deep-Soul", "Roland-909", "Filter-Sweep", "Vocal-Chop", "Chicago-Sound", "Underground-Club", "Sub-Bassline", "Strobe-Light", "Vinyl-Press", "Basement-Track", "After-Hours", "Four-Floor", "Garage-Vibe", "Soulful-Diva", "Piano-Stab", "Late-Night"],
    nouns: ["Groove", "Movement", "Anthem", "Underground", "Session", "Motion", "Vibe", "Jack", "Express", "Garage", "Sound-System", "Track", "Rhythm", "Resonance", "Pulse"],
    suffixes: ["Project", "Collective", "Society", "Syndicate", "Sound", "Club"]
  },
  genre_techno: {
    prefixes: ["Modular-Rack", "Berlin-Bunker", "Monolith", "Industrial-Plant", "Hypnotic-Loop", "Sequencer", "Sub-Zero", "Dark-Room", "Terminal-Signal", "Phase-Shift", "Axis-Align", "Matrix-Code", "Raw-Concrete", "Heavy-Pound", "Acid-303", "Strobe-Pulse", "Bespoke-Patch", "Analog-Modular"],
    nouns: ["Sequence", "Terminal", "Axis", "Matrix", "Signal", "Rumble", "Frequency", "Sector", "System", "Warehouse", "Protocol", "Construct", "Generator", "Loop", "Circuit"],
    suffixes: ["Unit", "Project", "Protocol", "Collective", "Machine", "Division"]
  },
  genre_jazz: {
    prefixes: ["Bebop", "Modal-Scales", "Blue-Note", "Cool-Jazz", "Harlem-Nights", "Crescent-City", "Monkish", "Syncopation", "Improvisation", "Miles-Ahead", "Late-Hour", "Smoky-Club", "Upright-Bass", "Brass-Section", "Muted-Horn", "Tenor-Sax", "Diminished", "Autumn-Mood"],
    nouns: ["Quartet", "Quintet", "Trio", "Horizons", "Standards", "Moods", "Solos", "Session", "Swing", "Harmonies", "Cadence", "Improv", "Ballads", "Encounter", "Tones"],
    suffixes: ["Ensemble", "Collective", "Orchestra", "Group", "All-Stars"]
  },
  genre_funk: {
    prefixes: ["Mojo", "Pocket-Groove", "Grease-Fire", "Superfly", "Stomp-Box", "Brass-Attack", "Syncopated", "Slap-Bass", "Wah-Wah", "Heavy-Foot", "Chocolate-Milk", "P-Funk", "Bootsy-Shine", "Horn-Section", "Funky-Drummer", "Atomic-Groove", "Soul-Stirrer", "Clavinet"],
    nouns: ["Backbone", "Locomotive", "Strut", "Dynamite", "Heatwave", "Jukebox", "Section", "Players", "Machine", "Express", "Factory", "Stomp", "Groove", "Jam", "Rhythm"],
    suffixes: ["Band", "Collective", "Ensemble", "Experience", "All-Stars"]
  },
  genre_grunge: {
    prefixes: ["Rusty-Nail", "Fuzz-Pedal", "Pavement-Cracks", "Gravel-Road", "Cardboard-Box", "Splinter", "Stale-Smoke", "Junkyard-Dog", "Sludge-Bucket", "Mud-Flap", "Bleach-Stain", "Bitter-Pill", "Hollow-Chest", "Drained-Battery", "Flannel-Shirt", "Screaming-Trees", "Rainy-Seattle", "Sub-Pop"],
    nouns: ["Marrow", "Blanket", "Furnace", "Shovel", "Cobblestone", "Matchbook", "Moth", "Drainpipe", "Needle", "Stain", "River", "Garden", "Season", "Puppet", "Cellar", "Ashes"],
    suffixes: ["Trio", "Collective", "Band", "Sound", "Project"]
  },
  genre_shoegaze: {
    prefixes: ["Glider", "Halcyon-Days", "Drenched-Reverb", "Gossamer-Thread", "Swirling-Echo", "Luminous-Blur", "Gauze-Curtain", "Ethereal-Float", "Sunken-Cathedral", "Shimmering-Delay", "Faint-Memory", "Pale-Reflection", "Slow-Dive", "Reverse-Pedal", "Overcast-Sky", "Whirring-Drone", "Soft-Focus"],
    nouns: ["Tremolo", "Daze", "Mirage", "Cascades", "Ripple", "Silhouette", "Petal", "Halo", "Slumber", "Bloom", "Mist", "Breeze", "Waves", "Whirr", "Reflections", "Vapor"],
    suffixes: ["Collective", "Duo", "Sound", "Project", "Echo"]
  },
  genre_dnb: {
    prefixes: ["Amen-Break", "Reese-Bass", "Sub-Bassline", "174-BPM", "Velocity-Roll", "Junglist", "Renegade-Hardware", "Stealth-Fighter", "Torque", "Shakedown", "Chop-Shop", "High-Pressure", "Kinetic-Energy", "Pulse-Width", "Subwoofer-Test", "Filter-Cut", "Drop-Zone", "Voodoo-Rhythm"],
    nouns: ["Roller", "Velocity", "Chop", "Force", "Bass", "Shakedown", "Motion", "Pulse", "Break", "Impact", "Pressure", "Engine", "Sub-Low", "Turbine", "Frequency"],
    suffixes: ["Crew", "Syndicate", "Unit", "Sound", "System"]
  },
  genre_dubstep: {
    prefixes: ["Sub-Sonic", "Wobble-Plate", "Seismic-Rumble", "Trench-Coat", "Heavy-Duty", "Sub-Zero", "Low-End-Theory", "Heavy-Weight", "Distortion-Pedal", "Pressure-Vessel", "Impact-Crater", "Shockwave", "Resonance-Chamber", "Subwoofer-Peak", "Oscillate", "Half-Step", "Cackling-Bass", "Down-Pitch"],
    nouns: ["Wobble", "Drop", "Weight", "Grind", "Impact", "Shock", "Chamber", "Vibration", "Sub-Pressure", "Earthquake", "Fracture", "Frequency", "Oscillator"],
    suffixes: ["Unit", "Syndicate", "System", "Sound", "Sector"]
  },
  genre_hyperpop: {
    prefixes: [
      "Glitchcore", "Pixel-Scrambled", "Sugar-Rush", "Bitcrushed", "Chrome-Plated",
      "Bubblegum", "Cyber-Kawaii", "Digital-Confetti", "Neon-Fractured", "Codec-Bent",
      "Synthetic-Satin", "Fever-Pitched", "Data-Bloom", "Plastic-Fantastic", "Raster-Burn",
      "Velour-Circuit", "Candy-Coated", "Melted-Chrome", "Polyphonic", "Laser-Sequined",
      "Hyperreal", "Vapor-Polished", "Chromatic", "Pixelated", "Subpixel",
      "Kinetic", "Microtonal", "Fractal", "Electrostatic", "Prismatic",
      "Modulated", "Frequency-Folded", "Voltage-Kissed", "Synthetic-Silk", "Digital-Mylar",
      "Circuit-Bloom", "Distortion-Woven", "Rasterized", "Codec-Glazed", "Phase-Warped"
    ],
    nouns: [
      "Sprites", "Avatars", "Prototypes", "Mirrors", "Operators",
      "Simulacra", "Fragments", "Renderings", "Automata", "Replicas",
      "Catalysts", "Glitches", "Shapeshifters", "Dreamers", "Outliers",
      "Mischiefs", "Doppelgangers", "Spectacles", "Popstars", "Daydreams",
      "Fireflies", "Sugarplums", "Heartbreakers", "Rebels", "Runaways",
      "Mutants", "Supernovas", "Misfits", "Chimeras", "Phantoms",
      "Pranksters", "Visionaries", "Disruptors", "Illusions", "Nightcrawlers",
      "Wildcards", "Showstoppers", "Dreamweavers", "Shapechangers", "Afterimages"
    ],
    suffixes: [
      "Protocol", "Collective", "Division", "Syndicate",
      "Network", "Laboratory", "Consortium", "Assembly",
      "Department", "Consulate", "Directorate", "Federation"
    ]
  },
  genre_industrial: {
    prefixes: [
      "Rivet-Scarred", "Steel-Toothed", "Factory-Born", "Oil-Stained", "Concrete",
      "Chrome-Plated", "Welded", "Pressure-Forged", "Corrosion-Eaten", "Foundry",
      "Soot-Blackened", "Machine-Driven", "Wire-Wrapped", "Piston-Driven", "Ironclad",
      "Gear-Locked", "Smokestack", "Voltage-Bitten", "Grinder-Sharp", "Anvil-Heavy",
      "Chain-Bound", "Hydraulic", "Shrapnel-Scattered", "Boiler-Room", "Asphalt",
      "Furnace-Fed", "Bunker-Built", "Servo-Controlled", "Turbine-Spun", "Grit-Loaded",
      "Blast-Furnace", "Hazard-Striped", "Razor-Wired", "Blackened", "Cinder-Stamped",
      "Pressure-Driven", "Scrap-Metal", "Overclocked", "Hardwired", "Smelter-Forged"
    ],
    nouns: [
      "Rivetheads", "Machinists", "Wreckers", "Foundrymen", "Steelworkers",
      "Saboteurs", "Demolitionists", "Operators", "Enforcers", "Mechanics",
      "Ironmongers", "Welders", "Drillers", "Scavengers", "Mutineers",
      "Technicians", "Predators", "Exiles", "Outriders", "Insurgents",
      "Juggernauts", "Reclaimers", "Scrappers", "Renegades", "Raiders",
      "Vandals", "Mercenaries", "Outcasts", "Stalkers", "Purgers",
      "Disruptors", "Ravagers", "Dissidents", "Overlords", "Berserkers",
      "Blackguards", "Stokers", "Ironclads", "Crushers", "Terminals"
    ],
    suffixes: [
      "Machine Division", "Factory Unit", "Steelworks Collective", "Pressure Syndicate",
      "Foundry Assembly", "Rivet Society", "Concrete Battalion", "Scrap Yard Union",
      "Boiler Room Crew", "Industrial Command", "Wreckage Department", "Iron Circuit"
    ]
  },
  genre_emo: {
    prefixes: ["Midwest-Emo", "Twinkle-Guitar", "Diary-Entry", "Cap'n-Jazz", "Mineral-Deposit", "Penfold-Letter", "Sunny-Day", "Polaroid-Shot", "Letters-To-You", "Chords-In-D", "Basement-Show", "Heartstrings", "Summer's-End", "October-Leaves", "Echoing-Hallway", "Broken-Heart", "Acoustic-Strand", "Quiet-Sob"],
    nouns: ["Letters", "Diary", "Sunday", "Summer", "Promise", "Day", "Heart", "Chord", "Drift", "Memory", "Notebook", "Suburbs", "Porch", "Lantern", "Autumn"],
    suffixes: ["Band", "Collective", "Project", "Trio"]
  },
  genre_reggaeton: {
    prefixes: ["Dembow-Heavy", "Perreo-Intenso", "Caribe-Heat", "Fuego-Lento", "Barrio-Fino", "Dinamita-Pura", "Caliente-Sound", "Sandungueo", "Riddim-Maker", "Reyes-Del-Beat", "Lobos-De-Noche", "Frecuencia-Baja", "Candela-Viva", "Calle-Ocho", "Bajo-Pesado", "San-Juan-Nights"],
    nouns: ["Flow", "Ritmo", "Reyes", "Dinamita", "Fuego", "Riddim", "Noches", "Sabor", "Vibra", "Bandoleros", "Fiesta", "Caribe", "Perreo", "Bravos", "Golpe"],
    suffixes: ["Crew", "Clan", "Movimiento", "Familia", "Sound"]
  },
  genre_afrobeat: {
    prefixes: ["Highlife-Horns", "Fela-Groove", "Lagos-Nights", "Afro-Funk", "Sahara-Gold", "Talking-Drum", "Poly-Rhythmic", "Kalakuta-Shrine", "Sunshine-Band", "Jubilee-Sound", "Celebration-Groove", "Kingdom-Of-Sun", "Percussive-Fire", "Palm-Wine", "Royal-Ancestors", "Brass-Section"],
    nouns: ["Groove", "Highlife", "Horns", "Beats", "Rhythm", "Kingdom", "Jubilee", "Polyrhythm", "Dance", "Celebration", "Crown", "Shrine", "Drummers", "Roots"],
    suffixes: ["Band", "Orchestra", "Collective", "Ensemble", "All-Stars"]
  },
  genre_country: {
    prefixes: ["Copperhead-Road", "Timber-Creek", "Red-Dirt", "Outlaw-Band", "Bluegrass-Pickers", "Whiskey-Barrel", "Silverado", "Prairie-Wind", "Lone-Star", "Canyon-Echo", "Worn-Saddle", "Rusty-Spurs", "Honky-Tonk", "Rambling-Man", "Drifter", "Old-Fiddle", "Pine-Mountain", "Holler-Valley"],
    nouns: ["Pines", "Creek", "River", "Saddles", "Ridge", "Ramblers", "Drifters", "Canyon", "Boots", "Spurs", "Trail", "Rangers", "Brothers", "Valley", "Holler"],
    suffixes: ["Band", "Boys", "Brothers", "Ensemble", "Trio"]
  },
  genre_postrock: {
    prefixes: ["Crescendo-Swell", "Monolithic-Rise", "Glacial-Pace", "Swelling-String", "Dynamic-Range", "Distant-Horizon", "Mountain-Peak", "Skyward-Gaze", "Ascent", "Monumental-Echo", "Tremolo-Wall", "Echoes-Of-Earth", "Avalanche-Slow", "Winter-Drift", "Tides-Of-Time", "Deep-Reverb", "Slow-Burn"],
    nouns: ["Sky", "Astronauts", "Horizon", "Winter", "Drift", "Monument", "Orchestra", "Mountain", "Swell", "Flight", "Crescendo", "Summit", "Avalanche", "Silence"],
    suffixes: ["Ensemble", "Collective", "Project", "Trio"]
  },
  genre_vaporwave: {
    prefixes: ["Mallsoft-Lounge", "Marble-Plaza", "Aesthetic-Glow", "Floral-Shoppe", "Macintosh-Plus", "Palm-Tree-Silhouette", "Cascades-Mall", "Windows-95", "Casino-Resort", "Mirage-Oasis", "Consumer-Bliss", "Endless-Summer", "Dial-Up-Tone", "Pastel-Sunrise", "Breeze-Corridor", "Luxury-Elevator", "Smooth-Jazz"],
    nouns: ["Plaza", "Shopper", "Windows", "Fantasy", "Cascades", "Aesthetic", "Sunset", "Casino", "Mirage", "Breeze", "Palms", "Corridor", "Lounge", "Atrium"],
    suffixes: ["Enterprises", "Corp", "System", "Network", "Holdings"]
  },
  genre_chiptune: {
    prefixes: [
      "Halation-Glow", "Posterized", "Interlaced", "Scan-Beam", "Luminescent",
      "Cathodic", "Anamorphic", "Vectorized", "Stroboscopic", "Fluorescent",
      "Bicolored", "Prismatic", "Deflected", "Crystal-Faced", "Amber-Tinged",
      "Monochromatic", "Phosphorescent", "Aliased", "Stepped-Level", "Contrasted",
      "Downsampled", "Subpixel", "Raster-Etched", "High-Q", "Multi-Timbral",
      "Overclocked", "Hardwired", "Static-Laced", "Retrograde", "Modulated",
      "Frequency-Locked", "DC-Coupled", "Pure-Tone", "Oscillatory", "Transistorized",
      "Pulse-Coded", "Digitized", "Quantized", "Micro-Clocked", "Wave-Folded"
    ],
    nouns: [
      "Speedrunners", "Button-Bashers", "Joyriders", "Token-Hunters", "Scorekeepers",
      "Demo-Pilots", "Coin-Droppers", "Stage-Clearers", "Rhythm-Hackers", "Codebreakers",
      "Grid-Walkers", "Glitch-Seekers", "High-Rollers", "Pattern-Weavers", "Credit-Savers",
      "Hall-Prowlers", "Record-Strivers", "Screen-Watchers", "Beat-Crafters", "Logic-Trackers",
      "Pixel-Knights", "Chip-Jammers", "Byte-Brawlers", "Frame-Jumpers", "Mode-Cyclers",
      "Input-Wizards", "Soldering-Fans", "Board-Wanderers", "Buzzer-Boys", "Chime-Ringers",
      "Counter-Attackers", "Combo-Strikers", "Level-Masters", "Game-Dwellers", "Final-Contenders",
      "Sprite-Tamers", "Joystick-Operators", "Cabinet-Raiders", "Lives-Collectors", "Bonus-Scorers"
    ],
    suffixes: [
      "Gaming League", "Cabinet Guild", "Cartridge Union", "Circuit Clan",
      "Player Assembly", "Console Society", "Controller Brigade", "Hardware Fellowship",
      "Coinop Coalition", "Leaderboard Alliance", "Enclosure Order", "Machine Syndicate"
    ]
  },
  "genre_trip-hop": {
    prefixes: ["Bristol-Sound", "Smoky-Lounge", "Down-Tempo", "Film-Noir", "Portis-Vibe", "Dub-Plate", "Vinyl-Crack", "Shadow-Play", "Rainy-Day", "Hiss-And-Pop", "Breakbeat-Slow", "Sultry-Voice", "Muted-Trumpet", "Melodrama", "Velvet-Fog", "Sub-Bass-Loop", "Dusk-Street", "Cello-Bow"],
    nouns: ["Attack", "Lounge", "Head", "Rooms", "Frequencies", "Rain", "Beats", "Strings", "Echoes", "Breakbeat", "Shadow", "Chamber", "Alley", "Sultry"],
    suffixes: ["Collective", "Project", "Sound", "Society", "Sessions"]
  },
  genre_ska: {
    prefixes: ["Two-Tone-Checker", "Skankin'-Rhythm", "Rude-Boy-Style", "Trojan-Records", "Kingston-Town", "Heavy-Stomp", "Upbeat-Skank", "Offbeat-Chank", "Pickitup", "Horn-Section", "All-Stars-Band", "Rude-Jumper", "Checkerboard", "Madness-Beat", "Special-Rude", "Street-Skank", "Brass-Blast"],
    nouns: ["Rude", "Pickitup", "Horns", "Stomp", "Skankers", "Beat", "Brass", "Skank", "Jumpers", "All-Stars", "Rhythm", "Checkers", "Bouncers"],
    suffixes: ["Band", "All-Stars", "Orchestra", "Collective", "Squad"]
  },
  genre_classical_fantasy: {
    prefixes: [
      "Mistwashed", "Spellbound", "Gilded", "Runic", "Starforged",
      "Enchanted", "Mythic", "Silvered", "Draconic", "Feytouched",
      "Astral", "Hallowed", "Sable", "Celestial", "Thorncrowned",
      "Eldritch", "Crystalbound", "Dawnkissed", "Shadowwoven", "Arcane",
      "Frostkissed", "Sunforged", "Oracleblessed", "Veilshrouded", "Phoenixborn",
      "Glyphcarved", "Twilighthued", "Stormcrowned", "Dreamwoven", "Oathbound",
      "Wyrmguarded", "Ethereal", "Gloaming", "Antique", "Fablekissed",
      "Nightblooming", "Umbral", "Ageless", "Sovereign", "Otherworldly"
    ],
    nouns: [
      "Minstrels", "Lorekeepers", "Seers", "Enchanters", "Wanderers",
      "Bards", "Wayfarers", "Griffinlords", "Wardens", "Chroniclers",
      "Conjurers", "Kingslayers", "Queensguard", "Gatekeepers", "Mystics",
      "Pilgrims", "Shieldmaidens", "Hexbreakers", "Graveknights", "Soulguardians",
      "Elderkin", "Harbingers", "Troubadours", "Balladeers", "Scribes",
      "Augurs", "Heralds", "Cavaliers", "Templars", "Sentinels",
      "Castellans", "Vagabonds", "Oracles", "Summoners", "Diviners",
      "Thaumaturges", "Artificers", "Illusionists", "Palladins", "Pathfinders"
    ],
    suffixes: [
      "Noble Tribunal", "Atrium Society", "Grand Collegium", "Harmonists Guild",
      "Cantors Fellowship", "Crescent Circle", "Dynastic Chapter", "Salon Collective",
      "Virtuosi Assembly", "Crowned Philharmonic", "Concertant League", "Maestros Syndicate"
    ]
  }
};

const DEFAULT_VOCABULARY = {
  prefixes: ["The", "Suburban", "Analog", "Electric", "Lunar", "Cosmic", "Solar", "Static", "Faded", "Sovereign", "Obsidian", "Golden", "Sonic", "Velvet-Tone", "Silent", "Monumental"],
  nouns: ["Echoes", "Parade", "Mirage", "Chamber", "Orchestra", "Protocol", "Saturdays", "Visions", "Rebels", "Syndicate", "Rhythm", "Horizons", "Tides", "Monarch", "Dominion", "Odyssey"],
  suffixes: ["Band", "Collective", "Duo", "Experience", "Project", "Ensemble", "Machine", "Alliance"]
};

// Deduplication history ring to prevent repeating recently drawn prefixes or nouns
const recentWordsHistory: string[] = [];
const recentBandNamesHistory: string[] = [];
const recentAlbumTitlesHistory: string[] = [];

function pickNonRepeating(words: string[]): string {
  if (words.length <= 1) return words[0] || "";
  // Try up to 6 times to pick a word not recently drawn
  for (let attempt = 0; attempt < 6; attempt++) {
    const chosen = words[Math.floor(Math.random() * words.length)];
    if (!recentWordsHistory.includes(chosen)) {
      recentWordsHistory.push(chosen);
      if (recentWordsHistory.length > 35) {
        recentWordsHistory.shift();
      }
      return chosen;
    }
  }
  return words[Math.floor(Math.random() * words.length)];
}

// Never combine components that repeat a word, including in hyphenated phrases.
function pickCompatible(words: string[], existing: string): string {
  const tokens = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const used = new Set(tokens(existing));
  const eligible = words.filter(word => {
    const parts = tokens(word);
    return parts.length > 0 && new Set(parts).size === parts.length && parts.every(part => !used.has(part));
  });
  return eligible.length ? pickNonRepeating(eligible) : "";
}

function assembleBandName(bin?: BinCategory, year?: number): string {
  const vocab = (bin && GENRE_VOCABULARIES[bin.id]) || DEFAULT_VOCABULARY;
  const prefix = pickCompatible(vocab.prefixes, "");
  const noun = pickCompatible(vocab.nouns, prefix);
  const hasSuffix = Math.random() > 0.6; // Preserves 40% probability when a compatible suffix exists
  const selectedSuffix = hasSuffix && vocab.suffixes ? pickCompatible(vocab.suffixes, `${prefix} ${noun}`) : "";
  const suffix = selectedSuffix ? " " + selectedSuffix : "";
  return `${prefix} ${noun}${suffix}`.replace(/\s+/g, " ").trim();
}

export function pickBandName(bin?: BinCategory, year?: number): string {
  let candidate = assembleBandName(bin, year);
  for (let attempt = 0; attempt < 10; attempt++) {
    if (!recentBandNamesHistory.includes(candidate)) {
      break;
    }
    candidate = assembleBandName(bin, year);
  }
  recentBandNamesHistory.push(candidate);
  if (recentBandNamesHistory.length > 100) {
    recentBandNamesHistory.shift();
  }
  return candidate;
}

export const ALBUM_VOCABULARIES: Record<
  string,
  { prefixes: string[]; nouns: string[]; suffixes?: string[] }
> = {
  era_1800s: {
    prefixes: [
      "Marble Gallery", "Cathedral Cloister", "Abbey Refectory", "Monastic Garden",
      "Ducal Parlour", "Palatine Estate", "Noble Pavilion", "Winter Palace",
      "Summer Atrium", "Velvet Staircase", "Granite Vestibule", "Amber Rotunda",
      "Laurel Arcade", "Satin Alcove", "Bronze Loggia", "Crystal Oratory",
      "Mezzanine Portico", "Marquetry Hall", "Cypress Conservatory", "Frescoed Narthex"
    ],
    nouns: [
      "Symphony", "Concerto", "Overture", "Variations",
      "Divertimento", "Rhapsody", "Fantasia", "Sonatina",
      "Toccata", "Fugue", "Rondo", "Processional",
      "Fanfare", "Caprice", "Intermezzo", "Idyll",
      "Allemande", "Sarabande", "Pastorale", "Cavatina"
    ]
  },
  era_1900s: {
    prefixes: [
      "Broadway", "Moonlit", "Golden", "Sunday",
      "Midnight", "Coney Island", "Gramophone", "Winter Garden",
      "New Century", "Old Town", "Rose Arbor", "Dawn",
      "Harbor", "Candlelit", "Red Brick", "Autumn",
      "Lantern-Lit", "Union Square", "Marble Hall", "City Lights",
      "Park Row", "Riverside", "Civic Hall", "Grand Pavilion",
      "Trolley", "Pleasure Pier", "Empire Pavilion", "Market Square",
      "Crystal", "Main Street", "Astor Row", "Central Station",
      "Garden District", "Penny Arcade", "Boardwalk", "Evening Post",
      "Wintergreen", "Starched Linen", "Velvet Dawn", "Tin Pan Alley"
    ],
    nouns: [
      "Quadrille", "Schottische", "Intermezzo", "Waltz",
      "Polka", "Jubilee", "Promenade", "Reel",
      "Jig", "Strut", "Stomp", "Shuffle",
      "Patter", "Turnabout", "Footwork", "Frolic",
      "Serenade", "Caprice", "Ballad", "Rhapsody",
      "Fandango", "Mazurka", "Gavotte", "Rag",
      "Barcarolle", "Nocturne", "Berceuse", "Scherzo",
      "Pastorale", "Divertimento", "Cakewalk", "Medley",
      "Potpourri", "Madrigal", "Fugue", "Toccata",
      "Rondo", "Fantasia", "Minuet", "Finale"
    ],
    suffixes: [
      "(For Pianoforte and Strings)",
      "(For Cornet and Keyboard)",
      "(A Parlour Arrangement)",
      "(A Vaudeville Selection)",
      "(A Music-Hall Favorite)",
      "(For Small Forces)",
      "(A Concert Arrangement)",
      "(A Medley of Airs)",
      "(A Syncopated Stomp)",
      "(A Comic Interlude)",
      "(A Song for the Stage)",
      "(A Salon Piece)",
      "(A March for the Occasion)",
      "(A Dance for Four)",
      "(A Light Opera Selection)",
      "(A Sentimental Ballad)",
      "(A Short Keyboard Piece)",
      "(A Festival Number)",
      "(A Sheet-Music Favorite)",
      "(An Instrumental Selection)",
      "(A Variety-Stage Turn)",
      "(A Street-Parade Tune)",
      "(A Ballroom Arrangement)",
      "(Scored in Three Movements)",
      "(With Contrapuntal Variations)",
      "(Arranged for Private Performance)"
    ]
  },
  era_1910s: {
    prefixes: [
      "Tin Pan Alley", "Broadway", "Coney Island", "Gramophone",
      "Winter Garden", "Union Square", "Penny Arcade", "Grand Pavilion",
      "Harbor Lights", "Old Manhattan", "Rose Arbor", "Sunday Best",
      "Copper Street", "Garden District", "Central Station", "Marble Hall",
      "Pleasure Pier", "Red Brick", "Candlelit", "Park Row",
      "New Century", "Market Square", "Trolley Bell", "Autumn Lane",
      "Velvet Curtain", "Crystal Ballroom", "Dawn Patrol", "Lantern Glow",
      "Riverside Walk", "Starched Linen", "Fifth Avenue", "Orchard Gate",
      "Civic Square", "Silver Platter", "Dapper Days", "Seaside Pavilion",
      "Evening Post", "Ashwood Lane", "Gingerbread Row", "Moonlit Harbor"
    ],
    nouns: [
      "Turkey Trot", "Grizzly Bear", "Bunny Hug", "Maxixe",
      "Hesitation", "One-Step", "Fox Trot", "Cakewalk",
      "Shimmy", "Tango", "Second Line", "Strut",
      "Stomp", "Shuffle", "Promenade", "Jubilee",
      "Reel", "Polka", "Schottische", "Quadrille",
      "Serenade", "Intermezzo", "Caprice", "Rhapsody",
      "Medley", "March", "Gallop", "Breakdown",
      "Lament", "Blues", "Frolic", "Jig",
      "Hornpipe", "Cotillion", "Reverie", "Nocturne",
      "Processional", "Jamboree", "Fanfare", "Romp"
    ],
    suffixes: [
      "(For Pianoforte and Cornet)",
      "(With Obligato Violin)",
      "(Scored for Brass and Reeds)",
      "(In Three-Quarter Measure)",
      "(For Salon Performance)",
      "(With Syncopated Accompaniment)",
      "(A Novelty Dance Selection)",
      "(For Small Instrumental Forces)",
      "(With Countermelody)",
      "(In the Popular Style)",
      "(For Voice and Keyboard)",
      "(With Harmonic Interludes)",
      "(A Stage Presentation)",
      "(For Private Recitals)",
      "(With Contrasting Tempi)",
      "(Featuring Woodwind Color)",
      "(In March Tempo)",
      "(With Alternating Choruses)",
      "(A Domestic Music Edition)",
      "(For Cornet and Strings)",
      "(With Improvised Breaks)",
      "(In Duple Meter)",
      "(With Brass Introduction)",
      "(For Amateur Musicians)",
      "(With Written Variations)",
      "(In a Light Operatic Manner)"
    ]
  },
  era_1920s: {
    prefixes: [
      "Harlem", "Broadway", "Savoy", "Lenox Avenue",
      "Chicago", "Kansas City", "Greenwich Village", "Midtown",
      "Uptown", "Speakeasy", "Moonshine", "Gotham",
      "Art Deco", "Streamline", "Gilded", "Platinum",
      "Champagne", "Velvet", "Ivory", "Copper",
      "Starlit", "Rooftop", "Midnight", "Whispering",
      "Smoky", "Electric", "Roaring", "Modernist",
      "Silver Screen", "After Hours", "Neon", "Palm Court",
      "Marquee", "Black Tie", "Checkered", "Pearl",
      "Crystal", "Sunburst", "Manhattan", "Park Avenue"
    ],
    nouns: [
      "Charleston", "Black Bottom", "Shimmy", "Foxtrot",
      "One-Step", "Two-Step", "Riff", "Breakdown",
      "Stomp", "Strut", "Shuffle", "Jive",
      "Blues", "Rag", "Bounce", "Caprice",
      "Rhapsody", "Serenade", "Interlude", "Nocturne",
      "Frolic", "Jubilee", "Medley", "Fanfare",
      "Finale", "Reverie", "Lament", "Overture",
      "Promenade", "Gallop", "Tango", "Waltz",
      "Jamboree", "Jam", "Hotchacha", "Shout",
      "Showdown", "Moonbeam", "Romp", "Fantasy"
    ],
    suffixes: [
      "(For Trumpet and Piano)",
      "(A Late-Night Favorite)",
      "(In Quickstep Time)",
      "(A Cabaret Selection)",
      "(A Dance Hall Special)",
      "(A Society Dance)",
      "(A Ballroom Arrangement)",
      "(A Vocal Feature)",
      "(A Piano Solo)",
      "(For Saxophone and Rhythm)",
      "(A Stride Piano Feature)",
      "(A Modern Dance Piece)",
      "(With Brass and Reeds)",
      "(A Hot Instrumental)",
      "(A Popular Stage Tune)",
      "(A Radio-Era Favorite)",
      "(A Dance Contest Selection)",
      "(A Brass Arrangement)",
      "(A Moonlit Occasion)",
      "(A Flapper-Era Favorite)",
      "(For Small Jazz Orchestra)",
      "(A Fresh Arrangement)",
      "(An Evening Celebration)",
      "(A Rhythm Showcase)",
      "(A Collegiate Dance)",
      "(A Ballroom Selection)"
    ]
  },
  era_1930s: {
    prefixes: [
      "Swell", "Languid", "Gutsy", "Hep",
      "Paradise Theater", "Grand Terrace", "Roseland Ballroom", "Apollo District",
      "Ritz Roof", "Radio City", "Savoy Ballroom", "Cotton Club",
      "Glen Island", "Meadowbrook", "Palomar Ballroom", "Chez Paree",
      "Rainbow Room", "Metronome", "Swingtime", "Central Avenue",
      "Streamline", "Midtown Arcade", "Blue Note Alley", "RKO Studio",
      "Paramount Theater", "Broadcasting Tower", "Airwaves", "Pan-American",
      "Electric Ballroom", "Tin Pan Alley", "Gilded Cage", "Nickelodeon",
      "Sunset Strip", "Commodore", "Rendezvous", "Trianon Ballroom",
      "Cocoanut Grove", "Mayfair", "Biltmore Roof", "St. Regis Roof",
      "Panther Room", "Blackhawk", "Aragon Ballroom", "Palace Theater"
    ],
    nouns: [
      "Swingout", "Foxtrot", "Quickstep", "Stomp",
      "Rehearsal", "Dance Card", "Bandstand", "Break",
      "Arrangement", "Promenade", "Shuffle", "Jitterbug",
      "Intermission", "Showtime", "Matinee", "Finale",
      "Big Band Rondo", "Rhythm Parade", "Brass Flourish", "Dance Medley",
      "Saxophone Solo", "Trombone Turn", "Ballroom Frolic", "Swing Session",
      "Orchestra Feature", "Reed Interlude", "Dancefloor Serenade",
      "Bandstand March", "Foxtrot Fantasy", "Swing Variations"
    ],
    suffixes: [
      "For Big Band",
      "A Ballroom Arrangement",
      "In Foxtrot Time",
      "A Swing Orchestra Feature",
      "For Brass and Reeds",
      "A Saturday Night Dance",
      "A Broadcast Selection",
      "A Jitterbug Interlude",
      "With Saxophone Section",
      "A Dancehall Revue",
      "A Quickstep Medley",
      "For Trumpet and Trombone",
      "A Bandstand Instrumental",
      "A Late-Night Arrangement",
      "A Ballroom Finale",
      "A Swing Session",
      "For Dance Orchestra",
      "A Big Band Intermezzo"
    ]
  },
  era_1940s: {
    prefixes: [
      "Victory", "Homefront", "Canteen", "Bandstand",
      "Ballroom", "Harlem", "Savoy", "Broadway",
      "Manhattan", "Chicago", "Kansas City", "New Orleans",
      "Tin Pan Alley", "Blue Note", "West Coast", "East Coast",
      "Uptown", "Downtown", "Velvet", "Satin",
      "Polished Brass", "Moonlit", "Starlit", "Rainwashed",
      "After Hours", "Midnight", "Silver Screen", "Picture Palace",
      "Radio Hour", "Stage Door", "Black Tie", "Champagne",
      "Crystal", "Amber", "Smoky", "Golden",
      "Heartland", "Sunset", "Riverside", "Stardust"
    ],
    nouns: [
      "Swing", "Jitterbug", "Lindy Hop", "Foxtrot",
      "Quickstep", "One-Step", "Two-Step", "Rumba",
      "Tango", "Samba", "Shuffle", "Stomp",
      "Strut", "Blues", "Ballad", "Serenade",
      "Nocturne", "Rhapsody", "Overture", "Intermezzo",
      "Caprice", "Reverie", "Lament", "Jubilee",
      "Fanfare", "Finale", "Promenade", "Gallop",
      "Breakdown", "Medley", "Frolic", "Jamboree",
      "Jam", "Shout", "Bounce", "Romp",
      "Torch Song", "Dedication", "Reunion", "Homecoming"
    ],
    suffixes: [
      "(For Horns and Woodwinds)",
      "(With Muted Horns)",
      "(A Piano Feature)",
      "(For Small Ensemble)",
      "(A Vocal Showcase)",
      "(With Driving Rhythms)",
      "(In Three-Part Harmony)",
      "(With Plucked Strings)",
      "(A Sentimental Feature)",
      "(For Salon Players)",
      "(A Broadcast Debut)",
      "(With Brisk Tempos)",
      "(A Collegiate Favorite)",
      "(With Graceful Phrasing)",
      "(A Crooner's Showcase)",
      "(For Formal Dancing)",
      "(A Heartfelt Tribute)",
      "(With Syncopated Accents)",
      "(A Late-Evening Feature)",
      "(For Broadcast Premiere)",
      "(With Rich Orchestration)",
      "(A Lighthearted Selection)",
      "(For Dance Pavilion)",
      "(A Theatre Interlude)",
      "(For Trumpet and Piano)",
      "(A Service Club Favorite)"
    ]
  },
  era_1950s: {
    prefixes: [
      "Peppy", "Snazzy", "Zany", "Goofy", "Lucky",
      "Peppermint Lounge", "Birdland", "Stork Club", "Ciro's",
      "Mocambo", "The Sands", "Riviera", "Sahara",
      "Fontainebleau", "Eden Roc", "Sands Lounge", "Tropicana",
      "Copacabana", "Latin Quarter", "Metropole", "Five Spot",
      "Village Vanguard", "Cafe Bohemia", "Birdland Alley", "Rendezvous",
      "Sunset Strip", "Las Vegas", "Brill Building", "Motown",
      "Memphis", "Nashville", "Route 66", "Drive-In",
      "Sock Hop", "Jukebox", "Record Hop", "Diner Booth",
      "Blue Suede", "Checkerboard", "Chrome", "Pastel",
      "Neon", "Atomic Age", "Space Age", "Sunburst",
      "Polka-Dot", "Leather Jacket", "Tailfin", "Boulevard",
      "After School", "Starlight", "Moonshot", "Satellite",
      "Rocket", "Soda Fountain", "Malt Shop", "Peppermint"
    ],
    nouns: [
      "Rock and Roll", "Last Dance", "Boogie", "Stroll",
      "Hand Jive", "Bop", "Burnout", "Twist",
      "Mambo", "Cha-Cha", "Calypso", "Rumba",
      "Tango", "Foxtrot", "Waltz", "Blues",
      "Ballad", "Serenade", "Nocturne", "Rhapsody",
      "Reverie", "Lament", "Jubilee", "Fanfare",
      "Finale", "Promenade", "Medley", "Jamboree",
      "Jam", "Shout", "Bounce", "Romp",
      "Dream", "Heartbreak", "Sweetheart", "Stardust",
      "Moonbeam", "Dragstrip", "Homecoming", "Hot Foot"
    ],
    suffixes: [
      "(With Saxophone and Piano)",
      "(A Vocal Feature)",
      "(For Small Combo)",
      "(With Close Vocal Blending)",
      "(A Teen Dance Favorite)",
      "(With a Walking Bass)",
      "(A Radio Hit)",
      "(For the Dance Floor)",
      "(With Handclaps)",
      "(A Sentimental Number)",
      "(A Guitar Showcase)",
      "(With Bright Brass)",
      "(A Candlelight Selection)",
      "(For Late-Night Listening)",
      "(A Street-Corner Song)",
      "(A Rhythmic Arrangement)",
      "(For Piano and Rhythm)",
      "(A Ballroom Favorite)",
      "(With a Backbeat)",
      "(A Chart-Topping Single)",
      "(A Summer Dance Tune)",
      "(With a Crooner's Touch)",
      "(For the School Dance)",
      "(A Saturday Night Feature)",
      "(A Broadcast Premiere)",
      "(A Friday Night Feature)"
    ]
  },
  era_1960s: {
    prefixes: [
      "Fillmore Auditorium", "Avalon Ballroom", "Haight-Ashbury",
      "King's Road", "Liverpool", "Manchester", "Birmingham",
      "Detroit", "Memphis", "Nashville", "Chicago",
      "New Orleans", "San Francisco", "Los Angeles", "New York",
      "Laurel Canyon", "Fillmore", "Boutique", "Boardwalk",
      "Flower Power", "Psychedelic", "Paisley", "Tie-Dye",
      "Velvet", "Satin", "Silver Screen", "Soho",
      "Electric", "Underground", "Counterculture", "Free Speech",
      "Civil Rights", "Space Race", "Summer of Love", "Moonshot",
      "Starlight", "Sundial", "Midnight", "Rainbow"
    ],
    nouns: [
      "Beat", "Twist", "Mashed Potato", "Watusi",
      "Hully Gully", "Frug", "Pony", "Locomotion",
      "Surf", "Soul", "Funk", "Blues",
      "Ballad", "Serenade", "Nocturne", "Rhapsody",
      "Reverie", "Lament", "Jubilee", "Fanfare",
      "Finale", "Promenade", "Medley", "Jamboree",
      "Jam", "Shout", "Bounce", "Romp",
      "Dream", "Heartbreak", "Revolution", "Satisfaction",
      "Daydream", "Sunshine", "Rain", "Thunder",
      "Mirage", "Reflections", "Odyssey", "Tomorrow"
    ],
    suffixes: [
      "(With Fuzz Guitar)",
      "(For Organ and Rhythm)",
      "(A Vocal Showcase)",
      "(With Brassy Accents)",
      "(A Folk Club Favorite)",
      "(For Small Combo)",
      "(With Close Harmony)",
      "(A Dance Floor Favorite)",
      "(With a Walking Bass)",
      "(A Radio Premiere)",
      "(For Fretboard and Bass)",
      "(With Rolling Percussion)",
      "(A Passionate Performance)",
      "(For Late-Night Listening)",
      "(With Bright Horns)",
      "(A Festival Selection)",
      "(For Acoustic Strings)",
      "(With Layered Vocals)",
      "(A Studio Experiment)",
      "(For Open-Air Dancing)",
      "(With Driving Rhythms)",
      "(A Live Club Recording)",
      "(For Piano and Drums)",
      "(A Solstice Celebration)",
      "(With Bold Arrangements)",
      "(A New Sound in Song)"
    ]
  },
  era_1970s: {
    prefixes: [
      "Rainbow Theatre", "Hammersmith Odeon", "Roundhouse", "The Spectrum",
      "Cow Palace", "Nassau Coliseum", "Cobo Hall", "Rockfield Studios",
      "Kezar Stadium", "Birmingham Town Hall", "Wembley Arena",
      "Trident Studios", "Island Studios", "Electric Lady",
      "Record Plant", "Criteria Studios", "Château d'Hérouville",
      "Caribou Ranch", "The Manor Studio", "Sigma Sound",
      "Sunset Marquis", "Topanga Canyon", "Studio 54",
      "Paradise Garage", "CBGB", "Max's Kansas City",
      "Bottom Line", "Knebworth Park", "Olympia Theatre",
      "Roxy Theatre", "Capitol Theatre", "Oakland Coliseum",
      "The Warehouse", "Trocadero Ballroom", "Santa Monica Civic",
      "Nippon Budokan", "The Agora", "Uptown Theatre",
      "The Armadillo", "The Catalyst"
    ],
    nouns: [
      "Concept Suite", "Side-Long Epic", "Symphonic Cycle", "Cosmic Voyage",
      "Phantom Concerto", "Chamber Rock", "Modular Dreams", "Analog Ritual",
      "Canterbury Tales", "Time Signature", "Odd Meter", "Polyrhythm",
      "Extended Coda", "Instrumental Passage", "Cadence in Seven", "Counterpoint",
      "Fugue State", "Sonic Architecture", "Orchestral Rock", "Guitar Summit",
      "Bass Odyssey", "Drum Solo", "Keyboard Concerto", "Funk Interlude",
      "Velvet Groove", "Southern Highway", "Country Balladry",
      "Reggae Meditation", "Dub Experiment", "Punk Manifesto", "Glam Spectacle",
      "Studio Mosaic", "Live Chronicle", "Final Movement", "Riff Cathedral",
      "Rhythm Laboratory", "Resonant Panorama", "Electric Masquerade",
      "Grand Finale", "Disco Revue"
    ],
    suffixes: [
      "(In Quadraphonic Sound)", "(With Mellotron Layers)", "(Featuring Modular Synthesizer)",
      "(An Extended Suite)", "(Recorded Live on Tour)", "(With Brass Arrangements)",
      "(Featuring Electric Piano)", "(A Symphonic Rock Cycle)", "(With Tape Echo)",
      "(In the Canterbury Style)", "(Featuring Guitar Solos)", "(With Analog Sequencing)",
      "(A Side-Long Composition)", "(Recorded at Electric Lady)", "(With String Orchestra)",
      "(Featuring Slap Bass)", "(A Live Arena Performance)", "(With Dub Effects)",
      "(In Four Movements)", "(Featuring Synthesizer Arpeggios)", "(With Horn Section)",
      "(An Instrumental Journey)", "(Recorded Direct to Tape)", "(With Extended Improvisation)",
      "(A Progressive Suite)", "(Featuring Multiple Keyboards)"
    ]
  },
  era_80s: {
    prefixes: [
      "Chromatic", "Nightshift", "Digital", "Downtown",
      "Laser Grid", "Arcade", "Chrome-Plated", "FM Stereo",
      "Downtown Express", "Voltage", "Midnight Circuit", "Afterburn",
      "Cassette", "Polaroid", "Downtempo", "Broadcast",
      "Pulsewave", "Electric Avenue", "Glass Tower", "Frequency",
      "Turbo", "Satellite", "Night Drive", "Signal Path",
      "Downtown Skyline", "Carbon Copy", "VHS", "Keytar",
      "Power Station", "Synth Module"
    ],
    nouns: [
      "Signal Runners", "Synth Operators", "Dance Mechanics",
      "Frequency Shift", "Midnight Drivers", "Circuit Breakers",
      "Stereo Society", "Pulse Makers", "Arcade Pilots",
      "Electric Company", "Rhythm Division", "Digital Assembly",
      "Night Operators", "Keytar Collective", "Bassline Unit",
      "Signal Architects", "Dancefloor Syndicate", "FM Players",
      "Voltage Crew", "Radio Operators", "Cassette Club",
      "Drum Machine Union", "Studio Command", "Synth Explorers",
      "After-Hours Assembly", "Pop Mechanics", "Beat Designers",
      "Satellite Players", "Rhythm Laboratory", "Stereo Operators"
    ],
    suffixes: [
      "Collective", "Ensemble", "Society", "Project",
      "Band", "Players", "Division", "Assembly",
      "Dance Company", "Sound Unit", "Studio Group",
      "Electronic Orchestra"
    ]
  },
  era_90s: {
    prefixes: [
      "The Crocodile", "OK Hotel", "The Off Ramp", "The Vogue Seattle",
      "The Showbox", "CBGB", "The Bowery Ballroom", "The 9:30 Club",
      "The Metro Chicago", "First Avenue", "The Empty Bottle", "The Garage London",
      "The Camden Falcon", "The Joiners", "King Tut's Wah Wah Hut", "The Boardwalk",
      "The Leadmill", "The Haçienda", "The Wedgewood Rooms", "The Paramount Theatre",
      "Sound City Studios", "Bear Creek Studios", "Bad Animals Studio", "London Bridge Studio",
      "Smart Studios", "Electrical Audio", "The Plant Studios", "Ocean Way Recording",
      "Capitol Studios", "Abbey Road Studios", "Rockfield Studios", "Pachyderm Studio",
      "Morrisound Recording", "Chateau du Pape", "A&M Studios", "Avatar Studios",
      "The Warehouse Studio", "Sawmills Studio", "Fort Apache Studios", "Treehouse Studio"
    ],
    nouns: [
      "Feedback Cathedral", "Flannel Kingdom", "Distorted Horizon",
      "Static Bloom", "Amplifier Dreams", "Concrete Flowers",
      "Fuzz Parade", "Rust Belt Elegy", "Velvet Distortion",
      "Ashtray Poetry", "Silver Lining", "Cracked Pavement",
      "Noise Architecture", "Suburban Myth", "Distant Sirens",
      "Borrowed Light", "Frayed Edges", "Cinderblock Dreams",
      "Empty Parking Lot", "After-Hours Confession", "Winter Mist",
      "Burnt Photograph", "Sidewalk Saints", "Basement Oracle",
      "Tin Foil Halo", "Paperback Ghosts", "Sour Cherries",
      "Dead Airwaves", "Spare Key", "Television Snow",
      "Velcro Heart", "Cigarette Weather", "Garage Gospel",
      "Cassette Archive", "Gravel Bed", "Rusty Cage",
      "Disarray Theory", "Bleach Horizon", "Tape Hiss", "Noise Complaint"
    ],
    suffixes: [
      "(Recorded Live in Seattle)", "(With Fuzz Guitar)", "(A Basement Recording)",
      "(Featuring Feedback)", "(On Four-Track Tape)", "(With Distorted Bass)",
      "(An Unplugged Session)", "(Recorded After Midnight)", "(With Room Reverb)",
      "(A Lo-Fi Mix)", "(Featuring Raw Vocals)", "(With Overdriven Guitars)",
      "(A Radio Session)", "(Recorded in One Take)", "(With Tape Hiss)",
      "(An Independent Release)", "(Featuring Live Drums)", "(With Layered Guitars)",
      "(A Rough Demo)", "(Recorded in the Garage)", "(With Noise Textures)",
      "(An Underground Pressing)", "(Featuring Fuzzy Leads)", "(With Dry Drums)",
      "(A Tour-Bus Recording)", "(The Original Indie Mix)"
    ]
  },
  era_2000s: {
    prefixes: [
      "CBGB", "Mercury Lounge", "Maxwell's", "The Troubadour",
      "The Metro", "The Fillmore", "The Knitting Factory", "The Continental",
      "The Viper Room", "The Casbah", "The Middle East", "The Earl",
      "The Joiners", "The Astoria", "The Underworld", "The Scala",
      "The Barrowlands", "The 40 Watt", "The Black Cat", "The Paradise",
      "The Bottleneck", "The Fireside Bowl", "The Warfield", "The Wiltern",
      "The Vic", "The Granada", "The Parish", "The Shelter",
      "The Masquerade", "The Recher", "The Trocadero", "The Forum",
      "The Depot", "The Haunt", "The Social", "The Warehouse",
      "The Palladium", "Irving Plaza", "The Bowery Electric", "The Blackbird"
    ],
    nouns: [
      "Transmission", "Blueprint", "Melodrama", "Manifest", "Parade",
      "Disarray", "Breakdown", "Fever", "Revolution", "Catastrophe",
      "Concussion", "Retribution", "Disorder", "Detonation", "Undertow",
      "Disconnection", "Combustion", "Rejection", "Devotion", "Deception",
      "Oblivion", "Pressure", "Momentum", "Excess", "Reckoning",
      "Resistance", "Disbelief", "Fracture", "Distraction", "Extinction",
      "Overstimulation", "Interference", "Malfunction", "Contagion",
      "Disintegration", "Implosion", "Fallout", "Sabotage", "Disappearance",
      "Insurrection"
    ],
    suffixes: [
      "(The Profile Page Upload)",
      "(Burned on a CD-R)",
      "(Ripped at 128 kbps)",
      "(The P2P Leak)",
      "(Live from the Sunset Strip)",
      "(The Tour Bus Bootleg)",
      "(Unmastered Rough Cut)",
      "(The Out-of-Print 7-Inch)",
      "(Acoustic at Load-In)",
      "(The Midnight Soundcheck)",
      "(Posted at 2 AM)",
      "(A Friendster Exclusive)",
      "(The LimeWire Version)",
      "(MiniDisc Transfer)",
      "(Uploaded Before Dawn)",
      "(The Bloghouse Edit)",
      "(A Message Board Favorite)",
      "(Leaked Before Release)",
      "(The Vans Circuit Rehearsal)",
      "(Tracked in a Bedroom)",
      "(The Flip-Phone Recording)",
      "(The Last.fm Obsession)",
      "(A Solo-Act Detour)",
      "(The Unlisted Account Track)",
      "(Roadtrip Mix Disc)",
      "(The Napster Archive)"
    ]
  },
  era_2010s: {
    prefixes: [
      "Tomorrowland", "Ultra Miami", "Coachella", "Electric Daisy Carnival",
      "Red Rocks", "The Gorge", "Printworks London", "Brooklyn Mirage",
      "Echostage", "Berghain", "Stereosonic", "Creamfields",
      "Electric Zoo", "Movement Detroit", "Shambhala", "Dekmantel",
      "Sonar Barcelona", "Primavera Sound", "Pitchfork Festival", "Outside Lands",
      "Lollapalooza", "Bonnaroo", "Glastonbury", "Bestival",
      "Parklife", "Awakenings", "Mysteryland", "DGTL Amsterdam",
      "CRSSD Festival", "The Warehouse Project", "Output Brooklyn", "Exchange LA",
      "Cielo New York", "The Arches Glasgow", "Amnesia Ibiza", "Pacha Ibiza",
      "Space Miami", "Fabric London", "Watergate Berlin", "Bootshaus Cologne"
    ],
    nouns: [
      "Frequency", "Spectrum", "Odyssey", "Algorithm", "Sanctuary",
      "Cascade", "Velocity", "Illusion", "Dimension", "Convergence",
      "Refraction", "Parallax", "Resonance", "Euphoria", "Continuum",
      "Threshold", "Atmosphere", "Expansion", "Perception", "Equilibrium",
      "Displacement", "Persistence", "Simulation", "Fractals", "Intuition",
      "Elevation", "Elsewhere", "Reverberation", "Singularity", "Dissolve",
      "Panorama", "Serenity", "Chronicles", "Monolith", "Aura",
      "Catalyst", "Zenith", "Labyrinth", "Metropolis", "Ascension"
    ],
    suffixes: [
      "(Uploaded to SoundCloud)",
      "(Recorded in a Bedroom)",
      "(The Festival VIP Mix)",
      "(Live at the Pop-Up Rave)",
      "(Streamed on Twitch)",
      "(The 320 kbps Leak)",
      "(Boiler Room Live Set)",
      "(Free Download on Bandcamp)",
      "(Uncompressed WAV Rip)",
      "(Premiered on Hype Machine)",
      "(Mixed on Studio Headphones)",
      "(A Tumblr Favorite)",
      "(Ripped from a Mixcloud Set)",
      "(Shared in a Group Chat)",
      "(The Dropbox Audio File)",
      "(A Late-Night Livestream)",
      "(The Sunset Mainstage Set)",
      "(Self-Released Online)",
      "(From the USB Exchange)",
      "(The Digital Bonus Track)",
      "(Posted Without a Tracklist)",
      "(The Discord Leak)",
      "(Mastered for Streaming)",
      "(Direct from the DAW)",
      "(The Secret Stem Package)",
      "(Recorded Live in Tokyo)"
    ]
  },
  era_2020s: {
    prefixes: [
      "Hör Berlin", "Nowadays Brooklyn", "Basement NY", "Fold London",
      "RSO Berlin", "Club Space Miami", "Knockdown Center", "Bossa Nova Civic",
      "KOKO London", "Hï Ibiza", "The Lot Radio", "Public Records",
      "The Cause London", "Good Room", "Sub Club Glasgow", "Tresor 2020",
      "Mutek Montreal", "Dekmantel Selectors", "Sónar By Night", "The Sultan Room",
      "Brooklyn Steel", "The Fonda Theatre", "The Novo LA", "Sound Nightclub LA",
      "The Midway SF", "Smartbar Chicago", "Paragon Brooklyn", "Warehouse on Watts",
      "Motion Bristol", "Fabric 2020", "Amnesia Terrace", "DC10 Ibiza",
      "De School Amsterdam", "Shelter Amsterdam", "Blitz Munich",
      "Robert Johnson Frankfurt", "Contact Tokyo", "Womb Tokyo",
      "Twitch Rave", "Bandcamp Live"
    ],
    nouns: [
      "Hyper-Velocity", "Data-Storm", "Speed-Run", "Club-Anthem", "Hard-Reset",
      "Error-Phase", "Frequency-Shift", "Sonic-Boom", "Pulse-Code", "Mosh-Chamber",
      "Launch-Vector", "Frame-Skip", "Buffer-Overflow", "Pixel-Drift", "Signal-Breach",
      "Motion-Loop", "Bit-Flip", "Render-Farm", "Codec-Fever", "Latency-Zero",
      "Packet-Loss", "Overclock-Run", "Input-Lag", "Drop-Rate", "Sync-Failure",
      "Digital-Stampede", "Low-End-Quake", "Kick-Pattern", "Vocal-Slice", "Tempo-Lock",
      "Sub-Circuit", "Clipping-Point", "Fader-Glitch", "Sample-Stack", "Hard-Cut",
      "Floor-Trigger", "Neural-Feedback", "Bass-Pressure", "Zero-Gravity", "Vapor-Lock"
    ],
    suffixes: [
      "(160 BPM Jersey Club Flip)",
      "(Sped-Up Vocal Edit)",
      "(Ripped from the For You Feed)",
      "(The Warehouse Live Session)",
      "(The Private Server Leak)",
      "(Bass Boosted to 160 BPM)",
      "(Drift Phonk Speed Edit)",
      "(Mastered for Wireless Headphones)",
      "(Four-on-the-Floor? Never)",
      "(The Unofficial Upload)",
      "(Clipped for Vertical Video)",
      "(A Loop Built for Replay)",
      "(Recorded After the Last Train)",
      "(The Lost Project File)",
      "(Crowd Audio from the Front Rail)",
      "(No Clean Version Exists)",
      "(Rendered at 2:17 AM)",
      "(The Extended Scroll Mix)",
      "(Compressed Until It Breaks)",
      "(One Take, No Safety Net)",
      "(The Algorithm Missed This)",
      "(A Screen Recording of a Screen Recording)",
      "(Unreleased Club Tool)",
      "(The Final Export Was Corrupted)",
      "(Made for the 3 AM Timeline)",
      "(Bassline Tested on Concrete)"
    ]
  },
  era_future: {
    prefixes: [
      "Neo-Tokyo Arcology", "Cydonia Outpost", "Europa Deep Trench", "Titan Cloud Station",
      "The Citadel Prime", "Kepler Nexus", "Luna Dome Alpha", "Proxima Habitat Seven",
      "Valles Marineris Vault", "Enceladus Cryoport", "Helios Ring Terminal", "Andromeda Exchange",
      "Ganymede Foundry", "Elysium Megastructure", "Callisto Night Port", "Tau Ceti Crown",
      "Olympus Mons Array", "The Meridian Spindle", "Sagittarius Gatehouse", "Acheron Orbital",
      "New Carthage Habitat", "Vega Transit Halo", "The Penrose Bastion", "Io Sulfur Gardens",
      "Artemis Transfer Deck", "The Kuiper Anchorage", "Altair Prism District", "Cerberus Dock Nine",
      "The Helix Enclave", "Phobos Relay Crown", "Mimas Ice Cathedral", "The Perseid Exchange",
      "Astraeus Cloud City", "The Nacre Biosphere", "Orpheus Gravity Well", "The Meridian Vault",
      "Hyperion Sky Foundry", "The Charon Terminus", "Zorya Glass Borough", "Vespera Mantle Pier"
    ],
    nouns: [
      "Chronostasis", "Phase-Lock", "Superposition", "Decoherence", "Vacuum-Fluctuation",
      "Causal-Loop", "Dimensionality", "Wavefunction-Collapse", "Eigenstate-Shift", "Fermion-Field",
      "Boson-Condensate", "Isotope-Decay", "Afterimage-Echo", "Synchronicity-Pulse", "Periapsis-Vector",
      "Aphelion-Run", "Redshift-Horizon", "Blueshift-Cascade", "Lagrange-Point", "Helicity-Matrix",
      "Cyber-Genesis", "Tachyon-Storm", "Gravity-Collapse", "Zero-G-Simulation", "Sub-Space-Relay",
      "Thermal-Inversion", "Event-Cascade", "Quantum-Tunnel", "Neutron-Flux", "Singularity-Gate",
      "Antimatter-Drive", "Ion-Propulsion", "Stellar-Corona", "Plasma-Containment", "Chrono-Disruption",
      "Aether-Drift", "Fermata-Loop", "Muon-Lattice", "Casimir-Shear", "Planck-Interval"
    ],
    suffixes: [
      "(Encoded in a Memory Crystal)",
      "(Captured by Autonomous Probes)",
      "(Live from the Outer Expanse)",
      "(Neural-Link Direct Feed)",
      "(Restored from a 31st Century Archive)",
      "(Mixed in Weightless Acoustics)",
      "(Broadcast Beyond Known Space)",
      "(Recovered from an Ancient Machine)",
      "(Rendered in Photonic Sound)",
      "(Captured at Causal Rupture)",
      "(Synced to a Pulsar Metronome)",
      "(Decoded from a Tachyon Burst)",
      "(Live Beneath an Icebound Ocean)",
      "(Rebuilt by Machine Intuition)",
      "(Mixed inside a Null Chamber)",
      "(Routed Through Folded Space)",
      "(Archived in a Solar Library)",
      "(Heard Across Nine Dimensions)",
      "(Remastered in Absolute Silence)",
      "(Direct from the Unmapped Frontier)",
      "(Generated by a Distributed Mind)",
      "(Recorded at the Temporal Boundary)",
      "(Broadcast from a Cloud Kingdom)",
      "(Extracted from a Muon Trace)",
      "(Synchronized with a Magnetar Clock)",
      "(Preserved in the Deep-Time Repository)"
    ]
  },

  genre_ambient: {
    prefixes: ["Biosphere", "Celestial", "Silent-Ocean", "Ethereal", "Infinite", "Deep-Chamber", "Solar-Wind", "Faded-Tape", "Warm-Drone", "Drift-Plateau", "Subtle-Hymn", "Distant-Echo"],
    nouns: ["Drift", "Atmosphere", "Expanse", "Tides", "Tapes", "Horizon", "Frequencies", "Waves", "Sanctuary", "Plateau", "Memories", "Silence", "Contours", "Stillness"],
    suffixes: ["Recordings", "Soundscapes", "Studies", "Vol. 1", "Solitude"]
  },
  genre_lofi: {
    prefixes: [
      "The Rainy Window Café", "Maple Street Attic", "The Paperback Nook", "Cedarwood Listening Room", "The Last Bus Shelter",
      "Sunday Kitchen Radio", "The Upstairs Study", "Willow Lane Bookshop", "The Blue Teapot", "Old Brick Conservatory",
      "The Lantern Reading Room", "Mossbank Cottage", "The Midnight Laundrette", "The Corner Record Shop", "Pinecone Coffeehouse",
      "The Faded Post Office", "The Orchard Garden Shed", "The Quiet Stairwell", "The Wool Blanket Parlor", "The Window Seat Inn",
      "The Riverside Footbridge", "The Paper Moon Library", "The Amber Desk", "The Hollow Tree Cabin", "The Sunday Flea Market",
      "The Backroom Bookstall", "The Hearthstone Kitchen", "The Covered Bus Stop", "The Rainwater Greenhouse", "The Dusty Solarium",
      "The Old Cinema Balcony", "The Blue Hour Diner", "The Pigeon Loft", "The Seaside Guestroom", "The Candlewick Workshop",
      "The Garden Gatehouse", "The Secondhand Book Café", "The Birchwood Porch", "The Evening Tram Depot", "The Quiet Courtyard"
    ],
    nouns: [
      "Tape-Hiss Reverie", "Rainfall Interlude", "Lamplight Memories", "Pencilmark Waltz", "Coffee-Ring Elegy",
      "Sleeve-Note Confession", "Woolgathering", "Pavement Reflections", "Windowpane Studies", "Crumpled-Letter Suite",
      "Creaking-Floor Sonata", "Dust-Mote Variations", "Paperback Reverberation", "Kitchen-Clock Fugue", "Fireside Nocturne",
      "Puddlelight Etude", "Faded-Photograph Rondo", "Hearthside Intermission", "Rain-Gutter Lull", "Pillow-Seam Sonata",
      "Postmark Variations", "Mothwing Serenade", "Tea-Stain Nocturne", "Attic-Beam Rhapsody", "Footstep Cadence",
      "Curtain-Sway Study", "Inkblot Refrain", "Duskbound Intermezzo", "Hollow-Room Meditation", "Cobbled-Lane Passacaglia",
      "Porchlight Reverie", "Paper-Crane Andante", "Sleepless Minuet", "Old-Clock Meditation", "Rainwashed Scherzo",
      "Frosted-Glass Canon", "Candlewax Variations", "Half-Read Epilogue", "Sleeve-Fold Elegy", "Sunday-Morning Adagio"
    ],
    suffixes: [
      "(Recorded Beside an Open Window)",
      "(For the Walk Home in Light Rain)",
      "(A Side Street After Closing)",
      "(Found Between the Book Pages)",
      "(Looped Until the Kettle Whistles)",
      "(A Quiet Room Above the Bakery)",
      "(Dust Gathered on the Tape Deck)",
      "(Written During the Last Bus Ride)",
      "(Soft Focus from an Old Photograph)",
      "(For the Hours Before Sunrise)",
      "(A Small Light Left On)",
      "(Rain on the Fire Escape)",
      "(Notes from a Borrowed Notebook)",
      "(The House Settles After Midnight)",
      "(Recorded Under a Wool Blanket)",
      "(A Window Facing the Courtyard)",
      "(For a Letter Never Sent)",
      "(The Record Plays in Another Room)",
      "(A Long Afternoon Without Plans)",
      "(Collected from the Coat Pocket)",
      "(Steam Rising from a Blue Mug)",
      "(The Streetlights Come On Slowly)",
      "(A Pencil Left Beside the Radio)",
      "(Faint Voices Through the Floorboards)",
      "(The Last Page Before Sleep)",
      "(An Unhurried Sunday Evening)"
    ]
  },
  genre_synthwave: {
    prefixes: ["Vector-Run", "Midnight-Cruiser", "Electric-Drive", "Miami-Shore", "Chrome-Grid", "Highway-One", "Turbo-Testarossa", "Retro-Wave", "Laser-Beam", "Sunset-Coast", "Pacific-Drift", "Outrun-86"],
    nouns: ["Reflections", "Transmission", "Lines", "Cruiser", "Drive", "Nights", "Horizon", "Voltage", "Mirage", "Overdrive", "Starlight", "Youth", "Speedway", "Telemetry"],
    suffixes: ["1984", "Night Drive", "Cruising", "Express", "Turbo Mix"]
  },
  genre_punk: {
    prefixes: ["Raw-Power", "Broken-Bottle", "Safety-Pin", "Public-Threat", "Riot-Squad", "Negative-Zero", "Toxic-Waste", "Plastic-Grave", "Bitter-End", "Sewer-Rebels", "Blitz-Krieg", "Sonic-Boom"],
    nouns: ["Youth", "Threat", "Riot", "Lines", "Chaos", "Spits", "Chains", "Wreck", "Brigade", "Noise", "Rebels", "Scum", "Misfits", "Anarchy"],
    suffixes: ["EP", "Live", "Anthems", "Uncut", "7-Inch"]
  },
  genre_hiphop: {
    prefixes: ["Golden-Era", "Late-Night-Cipher", "Raw-Vinyl", "Urban-Concrete", "Smooth-Cadence", "Heavyweight", "Classic-Cut", "Electric-Wire", "Borough-Block", "Uptown-Stash", "Vintage-SP", "Solar-Flow"],
    nouns: ["Transmission", "Chronicles", "Groove", "Flow", "Rhyme", "Beats", "Empire", "Knights", "Block", "Dynasty", "Cipher", "Tribe", "Monarchs", "Cartridge"],
    suffixes: ["LP", "Vol. 1", "Mixtape", "Classics", "Crate Cut"]
  },
  genre_disco: {
    prefixes: ["Studio-54", "Electric-Slide", "Satin-Sheets", "Velvet-Rope", "Boogie-Fever", "Silver-Sequin", "Midnight-Hustle", "Hot-Summer", "Glitter-Ball", "Champagne-Tower", "Cosmic-Strings"],
    nouns: ["Memories of Tomorrow", "Sensation", "Fever", "Express", "Dancers", "Magic", "Groove", "Symphony", "Starlight", "Reflections", "Hustle", "Youth", "Inferno", "Extravaganza"],
    suffixes: ["Special", "All Night", "Extravaganza", "Remix", "12-Inch"]
  },
  genre_metal: {
    prefixes: ["Obsidian", "Ironclad", "Sulfur-Forge", "Abyssal-Chasm", "Savage-Wrath", "Morbid-Grave", "Thunder-Strike", "Cinder-Altar", "Steel-Blade", "Venomous", "Grim-Sepulcher", "Blood-Omen"],
    nouns: ["Wrath", "Reaper", "Blade", "Throne", "Hammer", "Eclipse", "Serpent", "Crypt", "Beast", "Fang", "Storm", "Lines", "Colossus", "Leviathan", "Bastion"],
    suffixes: ["Overkill", "Legion", "Assault", "Rising", "Decimation"]
  },
  genre_house: {
    prefixes: ["Deep-Soul", "Late-Night-Warehouse", "Chicago-Track", "Roland-909", "Filter-Sweep", "Vocal-Chop", "Underground-Vibe", "Rhythm-Code", "Metro-Garage", "Classic-Groove", "Basement-Stabs"],
    nouns: ["Transmission", "Sessions", "Anthem", "Underground", "Movement", "Vibe", "Motion", "Jack", "Express", "Reflections", "Sound", "Lines", "Stabs"],
    suffixes: ["Club Mix", "Dub", "Sessions", "Vol. 1", "Maxi Single"]
  },
  genre_techno: {
    prefixes: ["Modular-Patch", "Industrial-Plant", "Sub-Zero", "Monolith-Base", "Static-Pulse", "Concrete-Slab", "Phase-Shift", "Berlin-Bunker", "Vector-Field", "Machine-Signal", "Terminal-Axis"],
    nouns: ["Transmission", "Sequence", "Signal", "Frequency", "Sector", "System", "Terminal", "Axis", "Matrix", "Warehouse", "Drift", "Lines", "Generator"],
    suffixes: ["Output", "Protocol", "Unit 1", "Construct", "Remix"]
  },
  genre_jazz: {
    prefixes: ["Bebop-Hour", "Blue-Note", "Crescent-City", "Velvet-Tone", "Indigo-Mood", "Autumn-Solitude", "Harlem-Twilight", "Cool-Breeze", "Midnight-Session", "Modal-Scales", "Monkish-Harmony"],
    nouns: ["Horizons", "Moods", "Session", "Swing", "Standard", "Solos", "Memories", "Drift", "Note", "Tides", "Frequencies", "Lines", "Cadence"],
    suffixes: ["Quartet", "Trio", "Sessions", "Live", "Recordings"]
  },
  genre_funk: {
    prefixes: ["Mojo-Strut", "Atomic-Groove", "Heavy-Foot", "Pocket-Grease", "Electric-Clav", "Chocolate-Milk", "Solid-Bass", "Superfly", "Solar-Flare", "Funky-Drummer", "Wah-Wah-Pedal"],
    nouns: ["Express", "Strut", "Machine", "Horns", "Factory", "Jam", "Stomp", "Rhythm", "Section", "Players", "Groove", "Slap", "Backbone", "Locomotive"],
    suffixes: ["Express", "Experience", "Vol. 1", "All Stars", "7-Inch"]
  },
  genre_grunge: {
    prefixes: ["Rusty-Nail", "Bleach-Stain", "Fuzz-Pedal", "Mud-Flap", "Bitter-Marrow", "Blind-Furnace", "Raw-Subpop", "Screaming-Trees", "Sludge-Bucket", "Flannel-Shirt", "Cardboard-Box", "Hollow-Cellar"],
    nouns: ["Bloom", "Garden", "Season", "Drift", "Postcards", "Shovel", "River", "Drain", "Needle", "Stain", "Gravity", "Lines", "Marrow", "Furnace"],
    suffixes: ["Sessions", "B-Sides", "Demos", "Unplugged", "Sub-Pop 7"]
  },
  genre_shoegaze: {
    prefixes: ["Glider-Drop", "Pale-Reflection", "Velvet-Tone", "Shimmering-Delay", "Lush-Gauze", "Swirling-Echo", "Reverse-Reverb", "Soft-Focus", "Ethereal-Sunken", "Halcyon-Days", "Slow-Dive"],
    nouns: ["Drift", "Bloom", "Halo", "Mist", "Daze", "Echoes", "Horizon", "Breeze", "Waves", "Whirr", "Reflections", "Lines", "Tremolo", "Gossamer"],
    suffixes: ["Frequencies", "EP", "Reverb", "Tapes", "Volume 1"]
  },
  genre_dnb: {
    prefixes: ["Amen-Break", "Velocity-Roll", "High-Pressure", "Renegade-Hardware", "Liquid-Sub", "Stealth-Fighter", "174-Torque", "Jungle-Fever", "Hyper-Drive", "Voodoo-Rhythm", "Sub-Bassline"],
    nouns: ["Transmission", "Roller", "Chop", "Force", "Bass", "Shakedown", "Motion", "Pulse", "Lines", "Break", "Velocity", "Impact", "Turbine"],
    suffixes: ["VIP", "Rollers", "Remix", "Pressure", "White Label"]
  },
  genre_dubstep: {
    prefixes: ["Sub-Sonic", "Heavy-Weight", "Low-Frequency", "Iron-Trench", "Dark-Chamber", "Seismic-Rumble", "Wobble-Plate", "Sub-Zero", "Oscillate-Wave", "Impact-Crater", "Shockwave"],
    nouns: ["Pressure", "Transmission", "Frequency", "Weight", "Grind", "Impact", "Drop", "Vibration", "Shock", "Subwoofer", "Lines", "Gravity", "Chamber"],
    suffixes: ["Sub-Bass", "Pressure", "Drop", "Heavy", "Dubplate"]
  },
  genre_hyperpop: {
    prefixes: [
      "The Pixel Palace", "Bubblegum Terminal", "Chrome Carousel", "Sugar Circuit Arcade", "Mirrored Ballroom",
      "Prism Motel", "The Raster Garden", "Velvet Modem Lounge", "Candyglass Pavilion", "The Codec Club",
      "Static Promenade", "Digital Dollhouse", "The Glitter Atrium", "Laser Ribbon Theater", "Plastic Halo Plaza",
      "The Fractal Boutique", "Mylar Rooftop", "The Neon Conservatory", "Subpixel Station", "The Frequency Hotel",
      "Chromatic Funhouse", "The Synthetic Pier", "Pixel Orchard", "The Voltage Chapel", "Prismatic Skylounge",
      "The Circuit Cabaret", "Sugarfoil Casino", "The Hologram Nursery", "The Modulation Garden", "Glassbyte Ballroom",
      "The Candywire Exchange", "Rasterlight Terrace", "The Microtone Pavilion", "The Electric Aquarium", "The Phaseglass Atrium",
      "The Kinetic Parlor", "The Digital Aviary", "The Polychrome Arcade", "The Bitrate Pavilion", "The Luminous Switchyard"
    ],
    nouns: [
      "Sugar-Architecture", "Pixel-Fever", "Synthetic-Euphoria", "Chromatic-Overload", "Plastic-Dreamscape",
      "Raster-Paradise", "Codec-Romance", "Bubblegum-Mechanism", "Fractal-Heartache", "Prism-Disorder",
      "Velvet-Algorithm", "Digital-Infatuation", "Mylar-Fantasy", "Subpixel-Serenade", "Voltage-Whiplash",
      "Candyglass-Illusion", "Microtone-Mirage", "Frequency-Vertigo", "Circuit-Limerence", "Polyphase-Delirium",
      "Glitter-Entropy", "Holographic-Longing", "Bitrate-Ballet", "Modulation-Meltdown", "Chromaflux-Ritual",
      "Silicon-Swoon", "Neon-Disarray", "Phaseglass-Paradox", "Prismatic-Aftermath", "Pixelated-Devotion",
      "Satin-Overdrive", "Electroplush-Myth", "Codec-Carnival", "Hyperreal-Confession", "Laserlace-Phantasm",
      "Sugarfoil-Symmetry", "Raster-Rapture", "Digital-Vertigo", "Glitch-Palimpsest", "Chromatic-Excess"
    ],
    suffixes: [
      "(Compressed Beyond Recognition)",
      "(A Love Letter to Broken Pixels)",
      "(Broadcast from the Candy Circuit)",
      "(Mixed at Maximum Saturation)",
      "(Recovered from a Glitter Cache)",
      "(Rendered in Synthetic Silk)",
      "(Too Bright for the Mainframe)",
      "(A Thousand Colors Out of Phase)",
      "(Transmitted Through Plastic Dreams)",
      "(The Arcade Never Sleeps)",
      "(Distortion in Pastel)",
      "(A Heartbeat in the Codec)",
      "(Sequenced for Imaginary Friends)",
      "(Lost Inside the Raster Garden)",
      "(Every Frequency Is Blushing)",
      "(A Mirage with Perfect Timing)",
      "(The Velvet Modem Sessions)",
      "(Designed to Overload)",
      "(One More Pixel Before Dawn)",
      "(A Carousel of False Memories)",
      "(Sugar-Coated Signal Failure)",
      "(The Dollhouse Transmission)",
      "(All the Lights Are Artificial)",
      "(An Error in the Love Algorithm)",
      "(Too Many Colors to Feel)",
      "(The Last Dance in the Arcade)"
    ]
  },
  genre_industrial: {
    prefixes: [
      "The Abattoir Floor", "Blacksite Nine", "The Rivet Factory", "Concrete Cathedral", "The Rusted Gantry",
      "Foundry District", "The Boiler Annex", "Terminal Works", "The Cinder Plant", "Steelworks Basement",
      "The Pressure Chamber", "The Shuttered Mill", "The Scrap Exchange", "The Iron Depot", "Redline Assembly",
      "The Cooling Tower", "The Freight Elevator", "The Furnace Gallery", "The Machine Hall", "The Salvage Yard",
      "The Loading Dock", "The Chainworks", "The Turbine House", "The Refinery Floor", "The Bunker Workshop",
      "The Hazard Bay", "The Smelter Wing", "The Demolition Lot", "The Compressor Room", "The Switchyard",
      "The Rivet Exchange", "The Blackened Warehouse", "The Pressure Works", "The Foundry Basement", "The Wrecking Yard",
      "The Ironworks Tunnel", "The Rail Siding", "The Scrap Furnace", "The Containment Block", "The Machine Depot"
    ],
    nouns: [
      "Assembly Line Mass", "Rustbelt Requiem", "Hydraulic Gospel", "Smokestack Liturgy", "Rivetstorm Anthem",
      "Pressure Point Suite", "Foundry Elegy", "Concrete Overdrive", "Scrapyard Nocturne", "Boilerplate Psalm",
      "Iron Lung Sonata", "Wreckage Procession", "Factory Floor Ritual", "Chrome Funeral", "Machine Age Dirge",
      "Cinderblock Hymn", "Steel-Toe Ballet", "Sootfall Overture", "Chainlink Rhapsody", "Blacksite Lament",
      "Anvilheart March", "Turbine Requiem", "Welding Arc Dream", "Pistonfire Suite", "Corrosion Cantata",
      "Shrapnel Serenade", "Freightline Fugue", "Terminal Velocity", "Scrapheap Symphony", "Razorwire Interlude",
      "Blast Radius Ballad", "Overpressure Ritual", "Foundrylight Reprise", "Deadweight Cadence", "Hardline Elegy",
      "Servo-Motor Psalm", "Grindhouse Overture", "Oilskin Testament", "Redline Processional", "Last Shift Lullaby"
    ],
    suffixes: [
      "(Built to Outlast the Sirens)",
      "(A Manual for Mechanical Collapse)",
      "(Recorded Beneath the Assembly Floor)",
      "(No Safety Switches Remain)",
      "(Songs from the Containment Wing)",
      "(The Night Shift Never Ends)",
      "(All Systems Running Hostile)",
      "(A Field Report from the Wreckage)",
      "(Where the Warning Lights Burn)",
      "(The Sound of Structural Failure)",
      "(Instructions for a Controlled Demolition)",
      "(Nothing Moves Without Permission)",
      "(A Catalogue of Broken Machines)",
      "(The Workers Have Left the Building)",
      "(One Last Cycle Before Shutdown)",
      "(Every Exit Has Been Welded)",
      "(A Study in Mechanical Violence)",
      "(The Factory Dreams in Fragments)",
      "(Under the Weight of the Gantry)",
      "(No Signal Beyond the Perimeter)",
      "(A Chronicle of Failed Safeguards)",
      "(The Floor Is Still Vibrating)",
      "(The Furnace Keeps Its Own Time)",
      "(An Inventory of Missing Components)",
      "(The Sirens Start at Daybreak)",
      "(Maintenance Is No Longer Possible)"
    ]
  },
  genre_emo: {
    prefixes: ["Midwest-Emo", "Mineral-Chords", "Sunny-Day", "Polaroid-Shot", "Letters-To-You", "Faded-Diary", "Quiet-Sob", "Autumn-Leaves", "Heartstrings", "Summer's-End", "Porch-Light"],
    nouns: ["Letters", "Diary", "Postcards", "Memories", "Sunday", "Summer", "Promise", "Day", "Lines", "Heart", "Drift", "Chords", "Basement"],
    suffixes: ["LP", "Demos", "Acoustic", "Part 1", "7-Inch"]
  },
  genre_reggaeton: {
    prefixes: ["Dembow-Heavy", "Barrio-Fino", "Caribe-Heat", "Calle-Ocho", "Fuego-Lento", "Ritmo-Puro", "Perreo-Intenso", "Playa-Noches", "Bravos-Del-Beat", "Dinamita-Viva", "Sandungueo"],
    nouns: ["Flow", "Ritmo", "Reyes", "Dinamita", "Caliente", "Fuego", "Riddim", "Noches", "Sabor", "Vibra", "Bandoleros", "Fiesta", "Caribe"],
    suffixes: ["Vol. 1", "Mundial", "Edición Especial", "Urbano", "Remix"]
  },
  genre_afrobeat: {
    prefixes: ["Lagos-Nights", "Fela-Groove", "Sahara-Gold", "Highlife-Horns", "Royal-Ancestors", "Talking-Drum", "Sun-Drenched", "Poly-Rhythm", "Palm-Wine", "Jubilee-Sound", "Celebration-Day"],
    nouns: ["Groove", "Highlife", "Horns", "Beats", "Rhythm", "Kingdom", "Jubilee", "Polyrhythm", "Dance", "Celebration", "Crown", "Tides", "Shrine"],
    suffixes: ["Orchestra", "Live", "Celebration", "Sound", "Sessions"]
  },
  genre_country: {
    prefixes: ["Copperhead-Road", "Outlaw-Band", "Timber-Creek", "Prairie-Wind", "Lone-Star", "Whiskey-Barrel", "Red-Dirt", "Broken-Saddle", "Silverado", "Pine-Mountain", "Wild-Rambler"],
    nouns: ["Postcards", "Trail", "Ridge", "Pines", "Canyon", "Creek", "River", "Ramblers", "Boots", "Spurs", "Saddles", "Memories", "Holler"],
    suffixes: ["Ballads", "Sessions", "Songs", "Acoustic", "Anthology"]
  },
  genre_postrock: {
    prefixes: ["Crescendo-Swell", "Monolithic-Rise", "Glacial-Pace", "Silent-Sky", "Distant-Horizon", "Autumn-Swell", "Signal-Tower", "Echoes-Of-Earth", "Winter-Drift", "Infinite-Peak", "Subconscious-Flight"],
    nouns: ["Drift", "Horizon", "Astronauts", "Sky", "Flight", "Mountain", "Swell", "Orchestra", "Monument", "Transmission", "Lines", "Echoes", "Avalanche"],
    suffixes: ["Movement I", "Symphony", "Crescendo", "Passage", "Suite"]
  },
  genre_vaporwave: {
    prefixes: ["Mallsoft-Lounge", "Marble-Plaza", "Pastel-Sunrise", "Crystal-Atrium", "Luxury-Elevator", "Macintosh-Plus", "Dream-State", "Prism-Aesthetic", "Oasis-Breeze", "Sunset-Casino", "Blank-Cassette"],
    nouns: ["Plaza", "Cascades", "Shopper", "Windows", "Fantasy", "Aesthetic", "Sunset", "Casino", "Mirage", "Breeze", "Palms", "Reflections", "Atrium"],
    suffixes: ["Corporation", "Online", "Edition", "System", "Retail"]
  },
  genre_chiptune: {
    prefixes: [
      "Sublevel Bunker", "Midtown Passage", "Pinball Mezzanine", "Basement Midway",
      "Tilt Room", "Boardwalk Pavilion", "Nightshift Funhouse", "Downtown Arcade Center",
      "Prize Kiosk", "Banknote Counter", "Marquee Lounge", "Glass Vestibule",
      "Copper Promenade", "Recessed Den", "Northside Hall", "Front Row",
      "Central Concourse", "Backroom Corner", "Bodega", "Pizza Parlor",
      "Bowlarama", "Skate Rink", "Rollerdome", "Harborside Ballroom",
      "Riverside Esplanade", "Grand Atrium", "Balcony Landing", "Service Floor",
      "Terminal Depot", "Warehouse Bay", "Retail Corridor", "Main Street Station",
      "Outer Terrace", "Brick Factory", "South Annex", "West End Plaza",
      "Eastside Gallery", "Foundry Workshop", "Neon Alcove", "Capitol Rotunda"
    ],
    nouns: [
      "Tracker Symphony", "Silicon Concerto", "Luminance Overture", "Arpeggio Passacaglia",
      "PSG Serenade", "Squarewave Sonata", "SID Variations", "Monophonic Divertimento",
      "Beeper Canticle", "Multivoiced Prelude", "Pulse-Tone Rondo", "Wavetable Rhapsody",
      "Low-Res Nocturne", "Programmable Elegy", "Dual-Channel Hymn", "Harmonic Mass",
      "Tone-Generator Waltz", "Algorithmic Madrigal", "Binary Fugue", "Interleaved Canon",
      "Firmware Toccata", "Arpeggiator Motet", "Hexadecimal Balladry", "Synthesizer Requiem",
      "Pitched Intermezzo", "Choral Soundscape", "Cadence In Four", "Counterpoint Study",
      "Memory Capriccio", "Tone-Burst Mazurka", "Step-Time Partita", "Wave-Cycle Chorale",
      "Resonator Epilogue", "Wire-Wrap Invention", "Data-Stream Cantata", "Sync-Error Scherzo",
      "Current-Fed Dirge", "Truncated Suite", "Sonorous Finale", "Microtonal Meditation"
    ],
    suffixes: [
      "(Lights Out)",
      "(Floor Clearing)",
      "(Midnight Shift)",
      "(Empty Hall)",
      "(Fluorescent Bulbs)",
      "(Machine Humming)",
      "(Headphone Jack)",
      "(Master Tape 1986)",
      "(Quarters Spent)",
      "(Saturday Mornings)",
      "(Dashboard Tape)",
      "(Next Room)",
      "(Direct Cassette)",
      "(Silent Arcade)",
      "(Suburban Plaza After Dark)",
      "(Tokens Running Out)",
      "(Last Train Home)",
      "(Night Attendant)",
      "(July Receipt)",
      "(Attract Mode)",
      "(Solitary Game Room)",
      "(Power Cut)",
      "(Private Session)",
      "(Monitor Phosphor)",
      "(Linoleum Footsteps)",
      "(Season Closing)"
    ]
  },
  "genre_trip-hop": {
    prefixes: ["Bristol-Sound", "Smoky-Lounge", "Velvet-Fog", "Shadow-Play", "Down-Tempo", "Dark-Room", "Blue-Rain", "Echo-Chamber", "Midnight-Static", "Vinyl-Crack", "Subconscious-Noir"],
    nouns: ["Transmission", "Lounge", "Frequencies", "Beats", "Rain", "Strings", "Echoes", "Attack", "Velvet", "Rooms", "Drift", "Lines", "Shadow"],
    suffixes: ["Sessions", "After Hours", "Downtempo", "EP", "Noir"]
  },
  genre_ska: {
    prefixes: ["Two-Tone-Checker", "Kingston-Town", "Mighty-Horns", "Rude-Boy-Style", "All-Stars-Band", "Madness-Beat", "Reel-Skank", "Skankin'-Foot", "Trojan-Records", "Brass-Blast", "Offbeat-Chank"],
    nouns: ["Stomp", "Horns", "Skankers", "Beat", "Brass", "Skank", "Rhythm", "Jumpers", "All-Stars", "Pickitup", "Groove", "Lines", "Checkers"],
    suffixes: ["Party", "Live", "Special", "All-Nighter", "EP"]
  },
  genre_classical_fantasy: {
    prefixes: [
      "Marble Vestibule", "Opal Conservatory", "Basalt Chapel", "Lapis Gallery", "Ivory Rotunda",
      "Copper Cloister", "Porcelain Playhouse", "Jet Pavilion", "Jade Refectory", "Granite Amphitheatre",
      "Amber Basilica", "Cedar Scriptorium", "Willow Observatory", "Cypress Chapterhouse", "Laurel Colonnade",
      "Garnet Reliquary", "Quartz Sanctuary", "Topaz Solarium", "Beryl Archive", "Flint Cathedral",
      "Mossy Terrace", "Reed Hall", "Velvet Ballroom", "Pearl Spire", "Luminous Vault",
      "Ashen Keep", "Juniper Garden", "Cobalt Tower", "Bronze Consistory", "Pomegranate Alcazar",
      "Indigo Arcade", "Heather Lodge", "Firwood Alcove", "Tapestry Dome", "Rainwater Bridge",
      "Saffron Annex", "Hollow Stair", "Winding Causeway", "Thistle Maze", "Ochre Labyrinth"
    ],
    nouns: [
      "Voyager Ballad", "Midnight Nocturne", "Serpent Lament", "Gauzy Variations", "Circlet Firmament",
      "Prophet Dream", "Paleash Reverie", "Wyrm Procession", "Winterglass Elegy", "Firebird Testament",
      "Hidden Runes Suite", "Radiant Prophecy", "Triple Befuddlement", "Griffin Overture", "Empyrean Masquerade",
      "Bramble Waltz", "Hymn Kingdoms", "Infinite Pilgrimage", "Azure Oath", "Highland Rhapsody",
      "Regnant Coronation", "Verdant Panorama", "Timeless Dominion", "Sacred Quest", "Cometfall Chronicle",
      "Obsidian Fanfare", "Haze Epochs", "Daybreak Sonata", "Gossamer Vespers", "Realm Farewell",
      "Echoing Madrigal", "Moonflower Concerto", "Chant Amnesia", "Rondo Etude", "Auroral Canticle",
      "Glacial Saga", "Ancient Lullaby", "Spectral Scherzo", "Nameless Dirge", "Fading Requiem"
    ],
    suffixes: [
      "(Beyond Meridian)",
      "(Beneath Northern Lights)",
      "(Atlas Uncharted Waters)",
      "(Where Muted Chimes Resound)",
      "(Fragments Far Horizon)",
      "(Treasury Unremembered Measures)",
      "(Whispers Remote Shore)",
      "(Passage Through Stillness)",
      "(Cartographer Soliloquy)",
      "(Pilots Evening)",
      "(Lantern Fog)",
      "(Unseen Constellation)",
      "(Catalogue Vanishing Colors)",
      "(Unopened Letter)",
      "(Shape Absence)",
      "(Rivers Meet Sand)",
      "(Study Reverberation)",
      "(Under Unfamiliar Skies)",
      "(Record Vanished Roads)",
      "(Edge Memory)",
      "(Unspoken Conversation)",
      "(Chart Faraway Provinces)",
      "(When Carillons Fall Quiet)",
      "(Geometry Silence)",
      "(Glimpse Elsewhere)",
      "(Wake Footsteps)"
    ]
  }
};

const DEFAULT_ALBUM_VOCABULARY = {
  prefixes: ["Memories", "Parallel", "Subconscious", "Late-Night", "Faded", "Electric", "Zero-Point", "Sonic", "Golden", "Velvet-Tone", "Cosmic", "Obsidian"],
  nouns: ["Tomorrow", "Lines", "Drift", "Reflections", "Transmission", "Postcards", "Youth", "Gravity", "Retrograde", "Bloom", "Echoes", "Horizons", "Sanctuary"],
  suffixes: ["Vol. 1", "Sessions", "Deluxe", "Edition", "Remastered"]
};

function assembleAlbumTitle(bin?: BinCategory, year?: number): string {
  const vocab = (bin && ALBUM_VOCABULARIES[bin.id]) || DEFAULT_ALBUM_VOCABULARY;
  const prefix = pickCompatible(vocab.prefixes, "");
  const noun = pickCompatible(vocab.nouns, prefix);
  const hasSuffix = Math.random() > 0.6 && vocab.suffixes && vocab.suffixes.length > 0;
  let suffix = "";
  if (hasSuffix && vocab.suffixes) {
    const raw = pickCompatible(vocab.suffixes, `${prefix} ${noun}`).trim();
    if (raw) suffix = raw.startsWith("(") ? ` ${raw}` : ` (${raw})`;
  }
  return `${prefix} ${noun}${suffix}`.replace(/\s+/g, " ").trim();
}

export function pickAlbumTitle(bin?: BinCategory, year?: number): string {
  let candidate = assembleAlbumTitle(bin, year);
  for (let attempt = 0; attempt < 10; attempt++) {
    if (!recentAlbumTitlesHistory.includes(candidate)) {
      break;
    }
    candidate = assembleAlbumTitle(bin, year);
  }
  recentAlbumTitlesHistory.push(candidate);
  if (recentAlbumTitlesHistory.length > 100) {
    recentAlbumTitlesHistory.shift();
  }
  return candidate;
}

export const TRACK_VOCABULARIES: Record<
  string,
  { prefixes: string[]; nouns: string[]; suffixes?: string[] }
> = {
  era_1920s: {
  "prefixes": [
    "Brazen",
    "Ritzy",
    "Swanky",
    "Snappy",
    "Dapper",
    "Jaunty",
    "Rowdy",
    "Racy",
    "Dizzy",
    "Giddy",
    "Roguish",
    "Sultry",
    "Seductive",
    "Shameless",
    "Lavish",
    "Glitzy",
    "Boisterous",
    "Unruly",
    "Debonair",
    "Saucy",
    "Feisty",
    "Tawdry",
    "Smitten",
    "Bewitching",
    "Glamorous",
    "Careless",
    "Spellbound",
    "Tipsy",
    "Frisky",
    "Impudent",
    "Flamboyant",
    "Gallant",
    "Spiffy",
    "Insolent",
    "Daring",
    "Heady",
    "Fickle",
    "Playful",
    "Audacious",
    "Vivacious"
  ],
  "nouns": [
    "Allure",
    "Fascination",
    "Betrayal",
    "Ecstasy",
    "Doll",
    "Honey",
    "Charmer",
    "Cutie",
    "Flirt",
    "Heartbreak",
    "Affair",
    "Tryst",
    "Delight",
    "Deception",
    "Frenzy",
    "Tragedy",
    "Obsession",
    "Rebellion",
    "Vixen",
    "Infatuation",
    "Spotlight",
    "Roulette",
    "Headline",
    "Scandal",
    "Alibi",
    "Trouble",
    "Mischief",
    "Disgrace",
    "Gamble",
    "Fortune",
    "Jackpot",
    "Remorse",
    "Despair",
    "Splendor",
    "Ruin",
    "Roadster",
    "Diamond",
    "Emerald",
    "Ruby",
    "Locket"
  ]
},
  era_1800s: {
    prefixes: [
      "Fading", "Secret", "Restless", "Beloved",
      "Forsaken", "Wandering", "Tender", "Wayward",
      "Lonely", "Blushing", "Faithful", "Sleepless",
      "Yearning", "Gentle", "Hidden", "Distant",
      "Timeless", "Broken", "Sorrowful", "Hopeful"
    ],
    nouns: [
      "Promise", "Heart", "Farewell", "Darling",
      "Devotion", "Longing", "Kiss", "Memory",
      "Lover", "Tears", "Dream", "Rose",
      "Vow", "Lullaby", "Embrace", "Regret",
      "Mercy", "Desire", "Bliss", "Homecoming"
    ]
  },
  era_1900s: {
    prefixes: [
      "Carefree", "Shy", "Sleepy", "Whispering",
      "Smiling", "Foolish", "Troubled", "Wistful",
      "Wildhearted", "Borrowed", "Forgotten", "Unlucky",
      "Fortunate", "Bewitched", "Careworn", "Featherlight",
      "Careless", "Playful", "Merry", "Feverish",
      "Unspoken", "Gallant", "Frisky", "Jolly",
      "Daredevil", "Drowsy", "Proud", "Mischievous",
      "Fickle", "Restive", "Bashful", "Saucy",
      "Dainty", "Flirtatious", "Smitten", "Keen-Eyed",
      "High-Spirited", "Dimpled", "Giddy", "Peculiar"
    ],
    nouns: [
      "Sweetheart", "Kiss", "Promise", "Lover",
      "Tears", "Dream", "Vow", "Embrace",
      "Goodbye", "Baby", "Angel", "Telephone",
      "Postcard", "Ticket", "Ribbons", "Bonnet",
      "Parasol", "Handclasp", "Firelight", "Heartache",
      "Affair", "Rendezvous", "Tryst", "Rapture",
      "Misery", "Caress", "Teacup", "Flirtation",
      "Excuse", "Alibi", "Scandal", "Adventure",
      "Rival", "Confession", "Affection", "Telegram",
      "Photograph", "Carousel", "Keepsake", "Serendipity"
    ]
  },
  era_1910s: {
    prefixes: [
      "Carefree", "Wistful", "Mischievous", "Sleepy",
      "Gallant", "Foolish", "Whispering", "Frisky",
      "Bewitched", "Unlucky", "Smiling", "Restless",
      "Daring", "Bashful", "Careworn", "Dimpled",
      "Smitten", "Featherlight", "Fickle", "Jubilant",
      "Peculiar", "Drowsy", "Flirtatious", "Feverish",
      "Unspoken", "Highspirited", "Proud", "Saucy",
      "Homesick", "Playful", "Troubled", "Fortunate",
      "Giddy", "Tenderhearted", "Wildhearted", "Fretful",
      "Dreaming", "Starryeyed", "Impulsive", "Moonstruck"
    ],
    nouns: [
      "Sweetheart", "Kiss", "Promise", "Goodbye",
      "Telephone", "Postcard", "Ticket", "Ribbons",
      "Parasol", "Bonnet", "Handclasp", "Firelight",
      "Heartache", "Rendezvous", "Tryst", "Rapture",
      "Misery", "Caress", "Teacup", "Excuse",
      "Alibi", "Scandal", "Adventure", "Rival",
      "Confession", "Affection", "Telegram", "Photograph",
      "Keepsake", "Locket", "Courting", "Proposal",
      "Suitor", "Elopement", "Moonbeam", "Daydream",
      "Misdemeanor", "Dilemma", "Matrimony", "Reconciliation"
    ]
  },
  era_1970s: {
    prefixes: [
      "Glistening", "Smoldering", "Ragged", "Fevered", "Careening",
      "Defiant", "Wistful", "Mercurial", "Restive", "Wayward",
      "Sultry", "Rapturous", "Hushed", "Staggering", "Languid",
      "Flickering", "Bewitched", "Fractured", "Resolute", "Distant",
      "Searing", "Drowsy", "Feral", "Euphoric", "Haunted",
      "Glittering", "Lovesick", "Dazzled", "Unruly", "Satin",
      "Thunderous", "Bittersweet", "Star-crossed", "Unbound", "Gutsy",
      "Lopsided", "Restless", "Velour", "Carefree", "Rambunctious"
    ],
    nouns: [
      "Rhinestone", "Limelight", "Firelight", "Heartline", "Highwire",
      "Runaway", "Wildfire", "Silverado", "Rollercoaster", "Afterglow",
      "Mirage", "Daybreak", "Nightfall", "Longshot", "Showtime",
      "Dynamite", "Eclipse", "Supernova", "Labyrinth", "Prophecy",
      "Castaway", "Avalanche", "Thunderbird", "Desperado", "Renegade",
      "Crossroads", "Backbeat", "Sweet Talk", "Homecoming", "Payday",
      "Loose Change", "Fast Lane", "Redline", "Goldmine", "Switchblade",
      "Sidewinder", "Lucky Break", "Second Wind", "Big Top", "Tapestry"
    ]
  },
  era_80s: {
    prefixes: [
      "Restless", "Glittering", "Bittersweet", "Breathless", "Defiant",
      "Yearning", "Obsessive", "Distant", "Unspoken", "Radiant",
      "Frantic", "Fleeting", "Untamed", "Fragile", "Endless",
      "Relentless", "Uncharted", "Dazzling", "Fearless", "Shameless",
      "Restive", "Weightless", "Spellbound", "Sleepless", "Ruthless",
      "Careless", "Merciless", "Limitless", "Wordless", "Timeless",
      "Shattered", "Flickering", "Forbidden", "Hypnotic", "Desperate",
      "Invisible", "Unfaithful", "Unbreakable", "Unforgettable", "Overheated"
    ],
    nouns: [
      "Heartquake", "Daydreamer", "Nightshift", "Stranger", "Alibi",
      "Breakaway", "Touchstone", "Aftershock", "Undertow", "Second Skin",
      "Blindspot", "Temptation", "Shadow Zone", "Love Letter", "Fool's Gold",
      "Déjà Vu", "Open Secret", "Red Alert", "Starlight", "One Desire",
      "Crystal Rain", "Violet Parade", "Fever Pitch", "Nightline", "Paper Crown",
      "Copper Wire", "Cinder Rose", "Sweet Escape", "Lucky Charm", "Cipher Key",
      "Crimson Tide", "Private Number", "Ruby Lantern", "First Contact",
      "Broken Compass", "Last Dance", "Stolen Glance", "Hidden Message",
      "Burning Question", "New Beginning"
    ]
  },
  era_90s: {
    prefixes: [
      "Jaded", "Aimless", "Fractured", "Bitter", "Hollow",
      "Bleary", "Reckless", "Wasted", "Distant", "Feral",
      "Jagged", "Fading", "Careless", "Shameless", "Sleepless",
      "Listless", "Ragged", "Anxious", "Bleak", "Fierce",
      "Numb", "Frantic", "Dazed", "Unraveled", "Wired",
      "Lonesome", "Defiant", "Haunted", "Jittery", "Tangled",
      "Cynical", "Flickering", "Restive", "Unfiltered", "Unfinished",
      "Disenchanted", "Volatile", "Restless", "Misguided", "Overcast"
    ],
    nouns: [
      "Sugar Pill", "Paper Tiger", "Bottlecap Moon", "Blindfold",
      "Blackout", "Floorboard", "Turnstile", "Drainpipe",
      "Deadbolt", "Broken Radio", "Matchbox", "Pocketknife",
      "Last Call", "Blacktop", "Riptide", "Noise Floor",
      "Ghost Town", "Sunstroke", "Spillway", "Downpour",
      "Exit Wound", "Dirt Road", "Stray Dog", "Chain Link"
    ]
  },
  era_2000s: {
    prefixes: [
      "Screaming", "Bulletproof", "Plastic", "Off-Key", "Midtown",
      "Dead-End", "Crash-Tested", "Radio-Ready", "Secondhand",
      "Overheated", "Post-Modern", "Mirror-Shined", "Razor-Sharp",
      "High-Voltage", "Adrenaline", "Bleeding", "Pixelated", "Glitchy",
      "Half-Broken", "Overloaded", "Fast-Forward", "Short-Fused",
      "Carbon-Copied", "Strobe-Lit", "Off-Axis", "Second-Rate",
      "Maxed-Out", "Hard-Wired", "Two-Timing", "Silver-Scorched",
      "Misprinted", "Overcaffeinated", "Unfiltered", "Pocket-Captured",
      "Sleep-Deprived", "Mall-Rat", "Punk-Drunk", "Static-Charged",
      "High-Octane", "Flash-Frozen"
    ],
    nouns: [
      "Anthem", "Meltdown", "Heartbeat", "Carousel", "Countdown",
      "Firestorm", "Twilight", "Avalanche", "Breakthrough", "Hurricane",
      "Dynamite", "Tailspin", "Rebellion", "Nightmare", "Daybreak",
      "Headlights", "Riot", "Daydream", "Impact-Zone", "Flashback",
      "Outbreak", "Skyline", "Spotlight", "Lifeline", "Frenzy",
      "Firelight", "Wasteland", "Runaway", "Kickstart", "Whiteout",
      "Blackout", "Rewind", "Rebirth", "Freefall", "Turnaround",
      "Lockdown", "Deadweight", "Headcase", "Whiplash", "Wildfire"
    ]
  },
  era_2010s: {
    prefixes: [
      "Moonlit", "Vaporous", "Sun-Drenched", "Crystal", "Electric",
      "Blurred", "Floating", "Weightless", "Radiant", "Echoing",
      "Luminous", "Hollow", "Velvet", "Lucid", "Pristine",
      "Distant", "Magnetic", "Vivid", "Celestial", "Hazy",
      "Endless", "Frosted", "Saturated", "Ethereal", "Fluorescent",
      "Ultraviolet", "Silver-Screen", "Kaleidoscopic", "Bioluminescent", "Translucent",
      "Reverberant", "Sublime", "Iridescent", "Gleaming", "Shimmering",
      "Phosphorescent", "Chromatic", "Overcast", "Atmospheric", "Hypnotic"
    ],
    nouns: [
      "Silhouette", "Horizon", "Gravity", "Paradise", "Starlight",
      "Eclipse", "Miracle", "Rapture", "Escape", "Desire",
      "Ocean", "Satellite", "Shimmer", "Rush", "Embrace",
      "Firefly", "Lullaby", "Whisper", "Heaven", "Bluebird",
      "Reflection", "Reverie", "Midnight", "Promise", "Utopia",
      "Wavelength", "Solstice", "Homecoming", "Pulse", "Constellation",
      "Vibration", "Echo", "Illumination", "Oasis", "Surge",
      "Beacon", "Haven", "Equinox", "Afterglow", "High-Tide"
    ]
  },
  era_2020s: {
    prefixes: [
      "Hectic", "Ultra-Fast", "Laser-Focused", "Blinding", "Relentless-Drive",
      "Speed-Tested", "Volatile", "Kinetic", "Frenzied", "Manic",
      "Strobing", "Rapid-Fire", "Unstable", "Acidic", "Pummeling",
      "Explosive", "Glassy", "Metallic", "Rubbery", "Chaotic",
      "Spiraling", "Prickly", "Hyperactive", "Brutalist", "Aggressive",
      "Fizzy", "Ferocious", "Unhinged", "Piercing", "Brisk",
      "Overclocked", "Sub-Atomic", "Sonic-Speed", "High-Voltage", "Atomic",
      "Turbo", "Zero-Hour", "Laser-Sharp", "Rage-Driven", "Maximum"
    ],
    nouns: [
      "Bounce", "Rage", "Banger", "Frenzy", "Climax",
      "Current", "Spark", "Impact", "Tempo", "Kickdrum",
      "Flash", "Rushdown", "Shakedown", "Breakbeat", "Snapback",
      "Rumble", "Jolt", "Popoff", "Stomp", "Swerve",
      "Ricochet", "Overheat", "Fireball", "Crank", "Shock",
      "Flick", "Smash", "Slam", "Skid", "Slide",
      "Thump", "Clatter", "Sizzle", "Whirr", "Buildup",
      "Jackhammer", "Haymaker", "Knockout", "Uproar", "Detonator"
    ]
  },
  era_future: {
    prefixes: [
      "Holographic", "Superluminal", "Gravitational", "Interdimensional", "Magnetized",
      "Nanoscopic", "Exoplanetary", "Femtoscopic", "Laser-Carved", "Starforged",
      "Post-Human", "Cyber-Active", "Chrono-Shifted", "Dark-Shifted", "Radio-Active-Dust",
      "Sub-Orbital", "Hyper-Spatial", "Solar-Fired", "Galactic", "Deep-Core",
      "Ionized", "Cryo-Frozen", "Ultra-Relativistic", "Neutron-Dense", "Spectral-Shifted",
      "Bioluminescent-Glow", "Cosmic-Ray", "Zero-Entropy", "Plasma-Coated", "Quasar-Borne",
      "Muon-Driven", "Planck-Scaled", "Gravitic", "Lattice-Woven", "Phase-Displaced",
      "Vacuum-Excited", "Fission-Bright", "Isotope-Rich", "Fermionic", "Casimir-Tuned"
    ],
    nouns: [
      "Nebula", "Cipher", "Vortex", "Aurora", "Frontier",
      "Tempest", "Spire", "Warp-Field", "Dark-Star", "Solar-Flare",
      "Black-Hole", "Quasar", "Pulsar", "Constellation-Grid", "Chronometer",
      "Light-Speed", "Stellar-Dust", "Hyper-Drive", "Ion-Stream", "Magnetosphere",
      "Orbit-Arc", "Event-Edge", "Photon-Wave", "Void-Zone", "Astral-Gate",
      "Quantum-Loop", "Cosmic-Web", "Laser-Burst", "Exoplanet", "Super-Cluster",
      "Deep-Field", "Galactic-Center", "Magnetar", "Muon", "Fermion",
      "Casimir", "Lagrangian", "Apogee", "Penumbra", "Zenith"
    ]
  },
  genre_hyperpop: {
    prefixes: [
      "Pixel-Scrambled", "Sugar-Coated", "Chrome-Plated", "Bubblegum-Bright", "Codec-Bent",
      "Laser-Sequined", "Hyperreal", "Vapor-Polished", "Subpixel", "Microtonal",
      "Fractal", "Electrostatic", "Prismatic", "Modulated", "Voltage-Kissed",
      "Rasterized", "Phase-Warped", "Candy-Glossed", "Glitter-Flecked", "Satin-Sheened",
      "Overclocked", "Polyphase", "Color-Shifting", "Mirror-Finished", "Bitrate-Broken",
      "Synthesized", "Chromaflux", "Data-Driven", "Glassy", "Lacquered",
      "Kaleidoscopic", "Iridescent", "Frequency-Folded", "Distortion-Woven", "Hyperkinetic",
      "Silicon-Smooth", "Laser-Etched", "Spectrum-Bent", "Circuit-Stitched", "Fluorescent"
    ],
    nouns: [
      "Daydream", "Heartache", "Firework", "Afterimage", "Miracle",
      "Avalanche", "Carousel", "Hologram", "Butterfly", "Diamond",
      "Heartbeat", "Paradise", "Satellite", "Memory", "Fantasy",
      "Dynamite", "Romance", "Electricity", "Kaleidoscope", "Fever",
      "Moonstone", "Confetti", "Serotonin", "Adrenaline", "Daylight",
      "Buttercup", "Tangerine", "Marionette", "Daybreak", "Lullaby",
      "Firelight", "Everglow", "Wonderland", "Rosewater", "Firefly",
      "Daydreamer", "Heartstring", "Starburst", "Bluebell", "Afterparty"
    ]
  },
  genre_lofi: {
    prefixes: [
      "Dusty", "Tape-Worn", "Muffled", "Crackle-Threaded", "Rain-Soaked",
      "Sepia-Toned", "Felt-Lined", "Window-Fogged", "Candlelit", "Coffee-Stained",
      "Pencil-Sketched", "Fireside", "Attic-Born", "Sleepless", "Wistful",
      "Hand-Me-Down", "Weathered", "Soft-Focus", "Hearthside", "Bookbound",
      "Moss-Covered", "Cotton-Soft", "Lamplit", "Homespun", "Drowsy",
      "Amber-Hued", "Hushed", "Parchment-Pale", "Slow-Burning", "Faded",
      "Creaking", "Moonwashed", "Pillow-Soft", "Honeyed", "Half-Asleep",
      "Rain-Blurred", "Sepia-Washed", "Sleepy", "Unhurried", "Low-Lit"
    ],
    nouns: [
      "Daydream", "Keepsake", "Postcard", "Paperboat", "Teacup",
      "Lantern", "Footprint", "Memento", "Mothwing", "Windowseat",
      "Raincloud", "Bookplate", "Pennywhistle", "Hummingbird", "Blanket",
      "Pillowcase", "Inkblot", "Fireplace", "Porchlight", "Candlewick",
      "Lullaby", "Afterhours", "Solitude", "Quietude", "Rosewood",
      "Notebook", "Driftwood", "Bluebell", "Embers", "Moonbeam",
      "Treetop", "Sundown", "Murmur", "Footnote", "Thimble",
      "Rainwater", "Bookworm", "Cloudburst", "Dovecote", "Nightfall"
    ]
  },
  genre_industrial: {
    prefixes: [
      "Rivet-Scarred", "Steel-Toothed", "Factory-Born", "Oil-Stained", "Concrete",
      "Chrome-Plated", "Welded", "Pressure-Forged", "Corrosion-Eaten", "Foundry-Cast",
      "Soot-Blackened", "Machine-Driven", "Wire-Wrapped", "Piston-Driven", "Ironclad",
      "Gear-Locked", "Smokestack-High", "Voltage-Bitten", "Grinder-Sharp", "Anvil-Heavy",
      "Chain-Bound", "Hydraulic", "Shrapnel-Scattered", "Boiler-Room", "Asphalt-Cold",
      "Furnace-Fed", "Bunker-Built", "Servo-Controlled", "Turbine-Spun", "Grit-Loaded",
      "Blast-Furnace", "Hazard-Striped", "Razor-Wired", "Blackened", "Cinder-Stamped",
      "Pressure-Driven", "Scrap-Metal", "Overclocked", "Hardwired", "Smelter-Forged"
    ],
    nouns: [
      "Aftershock", "Overload", "Breakdown", "Deadlock", "Blackout",
      "Feedback", "Overdrive", "Faultline", "Shakedown", "Shutdown",
      "Crossfire", "Lockdown", "Backlash", "Impact", "Fracture",
      "Rupture", "Detonator", "Wasteland", "Undertow", "Reckoning",
      "Dynamo", "Static", "Resistance", "Defiance", "Collision",
      "Disorder", "Mayhem", "Riot", "Collapse", "Sabotage",
      "Retribution", "Tremor", "Surge", "Dreadnought", "Ruin",
      "Rattle", "Breach", "Malfunction", "Catastrophe", "Last Stand"
    ]
  },
  genre_classical_fantasy: {
    prefixes: [
      "Brumal", "Verdigris", "Cinnabar", "Lacustrine", "Pellucid",
      "Vermilion", "Marmoreal", "Noctilucent", "Cerulean", "Sempiternal",
      "Viridian", "Hyaline", "Fulvous", "Nacreous", "Tessellated",
      "Sanguine", "Aureate", "Periwinkle", "Isabelline", "Glaucous",
      "Fuscous", "Argentate", "Incandescent", "Iridescent", "Chiaroscuro",
      "Diaphanous", "Mellifluous", "Crepuscular", "Penumbral", "Fuliginous",
      "Effulgent", "Tenebrous", "Lambent", "Resplendent", "Incunabular",
      "Moiré", "Rutilant", "Scintillant", "Amaranthine", "Aestival"
    ],
    nouns: [
      "Chalice", "Citadel", "Daydream", "March", "Threnody",
      "Deposition", "Amulet", "Omen", "Illusion", "Pageant",
      "Minuet", "Odyssey", "Summit", "Bastion", "Shield",
      "Kingdom", "Annals", "Throne", "Paladin", "Parting",
      "Fantasia", "Beacon", "Scepter", "Grimoire", "Talisman",
      "Fortress", "Wonder", "Relic", "Cadenza", "Intermezzo",
      "Passacaglia", "Sarabande", "Gavotte", "Courante", "Allemande",
      "Chaconne", "Ricercar", "Toccata", "Fugue", "Antiphon"
    ]
  },
  genre_chiptune: {
    prefixes: [
      "Reckless", "Restless", "Relentless", "Ruthless", "Defiant",
      "Searing", "Blinding", "Blazing", "Burning", "Shattered",
      "Wounded", "Breathless", "Trembling", "Yearning", "Tender",
      "Lonesome", "Crimson", "Cobalt", "Violet", "Silver",
      "Indigo", "Obsidian", "Frozen", "Endless", "Forbidden",
      "Nameless", "Unbroken", "Unstoppable", "Radiant", "Resolute",
      "Phantom", "Spectral", "Hollow", "Distant", "Flickering",
      "Haunting", "Bitter", "Proud", "Fearless", "Lawless"
    ],
    nouns: [
      "Mercy", "Glory", "Siren", "Scar", "Vow",
      "Bliss", "Curse", "Rapture", "Tears", "Whisper",
      "Promise", "Dream", "Fever", "Vision", "Nightmare",
      "Anthem", "Paradise", "Heaven", "Dawn", "Dusk",
      "Starlight", "Lightning", "Illusion", "Remedy", "Passion",
      "Ashes", "Shiver", "Ocean", "River", "Poison",
      "Goodbye", "Fantasy", "Stranger", "Sensation", "Escape",
      "Destiny", "Romance", "Youth", "Surrender", "Temptation"
    ]
  }
};

const recentTrackTitlesHistory: string[] = [];

const DEFAULT_TRACK_VOCABULARY = {
  prefixes: ["Restless", "Fevered", "Tender", "Fierce", "Daring", "Fragile", "Wistful", "Fearless", "Yearning", "Defiant", "Vivid", "Solemn"],
  nouns: ["Longing", "Devotion", "Betrayal", "Desire", "Wonder", "Solace", "Promise", "Mercy", "Sorrow", "Rapture", "Belonging", "Redemption"]
};

function assembleTrackTitle(bin?: BinCategory, year?: number): string {
  const vocab = (bin && TRACK_VOCABULARIES[bin.id]) || DEFAULT_TRACK_VOCABULARY;
  const prefix = pickCompatible(vocab.prefixes, "");
  const noun = pickCompatible(vocab.nouns, prefix);
  return `${prefix} ${noun}`.replace(/\s+/g, " ").trim();
}

export function pickTrackTitle(bin?: BinCategory, year?: number): string {
  let candidate = assembleTrackTitle(bin, year);
  for (let attempt = 0; attempt < 10; attempt++) {
    if (!recentTrackTitlesHistory.includes(candidate)) {
      break;
    }
    candidate = assembleTrackTitle(bin, year);
  }
  recentTrackTitlesHistory.push(candidate);
  if (recentTrackTitlesHistory.length > 100) {
    recentTrackTitlesHistory.shift();
  }
  return candidate;
}

export function pickReleaseYear(bin: BinCategory): number {
  if (bin.id === "era_2020s") {
    return Math.floor(Math.random() * (2026 - 2020 + 1)) + 2020;
  }
  if (bin.yearRange) {
    const [minY, maxY] = bin.yearRange;
    return Math.floor(Math.random() * (maxY - minY + 1)) + minY;
  }
  // Genre bins that have no yearRange: 1980 through 2019 inclusive
  return Math.floor(Math.random() * (2019 - 1980 + 1)) + 1980;
}

export const PRICES = [
  "$0.25",
  "$0.50",
  "$0.99",
  "$1.49",
  "$1.99",
  "$2.50",
  "$3.00"
];

export function pickPrice(): string {
  return PRICES[Math.floor(Math.random() * PRICES.length)];
}

export const CONDITIONS = [
  "VG+ (Slight Wear)",
  "Near Mint",
  "Good (Minor Crackle)",
  "Promo Stamped",
  "Mint in Plastic"
];

export function pickCondition(): string {
  return CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];
}

export function getDefaultLyricVibe(bin?: BinCategory): string {
  if (!bin || !bin.tags || bin.tags.length === 0) {
    return "poetic storytelling, authentic emotional depth, memorable melodic hooks";
  }
  return `${bin.tags.slice(0, 3).join(", ")} themes, authentic emotional depth, era-appropriate phrasing`;
}

export function buildSoundPrompt(
  bin: BinCategory,
  year: number,
  bandName?: string,
  albumTitle?: string,
  isInstrumental: boolean = false,
  lyricVibe?: string,
  stemVariant?: string
): string {
  if (bin.stemInstrument) {
    const variant = bin.stemVariants?.includes(stemVariant || "") ? stemVariant : bin.stemVariants?.[0] || "natural expressive playing";
    return `Isolated ${bin.stemInstrument} stem. Performance: ${variant}. ${bin.description} Only ${bin.stemInstrument} is audible. No accompanying instruments, no backing track, no vocals, no singing, no spoken words, no crowd, no metronome. Clean dry studio recording, minimal room ambience, consistent tempo, clear start and natural decay. One solo instrument part, not a full song or mix.`;
  }
  const tagString = bin.tags.join(", ");
  const vibe = lyricVibe && lyricVibe.trim() ? lyricVibe.trim() : getDefaultLyricVibe(bin);
  if (isInstrumental) {
    return `${bin.name} instrumental music recorded in ${year}. ${bin.description}. Rich analog warmth, vintage vinyl production, dynamic arrangement featuring ${tagString}. Instrumental only, no vocals, no singing.`;
  }
  const titleHook = albumTitle?.trim() ? ` Anthemic vocal chorus hook singing "${albumTitle.trim()}".` : "";
  return `${bin.name} vocal music recorded in ${year}. ${bin.description}. Rich analog warmth, vintage vinyl production, dynamic arrangement featuring ${tagString}.${titleHook} Lyrical themes: ${vibe}.`;
}

export function buildAlbumCoverPrompt(
  bin: BinCategory,
  year: number,
  bandName: string,
  albumTitle: string,
  vibe?: string
): string {
  const tagString = bin.tags.join(", ");
  const genreStyle = bin.type === "era" ? tagString : `${bin.name} (${tagString})`;
  const visualTheme = vibe && vibe.trim() ? vibe.trim() : getDefaultLyricVibe(bin);
  return `Authentic ${year} vinyl album cover art for ${bandName} - "${albumTitle}". Style: ${genreStyle}. Visual theme, atmosphere and aesthetic: ${visualTheme}. Featuring iconic period-accurate ${year} album jacket graphic design, distinctive typography displaying artist and album title, era-appropriate printing texture. 1:1 square record cover art.`;
}

export function buildTourPosterPrompt(
  bin: BinCategory,
  year: number,
  bandName: string,
  albumTitle: string,
  vibe?: string
): string {
  const tagString = bin.tags.join(", ");
  const genreStyle = bin.type === "era" ? tagString : `${bin.name} (${tagString})`;
  const visualTheme = vibe && vibe.trim() ? vibe.trim() : getDefaultLyricVibe(bin);
  return `Authentic ${year} vertical concert tour poster for headliner ${bandName} performing their album "${albumTitle}". Musical style: ${genreStyle}. Visual theme, atmosphere and aesthetic: ${visualTheme}. Featuring bold period-accurate ${year} band logo typography, striking gig flyer layout, screenprint paper texture and authentic music promotional art. High resolution 2:3 vertical concert poster.`;
}
