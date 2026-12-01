/* ==========================================================================
   FORT HERKIMER AMATEUR RADIO ASSOCIATION (FHARA, Inc. — W2FHA)
   SINGLE SOURCE OF TRUTH — EDIT THIS FILE FOR ROUTINE WEBSITE UPDATES

   Changing information here automatically updates:
   - The sticky top navigation bar & mobile drawer on all 6 pages
   - The temporary meeting relocation alert banner
   - The 3-column footer & mailing address on all 6 pages
   - Elected officers on both Home and Meetings/Club pages
   - Herkimer VHF repeaters on Home, Repeaters page, AND CHIRP CSV export
   - 440 Linked repeaters, Area Nets, Packet Nodes, ARES Officials & Dues
   ========================================================================== */

window.FHARA_DATA = {
  // 1. GENERAL CLUB & FOOTER INFO
  site: {
    name: 'Fort Herkimer Amateur Radio Association, Inc.',
    shortName: 'FHARA',
    callsign: 'W2FHA',
    tagline: 'Herkimer County, NY · Est. 1978',
    mailingAddress: 'P.O. Box 162, Herkimer, NY 13350 USA',
    mailingAddressShort: 'P.O. Box 162, Herkimer, NY 13350',
    primaryTalkIn: '145.110- MHz · PL 167.9',
    meetingSchedule: '2nd Wednesday · 7:00 PM',
    lastUpdated: 'November 2026',
    copyrightYears: '1978–2026',
    contacts: {
      treasurerName: 'Chris Bouck',
      treasurerCallsign: 'KB4CMF',
      treasurerPhone: '(315) 868-0132',
      treasurerPhoneHref: '+13158680132',
      treasurerHomePhone: '(315) 429-3927',
      treasurerHomePhoneHref: '+13154293927',
      treasurerEmail: 'cbouck01@twcny.rr.com',
      presidentName: 'Don Peterson',
      presidentCallsign: 'KD2ILO',
      presidentPhone: '(315) 868-3283',
      presidentPhoneHref: '+13158683283',
      presidentEmail: 'kd2ilo@yahoo.com'
    }
  },

  // 2. TOP ALERT BANNER
  // Set `enabled: false` when monthly meetings return to the Herkimer 911 Center.
  alertBanner: {
    enabled: true,
    showOnPages: ['home', 'meetings'], // Use ['all'] to show on every page
    label: 'Temporary Meeting Location:',
    message:
      'Due to construction at the Herkimer 911 Center, monthly meetings (2nd Wednesday, 7:00 PM) are held at Town of German Flatts Community Center, 555 State Route 5S, Mohawk, NY 13407 until further notice.',
    buttonLabel: 'Get Directions',
    buttonUrl:
      'https://www.google.com/maps/search/?api=1&query=555+State+Route+5S,+Mohawk,+NY+13407'
  },

  // 3. TOP NAVIGATION MENU (Shared across all pages)
  navigation: [
    {
      label: 'Club',
      pageIds: ['home', 'meetings', 'silent-keys', 'other-clubs'],
      items: [
        { label: 'About FHARA & Heritage', desc: 'Club history since 1978 & commemorative patches', href: 'index.html#about' },
        { label: 'Current Officers', desc: 'Elected club leadership & contacts', href: 'meetings-club.html#officers' },
        { label: 'Why Join FHARA', desc: 'Member benefits & community events', href: 'membership.html#why-join' },
        { label: 'Silent Keys Memorial', desc: 'Honoring FHARA & FHARC members who have gone before us', href: 'silent-keys.html' },
        { label: 'Other Area Clubs', desc: 'Neighboring Mohawk Valley & Central NY amateur radio clubs', href: 'other-clubs.html' },
        { label: 'Constitution & Bylaws', desc: 'Club governance, PDFs & archives', href: 'meetings-club.html#governance' }
      ]
    },
    {
      label: 'Meetings & Events',
      pageIds: ['meetings'],
      items: [
        { label: 'Monthly Meetings & Directions', desc: '2nd Wednesday at 7:00 PM · Relocation details', href: 'meetings-club.html#location' },
        { label: 'Calendar & Breakfast Club', desc: 'Recurring monthly schedule & annual events', href: 'meetings-club.html#calendar' },
        { label: 'Field Day & Community Events', desc: '4th weekend of June, Pumpkin Patrol & more', href: 'index.html#about' }
      ]
    },
    {
      label: 'On the Air',
      pageIds: ['repeaters'],
      items: [
        { label: 'Herkimer County VHF Repeaters', desc: '145.110- PL 167.9 & CHIRP CSV download', href: 'repeaters-nets.html#vhf-repeaters' },
        { label: '440 MHz Linked Repeater System', desc: 'Regional UHF & VHF linked network', href: 'repeaters-nets.html#linked-440' },
        { label: 'Local & Regional Net Schedules', desc: 'Weekly ARES/RACES & daily traffic nets', href: 'repeaters-nets.html#nets' },
        { label: 'Packet Radio & Winlink Nodes', desc: 'Eastnet BBS & Winlink RMS frequencies', href: 'repeaters-nets.html#packet' }
      ]
    },
    {
      label: 'Get Licensed',
      pageIds: ['licensing'],
      items: [
        { label: 'ARRL VE Exam Sessions', desc: 'By appointment only · $15 exam fee', href: 'licensing-ve.html#ve-exams' },
        { label: 'Licensing Classes', desc: '13-week Technician course + free 1-yr membership', href: 'licensing-ve.html#classes' }
      ]
    },
    {
      label: 'Public Service',
      pageIds: ['public-service'],
      items: [
        { label: 'Herkimer County ARES / RACES', desc: 'Emergency communications & officials directory', href: 'public-service.html#ares-races' },
        { label: 'SKYWARN Weather Spotters', desc: 'NWS Albany severe weather alerts on 145.110', href: 'public-service.html#skywarn' }
      ]
    }
  ],

  // 4. ELECTED CLUB OFFICERS (Updates both Home and Meetings/Club pages)
  officers: [
    {
      role: 'President',
      name: 'Don Peterson',
      callsign: 'KD2ILO',
      email: 'kd2ilo@yahoo.com',
      phone: '(315) 868-3283',
      phoneHref: '+13158683283'
    },
    {
      role: 'Vice President',
      name: 'Frank Lindsell',
      callsign: 'N2VAM',
      email: 'driftwoodkk42@gmail.com',
      phone: '',
      phoneHref: ''
    },
    {
      role: 'Secretary',
      name: 'Larry Martinson',
      callsign: 'KD2RCU',
      email: 'mrtnson1@aol.com',
      phone: '',
      phoneHref: ''
    },
    {
      role: 'Treasurer & Membership',
      name: 'Christopher L. Bouck',
      callsign: 'KB4CMF',
      email: 'cbouck01@twcny.rr.com',
      phone: '(315) 868-0132',
      phoneHref: '+13158680132'
    }
  ],

  // 5. HERKIMER COUNTY VHF REPEATERS (Drives Home table, Repeaters page & CHIRP CSV)
  vhfRepeaters: [
    {
      chirpName: 'W2FHA-Spohn',
      frequency: '145.110',
      duplex: '-',
      offset: '0.600',
      pl: '167.9',
      location: 'Spohn Hill (near Columbia Center)',
      homeSummary: 'Primary Talk-In · Thursday 7 PM ARES/RACES Net · Automated NWS Albany alerts',
      fullNotes: 'Primary Talk-In & Thursday 7 PM Net · Interfaced with NWS Albany weather receiver (Ed W2XAM) · DTMF 325 disables PL tone on 145.110 only',
      chirpComment: 'Herkimer Co Primary / NWS Alerts / Talk-In',
      showOnHome: true
    },
    {
      chirpName: 'W2FHA-Dairy',
      frequency: '147.045',
      duplex: '+',
      offset: '0.600',
      pl: '167.9',
      location: 'Dairy Hill (North of Dolgeville)',
      homeSummary: 'Alternate Meeting Talk-In · North Mohawk Valley coverage',
      fullNotes: 'Alternate Meeting Talk-In & Northern Mohawk Valley coverage',
      chirpComment: 'Dairy Hill North of Mohawk Valley',
      showOnHome: true
    },
    {
      chirpName: 'W2FHA-911',
      frequency: '147.090',
      duplex: '+',
      offset: '0.600',
      pl: '167.9',
      location: 'Herkimer 911 Center / EOC',
      homeSummary: 'County Emergency Operations Center (near HCCC)',
      fullNotes: 'Adjacent to Herkimer County Community College (EOC)',
      chirpComment: 'Herkimer 911 Center / EOC',
      showOnHome: true
    },
    {
      chirpName: 'W2FHA-Aney',
      frequency: '146.805',
      duplex: '-',
      offset: '0.600',
      pl: '71.9',
      location: 'Aney Hill',
      homeSummary: 'UNYREPCO coordinated · Emergency backup power',
      fullNotes: 'Emergency backup power · Standard minus offset',
      chirpComment: 'Aney Hill Herkimer Co',
      showOnHome: true
    },
    {
      chirpName: 'W2FHA-McCauley',
      frequency: '147.315',
      duplex: '+',
      offset: '0.600',
      pl: '71.9',
      location: 'McCauley Mountain',
      homeSummary: 'Northern Herkimer County / Old Forge area coverage',
      fullNotes: 'Northern Herkimer County / Old Forge coverage',
      chirpComment: 'McCauley Mountain Northern Herkimer Co',
      showOnHome: true
    },
    {
      chirpName: 'HERK-Simplex',
      frequency: '146.580',
      duplex: '',
      offset: 'Simplex',
      pl: 'None',
      location: 'County-wide Alternate',
      homeSummary: 'Herkimer County ARES/RACES alternate simplex channel',
      fullNotes: 'Herkimer County ARES/RACES alternate simplex channel',
      chirpComment: 'Herkimer County ARES/RACES Alternate Simplex',
      showOnHome: false
    }
  ],

  // 6. 440 MHz & VHF LINKED REPEATER SYSTEM
  linkedRepeaters: [
    { band: 'UHF', freq: '442.100+', pl: '103.5', location: 'Frankfort (Dutch Hill)', callsign: 'KA2FWN/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '442.575+', pl: '103.5', location: 'Utica (Smith Hill)', callsign: 'KA2FWN/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '444.400+', pl: '103.5', location: 'Fonda / Ilion', callsign: 'KB2AUJ/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '443.175+', pl: '103.5', location: 'Waterville', callsign: 'KA2FWN/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '449.925+', pl: '151.4', location: 'Remsen (Star Hill)', callsign: 'KB2AUJ/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '443.650+', pl: '103.5', location: 'Verona', callsign: 'KA2NIL/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '443.100+', pl: '103.5', location: 'Syracuse (Eagle Hill)', callsign: 'WA2AUL/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '444.150+', pl: '71.9', location: 'Auburn', callsign: 'W2QYT/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '442.350+', pl: '103.5', location: 'Oswego (Scriba, Jones Corners)', callsign: 'K2QQY/R', status: 'Active', tone: 'success' },
    { band: 'UHF', freq: '443.750+', pl: '151.4', location: 'Albany (Crawford Road)', callsign: 'W2IR/R', status: 'Linked', tone: 'navy' },
    { band: 'UHF', freq: '444.100+', pl: '100.0', location: 'Chatham', callsign: 'WA2PVV/R', status: 'Status Unverified', tone: 'amber' },
    { band: 'UHF', freq: '443.600+', pl: '110.9', location: 'Rochester', callsign: 'N2XFX/R', status: 'Status Unverified', tone: 'amber' },
    { band: 'VHF', freq: '145.330-', pl: '71.9', location: 'Remsen', callsign: 'KB2AUJ/R', status: 'Active', tone: 'success' },
    { band: 'VHF', freq: '147.225+', pl: '71.9', location: 'Cortland', callsign: 'KB2FAF/R', status: 'Active', tone: 'success' },
    { band: 'VHF', freq: '147.000-', pl: '71.9', location: 'Auburn', callsign: 'W2QYT/R', status: 'Active', tone: 'success' },
    { band: 'VHF', freq: '147.315+', pl: '71.9', location: 'Verona', callsign: 'K1DCC/R', status: 'Active', tone: 'success' },
    { band: 'VHF', freq: '145.170-', pl: '103.5', location: 'Oneida', callsign: '—', status: 'Status Unverified', tone: 'amber' }
  ],

  // 7. LOCAL & REGIONAL NET SCHEDULES
  areaNets: [
    { name: 'Herkimer County ARES/RACES Net', schedule: 'Thursdays · 7:00 PM', freq: '145.110- (PL 167.9)', notes: 'Alternates: 147.090+, 147.045+ (PL 167.9), or 146.580 simplex' },
    { name: 'New York State RACES Phone Net', schedule: 'Sundays · 9:00 AM', freq: '3.993.5 MHz LSB', notes: 'Rusty Seastrum KE2PW' },
    { name: 'NYS RACES Digital Net', schedule: 'Sundays (follows Phone net)', freq: '3.583.5 MHz USB', notes: 'Olivia 8-500, Thor-22, MFSK-32' },
    { name: 'Central District Emergency Net (CDEN)', schedule: '2nd Tuesday · 7:00 PM', freq: '147.000-', notes: '6 counties · Doug Arvidson AK2Z (AK2Z@arrl.net)' },
    { name: 'Fulton County ARES/RACES Net', schedule: 'Tuesdays · 7:00 PM', freq: '146.700- (PL 100.0)', notes: 'Don Gifford WA2EZ' },
    { name: 'Onondaga County Radio Emergency Net (OCREN)', schedule: '1st & 3rd Mondays · 7:30 PM', freq: '147.300+', notes: 'Vivian Douglas WA2PUU' },
    { name: 'Oneida-Madison Emergency Net (OMEN)', schedule: '1st & 3rd Tuesdays · 7:15 PM', freq: '145.170-', notes: 'Doug Arvidson AK2Z' },
    { name: 'Oneida County Traffic & Emergency Net (OCTEN)', schedule: 'Daily · 9:30 PM', freq: '145.170-', notes: 'Jack KA2ZNZ' },
    { name: 'Otsego County ARES/RACES Net', schedule: 'Thursdays · 7:00 PM', freq: '146.850', notes: 'Regional ARES/RACES check-in' },
    { name: 'Montgomery County ARES/RACES Net', schedule: 'Thursdays · 7:00 PM', freq: '147.195+', notes: 'Regional ARES/RACES check-in' },
    { name: 'NYS Phone Traffic & Emergency Net (NYSPTEN)', schedule: 'Daily · 6:00 PM', freq: '~3.925 MHz LSB', notes: 'Jeff Small K2JMA' },
    { name: 'New York Public Operations', schedule: 'Daily · 10:00 PM', freq: '3.912 / 3.925 MHz', notes: 'Nightly statewide phone net' },
    { name: 'New York State ARES', schedule: 'As needed', freq: '3.925 MHz', notes: 'Activated during statewide events' }
  ],

  // 8. PACKET RADIO & WINLINK NODES
  packetNodes: [
    { freq: '145.01', callsign: 'KE2PW-4', role: 'BBS — Eastnet node' },
    { freq: '145.03', callsign: 'N6RVA-10', role: 'Winlink RMS' },
    { freq: '145.03', callsign: 'KP3FT-4', role: 'BBS — Eastnet & VARA HF backbone to PA / K1YMI' },
    { freq: '145.05', callsign: 'K2DLL', role: 'Winlink RMS & Node' },
    { freq: '145.07', callsign: 'K1YMI-4', role: 'BBS — UHF backbone to Eastnet & VARA HF to KP3FT' },
    { freq: '146.45', callsign: 'N2MNT', role: 'Node — Eastnet backbone link to KD2DLL' },
    { freq: '147.51', callsign: 'N2KGC-4', role: 'BBS — Eastnet node' },
    { freq: '147.51', callsign: 'W2RGI-2', role: 'BBS — Eastnet node' },
    { freq: '147.54', callsign: 'NC2C-1', role: 'Node — Link to K2KGC-4 BBS & Eastnet' }
  ],

  // 9. NEARBY AREA REPEATERS
  nearbyRepeaters: [
    { area: 'Utica', freq: '145.450', pl: 'No PL' },
    { area: 'Cherry Valley', freq: '145.350', pl: '167.9' },
    { area: 'Oneonta', freq: '146.850', pl: 'No PL' },
    { area: 'Burlington', freq: '146.715', pl: 'No PL' },
    { area: 'Norwich', freq: '146.685', pl: 'No PL' },
    { area: 'Walton', freq: '146.955', pl: '127.3' },
    { area: 'Schenectady', freq: '147.060 / 224.060 / 444.200', pl: 'Check local listing' }
  ],

  // 10. PRORATED MEMBERSHIP DUES
  proratedDues: [
    { quarter: 'Q1 (Jan 1 – Mar 31)', rate: 'Full Rate', full: '$15.00', associate: '$5.00' },
    { quarter: 'Q2 (Apr 1 – Jun 30)', rate: '3/4 Rate', full: '$11.25', associate: '$3.75' },
    { quarter: 'Q3 (Jul 1 – Aug 31)', rate: '1/2 Rate', full: '$7.50', associate: '$2.50' },
    { quarter: 'Q4 (Sep 1 – Dec 31)', rate: '1/4 Rate', full: '$3.75', associate: '$1.25' }
  ],

  // 11. HERKIMER COUNTY ARES / RACES OFFICIALS
  aresOfficials: [
    { role: 'Emergency Coordinator / Radio Officer', name: 'Don Rankins', callsign: 'N2ZWO', contact: '(315) 894-5501 (h) · (315) 527-5831 (c)', email: 'n2zwo@arrl.net' },
    { role: 'AEC Operations', name: 'Chris Bouck', callsign: 'KB4CMF', contact: '(315) 429-3927 (h) · (315) 868-0132 (c)', email: 'cbouck01@twcny.rr.com' },
    { role: 'AEC Administration', name: 'Larry Martinson', callsign: 'KD2RCU', contact: '(315) 219-5174 (h) · (315) 219-7362 (c)', email: '' },
    { role: 'AEC Digital Communications', name: 'Duane Patocka', callsign: 'N6RVA', contact: '(315) 737-8974 (h) · (301) 904-6168 (c)', email: '' },
    { role: 'Liaison AEC', name: 'Marjorie Struckle', callsign: 'KD2TDB', contact: '(315) 866-7621', email: '' },
    { role: 'AEC SKYWARN', name: 'Hank Crofoot', callsign: 'KB2VLP', contact: '(315) 823-2993 (h)', email: 'kb2vlp@localnet.com' },
    { role: 'Assistant Coordinator SKYWARN', name: 'Chris Bouck', callsign: 'KB4CMF', contact: '(315) 429-3927 (h) · (315) 868-0132 (c)', email: '' },
    { role: 'AEC Logistics', name: 'Open Position', callsign: '—', contact: 'Contact EC Don Rankins (N2ZWO) to volunteer', email: '' }
  ],

  // 12. CLUB GOVERNANCE DOCUMENTS & ARCHIVES
  documents: [
    { label: 'Constitution & Bylaws (PDF)', href: '/k1ymifhara/assets/docs/CONSTITUTION_BYLAWS30Mar2024.pdf' },
    { label: 'FM Frequencies Sheet (PDF)', href: '/k1ymifhara/assets/docs/FM%20FREQS%204%20March%202024.pdf' },
    { label: 'Ham of the Year Application (PDF)', href: '/k1ymifhara/assets/docs/Ham_of_the_year_30mar2024.pdf' },
    { label: 'Silent Keys Memorial', href: 'silent-keys.html' },
    { label: 'Other Area Clubs', href: 'other-clubs.html' }
  ],

  // 13. OTHER AREA CLUBS (Drives other-clubs.html — verified against live club websites)
  otherClubs: [
    {
      name: 'Rome Radio Club',
      shortName: 'RRC',
      callsign: 'W2OFQ',
      schedule: '2nd Wednesday of every month · 7:00 PM (VE sessions 1st Wednesday)',
      location: 'Griffiss Institute, 592 Hangar Rd, Rome, NY 13440',
      repeater: '146.880 MHz (W2OFQ, Lee, NY)',
      notes: 'Open to the public; virtual attendance option also available via monthly registration on their website.',
      contactName: '',
      contactEmail: '',
      website: 'https://romeradioclub.com/',
      websiteLabel: 'romeradioclub.com'
    },
    {
      name: 'Madison-Oneida Amateur Radio Club',
      shortName: 'MOARC (includes merged CNYARC)',
      callsign: 'W2MO',
      schedule: '1st Tuesday of every month · 6:30 PM',
      location: 'Gorman Foundation Community Center, 1081 Northside Shopping Center, Oneida, NY 13421',
      repeater: '145.170- MHz (CSQ)',
      notes: 'Now combined with the former Central NY Amateur Radio Club (CNYARC). All are welcome.',
      contactName: '',
      contactEmail: '',
      website: 'https://moarcnet.wordpress.com/',
      websiteLabel: 'moarc.com (W2MO)'
    },
    {
      name: 'Utica Amateur Radio Club',
      shortName: 'Utica ARC',
      callsign: 'K2IQ',
      schedule: 'Monthly meetings (check online calendar for exact date & time)',
      location: 'Boilermaker Office, 805 Court St, Utica, NY 13502',
      repeater: '',
      notes: 'Note: Club moved from the former uticaarc.com domain to uticaarc.org. Visitors are welcome.',
      contactName: 'UARC President',
      contactEmail: 'president@uticaarc.org',
      website: 'https://www.uticaarc.org/',
      websiteLabel: 'www.uticaarc.org'
    },
    {
      name: 'Central NY Amateur Radio Club (Merged with MOARC)',
      shortName: 'CNYARC · Historical Listing',
      callsign: 'N2CNY',
      schedule: '1st Tuesday of every month · 6:30 PM (combined with MOARC)',
      location: 'Gorman Foundation Community Center, 1081 Northside Shopping Center, Oneida, NY 13421',
      repeater: '',
      notes: 'CNYARC officially merged with MOARC (W2MO). The former cnyara.webs.com site is no longer active; please visit MOARC for current club info.',
      contactName: '',
      contactEmail: '',
      website: 'https://moarcnet.wordpress.com/',
      websiteLabel: 'MOARC Website (W2MO)'
    },
    {
      name: 'Boonville Amateur Radio Club',
      shortName: 'Boonville ARC',
      callsign: 'KC2NBU',
      schedule: '3rd Tuesday of every month · 7:00 PM (except Dec, Feb & Mar)',
      location: 'Dodge Pratt Northam Art & Community Center, 106 Schuyler St, Boonville, NY 13309',
      repeater: 'EchoLink Node KD2AIT-R',
      notes: 'New members and visitors interested in amateur radio are welcome.',
      contactName: '',
      contactEmail: '',
      website: 'https://www.boonvillearc.com/',
      websiteLabel: 'www.boonvillearc.com'
    },
    {
      name: 'Radio Amateurs of Greater Syracuse',
      shortName: 'RAGS',
      callsign: 'W2AE',
      schedule: '2nd Thursday of each month · 7:00 PM (coffee at 6:00 PM; no Jul, Aug, or Dec regular meeting)',
      location: 'DeWitt Community Center, 148 Sanders Creek Pkwy, East Syracuse, NY 13057',
      repeater: '',
      notes: 'Located next to DeWitt Fire Station #2 near Carrier Circle. Annual holiday party held in December.',
      contactName: '',
      contactEmail: '',
      website: 'https://ragsclub.org/',
      websiteLabel: 'ragsclub.org'
    },
    {
      name: 'Troy Amateur Radio Association',
      shortName: 'TARA',
      callsign: 'N2TY',
      schedule: '3rd Tuesday of each month · 6:30 PM (Jul & Aug picnics at Hudson Shores Park at 6:00 PM)',
      location: 'Watervliet Library, 1501 Broadway, Watervliet, NY 12189',
      repeater: '145.170 / 447.075 MHz (PL 127.3) · EchoLink #618264',
      notes: 'Meetings include a social hour with refreshments; guests are welcome.',
      contactName: '',
      contactEmail: '',
      website: 'https://www.n2ty.org/',
      websiteLabel: 'www.n2ty.org'
    },
    {
      name: 'Oneonta Amateur Radio Club',
      shortName: 'OARC',
      callsign: 'W2RGI',
      schedule: '3rd Monday of every month · 7:00 PM',
      location: 'Oneonta Municipal Airport, 391 Airport Road, Oneonta, NY 13820',
      repeater: '',
      notes: 'No standalone website listed; email Brian Webster (N2KGC) to confirm any seasonal venue updates.',
      contactName: 'Brian Webster (N2KGC)',
      contactEmail: 'radiowebst@gmail.com',
      website: '',
      websiteLabel: ''
    },
    {
      name: 'Schenectady Amateur Radio Association',
      shortName: 'SARA',
      callsign: 'K2AE',
      schedule: '3rd calendar Monday of each month · 7:00 PM (except Jul & Aug)',
      location: 'Alplaus Fire Department, 309 Alplaus Avenue, Alplaus, NY 12008',
      repeater: '147.060+ MHz (K2AE)',
      notes: 'Hybrid meetings also available online via Zoom (link emailed to members). December dinner held off-site.',
      contactName: '',
      contactEmail: '',
      website: 'https://k2ae.org/',
      websiteLabel: 'k2ae.org'
    },
    {
      name: 'Tryon Amateur Radio Club',
      shortName: 'TRYON',
      callsign: 'K2JJI',
      schedule: '1st Wednesday of the month · 7:00 PM',
      location: 'Fulton County EOC, 231 N. Perry St, Johnstown, NY 12095',
      repeater: 'EchoLink Node 510372 (K2JJI-R)',
      notes: 'Note: Official website moved to tryonarc.org (former k2jji.org now redirects to Facebook).',
      contactName: 'Don Gifford (WA2EZ)',
      contactEmail: 'TRYON.ARC@Live.com',
      website: 'https://www.tryonarc.org/',
      websiteLabel: 'www.tryonarc.org'
    }
  ],

  // 14. SILENT KEYS MEMORIAL (Drives silent-keys.html)
  // Set `needsInfo: true` for entries with incomplete date or callsign details.
  silentKeys: [
    { lastName: 'Reger', firstName: 'Clara', callsign: 'W2RUF', date: '1 Feb 1980', needsInfo: true },
    { lastName: 'Andrews', firstName: 'Charles', callsign: 'WB2TVJ', date: 'Jan 1984', needsInfo: true },
    { lastName: 'Ackler', firstName: 'Harper', callsign: '', date: '10 Apr 1983', needsInfo: true },
    { lastName: 'Sheffield', firstName: 'Frank', callsign: 'K2VKM', date: '22 Mar 1988', needsInfo: false },
    { lastName: 'Busch', firstName: 'Joe', callsign: 'KA2DTM', date: '1988', needsInfo: true },
    { lastName: 'Hardecki', firstName: 'Joseph', callsign: 'WB2TKD', date: '29 Nov 1989', needsInfo: true },
    { lastName: 'Schloicka', firstName: 'George', callsign: 'K2JIK', date: '5 Oct 1992', needsInfo: false },
    { lastName: 'Gilson', firstName: 'Donald', callsign: 'KA2GDC', date: '14 Mar 1992', needsInfo: false },
    { lastName: 'Burnside, Jr.', firstName: 'Jonas', callsign: 'KA2DTL', date: '26 Aug 1992', needsInfo: false },
    { lastName: 'Cucksey', firstName: 'Mike', callsign: 'N2EIT', date: '1997', needsInfo: true },
    { lastName: 'Coffin, Sr.', firstName: 'Leon', callsign: 'N2JDB', date: '4 Apr 1995', needsInfo: false },
    { lastName: 'Drummond', firstName: 'Stanton', callsign: 'WA2GBK', date: '1 Feb 1996', needsInfo: false },
    { lastName: 'Babcock', firstName: 'Oris', callsign: 'KC2MV', date: '26 Jul 1996', needsInfo: false },
    { lastName: 'Gallagher', firstName: 'George', callsign: 'N2DAD', date: '19 Dec 1997', needsInfo: false },
    { lastName: 'Wallace', firstName: 'Dean', callsign: 'K2ANM', date: '13 Dec 1997', needsInfo: false },
    { lastName: 'MaComber', firstName: 'Al', callsign: 'KB2WAP', date: '14 Aug 1999', needsInfo: false },
    { lastName: 'Carpenter', firstName: 'Leo', callsign: 'KA0GUN', date: '19 Aug 1999', needsInfo: false },
    { lastName: 'Carpenter', firstName: 'Rosemary', callsign: 'KA0GUM', date: '30 Jul 2001', needsInfo: false },
    { lastName: 'Howard', firstName: 'Brian', callsign: 'KB2YQI', date: '22 Jan 2001', needsInfo: false },
    { lastName: 'Arnst', firstName: 'Emmeron', callsign: 'N2KMM', date: '4 Jan 2001', needsInfo: false },
    { lastName: 'Soulia', firstName: 'Eugene', callsign: 'WB2UCJ', date: '27 May 2002', needsInfo: false },
    { lastName: 'Pett', firstName: 'Leonard', callsign: 'Honorary Member', date: '6 Jul 2002', needsInfo: false },
    { lastName: 'Colburn', firstName: 'Everett', callsign: 'W2VYX', date: '27 Jan 2001', needsInfo: false },
    { lastName: 'Loucks', firstName: 'George', callsign: 'KB2YVI', date: '28 Nov 2001', needsInfo: false },
    { lastName: 'Sadlon', firstName: 'George', callsign: 'W2ZZJ', date: '7 May 2002', needsInfo: false },
    { lastName: 'Favat', firstName: 'Sam', callsign: 'N2LEV', date: '13 Aug 2002', needsInfo: false },
    { lastName: 'Homrighaus', firstName: 'Linford (Butch)', callsign: 'N2QZW', date: '17 Jul 2003', needsInfo: false },
    { lastName: 'Babcock', firstName: 'Susan', callsign: 'KB2ZOG', date: '10 Dec 2003', needsInfo: false },
    { lastName: 'Shaul', firstName: 'Larry', callsign: 'KC2AOP', date: '4 May 2004', needsInfo: false },
    { lastName: 'Coffin, Jr.', firstName: 'Leon', callsign: 'WB2KMH', date: '23 Jan 2004', needsInfo: false },
    { lastName: 'Bernstein', firstName: 'Norm', callsign: 'K2KLV', date: '29 Jan 2005', needsInfo: false },
    { lastName: 'Chrisman', firstName: 'Marx', callsign: 'W2ROM', date: '8 Apr 2005', needsInfo: false },
    { lastName: 'Krick', firstName: 'Donald', callsign: 'KA2NJT', date: '21 Apr 2006', needsInfo: false },
    { lastName: 'Rocker', firstName: 'Daryl', callsign: 'N2QZY', date: '27 Apr 2006', needsInfo: false },
    { lastName: 'Riddell', firstName: 'James (Tom)', callsign: 'KB2MUB', date: '25 Mar 2007', needsInfo: false },
    { lastName: 'Turner', firstName: 'Keith', callsign: 'WA2TJL', date: '5 Dec 2007', needsInfo: false },
    { lastName: 'Squire', firstName: 'Charles', callsign: 'W2CGS', date: '25 Jul 2008', needsInfo: false },
    { lastName: 'Fiorentino', firstName: 'Dominick', callsign: 'N2LQR', date: '18 Dec 2008', needsInfo: false },
    { lastName: 'Cormia', firstName: 'James', callsign: 'WB2GAJ', date: '8 Nov 2009', needsInfo: false },
    { lastName: 'Jackamorch', firstName: 'John', callsign: 'WA2QZM', date: '11 Jan 2009', needsInfo: false },
    { lastName: 'Paslak', firstName: 'William', callsign: 'KC2AWJ', date: '27 Dec 2011', needsInfo: false },
    { lastName: 'Michaud', firstName: 'Joseph', callsign: 'K2UBE', date: '10 Nov 2012', needsInfo: false },
    { lastName: 'Taylor', firstName: 'Alvin', callsign: 'KB2ZJH', date: '31 Aug 2013', needsInfo: false },
    { lastName: 'Burke', firstName: 'William', callsign: 'K2WIB', date: '2 Jun 2014', needsInfo: false },
    { lastName: 'Houser', firstName: 'Ron', callsign: 'KC2QNW', date: '31 Aug 2016', needsInfo: false },
    { lastName: 'Reed', firstName: 'John', callsign: 'N2WTF', date: '', needsInfo: true },
    { lastName: 'Dudish', firstName: 'Nick', callsign: 'WB2FAW', date: '', needsInfo: true },
    { lastName: 'Benedict', firstName: 'Marty', callsign: 'W2MVB', date: '', needsInfo: true }
  ],

  // 15. FEATURED AMATEUR RADIO YOUTUBE CHANNELS (Drives front-page random video player)
  // Uses YouTube's long-form uploads playlist ID (channel ID with leading "UC" changed to "UULF")
  // so vertical YouTube Shorts are excluded from the 16:9 homepage player.
  youtubeSpotlight: {
    maxRecentIndex: 15, // Picks randomly from the newest N+1 uploads on the selected channel
    channels: [
      {
        name: 'Ham Radio 2.0',
        playlistId: 'UULFKpVMjRE0m60lKCBWhIlo0A',
        channelUrl: 'https://www.youtube.com/@HamRadio2'
      },
      {
        name: 'Ham Radio Crash Course',
        playlistId: 'UULFhAu6Cof9KlfFxSbL9ytosQ',
        channelUrl: 'https://www.youtube.com/playlist?list=UULFhAu6Cof9KlfFxSbL9ytosQ'
      },
      {
        name: 'KM4ACK',
        playlistId: 'UULFSQhXfGo_68Ta8-2wStAWkw',
        channelUrl: 'https://www.youtube.com/playlist?list=UULFSQhXfGo_68Ta8-2wStAWkw'
      },
      {
        name: 'The Comms Channel',
        playlistId: 'UULFjEDZ_R_ypSc-MUBRkiW1lw',
        channelUrl: 'https://www.youtube.com/playlist?list=UULFjEDZ_R_ypSc-MUBRkiW1lw'
      }
    ]
  }
};
