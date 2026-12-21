/* Kasu & Co: all site content. Edit this file to add or change projects.
   It is plain JavaScript data, loaded before js/app.js. Nothing here needs a build step.

   GROUPS    The four disciplines. The key letter is used in WORKS.
   WORKS     One row per project, newest year first:
             [year, name, group letter, one-line detail, icon key, slug, optional campaign name for search]
             The slug links the row to its page in PROJECTS, its dates in SPAN and its articles in PRESS.
             Icon keys are drawn in js/app.js (search for "const ICON").
   SPAN      Optional date range shown beside a project name, by slug.
   PROJECTS  One page per slug:
             f  facts shown at the top, as [label, value] pairs
             t  intro text ("" for none)
             l  YouTube or Instagram link for a film ("" for none)
             moreFilms  optional additional YouTube films as [title, URL] pairs
             i  images, each ["file.webp", width, height, kind, caption]; the files live in img/p/
                kinds: plan, section, elev, axo, 3d, built, site, ill, detail, mood, board, deck (see KIND in js/app.js)
             deckPDF  optional PDF of the design deck
             x  optional embedded sub-page (used by Hyderabad Farmhouse), xn its caption
   PRESS     Magazine features by slug, each [publication, title, link, date]
*/
window.KASU = {};

window.KASU.GROUPS = {s:'Set design',a:'Architecture',v:'Visualisation',e:'Experiences',u:'Other projects'};

window.KASU.WORKS = [
[2026, "Oman Villa 06", "a", "", "hacienda", "oman-villa-06"],
[2026, "Ishaaq Flat", "a", "", "hacienda", "ishaaq-flat"],
[2026, "Bhojraj Residence", "a", "", "hacienda", "bhojraj-residence"],
[2026, "Dhruv Residence", "a", "", "hacienda", "dhruv-residence"],
[2026, "Jade Residence", "a", "", "hacienda", "jade-residence"],
[2026, "Max", "u", "", "ply", "max"],
[2026, "Scalpe Pro · One Wash Solution For Your Dandruff", "s", "", "vid", "scalpe", "Scalpe"],
[2026, "TOI", "u", "", "ply", "toi"],
[2026, "Plasto Bathware · Taapsee Pannu", "s", "", "vid", "plasto", "Plasto"],
[2026, "Bodo Bathroom", "u", "", "ply", "bodo-bathroom"],
[2026, "Marina Bay", "u", "", "ply", "marina-bay"],
[2026, "Indriya Festive", "s", "", "vid", "indriya-festive"],
[2026, "Art woven into every space", "s", "", "vid", "nuhome", "Nu Home"],
[2026, "Dove", "s", "", "vid", "dove"],
[2026, "Coca Cola", "u", "", "ply", "coca-cola"],
[2026, "Tunnel Set", "s", "", "vid", "tunnel-set"],
[2026, "Baushar Heights", "a", "Concept design pitch for a six-villa development", "hacienda", "baushar-heights"],
[2026, "Ajio", "s", "Set design", "vid", "ajio"],
[2026, "Lux", "s", "Set design", "vid", "lux"],
[2026, "Coke", "s", "Set design", "vid", "coke"],
[2026, "Introducing Sierra #DARK · Legend wears #DARK", "s", "Set construction", "vid", "tata-sierra", "Tata Sierra"],
[2026, "Google", "s", "Set design", "vid", "google"],
[2026, "Hinge", "s", "Set design", "vid", "hinge"],
[2026, "Relax & Go · Smart Book ft. Jackie Shroff", "s", "3D visualisation and set drawings", "vid", "ixigo", "ixigo"],
[2026,'Hyderabad Farmhouse','a','Farm destination, near Shamshabad · 5.25 acres · concept proposal','palm','hyderabad-farmhouse'],
[2026,'Beta Builder','s','Invideo · Director Hridaye','vid','beta-builder'],
[2026, "FabriCare · Don’t Handle with Care", "s", "Set designs · PD Anindya Choudhury (Bodo)", "drape", "d-decor", "D’Decor"],
[2026,'Courtyard Bathroom','s','Set design · PD Twisha Pal','tap','kohler-26','Kohler'],
[2026,'Dabur','s','Set designs · PD Anindya Choudhury (Bodo)','leaf','dabur'],
[2026,"Monsoon Ready With Crocs feat. Rashmika Mandanna","s","Set designs · PD Lavanya Grover","clog","crocs","Crocs"],
[2026, "Butter Biscuit · Makhan Maarna", "s", "Set designs · PD Lavanya Grover", "biscuit", "sobisco", "Sobisco"],
[2026,'Gym','s','Set designs · PD Lavanya Grover','dumbbell','gym'],
[2026,"Tanishq Festival of Diamonds | Ananya Panday | Make Every Moment Sparkle Brighter","s","Set designs · PD Priya Ahluwalia","bangle","tanishq-26","Tanishq"],
[2026,"The All-New Oreo Golden!","s","Set designs · PD Juhi Agarwal","cookie","oreo","Oreo"],
[2026,"Itti Si Wagh Bakri, Itti Kadak Swaad-bhari! | Wagh Bakri Tea New Campaign | Hindi","s","Set designs · PD Priya Ahluwalia","tea","wagh-bakri","Wagh Bakri"],
[2026,"Quaker Oats | Protein and Fibre in one bowl | Hindi","s","Ad · PD Priya Ahluwalia","bowl","quaker","Quaker"],
[2026,"Stepping into a new chapter with pieces that make my heart sing","s","Set designs · PD Arzoo Ali","necklace","giva","Giva"],
[2026,"Inko sab pata hai… inhe fans kaise bulayein? Yeh toh humaare #FansNahiFam hai | #MumbaiIndians","s","Ad · PD Juhi Agarwal","stumps","mumbai-indians","Mumbai Indians"],
[2026, "Featuring Aneet Padda", "s", "Ad · PD Anindya Choudhury (Bodo)", "lipstick", "lakme", "Lakmé"],
[2026,"Colgate Visible White Purple | The Beauty Secret | Hindi","s","Ad · PD Anindya Choudhury (Bodo)","brush","colgate","Colgate"],
[2026,'Boiler Room × The Cathedral of Music','e','Designed by PD Nikita Jain for Altair events','cathedral','boiler-room'],
[2026,'Red Bull Checkmate','e','Concept proposal for Potatoheads','king','checkmate'],
[2026,'Red Bull Symphonic','e','Sunidhi Chauhan concert','notes','symphonic'],
[2026,'Mood Indigo','e','Concept for IIT Mumbai','stage','mood-indigo'],
[2026,'Belly of the Beast','e','Concept design and visualisation · by Adyam','jaw','belly-of-the-beast'],
[2025, "Ishq Bawla · Dhanda Nyoliwala", "s", "", "vid", "coke-studio", "Coke Studio Bharat"],
[2025, "Artzoo Movie Flat", "s", "", "vid", "artzoo-movie-flat"],
[2025, "Bodo Washing Machine", "s", "", "washer", "bodo-washing-machine"],
[2025, "Sovereign Spaces BNB", "a", "", "hacienda", "sovereign-spaces-bnb"],
[2025, "Rehab Salon", "a", "", "armchair", "rehab-salon"],
[2025, "FRM Studio Product Design", "u", "Product design", "ply", "frm-studio-product-design"],
[2025, "Poetree Plot 35", "a", "", "hacienda", "poetree-plot-35"],
[2025, "Konkana Sen Flat", "a", "", "armchair", "konkana-sen-flat"],
[2025, "Talk Show", "s", "", "vid", "talk-show"],
[2025, "Oberoi Enigma", "a", "", "towers", "oberoi-enigma"],
[2025, "Stage Set", "s", "Rendering", "vid", "stage-set"],
[2025, "Niharika’s House", "a", "", "hacienda", "niharikas-house"],
[2025, "Building Facade", "a", "", "towers", "building-facade"],
[2025, "Ishaaq Bungalow", "a", "", "hacienda", "ishaaq-bungalow"],
[2025, "Shimona", "u", "", "ply", "shimona"],
[2025, "Mirror Installation", "v", "Mock-up visualisation", "window", "mirror-installation"],
[2025, "Poetree Villa 2 — 3D Rustic", "v", "3D visualisation", "hacienda", "poetree-villa-2-3d-rustic"],
[2025, "Icon Meets Icon · Virat Kohli", "s", "Set design, visualisation and on-set construction", "vid", "jw", "Johnnie Walker"],
[2025, "Marble Tile", "u", "", "ply", "marble-tile"],
[2025, "Better Flavors. The Better Can!", "s", "Set design", "vid", "del-monte", "Del Monte"],
[2025, "Nuwa · Kareena Kapoor", "s", "Set design", "vid", "malabar-jeweller", "Malabar Gold & Diamonds"],
[2025, "Edifice — Show Flat", "v", "Show flat rendering", "armchair", "edifice-show-flat"],
[2025, "Meta", "s", "Rendering, drawings and construction of 17 sets", "vid", "meta"],
[2025,'Hatond Farmhouse','a','Architecture · ongoing','shed','hatond-farmhouse'],
[2025,'Romalina Classic','a','Interiors','lamp','romalina-classic'],
[2025,'Studio Tunnel Office','a','Office interiors, Khar, Mumbai','desk','studio-tunnel'],
[2025,"Gera X Hrithik Roshan Wellness Teaser","s","Ad · PD Arzoo Ali","window","gera","Gera"],
[2025,"Anthem Digital Control · Spa at Home","s","Ad · PD Anindya Choudhury (Bodo)","tap","kohler","Kohler"],
[2025,"Kripiya Dhyaan DJ | SpiceJet x Malaika Arora | Hip Hop India Season 2","s","Ad · PD Lavanya Grover","plane","spicejet","Spicejet"],
[2025,'Serendipity: Tree of Life','e','Experiential art walk · Serendipity Arts Festival, Goa · PD Avyakta','tree','serendipity'],
[2025,"Tanishq Festival of Diamonds | Ananya Panday | Give Wings to the Girl Within","s","Ad · PD Juhi Agarwal","ring","tanishq-25","Tanishq"],
[2025,"JadeBlue Bespoke | JB x JB | What You Wear Matters | Jasprit Bumrah x JadeBlue","s","Ad · PD Arzoo Ali","needle","jadeblue","JadeBlue Bespoke"],
[2025,"#FeelTheMagic in your Home with Hettich's Youngest Magician","s","Ad · PD Daaku Aunties","drawers","hettich","Hettich"],
[2025,"Slow Release Supplements. Designed for Better Absorption.","s","Ad · PD Raveena Singh","pill","wellbeing-nutrition","Wellbeing Nutrition"],
[2025,'Tata Capital','s','Ad · PD Arzoo Ali','coins','tata-capital'],
[2025,"Introducing CMF Phone 2 Pro - Wonderful by design","s","Ad · PD Arzoo Ali","buds","cmf","CMF"],
[2025,"Plix ACV | Shehnaaz Gill x Plix | Weight Loss Ka Big Boss","s","Ad · PD Arzoo Ali","jar","plix","Plix"],
[2025,"Jennifer's Favorite Face Serum | Pilgrim 10% Vitamin C Serum","s","Set designs · PD Arzoo Ali","dropper","pilgrim","Pilgrim"],
[2025,'Dream 11','s','Ad · PD Arzoo Ali','bat','dream-11'],
[2024,'Wedding Lawn','e','','leafarch','wedding-lawn'],
[2024,'Malad Flat','a','','armchair','malad-flat'],
[2024,'Ananyaa Tattoo','u','','ply','ananyaa-tattoo'],
[2024,"All New TVS Raider iGO - Fastest 125cc motorcycle in segment","s","Ad · PD Raveena Singh","scooter","tvs","TVS Bike Ad"],
[2024, "Bait Al Riyam", "a", "", "hacienda", "bait-al-riyam"],
[2024, "Muscat Master Plan", "a", "", "hacienda", "muscat-master-plan"],
[2024, "Aashiyana", "a", "", "hacienda", "aashiyana"],
[2024, "Panchgani Bungalow", "a", "", "hacienda", "panchgani-bungalow"],
[2024, "Urvi Bhatia Residence", "a", "", "hacienda", "urvi-bhatia-residence"],
[2024, "Makhija Office Design", "a", "", "hacienda", "makhija-office-design"],
[2024, "Peack Park Reception", "a", "", "hacienda", "peack-park-reception"],
[2024, "Atlantis Lawn Area", "a", "", "hacienda", "atlantis-lawn-area"],
[2024, "Tiger Baby Office", "a", "", "hacienda", "tiger-baby-office"],
[2024, "LIXIL", "v", "Branding visuals · Design deck", "ply", "project-24-12"],
[2024, "Soul AI", "u", "", "ply", "soul-ai"],
[2024, "Crew Cut", "u", "", "ply", "crew-cut"],
[2024, "Darwaza", "u", "", "ply", "darwaza"],
[2024,"Indica Easy | #AlwaysReady | Hindi TVC | Tamannaah Bhatia | CavinKare","s","Set design","vid","project-24-33","Indica Easy — Tamannaah Bhatia"],
[2024, "Sovereign Spaces", "u", "", "ply", "sovereign-spaces"],
[2024, "Bodo", "u", "", "ply", "bodo"],
[2024, "Lavanya Set", "s", "", "vid", "lavanya-set"],
[2024, "KHRD Show Flat", "v", "", "towers", "khrd-show-flat"],
[2024, "JD Wedding", "e", "", "leafarch", "jd-wedding"],
[2024, "Kevinn’s Den", "a", "Residential design", "hacienda", "kevinns-den"],
[2024, "Balewadi Commercial Interior", "v", "3D visualisation", "towers", "balewadi"],
[2024, "Merari", "v", "3D visualisation", "towers", "merari"],
[2024, "Krisala", "v", "3D visualisation", "towers", "krisala"],
[2024, "Lime N Lemoni", "s", "Set design", "vid", "limca", "Limca"],
[2024,'Tide','s','Ad · PD Anindya Choudhury (Bodo)','washer','tide'],
[2024,"SPOTIFY ORRY X URFI","s","Ad · PD Arzoo Ali","phones","spotify","Spotify"],
[2024,"Ultima Protek - \"The Safe House\" Powered by Graphene ft Ranbir Kapoor | Teaser","s","Ad · 3D modelling and setting out · PD Dhara Jain","roller","asian-paints","Asian Paints"],
[2024,'Van Heusen','s','Ad · PD Raveena Singh','shirt','van-heusen'],
[2024,'Aankhon Ki Gustakhiyan','s','Film · cottage and train sets · PD Daaku Aunties','train','aankhon-ki-gustakhiyan'],
[2024,'Sarzameen','s','Film · turbine room sets · PD Daaku Aunties','turbine','sarzameen'],
[2024,'E3','s','Plywood and veneer ad · PD Bhavani','ply','e3'],
[2024,'Rendezvous Taj Event','s','Event · biophilic set · PD Lavanya Grover','leafarch','rendezvous-taj'],
[2024,"From dull to dazzling — the new OPPO F27 5G truly knows how to set the mood!","s","Phone ad · PD Arzoo Ali","phone","oppo","Oppo"],
[2024,'Cellecor','s','Ad · PD Arzoo Ali','watch','cellecor'],
[2024,"Har Ghar Mein Star - Riyan Parag","s","Cement ad · PD Arzoo Ali","wall","star-cement","Star Cement"],
[2024,"Karan's Watch Party | 4700BC x Netflix | Best Enjoyed Together","s","Popcorn ad · PD Arzoo Ali","popcorn","netflix-4700bc","Netflix × 4700 BC"],
[2024,"Redefining Grooming For Modern Man | Evolution Theory | Hrithik Roshan | Beardo","s","Evolution of Man artwork · PD Arzoo Ali","beard","beardo","Beardo"],
[2024,'Matunga Home','v','Interior renders','window','matunga-home'],
[2023, "Padali Farmhouse", "a", "Maharashtra · MuseLAB", "hacienda", "padali-farmhouse"],
[2023,'Olakh: T2 security area','a','Mumbai airport · 1,50,000 ft² · 2023 to ongoing · with MuseLAB','portal','olakh'],
[2022, "Shrey Villa", "a", "Pune · MuseLAB", "hacienda", "shrey-villa"],
[2022,'SR Khar','a','High-rise facade, Mumbai · 2022 to ongoing · with MuseLAB','tower','sr-khar'],
[2022,'Kulkarni Residence','a','Home, Nashik · 12,000 ft² · 2022 to ongoing · with MuseLAB','blocks','kulkarni'],
[2022,'Shiloh 2.0','a','Resort villas and master plan, Igatpuri · 2022 to 2026 · with MuseLAB','villas','shiloh'],
[2021, "Raju Residence", "a", "Mumbai · MuseLAB", "hacienda", "raju-residence"],
[2021, "Anklesaria Residence", "a", "Khattalwada, Gujarat · MuseLAB", "hacienda", "anklesaria-residence"],
[2021,'Singhal Farmhouse','a','Home, Raipur · 12,000 ft² · 2021 to 2023 · with MuseLAB','farmhouse','singhal-farmhouse'],
[2021,'3 Palm Trees','a','Holiday home, Khattalwada, Gujarat · 3,000 ft² · 2021 to 2024 · with MuseLAB','palms3','three-palm-trees'],
[2021,'Tango Dreams','a','Flat interiors, Chembur · 1,800 ft² · 2021 to 2022 · with MuseLAB','armchair','tango-dreams'],
[2020,'Hacienda','a','Home, Coimbatore · 12,000 ft² · 2020 to 2023 · with MuseLAB','hacienda','hacienda'],
[2019,'Works for MZP','v','Interior and exterior renders · Doha','towers','mzp']
];

window.KASU.SPAN = {
  "hyderabad-farmhouse": "2026",
  "hatond-farmhouse": "2025–now",
  "romalina-classic": "2025",
  "studio-tunnel": "2025",
  "olakh": "2023–now",
  "sr-khar": "2022–now",
  "kulkarni": "2022–now",
  "shiloh": "2022–2026",
  "singhal-farmhouse": "2021–2023",
  "three-palm-trees": "2021–2024",
  "tango-dreams": "2021–2022",
  "hacienda": "2020–2023"
};

window.KASU.PROJECTS = {
  "wedding-lawn": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "malad-flat": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "ananyaa-tattoo": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "coke-studio": {"f": [["Year", "2025"]], "t": "", "l": "https://www.youtube.com/watch?v=s0bJkT5EyTc", "i": []},
  "artzoo-movie-flat": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "bodo-washing-machine": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "sovereign-spaces-bnb": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "rehab-salon": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "frm-studio-product-design": {"f": [["Year", "2025"], ["Scope", "Product design"]], "t": "", "l": "", "i": []},
  "poetree-plot-35": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "konkana-sen-flat": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "talk-show": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "oberoi-enigma": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "stage-set": {"f": [["Year", "2025"], ["Scope", "Rendering"]], "t": "", "l": "", "i": []},
  "niharikas-house": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "building-facade": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "ishaaq-bungalow": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "shimona": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "mirror-installation": {"f": [["Year", "2025"], ["Scope", "Mock-up visualisation"]], "t": "", "l": "", "i": []},
  "poetree-villa-2-3d-rustic": {"f": [["Year", "2025"], ["Scope", "3D visualisation"]], "t": "", "l": "", "i": []},
  "jw": {"f": [["Year", "2025"], ["Scope", "Set design, visualisation and on-set construction"]], "t": "", "l": "https://www.youtube.com/watch?v=2VG1qils16A", "i": []},
  "marble-tile": {"f": [["Year", "2025"]], "t": "", "l": "", "i": []},
  "bait-al-riyam": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "muscat-master-plan": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "aashiyana": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "panchgani-bungalow": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "urvi-bhatia-residence": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "makhija-office-design": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "peack-park-reception": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "atlantis-lawn-area": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "tiger-baby-office": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "project-24-12": {
    "f": [["Year", "2024"], ["Brand", "LIXIL"], ["Scope", "Branding visuals"], ["Format", "Design deck"]],
    "t": "", "l": "", "i": []
  },
  "soul-ai": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "crew-cut": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "darwaza": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "project-24-33": {
    "f": [["Year", "2024"], ["Brand", "Indica Easy"], ["Featuring", "Tamannaah Bhatia"], ["Scope", "Set design"]],
    "t": "", "l": "https://www.youtube.com/watch?v=DN2knzWA6IU", "i": []
  },
  "sovereign-spaces": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "bodo": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "lavanya-set": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "khrd-show-flat": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "jd-wedding": {"f": [["Year", "2024"]], "t": "", "l": "", "i": []},
  "oman-villa-06": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "ishaaq-flat": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "bhojraj-residence": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "dhruv-residence": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "jade-residence": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "max": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "scalpe": {"f": [["Year", "2026"]], "t": "", "l": "https://www.youtube.com/watch?v=7rwmXdmIlHw", "i": []},
  "toi": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "plasto": {"f": [["Year", "2026"]], "t": "", "l": "https://www.youtube.com/watch?v=25q4uxjsgCU", "i": []},
  "bodo-bathroom": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "marina-bay": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "indriya-festive": {"f":[["Year","2026"]],"t":"","l":"https://www.youtube.com/watch?v=aE9aURmKwSY","i":[["indriya/dining-room-night.webp",1672,941,"3d","Living room looking towards the dining table"],["indriya/arcade-night.webp",1672,941,"3d","Living room and arched gallery"],["indriya/french-doors-night.webp",1672,941,"3d","Dining table from the kitchen island"],["indriya/kitchen-night.webp",1672,941,"3d","Kitchen seen from the dining room"],["indriya/floor-plan.webp?v=4e772ea7",1981,2800,"plan","01 · Dimensioned floor plan"],["indriya/longitudinal-sections.webp?v=796eaf08",2800,1981,"section","02 · Arcade, kitchen and living spaces"],["indriya/cross-section.webp?v=d08fd00b",2800,1981,"section","03 · Side passage and cross section"],["indriya/full-height.webp?v=434d98d9",2800,1981,"axo","04 · Full-height axonometric"],["indriya/cutaway.webp?v=4f6538b5",2800,1981,"axo","05 · Cutaway axonometric"]],"drawingPDF":"img/p/indriya/Indriya_Festive_Drawings.pdf?v=82f433ff"},
  "nuhome": {"f": [["Year", "2026"]], "t": "", "l": "https://www.youtube.com/watch?v=JW0sIBzRe8s", "i": [
      ["nuhome/scene-49.webp", 1424, 1104, "3d", "Seating group and suspended screen"],
      ["nuhome/scene-50b.webp", 1672, 941, "3d", "Living room and arched banquette"],
      ["nuhome/scene-52_1.webp", 1426, 1103, "3d", "Curved sofa and circular wall pieces"],
      ["nuhome/scene-51_1.webp", 1672, 941, "3d", "Window wall and lounge"],
      ["nuhome/scene-53.webp", 1424, 1104, "3d", "Timber arch and upholstered alcove"],
      ["nuhome/scene-50-r2.webp", 1672, 941, "3d", "View through the hanging screen"],
      ["nuhome/living-01.webp", 2200, 1706, "3d", "Living room with striped lounge chairs"],
      ["nuhome/bedroom-01a.webp", 2200, 1702, "3d", "Bedroom 01 · Navy bedding and timber panelling"],
      ["nuhome/bedroom-02c.webp", 2200, 1702, "3d", "Bedroom 02 · Bed and upholstered bench"],
      ["nuhome/bedroom-02a.webp", 2200, 1702, "3d", "Bedroom 02 · Landscape panels"],
      ["nuhome/bedroom-02b.webp", 2200, 1702, "3d", "Bedroom 02 · Mirror and marble plinth"],
      ["nuhome/bathroom-01.webp", 2200, 1702, "3d", "Bathroom · Pedestal basin and arched mirror"],
      ["nuhome/bathroom-02.webp", 2200, 2200, "3d", "Bathroom · Red tiled alcove"]
    ]},
  "dove": {"f": [["Year", "2026"]], "t": "", "l": "https://www.instagram.com/reel/DamysM8O-8Q/", "i": []},
  "coca-cola": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "tunnel-set": {"f": [["Year", "2026"]], "t": "", "l": "", "i": []},
  "kevinns-den": {"f": [["Year", "2024"]], "t": "A courtyard sits between the two bedrooms. The living room opens onto a balcony, with the dining area and kitchen along one side. Site photographs trace the construction of the masonry walls and openings.", "l": "", "i": [["kevinns-den-01.webp", 719, 589, "plan", "Floor plan"], ["kevinns-den-02.webp", 1280, 960, "site", "Construction progress · 1"], ["kevinns-den-03.webp", 1280, 960, "site", "Construction progress · 2"], ["kevinns-den-04.webp", 1280, 960, "site", "Construction progress · 3"], ["kevinns-den-05.webp", 960, 1280, "site", "Construction progress · 4"], ["kevinns-den-06.webp", 1280, 960, "site", "Construction progress · 5"], ["kevinns-den-07.webp", 1280, 960, "site", "Construction progress · 6"]]},
  "padali-farmhouse": {"f": [["Year", "2023"], ["Location", "Maharashtra"], ["Area", "2,000 ft²"], ["Scope", "Architecture"], ["Studio", "MuseLAB"], ["Role", "Project Architect"], ["Dates", "From March 2023"]], "t": "", "l": "", "i": []},
  "shrey-villa": {"f": [["Year", "2022"], ["Location", "Pune"], ["Area", "15,000 ft²"], ["Scope", "Architecture and interiors"], ["Studio", "MuseLAB"], ["Role", "Project Architect"], ["Dates", "August 2022 – August 2023 · Shelved"]], "t": "", "l": "", "i": []},
  "raju-residence": {"f": [["Year", "2021"], ["Location", "Mumbai"], ["Area", "3,000 ft²"], ["Scope", "Interiors"], ["Studio", "MuseLAB"], ["Role", "Junior Architect"], ["Dates", "June 2021 – February 2022"]], "t": "", "l": "", "i": []},
  "anklesaria-residence": {"f": [["Year", "2021"], ["Location", "Khattalwada, Gujarat"], ["Area", "2,000 ft²"], ["Scope", "Architecture and interiors"], ["Studio", "MuseLAB"], ["Role", "Junior Architect"], ["Dates", "March 2021 – September 2023"]], "t": "", "l": "", "i": []},

  "baushar-heights": {"f": [["Year", "2026"], ["Scope", "Concept design pitch for a six-villa development"]], "t": "The six-villa proposal includes a master plan and landscape concept for a 2,200 m² site, a primary villa with a penthouse and a corner villa variant.", "l": "", "i": []},
  "ajio": {"f": [["Year", "2026"], ["Scope", "Set design"]], "t": "", "l": "", "i": []},
  "lux": {"f": [["Year", "2026"], ["Scope", "Set design"]], "t": "", "l": "", "i": []},
  "coke": {"f": [["Year", "2026"], ["Scope", "Set design"]], "t": "", "l": "", "i": []},
  "tata-sierra": {
    "f": [["Year", "2026"], ["Scope", "Set construction"]],
    "t": "",
    "l": "https://www.youtube.com/watch?v=WQCzF13rGgI",
    "deckPDF": "img/p/tata-sierra/design-deck.pdf",
    "i": [
      ["tata-sierra/final.webp", 1672, 941, "deck", "Final design · Backlit frame and angular walls in white light"],
      ["tata-sierra/amber.webp", 1672, 941, "deck", "Amber · Diagonal sunlight across a fluted wall"],
      ["tata-sierra/cobalt.webp", 1672, 941, "deck", "Cobalt · Backlit colonnade and wet floor"],
      ["tata-sierra/crimson.webp", 1672, 941, "deck", "Crimson · Red light strips reflected in the bodywork"],
      ["tata-sierra/silver.webp", 1672, 941, "deck", "Silver · Sunlight through the slatted roof"],
      ["tata-sierra/white.webp", 1672, 941, "deck", "White · Stepped walls and a polished turntable"]
    ]
  },
  "google": {"f":[["Year","2026"],["Scope","Set design"]],"t":"","l":"","i":[["google/living-courtyard.webp",1672,941,"3d","Living room facing the open courtyard"],["google/dining-courtyard.webp",1672,941,"3d","Courtyard through the dining room windows"],["google/living-window.webp",1672,941,"3d","Seating area and garden steps"],["google/dining.webp",1672,941,"3d","Dining room from the living room"],["google/bedroom.webp",1672,941,"3d","Bedroom with a view through to the dining room"]]},
  "hinge": {"f": [["Year", "2026"], ["Scope", "Set design"]], "t": "", "l": "", "i": []},
  "ixigo": {"f": [["Year", "2026"], ["Scope", "3D visualisation and set drawings"]], "t": "", "l": "https://www.youtube.com/watch?v=QJ-O9gvWv-k", "i": []},
  "del-monte": {"f": [["Year", "2025"], ["Scope", "Set design"]], "t": "", "l": "https://www.youtube.com/watch?v=e31zbpvpkLs", "i": []},
  "malabar-jeweller": {"f": [["Year", "2025"], ["Scope", "Set design"]], "t": "", "l": "https://www.youtube.com/watch?v=2IGaV2lfC68", "i": []},
  "edifice-show-flat": {"f": [["Year", "2025"], ["Scope", "Show flat rendering"]], "t": "", "l": "", "i": []},
  "meta": {"f": [["Year", "2025"], ["Scope", "Rendering, drawings and construction of 17 sets"]], "t": "", "l": "", "i": []},
  "balewadi": {"f": [["Year", "2024"], ["Scope", "3D visualisation"]], "t": "", "l": "", "i": []},
  "merari": {"f": [["Year", "2024"], ["Scope", "3D visualisation"]], "t": "", "l": "", "i": []},
  "krisala": {"f": [["Year", "2024"], ["Scope", "3D visualisation"]], "t": "", "l": "", "i": []},
  "limca": {"f": [["Year", "2024"], ["Scope", "Set design"]], "t": "", "l": "https://www.youtube.com/watch?v=qUYcyrlxFx0", "i": []},
  "three-palm-trees": {
    "f": [
      ["Year", "2021 to 2024"],
      ["Sector", "Residential, holiday home"],
      ["Location", "Khattalwada, Valsad district, Gujarat"],
      ["Area", "3,000 ft²"],
      ["Services", "Architecture and interiors"],
      ["Architects", "MuseLAB"],
      ["Role", "Junior Architect"],
      ["Design", "A neglected village cottage rebuilt on new foundations as a holiday home. Two blocks, one for living and dining and one for three bedrooms, are joined by a breezeway that brings in light and cross-ventilation. The three palms on the plot were kept and built around, with wood-framed windows, geometric mullions, local timber and Khattalwadi textiles."],
      ["Photographs", "Ekansh Goel"]
    ],
    "t": "",
    "l": "",
    "i": []
  },

  "studio-tunnel": {
    "f": [
      ["Year", "2025"],
      ["Type", "Office interiors"],
      ["Location", "Khar, Mumbai"],
      ["Client", "Studio Tunnel"]
    ],
    "t": "",
    "l": "",
    "i": []
  },

  "beta-builder": {
    "f": [
      ["Year", "2026"],
      ["Client", "Invideo"],
      ["Director", "Hridaye"]
    ],
    "t": "",
    "l": "",
    "i": []
  },

  "d-decor": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Anindya Choudhury (Bodo)"]
    ],
    "t": "",
    "l": "https://www.instagram.com/reel/DhHd-EMoY6E/",
    "i": [
      ["d-decor/view-01.webp", 1425, 1104, "3d", "White walls · Double-height living room"],
      ["d-decor/view-02.webp", 1425, 1104, "3d", "White walls · Staircase and seating"],
      ["d-decor/view-03.webp", 1425, 1104, "3d", "White walls · Lounge facing the staircase"],
      ["d-decor/view-04.webp", 1424, 1105, "3d", "White walls · Curtains and upholstery"],
      ["d-decor/view-05.webp", 1424, 1105, "3d", "White walls · View towards the entrance"],
      ["d-decor/view-06.webp", 1424, 1105, "3d", "White walls · Terrace"],
      ["d-decor/view-07.webp", 1425, 1104, "3d", "Warm palette · Living room from the entrance"],
      ["d-decor/view-08.webp", 1424, 1105, "3d", "Warm palette · Double-height lounge"],
      ["d-decor/view-09.webp", 1424, 1105, "3d", "Warm palette · Staircase and seating"],
      ["d-decor/view-10.webp", 1424, 1104, "3d", "Warm palette · Lounge facing the staircase"],
      ["d-decor/view-11.webp", 1424, 1105, "3d", "Warm palette · Terrace"]
    ]
  },

  "kohler-26": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Twisha Pal"]
    ],
    "t": "A circular bath sits beneath a square skylight. Beyond the glass, a planted courtyard casts moving shadows across the stone floor. The twin vanity and rain shower face each other across the bath.",
    "l": "",
    "drawingPDF": "img/p/kohler-26/courtyard-r1.pdf",
    "i": [
      ["kohler-26/view-4.jpg", 1423, 1105, "3d", "Courtyard bathroom · skylight and rain shower"],
      ["kohler-26/view-1.jpg", 1424, 1105, "3d", "Circular bath and twin vanity"],
      ["kohler-26/view-3.jpg", 1424, 1104, "3d", "View towards the planted courtyard"],
      ["kohler-26/view-2.jpg", 1423, 1105, "3d", "Bath and glass enclosure"],
      ["kohler-26/view-5.jpg", 1424, 1104, "3d", "Stone bench and glass partition"],
      ["kohler-26/view-6.jpg", 1424, 1105, "3d", "Rain shower and recessed shelf"],
      ["kohler-26/view-7.jpg", 1423, 1105, "3d", "Shower fittings · front view"],
      ["kohler-26/sheet-1.png", 3200, 2261, "plan", "B-01 · Dimensioned bathroom floor plan"],
      ["kohler-26/sheet-6.png", 3200, 2261, "plan", "B-06 · Reflected ceiling plan"],
      ["kohler-26/sheet-7.png", 3200, 2261, "plan", "C-01 · Corridor floor plan and sections D–D to F–F"],
      ["kohler-26/sheet-4.png", 3200, 2261, "section", "B-04 · Bathroom sections A–A to C–C"],
      ["kohler-26/sheet-5.png", 3200, 2261, "elev", "B-05 · Bathroom wall elevations E1–E4"],
      ["kohler-26/sheet-8.png", 3200, 2261, "elev", "C-02 · Corridor wall elevations E5–E8"],
      ["kohler-26/sheet-2.png", 3200, 2261, "detail", "B-02 · Steam enclosure glazing and bench section"],
      ["kohler-26/sheet-3.png", 3200, 2261, "detail", "B-03 · Shower screen and garden glazing"]
    ]
  },

  "dabur": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Anindya Choudhury (Bodo)"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["dabur/view-1.webp", 2848, 2210, "3d", "Curved vanity and suspended mirror"],
      ["dabur/view-3.webp", 2848, 2210, "3d", "Bath alcove and circular window"],
      ["dabur/view-4.webp", 2848, 2210, "3d", "Tub and timber stool"],
      ["dabur/view-2.webp", 2848, 2208, "3d", "Reverse view of the vanity"],
      ["dabur/view-7.webp", 2848, 2208, "3d", "Wave partition and pendant"],
      ["dabur/view-8.webp", 2848, 2210, "3d", "Entrance and vanity"],
      ["dabur/view-5.webp", 2848, 2210, "axo", "Bathroom set · overhead cutaway"],
      ["dabur/view-6.webp", 2848, 2210, "axo", "Bathroom set · reverse cutaway"]
    ]
  },

  "hatond-farmhouse": {
    "f": [
      ["Year", "2025 to ongoing"],
      ["Type", "Architecture"],
      ["Status", "Ongoing"]
    ],
    "t": "",
    "l": "",
    "i": []
  },

  "romalina-classic": {
    "f": [
      [
        "Year",
        "2025"
      ],
      [
        "Type",
        "Interiors"
      ]
    ],
    "t": "The plan places the kitchen beside the entry, with a dining area at the centre and two bedrooms along the opposite side. The site photographs document the interior during construction.",
    "l": "",
    "i": [
      [
        "romalina-classic-01.webp",
        788,
        506,
        "plan",
        "Floor plan"
      ],
      [
        "romalina-classic-02.webp",
        1280,
        720,
        "site",
        "Construction progress · 1"
      ],
      [
        "romalina-classic-03.webp",
        1280,
        720,
        "site",
        "Construction progress · 2"
      ],
      [
        "romalina-classic-04.webp",
        780,
        1040,
        "site",
        "Construction progress · 3"
      ],
      [
        "romalina-classic-05.webp",
        780,
        1040,
        "site",
        "Construction progress · 4"
      ],
      [
        "romalina-classic-06.webp",
        780,
        1040,
        "site",
        "Construction progress · 5"
      ],
      [
        "romalina-classic-07.webp",
        780,
        1040,
        "site",
        "Construction progress · 6"
      ],
      [
        "romalina-classic-08.webp",
        780,
        1040,
        "site",
        "Construction progress · 7"
      ]
    ]
  },

  "hyderabad-farmhouse": {
    "x": "hf/index.html",
    "xn": "The animated proposal, 26 slides. Use the arrows under the picture or your keyboard to move through it, and the button at the right of the bar for full screen.",
    "f": [
      ["Year", "2026"],
      ["Type", "Concept proposal, October 2026"],
      ["Location", "Near Shamshabad, Hyderabad"],
      ["Site", "5.25 acres, a triangle 292 m from tip to tip, entered at its west corner, plus a parking plot for about 65 cars"],
      ["Existing", "An old orchard of 90 to 105 fruit trees, about 50 of them mango, a row of 13 palms, four sheds and a stream"],
      ["Programme", "Covered court and padel court, a lawn for 300 to 400 guests, a hall for about 300, a 70-cover café, produce house, learning garden, six farmhouses with 16 bedrooms, two walled pools, animal yard, fish pond, kitchen garden and polyhouse"],
      ["Layouts", "Three concepts for one programme: A layered, B palm avenue, C shared square"],
      ["Phasing", "2027 courts and the farm, 2028 lawn and café, 2030 hall and pools, 2032 the homes"],
      ["Stage", "Concept. No boundary, tree or level survey yet, so all areas are concept-stage figures"]
    ],
    "t": "",
    "l": "",
    "imageBase": "hf/bg/",
    "i": [
      ["a-plan.webp",1920,1080,"plan","Concept A · Layered site plan"],
      ["b-plan.webp",1920,1080,"plan","Concept B · Palm avenue site plan"],
      ["c-plan.webp",1920,1080,"plan","Concept C · Shared square site plan"],
      ["across-section.webp",1920,1080,"section","Concept A · North–south site section"]
    ]
  },

  "beardo": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Evolution of Man Artwork for a hair product commercial"],
      ["Role", "AI Artwork Creation"],
      ["YouTube channel", "Beardo"],
      ["Film released", "23 Dec 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=Xlxa0NFjadM",
    "i": [
      ["lit/beardo-01.webp", 1600, 426, "3d", ""]
    ]
  },

  "netflix-4700bc": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Set Design for a Popcorn Commercial"],
      ["Role", "Artist Impressions, Layouts"],
      ["YouTube channel", "Netflix India"],
      ["Film released", "4 Sep 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=hDiBL2e-5EU",
    "i": [
      ["lit/netflix-4700bc-01.webp", 1280, 589, "3d", ""],
      ["lit/netflix-4700bc-02.webp", 1260, 581, "3d", ""],
      ["lit/netflix-4700bc-03.webp", 1260, 581, "3d", ""],
      ["lit/netflix-4700bc-04.webp", 1260, 581, "3d", ""]
    ]
  },

  "star-cement": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs for a Cement Commercial"],
      ["Role", "Artist Impressions, Layouts"],
      ["YouTube channel", "Star Cement"],
      ["Film released", "4 Oct 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=Hgv9G0Y9YHc",
    "i": [
      ["lit/star-cement-01.webp", 1440, 663, "3d", ""],
      ["lit/star-cement-02.webp", 1440, 663, "3d", ""],
      ["lit/star-cement-03.webp", 1440, 663, "3d", ""],
      ["lit/star-cement-04.webp", 1440, 663, "3d", ""]
    ]
  },

  "cellecor": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "Artist Impressions, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/cellecor-01.webp", 1440, 960, "3d", ""],
      ["lit/cellecor-02.webp", 1440, 960, "3d", ""],
      ["lit/cellecor-03.webp", 1440, 960, "3d", ""],
      ["lit/cellecor-04.webp", 1440, 960, "3d", ""]
    ]
  },

  "oppo": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs for a Phone Commercial"],
      ["Role", "Artist Impressions, Layouts"],
      ["YouTube channel", "OPPO India"],
      ["Film released", "23 Aug 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=WIou8ZCsWZg",
    "i": [
      ["lit/oppo-01.webp", 1440, 663, "3d", ""],
      ["lit/oppo-02.webp", 1440, 663, "3d", ""],
      ["lit/oppo-03.webp", 1422, 956, "3d", ""],
      ["lit/oppo-04.webp", 1422, 656, "3d", ""]
    ]
  },

  "rendezvous-taj": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Lavanya Grover"],
      ["Brief", "Set Design with Conceptual Biophilic Elements"],
      ["Role", "Artist Impressions, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/rendezvous-taj-01.webp", 1260, 709, "3d", ""],
      ["lit/rendezvous-taj-02.webp", 1280, 720, "3d", ""],
      ["lit/rendezvous-taj-03.webp", 1260, 709, "3d", ""],
      ["lit/rendezvous-taj-04.webp", 1280, 720, "3d", ""]
    ]
  },

  "e3": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Bhavani"],
      ["Brief", "Plywood / Veneer Commercial"],
      ["Role", "Artist Impressions, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/e3-01.webp", 1260, 581, "3d", ""],
      ["lit/e3-02.webp", 1440, 663, "3d", ""],
      ["lit/e3-03.webp", 1440, 663, "3d", ""]
    ]
  },

  "sarzameen": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Daaku Aunties"],
      ["Brief", "Set Designs for a Turbine Room"],
      ["Role", "3D Design, Drawings"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/sarzameen-01.webp", 1261, 581, "3d", ""],
      ["lit/sarzameen-02.webp", 1440, 663, "3d", ""],
      ["lit/sarzameen-03.webp", 1261, 581, "3d", ""],
      ["lit/sarzameen-04.webp", 2048, 945, "3d", ""]
    ]
  },

  "aankhon-ki-gustakhiyan": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Daaku Aunties"],
      ["Brief", "Set Designs for a cottage and train set"],
      ["Role", "3D Design, Drawings"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/aankhon-ki-gustakhiyan-01.webp", 1440, 663, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-02.webp", 1440, 663, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-03.webp", 1440, 663, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-04.webp", 1260, 581, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-05.webp", 1440, 663, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-06.webp", 1260, 581, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-07.webp", 1260, 581, "3d", ""],
      ["lit/aankhon-ki-gustakhiyan-08.webp", 1260, 581, "3d", ""]
    ]
  },

  "van-heusen": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Raveena Singh"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "Artist Impressions, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/van-heusen-01.webp", 2048, 945, "3d", ""],
      ["lit/van-heusen-02.webp", 945, 1260, "3d", ""],
      ["lit/van-heusen-03.webp", 2048, 945, "3d", ""]
    ]
  },

  "asian-paints": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Dhara Jain"],
      ["Brief", "Assisting team in modelling of 3D Set Designs, Setting Out Plan"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Asian Paints"],
      ["Film released", "21 Nov 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=bWUOnbLtkZ8",
    "i": [
      ["asian-paints-01.webp", 1592, 718, "axo", ""],
      ["asian-paints-02.webp", 1592, 718, "axo", ""]
    ]
  },

  "spotify": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Pranay Shedge"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=w0v1jGybJg0",
    "i": [
      ["lit/spotify-01.webp", 1440, 810, "3d", ""],
      ["lit/spotify-02.webp", 2048, 1152, "3d", ""],
      ["lit/spotify-03.webp", 1440, 810, "3d", ""]
    ]
  },

  "tide": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Anindya Choudhury (Bodo)"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/tide-01.webp", 1425, 802, "3d", ""],
      ["lit/tide-02.webp", 1275, 717, "3d", ""]
    ]
  },

  "dream-11": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/dream-11-01.webp", 2048, 1152, "3d", ""]
    ]
  },

  "pilgrim": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Pilgrim"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=OSKRc2Tzmx4",
    "i": [
      ["lit/pilgrim-01.webp", 1111, 625, "3d", ""],
      ["lit/pilgrim-02.webp", 1272, 716, "3d", ""],
      ["lit/pilgrim-03.webp", 1272, 716, "3d", ""],
      ["lit/pilgrim-04.webp", 1272, 716, "3d", ""]
    ]
  },

  "plix": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Plix TV"],
      ["Film released", "17 Jun 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=KNMwIoc7L2w",
    "i": [
      ["lit/plix-01.webp", 1272, 716, "3d", ""],
      ["lit/plix-02.webp", 1111, 625, "3d", ""],
      ["lit/plix-03.webp", 1272, 716, "3d", ""],
      ["lit/plix-04.webp", 1272, 716, "3d", ""]
    ]
  },

  "cmf": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "CMF"],
      ["Film released", "2 May 2025"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=fvpb6P0bkB8",
    "i": [
      ["lit/cmf-01.webp", 1271, 715, "3d", ""],
      ["lit/cmf-02.webp", 1271, 950, "3d", ""],
      ["lit/cmf-03.webp", 1271, 715, "3d", ""],
      ["lit/cmf-04.webp", 1271, 715, "3d", ""],
      ["lit/cmf-05.webp", 1271, 715, "3d", ""],
      ["lit/cmf-06.webp", 1271, 715, "3d", ""],
      ["lit/cmf-07.webp", 1271, 715, "3d", ""],
      ["lit/cmf-08.webp", 1271, 715, "3d", ""]
    ]
  },

  "tata-capital": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/tata-capital-01.webp", 1110, 624, "3d", ""],
      ["lit/tata-capital-02.webp", 1110, 624, "3d", ""],
      ["lit/tata-capital-03.webp", 1110, 624, "3d", ""],
      ["lit/tata-capital-04.webp", 1110, 624, "3d", ""]
    ]
  },

  "wellbeing-nutrition": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Raveena Singh"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Wellbeing Nutrition"],
      ["Film released", "29 Aug 2025"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=Z-wH69l0RWM",
    "i": [
      ["lit/wellbeing-nutrition-01.webp", 1024, 1024, "3d", ""],
      ["lit/wellbeing-nutrition-02.webp", 1536, 1024, "3d", ""]
    ]
  },

  "hettich": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Daaku Aunties"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Hettich India"],
      ["Film released", "9 Sep 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=pe9ICMILwX0",
    "i": [
      ["lit/hettich-01.webp", 1260, 709, "3d", ""],
      ["lit/hettich-02.webp", 1260, 709, "3d", ""],
      ["lit/hettich-03.webp", 1260, 709, "3d", ""],
      ["lit/hettich-04.webp", 1260, 709, "3d", ""]
    ]
  },

  "jadeblue": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "JadeBlue Lifestyle"],
      ["Film released", "7 Dec 2025"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=A9BCkLcuB_U",
    "i": [
      ["lit/jadeblue-01.webp", 1260, 1260, "3d", ""],
      ["lit/jadeblue-02.webp", 1260, 1260, "3d", ""],
      ["lit/jadeblue-03.webp", 1101, 619, "3d", ""],
      ["lit/jadeblue-04.webp", 1101, 619, "3d", ""],
      ["lit/jadeblue-05.webp", 1101, 619, "3d", ""],
      ["lit/jadeblue-06.webp", 1101, 619, "3d", ""]
    ]
  },

  "tanishq-25": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Juhi Agarwal"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "TanishqJewellery"],
      ["Film released", "7 Jan 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=cZqwsd0QYdY",
    "i": [
      ["lit/tanishq-25-01.webp", 1536, 1024, "3d", ""],
      ["lit/tanishq-25-02.webp", 1536, 1024, "3d", ""],
      ["lit/tanishq-25-03.webp", 1536, 1024, "3d", ""],
      ["lit/tanishq-25-04.webp", 1536, 1024, "3d", ""]
    ]
  },

  "serendipity": {
    "f": [
      ["Year", "December 2025"],
      ["Festival", "Serendipity Arts Festival 2025, the 10th edition, Panaji, Goa"],
      ["Installation", "What Does Loss Taste Like?, a 30 minute multisensory walk through food in the India of 2100"],
      ["By", "Chef Thomas Zacharias and The Locavore, with Immerse and Quasar Thakore Padamsee"],
      ["Venue", "Directorate of Accounts, Panaji"],
      ["Dates", "14 to 21 December 2025"],
      ["Production designer", "Avyakta"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/serendipity-01.webp", 1536, 1024, "3d", ""],
      ["lit/serendipity-02.webp", 1536, 1024, "3d", ""],
      ["lit/serendipity-03.webp", 1024, 1024, "3d", ""],
      ["lit/serendipity-04.webp", 1536, 1024, "3d", ""],
      ["lit/serendipity-05.webp", 1024, 1536, "3d", ""],
      ["lit/serendipity-06.webp", 1024, 1536, "3d", ""],
      ["lit/serendipity-07.webp", 1536, 1024, "3d", ""]
    ]
  },

  "spicejet": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Lavanya Grover"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "SpiceJet"],
      ["Film released", "22 May 2025"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=YAJZ6sAVko4",
    "i": [
      ["lit/spicejet-01.webp", 1110, 624, "3d", ""],
      ["lit/spicejet-02.webp", 1271, 715, "3d", ""],
      ["lit/spicejet-03.webp", 1271, 715, "3d", ""],
      ["lit/spicejet-04.webp", 1110, 624, "3d", ""]
    ]
  },

  "kohler": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Anindya Choudhury (Bodo)"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "KOHLER India"],
      ["The Moment After The Moment · release", "30 Dec 2025"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=dcUSotdsB4o",
    "moreFilms": [["The Moment After The Moment.", "https://youtu.be/tN4UhcaJmto?si=XYRLndJNoixO3gw3"]],
    "i": [
      ["lit/kohler-01.webp", 1036, 582, "3d", ""],
      ["lit/kohler-02.webp", 1171, 658, "3d", ""],
      ["lit/kohler-03.webp", 1171, 658, "3d", ""],
      ["lit/kohler-04.webp", 1339, 753, "3d", ""],
      ["lit/kohler-05.webp", 1198, 674, "3d", ""],
      ["lit/kohler-06.webp", 1048, 589, "3d", ""],
      ["lit/kohler-07.webp", 1048, 589, "3d", ""],
      ["lit/kohler-08.webp", 1048, 589, "3d", ""]
    ]
  },

  "gera": {
    "f": [
      ["Year", "2025"],
      ["Production designer", "Arzoo Ali"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Real Estate Update"],
      ["Film released", "22 Apr 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=t3htXSUb-2Q",
    "i": [
      ["lit/gera-01.webp", 1280, 853, "3d", ""]
    ]
  },

  "tvs": {
    "f": [
      ["Year", "2024"],
      ["Production designer", "Raveena Singh"],
      ["Brief", "Multiple Set Designs"],
      ["Role", "Artist Impressions, Layouts"],
      ["YouTube channel", "TVS Raider"],
      ["Film released", "24 Oct 2024"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=WSL48miOLBk",
    "i": [
      ["lit/tvs-01.webp", 1262, 581, "3d", ""],
      ["lit/tvs-02.webp", 1260, 581, "3d", ""],
      ["lit/tvs-03.webp", 1260, 581, "3d", ""]
    ]
  },

  "colgate": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Anindya Choudhury (Bodo)"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Colgate India"],
      ["Film released", "12 Feb 2026"]
    ],
    "t": "",
    "l": "https://youtu.be/IuukMB96fe0?si=500MI-NSgLqz8Lkk",
    "i": [
      ["lit/colgate-01.webp", 1048, 589, "3d", ""],
      ["lit/colgate-02.webp", 1198, 674, "3d", ""],
      ["lit/colgate-03.webp", 1198, 674, "3d", ""],
      ["lit/colgate-04.webp", 1048, 589, "3d", ""]
    ]
  },

  "lakme": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Anindya Choudhury (Bodo)"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "https://www.instagram.com/reel/DYHWN45MzOQ/",
    "i": [
      ["lit/lakme-01.webp", 1536, 1024, "3d", ""],
      ["lit/lakme-02.webp", 1536, 1024, "3d", ""]
    ]
  },

  "mumbai-indians": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Juhi Agarwal"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Mumbai Indians"],
      ["Film released", "28 Mar 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=xdqOKn-PsCQ",
    "i": [
      ["lit/mumbai-indians-01.webp", 1536, 1024, "3d", ""],
      ["lit/mumbai-indians-02.webp", 1536, 1024, "3d", ""],
      ["lit/mumbai-indians-03.webp", 1536, 1024, "3d", ""],
      ["lit/mumbai-indians-04.webp", 1536, 1024, "3d", ""]
    ]
  },

  "giva": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Arzoo Ali"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "GIVA"],
      ["Film released", "22 May 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=JDsrAuph-ZY",
    "i": [
      ["lit/giva-01.webp", 1536, 1024, "3d", ""],
      ["lit/giva-02.webp", 1536, 1024, "3d", ""],
      ["lit/giva-03.webp", 1536, 1024, "3d", ""],
      ["lit/giva-04.webp", 1536, 1024, "3d", ""],
      ["lit/giva-05.webp", 1536, 1024, "3d", ""],
      ["lit/giva-06.webp", 1536, 1024, "3d", ""],
      ["lit/giva-07.webp", 1024, 1536, "3d", ""],
      ["lit/giva-08.webp", 1024, 1536, "3d", ""]
    ]
  },

  "quaker": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Priya Ahluwalia"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "QuakerIndia"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=uFIY2NHCvWM",
    "i": [
      ["lit/quaker-01.webp", 1108, 623, "3d", ""],
      ["lit/quaker-02.webp", 1108, 623, "3d", ""],
      ["lit/quaker-03.webp", 1108, 623, "3d", ""],
      ["lit/quaker-04.webp", 1536, 1024, "3d", ""]
    ]
  },

  "wagh-bakri": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Priya Ahluwalia"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "WaghBakri"],
      ["Film released", "16 Jun 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=OSmb-8JJWus",
    "i": [
      ["lit/wagh-bakri-01.webp", 1536, 1024, "3d", ""],
      ["lit/wagh-bakri-02.webp", 1536, 1024, "3d", ""],
      ["lit/wagh-bakri-03.webp", 1536, 1024, "3d", ""],
      ["lit/wagh-bakri-04.webp", 1536, 1024, "3d", ""],
      ["lit/wagh-bakri-05.webp", 1536, 1024, "3d", ""]
    ]
  },

  "oreo": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Juhi Agarwal"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Oreo India"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=rTPqAzf_PUg",
    "i": [
      ["lit/oreo-01.webp", 1848, 750, "3d", ""]
    ]
  },

  "tanishq-26": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Priya Ahluwalia"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "TanishqJewellery"],
      ["Film released", "21 Jul 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=HgD4k2IWn48",
    "i": [
      ["lit/tanishq-26-01.webp", 1812, 868, "3d", ""],
      ["lit/tanishq-26-02.webp", 1556, 1011, "3d", ""]
    ]
  },

  "gym": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Lavanya Grover"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/gym-01.webp", 1794, 877, "3d", ""]
    ]
  },

  "sobisco": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Lavanya Grover"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=h8IkaAkEzN4",
    "i": [
      ["lit/sobisco-01.webp", 1448, 1086, "3d", ""],
      ["lit/sobisco-02.webp", 1796, 876, "3d", ""],
      ["lit/sobisco-03.webp", 1802, 872, "3d", ""]
    ]
  },

  "crocs": {
    "f": [
      ["Year", "2026"],
      ["Production designer", "Lavanya Grover"],
      ["Brief", "Set Designs"],
      ["Role", "3D Design, Layouts"],
      ["YouTube channel", "Crocs India"],
      ["Film released", "17 Jun 2026"]
    ],
    "t": "",
    "l": "https://www.youtube.com/watch?v=RI0rdO5H5sw",
    "i": [
      ["lit/crocs-01.webp", 1829, 860, "3d", ""],
      ["lit/crocs-02.webp", 1812, 868, "3d", ""],
      ["lit/crocs-03.webp", 1528, 1029, "3d", ""],
      ["lit/crocs-04.webp", 1810, 869, "3d", ""]
    ]
  },

  "hacienda": {
    "f": [
      ["Year", "2020 to 2022, completed 2023"],
      ["Sector", "Residential, home"],
      ["Location", "Coimbatore, Tamil Nadu"],
      ["Area", "12,000 ft²"],
      ["Services", "Design (architecture and interiors), design execution and co-ordination"],
      ["Architects", "MuseLAB"],
      ["Role", "Junior Architect"],
      ["Design", "A home drawn from the Spanish hacienda and laid out to Manaiyadi Shastram, the traditional South Indian rules for sizing and placing rooms. Its pool lounge runs 77 feet under a mosaic vault and sweeping arches."],
      ["Design team", "Jasem Pirani, Huzefa Rangwala, Sohan Kadam, Aishwarya Lakhani, Idrees Kasu"],
      ["Consultants", "Archetype (structure), LightAlive (lighting), Enersave Solutions (HVAC)"],
      ["Photographs", "Ishita Sitwala"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["hacienda-01.webp", 1280, 853, "built", ""],
      ["hacienda-02.webp", 2000, 1302, "plan", "Ground floor plan"],
      ["hacienda-03.webp", 2000, 1250, "plan", "First floor plan"],
      ["lit/hacienda-04.webp", 1280, 720, "3d", ""],
      ["hacienda-05.webp", 1280, 960, "built", "Under construction"],
      ["lit/hacienda-06.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-07.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-08.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-09.webp", 1280, 720, "3d", ""],
      ["hacienda-10.webp", 1280, 853, "built", ""],
      ["hacienda-11.webp", 1280, 968, "built", ""],
      ["hacienda-12.webp", 853, 1280, "built", ""],
      ["hacienda-13.webp", 1280, 853, "built", ""],
      ["hacienda-14.webp", 921, 1280, "built", ""],
      ["hacienda-15.webp", 852, 1280, "built", ""],
      ["hacienda-16.webp", 854, 1280, "built", ""],
      ["hacienda-17.webp", 854, 1280, "built", ""],
      ["hacienda-18.webp", 809, 1280, "built", ""],
      ["hacienda-19.webp", 853, 1280, "built", ""],
      ["hacienda-20.webp", 824, 1280, "built", ""],
      ["hacienda-21.webp", 771, 1280, "built", ""],
      ["hacienda-22.webp", 853, 1280, "built", ""],
      ["hacienda-23.webp", 853, 1280, "built", ""],
      ["hacienda-24.webp", 853, 1280, "built", ""],
      ["hacienda-25.webp", 960, 1280, "built", ""],
      ["hacienda-26.webp", 1280, 895, "built", ""],
      ["hacienda-27.webp", 894, 1280, "built", ""],
      ["hacienda-28.webp", 924, 1280, "built", ""],
      ["lit/hacienda-29.webp", 1280, 711, "3d", ""],
      ["lit/hacienda-30.webp", 1280, 709, "3d", ""],
      ["lit/hacienda-31.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-32.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-33.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-34.webp", 1280, 720, "3d", ""],
      ["lit/hacienda-35.webp", 1280, 723, "3d", ""],
      ["lit/hacienda-36.webp", 721, 1280, "3d", ""],
      ["lit/hacienda-37.webp", 720, 1280, "3d", ""],
      ["lit/hacienda-38.webp", 720, 1280, "3d", ""],
      ["lit/hacienda-39.webp", 1280, 720, "3d", ""],
      ["hacienda-40.webp", 2000, 1415, "plan", "Interiors: lighting plan"],
      ["hacienda-41.webp", 2000, 1413, "elev", "Interior elevations"],
      ["hacienda-42.webp", 2000, 1413, "elev", "Interior elevations"]
    ]
  },

  "tango-dreams": {
    "f": [
      ["Year", "2021 to 2022"],
      ["Sector", "Residential, flat"],
      ["Location", "Chembur, Mumbai"],
      ["Area", "1,800 ft²"],
      ["Services", "Design (interiors), design execution and co-ordination"],
      ["Architects", "MuseLAB"],
      ["Design", "A modern rustic flat for a family of three, planned over video calls during the pandemic. Knotty oak doors and dark oak ceiling rafters, sliding glass partitions between kitchen, dining and living, patterned tiles, and a guest room with a fold-away bed that doubles as a yoga and ballet room."],
      ["Photographs", "Ishita Sitwala"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["tango-dreams-01.webp", 1280, 853, "built", ""],
      ["tango-dreams-02.webp", 1413, 2000, "plan", "Floor plan"],
      ["tango-dreams-03.webp", 853, 1280, "built", ""],
      ["tango-dreams-04.webp", 1280, 854, "built", ""],
      ["tango-dreams-05.webp", 853, 1280, "built", ""],
      ["tango-dreams-06.webp", 853, 1280, "built", ""],
      ["tango-dreams-07.webp", 1280, 852, "built", ""],
      ["tango-dreams-08.webp", 853, 1280, "built", ""],
      ["tango-dreams-09.webp", 854, 1280, "built", ""],
      ["tango-dreams-10.webp", 807, 1280, "built", ""],
      ["tango-dreams-11.webp", 854, 1280, "built", ""],
      ["tango-dreams-12.webp", 853, 1280, "built", ""],
      ["tango-dreams-13.webp", 841, 1280, "built", ""],
      ["tango-dreams-14.webp", 854, 1280, "built", ""],
      ["tango-dreams-15.webp", 854, 1280, "built", ""],
      ["tango-dreams-16.webp", 853, 1280, "built", ""],
      ["tango-dreams-17.webp", 853, 1280, "built", ""],
      ["tango-dreams-18.webp", 853, 1280, "built", ""],
      ["tango-dreams-19.webp", 853, 1280, "built", ""],
      ["tango-dreams-20.webp", 854, 1280, "built", ""],
      ["tango-dreams-21.webp", 960, 1280, "built", ""],
      ["tango-dreams-22.webp", 853, 1280, "built", ""],
      ["tango-dreams-23.webp", 835, 1280, "built", ""],
      ["tango-dreams-24.webp", 853, 1280, "built", ""],
      ["tango-dreams-25.webp", 2000, 1415, "plan", "Interiors: furniture layout"],
      ["tango-dreams-26.webp", 2000, 1415, "plan", "Interiors: setting out plan"],
      ["tango-dreams-27.webp", 2000, 1415, "plan", "Interiors: flooring plan"],
      ["tango-dreams-28.webp", 2000, 1415, "plan", "Interiors: electrical plan"],
      ["tango-dreams-29.webp", 2000, 1415, "detail", "Interiors: furniture details"]
    ]
  },

  "singhal-farmhouse": {
    "f": [
      ["Year", "2021 to 2023"],
      ["Published as", "The Three Stooges"],
      ["Sector", "Residential, home"],
      ["Location", "Raipur, Chhattisgarh"],
      ["Area", "12,000 ft² on a 2 acre site"],
      ["Services", "Design (architecture and interiors), design execution and co-ordination"],
      ["Architects", "MuseLAB"],
      ["Role", "Project Architect"],
      ["Design", "Three structures on a lakefront site with lawns and a mango orchard: the main house, its forms tied together by vaults, a concrete outhouse across the garden, and a pavilion for entertaining, all linked by one long pool. Brick runs outside and in, under an ivory wash. Three bedrooms."],
      ["Design team", "Huzefa Rangwala, Jasem Pirani, Idrees Kasu, Shikha Mehta, Sakina Kothawala, Bhakti Loonawat"],
      ["Consultants", "Patel Structural Consultants (structure), SK MEP Consultants (MEP), RP Group (HVAC)"],
      ["Photographs", "Avesh Gaur"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/singhal-farmhouse-01.webp", 1280, 720, "3d", ""],
      ["singhal-farmhouse-02.webp", 1413, 2000, "plan", "Ground and first floor plans"],
      ["singhal-farmhouse-03.webp", 1413, 2000, "plan", "Ground and first floor plans"],
      ["lit/singhal-farmhouse-04.webp", 1280, 720, "3d", ""],
      ["lit/singhal-farmhouse-05.webp", 1280, 720, "3d", ""],
      ["singhal-farmhouse-06.webp", 1280, 960, "built", ""],
      ["lit/singhal-farmhouse-07.webp", 1280, 720, "3d", ""],
      ["lit/singhal-farmhouse-08.webp", 1280, 720, "3d", ""],
      ["lit/singhal-farmhouse-09.webp", 1280, 720, "3d", ""],
      ["lit/singhal-farmhouse-10.webp", 1280, 720, "3d", ""],
      ["singhal-farmhouse-11.webp", 960, 1280, "built", ""],
      ["singhal-farmhouse-12.webp", 960, 1280, "built", ""],
      ["lit/singhal-farmhouse-13.webp", 1202, 753, "3d", ""],
      ["singhal-farmhouse-14.webp", 960, 1280, "built", ""],
      ["singhal-farmhouse-15.webp", 960, 1280, "built", ""],
      ["lit/singhal-farmhouse-16.webp", 1280, 720, "3d", ""]
    ]
  },

  "shiloh": {
    "f": [
      ["Year", "Feb 2022 to 2026, completed"],
      ["Sector", "Hospitality, resort"],
      ["Location", "Igatpuri, Maharashtra"],
      ["Area", "6,00,000 ft²"],
      ["Villas shown", "TH02 and TH03"],
      ["Services", "Design (architecture, interiors and master plan), design execution and co-ordination"],
      ["Role", "Project Architect, at MuseLAB"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/shiloh-01.webp", 1280, 720, "3d", ""],
      ["shiloh-02.webp", 2000, 1413, "plan", "Entrance level plan"],
      ["shiloh-03.webp", 2000, 1413, "plan", "Lower level floor plan"],
      ["lit/shiloh-04.webp", 1280, 719, "3d", ""],
      ["lit/shiloh-05.webp", 1280, 720, "3d", ""],
      ["lit/shiloh-06.webp", 1280, 720, "3d", ""],
      ["lit/shiloh-07.webp", 1280, 720, "3d", ""],
      ["lit/shiloh-08.webp", 1280, 720, "3d", ""],
      ["shiloh-09.webp", 2000, 1413, "plan", "Architecture: centre line plan"],
      ["shiloh-10.webp", 2000, 1413, "plan", "Architecture: landscape plan"],
      ["shiloh-11.webp", 2000, 1413, "section", "Architecture: sections"],
      ["shiloh-12.webp", 2000, 1413, "detail", "Architecture: details sheet"]
    ]
  },

  "kulkarni": {
    "f": [
      ["Year", "2022 to ongoing"],
      ["Sector", "Residential, home"],
      ["Location", "Nashik, India"],
      ["Area", "12,000 ft²"],
      ["Services", "Design (architecture and interiors), design execution and co-ordination"],
      ["Architects", "MuseLAB"],
      ["Role", "Project Architect"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/kulkarni-01.webp", 1280, 720, "3d", ""],
      ["kulkarni-02.webp", 1754, 1241, "plan", "Ground and first floor plans"],
      ["kulkarni-03.webp", 1754, 1241, "plan", "Ground and first floor plans"],
      ["kulkarni-04.webp", 1754, 1241, "plan", "Second floor and terrace / gym floor plans"],
      ["kulkarni-05.webp", 1754, 1241, "plan", "Second floor and terrace / gym floor plans"],
      ["lit/kulkarni-06.webp", 1280, 720, "3d", ""],
      ["lit/kulkarni-07.webp", 1280, 720, "3d", ""]
    ]
  },

  "sr-khar": {
    "f": [
      ["Year", "2022 to ongoing"],
      ["Sector", "Residential, high rise"],
      ["Location", "Mumbai, India"],
      ["Area", "14,000 ft² surface area"],
      ["Services", "Full design (facade design), design execution and co-ordination"],
      ["Architects", "MuseLAB"],
      ["Role", "Project Architect"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/sr-khar-01.webp", 1280, 720, "3d", ""],
      ["lit/sr-khar-02.webp", 1280, 720, "3d", ""],
      ["lit/sr-khar-03.webp", 1280, 720, "3d", ""],
      ["lit/sr-khar-04.webp", 1280, 720, "3d", ""],
      ["lit/sr-khar-05.webp", 1280, 720, "3d", ""],
      ["sr-khar-06.webp", 658, 1080, "elev", "Elevation"]
    ]
  },

  "olakh": {
    "f": [
      ["Year", "2023 to ongoing"],
      ["Sector", "Commercial, hospitality"],
      ["Client", "Adani"],
      ["Location", "Mumbai, India"],
      ["Area", "1,50,000 ft²"],
      ["Services", "Design (interiors), design execution and co-ordination"],
      ["Stage", "Competition (1st prize) and execution"],
      ["Architects", "MuseLAB"],
      ["Role", "Project Architect"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/olakh-01.webp", 960, 540, "3d", ""],
      ["olakh-02.webp", 960, 540, "plan", "Master plan with modules"],
      ["lit/olakh-03.webp", 960, 540, "3d", "Module A: Collection kiosk with terrarium"],
      ["lit/olakh-04.webp", 960, 540, "3d", "Module A: Collection kiosk with terrarium"],
      ["lit/olakh-05.webp", 960, 540, "3d", "Module A: Collection kiosk with terrarium"],
      ["lit/olakh-06.webp", 960, 540, "3d", "Module B: Non permissible items display within terrarium"],
      ["lit/olakh-07.webp", 960, 540, "3d", "Module B: Non permissible items display within terrarium"],
      ["lit/olakh-08.webp", 960, 540, "3d", "Module C: Portal (glass screen)"],
      ["lit/olakh-09.webp", 960, 540, "3d", "Module D: Queuing manager terrariums"],
      ["lit/olakh-10.webp", 960, 540, "3d", "Module D: Queuing manager terrariums"],
      ["lit/olakh-11.webp", 960, 540, "3d", "Module D: Queuing manager terrariums"],
      ["lit/olakh-12.webp", 960, 540, "3d", "Module F: Frisking booth"],
      ["lit/olakh-13.webp", 960, 540, "3d", "Module G: Dfmd portals"],
      ["lit/olakh-14.webp", 960, 540, "3d", "Module G: Dfmd portals"],
      ["lit/olakh-15.webp", 960, 540, "3d", "Module H: Frisking booth"],
      ["lit/olakh-16.webp", 960, 540, "3d", "Module H: Frisking booth"],
      ["lit/olakh-17.webp", 960, 540, "3d", "Module I: Repackaging module"],
      ["lit/olakh-18.webp", 960, 540, "3d", "Module I: Repackaging module"],
      ["lit/olakh-19.webp", 960, 540, "3d", "Module J: Display module"],
      ["lit/olakh-20.webp", 960, 540, "3d", "Module J: Display module"],
      ["lit/olakh-21.webp", 960, 540, "3d", "Module J: Live cube"],
      ["lit/olakh-22.webp", 960, 540, "3d", "Module J: Live cube"]
    ]
  },

  "matunga-home": {
    "f": [
      ["Year", "2024"],
      ["Type", "Interior renders"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/matunga-home-01.webp", 1280, 904, "3d", ""],
      ["lit/matunga-home-02.webp", 1280, 853, "3d", ""],
      ["lit/matunga-home-03.webp", 1280, 853, "3d", ""],
      ["lit/matunga-home-04.webp", 1280, 853, "3d", ""],
      ["lit/matunga-home-05.webp", 853, 1280, "3d", ""]
    ]
  },

  "mzp": {
    "f": [
      ["Year", "2019"],
      ["Type", "Interior and exterior renders"],
      ["Location", "Doha, Qatar"],
      ["Role", "Trainee Architect, at MZP"],
      ["Commercial hotel", "5,000,000 ft²"],
      ["Commercial complex", "2,000,000 ft²"],
      ["Mall", "3,000,000 ft²"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/mzp-01.webp", 1280, 905, "3d", ""],
      ["lit/mzp-02.webp", 1280, 905, "3d", ""],
      ["lit/mzp-03.webp", 1280, 907, "3d", ""]
    ]
  },

  "boiler-room": {
    "f": [
      ["Year", "2026"],
      ["Type", "After-party experience, moodboard"],
      ["Credit", "Designed by PD Nikita Jain for Altair events"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["boiler-room-01.webp", 1280, 720, "mood", ""],
      ["boiler-room-02.webp", 1280, 720, "mood", ""],
      ["boiler-room-03.webp", 1280, 720, "mood", ""],
      ["boiler-room-04.webp", 1280, 720, "mood", ""],
      ["boiler-room-05.webp", 1280, 720, "mood", ""],
      ["boiler-room-06.webp", 1280, 720, "mood", ""],
      ["boiler-room-07.webp", 1280, 720, "mood", ""],
      ["boiler-room-08.webp", 1280, 720, "mood", ""],
      ["boiler-room-09.webp", 1280, 720, "mood", ""],
      ["boiler-room-10.webp", 1280, 720, "mood", ""],
      ["boiler-room-11.webp", 1280, 720, "mood", ""],
      ["boiler-room-12.webp", 1280, 720, "mood", ""],
      ["boiler-room-13.webp", 1280, 720, "mood", ""],
      ["boiler-room-14.webp", 1280, 720, "mood", ""],
      ["boiler-room-15.webp", 1280, 720, "mood", ""],
      ["boiler-room-16.webp", 1280, 720, "mood", ""],
      ["boiler-room-17.webp", 1280, 720, "mood", ""]
    ]
  },

  "checkmate": {
    "f": [
      ["Year", "2026"],
      ["Type", "Concept proposal"],
      ["For", "Potatoheads"],
      ["Event", "Red Bull Checkmate"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/checkmate-01.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-02.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-03.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-04.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-05.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-06.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-07.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-08.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-09.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-10.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-11.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-12.webp", 1280, 720, "3d", "Players' den, exterior"],
      ["lit/checkmate-13.webp", 1280, 720, "3d", "Players' den, interior"],
      ["lit/checkmate-14.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-15.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-16.webp", 1280, 720, "3d", ""],
      ["lit/checkmate-17.webp", 1280, 720, "3d", ""],
      ["checkmate-18.webp", 1800, 1013, "plan", "Venue plan"],
      ["checkmate-19.webp", 1800, 1013, "plan", "Arena plan"],
      ["checkmate-20.webp", 1800, 1013, "elev", "Chess arena: plan and elevations"]
    ]
  },

  "symphonic": {
    "f": [
      ["Year", "2026"],
      ["Type", "Concept design pitch for an orchestra concert"],
      ["Event", "Red Bull Symphonic, Sunidhi Chauhan's concert"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["symphonic-stage-151.webp", 1530, 1028, "ill", "Concept 01 · Suspended rings"],
      ["symphonic-stage-150.webp", 1528, 1029, "ill", "Orchestra balconies"],
      ["symphonic-stage-152.webp", 1402, 1122, "ill", "Concept 03B · Layered drapery"],
      ["symphonic-stage-156.webp", 1402, 1122, "ill", "Curtains and chandeliers"],
      ["symphonic-stage-154.webp", 1681, 936, "ill", "Concept 04 · Suspended pavilions"],
      ["symphonic-01.webp", 1280, 720, "board", "Concept 01"],
      ["symphonic-02.webp", 1280, 720, "board", "Concept 03B"],
      ["symphonic-03.webp", 1280, 720, "board", "Concept 04"]
    ]
  },

  "mood-indigo": {
    "f": [
      ["Year", "2026"],
      ["Type", "Concept design visuals for the concert experience"],
      ["For", "IIT Mumbai"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["lit/mood-indigo-stage-155.webp", 1774, 887, "3d", "Concert stage · Blue lighting"],
      ["lit/mood-indigo-stage-146.webp", 1672, 941, "3d", "Concert stage · Red lighting"],
      ["mood-indigo-01.webp", 1280, 720, "board", ""],
      ["mood-indigo-02.webp", 1280, 720, "board", ""]
    ]
  },

  "belly-of-the-beast": {
    "f": [
      ["Year", "2026"],
      ["Type", "Concept design and visualisation"],
      ["By", "Adyam"]
    ],
    "t": "",
    "l": "",
    "i": [
      ["belly-of-the-beast-01.webp", 477, 598, "mood", "Poster"],
      ["belly-of-the-beast-02.webp", 1280, 1029, "built", ""],
      ["belly-of-the-beast-03.webp", 772, 960, "built", ""],
      ["belly-of-the-beast-04.webp", 1280, 1029, "built", ""],
      ["belly-of-the-beast-05.webp", 1280, 1029, "built", ""]
    ]
  }
};

window.KASU.PRESS = {
  "hacienda": [
    ["Elle Decor India", "Under the Indian sun: MuseLAB designs a Spanish hacienda inspired home in Coimbatore", "https://elledecor.in/under-the-indian-sun-muselab-designs-a-spanish-hacienda-inspired-home-in-coimbatore-expressing-architectural-artistry/", "19 Jan 2024"],
    ["ArchDaily", "Hacienda / MuseLAB", "https://www.archdaily.com/1015440/hacienda-muselab", "13 Apr 2024"],
    ["Tatler Asia", "Home tour: a hacienda-inspired home in Coimbatore, India with a 77-foot vaulted pool lounge", "https://www.tatlerasia.com/homes/home-tours/home-tour-hacienda-inspired-coimbatore-india-vaulted-pool-muselab", "24 Sep 2025"],
    ["Design Milk", "Good vibes only in this Coimbatore hacienda by MuseLAB", "https://design-milk.com/good-vibes-only-in-this-coimbatore-hacienda-by-muselab/", ""],
    ["India Design ID", "This Spanish hacienda inspired home seamlessly integrates with Chettinad principles", "https://indiadesignid.com/this-spanish-hacienda-inspired-home-seamlessly-integrates-with-chettinad-principles/", ""],
    ["World Architecture", "Hacienda House by MuseLAB, a one-of-a-kind abode nestled in Coimbatore", "https://worldarchitecture.org/architecture-news/fhhpz/hacienda-house-by-muselab-a-one-of-a-kind-abode-nestled-in-coimbatore.html", ""],
    ["Archello", "Hacienda", "https://archello.com/project/hacienda", ""]
  ],
  "singhal-farmhouse": [
    ["Elle Decor India", "Rustic Raipur farmhouse: The Three Stooges", "https://elledecor.in/?p=89096", "12 Nov 2024"],
    ["Habitus Living", "Sculpture on the farm: The Three Stooges", "https://www.habitusliving.com/projects/muselab-three-stooges", "18 Dec 2024"],
    ["Amazing Architecture", "The Three Stooges, Raipur, India by MuseLAB", "https://amazingarchitecture.com/houses/the-three-stooges-raipur-india-by-muselab", "17 Mar 2025"]
  ],
  "tango-dreams": [
    ["Elle Decor India", "A bright amalgamation of opposing textures forms the crux of this Mumbai home designed by MuseLAB", "https://elledecor.in/a-bright-amalgamation-of-opposing-textures-forms-the-crux-of-this-mumbai-home-designed-by-muselab/", "27 Jan 2023"]
  ],
  "three-palm-trees": [
    ["India Design ID", "Reliving Indian summers with 3 Palm Trees: MuseLAB turns a cosy cottage into a sun-drenched holiday home", "https://indiadesignid.com/muselab-turns-3-palm-trees-a-cosy-cottage-into-a-sun-drenched-holiday-home/", "3 Jun 2025"]
  ],
  "serendipity": [
    ["The Nod", "Goa’s Serendipity Arts Festival turns 10. Here’s what you can’t miss", "https://thenodmag.com/content/serendipity-arts-festival-goa-food-chef-thomas-zacharias", "11 Dec 2025"],
    ["The Navhind Times", "A bite of tomorrow", "https://navhindtimes.in/a-bite-of-tomorrow/", ""],
    ["Serendipity Arts", "What Does Loss Taste Like?", "https://serendipityarts.org/festival/what-does-loss-taste-like/", ""]
  ]
};

// Folder references are searchable. A project may span multiple folders.
window.KASU.FOLDER_CODES = {
  "wedding-lawn": ["24.00"],
  "bait-al-riyam": ["24.03"],
  "muscat-master-plan": ["24.05"],
  "malad-flat": ["24.06"],
  "aashiyana": ["24.07"],
  "ananyaa-tattoo": ["24.08"],
  "panchgani-bungalow": ["24.11"],
  "project-24-12": ["24.12"],
  "soul-ai": ["24.13"],
  "crew-cut": ["24.16"],
  "sarzameen": ["24.17"],
  "star-cement": ["24.18"],
  "urvi-bhatia-residence": ["24.19"],
  "darwaza": ["24.20"],
  "oppo": ["24.21"],
  "makhija-office-design": ["24.22"],
  "e3": ["24.23"],
  "aankhon-ki-gustakhiyan": ["24.24"],
  "peack-park-reception": ["24.25"],
  "lavanya-set": ["24.26"],
  "atlantis-lawn-area": ["24.27"],
  "tvs": ["24.28"],
  "asian-paints": ["24.29"],
  "van-heusen": ["24.30"],
  "kevinns-den": ["24.31"],
  "khrd-show-flat": ["24.32"],
  "project-24-33": ["24.33"],
  "balewadi": ["24.34"],
  "merari": ["24.35"],
  "sovereign-spaces": ["24.36"],
  "krisala": ["24.37"],
  "jd-wedding": ["24.38"],
  "spotify": ["24.39"],
  "limca": ["24.40"],
  "tiger-baby-office": ["24.41"],
  "bodo": ["24.42"],
  "colgate": ["26.02"],
  "mumbai-indians": ["26.03"],
  "oman-villa-06": ["26.04"],
  "max": ["26.05"],
  "scalpe": ["26.06"],
  "lakme": ["26.07"],
  "toi": ["26.08"],
  "ishaaq-flat": ["26.09", "26.37"],
  "plasto": ["26.10"],
  "giva": ["26.11"],
  "quaker": ["26.12"],
  "wagh-bakri": ["26.13"],
  "lux": ["26.15"],
  "crocs": ["26.18"],
  "belly-of-the-beast": ["26.23"],
  "bodo-bathroom": ["26.24"],
  "gym": ["26.25"],
  "bhojraj-residence": ["26.30"],
  "tunnel-set": ["26.31"],
  "marina-bay": ["26.33"],
  "coke": ["26.34"],
  "symphonic": ["26.35"],
  "dhruv-residence": ["26.36"],
  "indriya-festive": ["26.38"],
  "google": ["26.39"],
  "beta-builder": ["26.40", "26.43"],
  "checkmate": ["26.41"],
  "tata-sierra": ["26.42"],
  "hinge": ["26.44"],
  "jade-residence": ["26.44"],
  "nuhome": ["26.45"],
  "hyderabad-farmhouse": ["26.46"],
  "dabur": ["26.47"],
  "d-decor": ["26.48"],
  "kohler-26": ["26.49"],
  "ixigo": ["26.50"],
  "dove": ["26.51"],
  "coca-cola": ["26.52"]
};
