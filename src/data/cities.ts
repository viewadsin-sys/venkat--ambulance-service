export interface CityFAQ {
  question: string;
  answer: string;
}

export interface CityItem {
  name: string;
  slug: string;
  region: string;
  tagline: string;
  intro1: string;
  intro2: string;
  areas: string[];
  landmarks: string[];
  faqs: CityFAQ[];
  seoTitle: string;
  metaDescription: string;
}

export const citiesData: CityItem[] = [
  {
    name: 'Nellore',
    slug: 'nellore',
    region: 'Potti Sriramulu Nellore District / HQ',
    tagline: 'Headquarters dispatch for Nellore city',
    intro1:
      'Nellore is our headquarters, and it is where the most ambulance and freezer box enquiries originate. Venky Ambulance Services handles booking assistance for patient shifting, hospital discharge transport and mortuary freezer box requirements within Nellore city and the surrounding mandals.',
    intro2:
      'Because we operate from Nellore, pickup coordination is straightforward: you share the exact pickup point, the destination hospital or residence, and the preferred time, and our team confirms vehicle availability before dispatch.',
    areas: [
      'Stonehousepet',
      'Vedayapalem',
      'Magunta Layout',
      'Balaji Nagar',
      'Podalakur Road',
      'Kovur & Kavali Road',
      'Muthukur Road',
      'Nellore Rural mandals'
    ],
    landmarks: [
      'Nellore Government General Hospital',
      'ACSR Government Medical College',
      'Narayana Medical College Hospital',
      'Private hospitals along Trunk Road',
      'Nellore Railway Station & Bus Stand'
    ],
    faqs: [
      {
        question: 'Which areas of Nellore do you cover?',
        answer:
          'We accept enquiries from across Nellore city, including Stonehousepet, Vedayapalem, Magunta Layout, Balaji Nagar and the surrounding mandals. Share your exact pickup point so availability can be confirmed.'
      },
      {
        question: 'How quickly can an ambulance be arranged in Nellore?',
        answer:
          'Nellore is our base, so dispatch coordination is usually the fastest here. Call 6304935877 with your pickup and destination and the team will confirm the earliest available vehicle.'
      },
      {
        question: 'Do you provide freezer box services in Nellore city?',
        answer:
          'Yes, both freezer box ambulance transport and standalone freezer box arrangements can be enquired about for Nellore addresses, subject to availability.'
      },
      {
        question: 'Can I arrange transport from a Nellore hospital to another district?',
        answer:
          'Yes. Outstation patient shifting from Nellore to other Andhra Pradesh cities is coordinated through the same helpline, with charges confirmed before dispatch.'
      }
    ],
    seoTitle: 'Ambulance Service in Nellore | Venky Ambulance Services',
    metaDescription:
      'Looking for an ambulance service in Nellore? Venky Ambulance Services provides 24/7 booking assistance for patient shifting, hospital transfers and freezer box services. Call 6304935877.'
  },
  {
    name: 'Tirupati',
    slug: 'tirupati',
    region: 'Tirupati District / Rayalaseema',
    tagline: 'Patient shifting to and from Tirupati hospitals',
    intro1:
      'Tirupati attracts patients from across the state for treatment, and also serves as a starting point for journeys back to Nellore and other districts. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Tirupati hospitals and residential areas.',
    intro2:
      'Families often contact us after a discharge or a referral, when the priority is a confirmed vehicle and a clear pickup time. Share the hospital name, ward or block, and the drop address, and our team will discuss suitable vehicle options.',
    areas: [
      'Tiruchanoor Road',
      'Korlagunta',
      'Alipiri & AIR Bypass Road',
      'Renigunta Road',
      'KT Road & Gandhi Road',
      'Tirupati Rural & Renigunta',
      'Srikalahasti Road',
      'Chandragiri'
    ],
    landmarks: [
      'SVIMS, Tirupati',
      'Sri Venkateswara Ramnarain Ruia Government General Hospital',
      'BIRRD Trust Hospital',
      'Private hospitals along AIR Bypass Road',
      'Tirupati Railway Station & RTC Bus Stand'
    ],
    faqs: [
      {
        question: 'Can I book an ambulance from a Tirupati hospital to Nellore?',
        answer:
          'Yes. Share the hospital name and discharge time in Tirupati along with the drop address in Nellore, and our team will confirm vehicle availability for the journey.'
      },
      {
        question: 'Do you cover areas outside Tirupati city?',
        answer:
          'Enquiries are accepted for Tirupati city and nearby locations such as Renigunta, Chandragiri and Srikalahasti Road, subject to vehicle availability.'
      },
      {
        question: 'Is a Force Tempo ambulance suitable for Tirupati to Nellore journeys?',
        answer:
          'Force Tempo ambulances are commonly preferred for outstation journeys because of the extra space for attendants. Eeco and Omni options can also be discussed.'
      },
      {
        question: 'Can freezer box transport be arranged from Tirupati?',
        answer:
          'Yes, freezer box ambulance transport can be enquired about for Tirupati pickups and moved to another district, subject to confirmation.'
      }
    ],
    seoTitle: 'Ambulance Service in Tirupati | Venky Ambulance Services',
    metaDescription:
      'Need an ambulance in Tirupati? Venky Ambulance Services provides 24/7 booking assistance for patient shifting, hospital discharges and freezer box transport. Call 6304935877.'
  },
  {
    name: 'Vijayawada',
    slug: 'vijayawada',
    region: 'NTR District / Central Andhra Pradesh',
    tagline: 'Long-distance patient transport coordination',
    intro1:
      'Vijayawada is a major referral centre for advanced treatment in Andhra Pradesh, so most enquiries we receive involve long-distance journeys between Vijayawada and Nellore or other districts. Venky Ambulance Services coordinates these transfers with confirmed timings before dispatch.',
    intro2:
      'For journeys of this distance we usually discuss vehicle category first, since the choice between Omni, Eeco and Force Tempo affects comfort and space for attendants. Share your route, patient requirements and preferred date so options can be compared.',
    areas: [
      'Benz Circle',
      'Patamata & Gunadala',
      'Guru Nanak Colony',
      'Satyanarayanapuram',
      'Bhavanipuram',
      'Autonagar & Gollapudi',
      'Labbipet & Governorpet',
      'Ibrahimpatnam'
    ],
    landmarks: [
      'Government General Hospital, Vijayawada',
      'Manipal Hospital, Vijayawada',
      'Ramesh Hospitals, Vijayawada',
      'Private hospitals around Benz Circle',
      'Vijayawada Railway Station & Pandit Nehru Bus Station'
    ],
    faqs: [
      {
        question: 'How long does an ambulance from Vijayawada to Nellore take?',
        answer:
          'Travel time depends on traffic, pickup point and the route taken. Our team shares an expected duration when confirming the booking rather than quoting a fixed figure in advance.'
      },
      {
        question: 'Which vehicle is best for Vijayawada to Nellore transport?',
        answer:
          'Force Tempo is often chosen for the space it offers attendants, while Eeco is a more economical option. Both can be discussed when you call.'
      },
      {
        question: 'Can I arrange a pickup from a Vijayawada hospital at night?',
        answer:
          'Our helpline operates 24/7, so night and early-morning pickups can be enquired about, subject to vehicle availability at that time.'
      },
      {
        question: 'Do you handle freezer box transport from Vijayawada?',
        answer:
          'Yes, freezer box ambulance transport for Vijayawada pickups is coordinated on request, with availability confirmed before the journey.'
      }
    ],
    seoTitle: 'Ambulance Service in Vijayawada | Venky Ambulance Services',
    metaDescription:
      'Looking for ambulance booking assistance in Vijayawada? Venky Ambulance Services coordinates patient transport and freezer box enquiries, including Vijayawada to Nellore. Call 6304935877.'
  },
  {
    name: 'Guntur',
    slug: 'guntur',
    region: 'Guntur District / Central Andhra Pradesh',
    tagline: 'Hospital transfer enquiries across Guntur',
    intro1:
      'Guntur has a dense cluster of hospitals and diagnostic centres, and families frequently need a vehicle at short notice for admission, referral or discharge. Venky Ambulance Services accepts booking enquiries for ambulance transportation in and around Guntur.',
    intro2:
      'If the journey starts in Guntur and ends elsewhere in Andhra Pradesh, the same helpline handles it. Share the pickup hospital or residence, the destination, and any attendant requirements so an appropriate vehicle can be suggested.',
    areas: [
      'Brodipet & Lakshmipuram',
      'Arundelpet & Kothapet',
      'Pattabhipuram',
      'Nallapadu & Gunturivarithota',
      'Mangalagiri & Tadepalle',
      'Nambur & Pedakakani',
      'Old Guntur',
      'Sattenapalle Road'
    ],
    landmarks: [
      'Government General Hospital, Guntur',
      'NRI General Hospital, Mangalagiri',
      'Private hospitals in Brodipet and Kothapet',
      'Guntur Railway Station & NTR Bus Station',
      'Diagnostic centres along Lakshmipuram Main Road'
    ],
    faqs: [
      {
        question: 'Can I arrange an ambulance within Guntur city only?',
        answer:
          'Yes. Local transfers between residences, hospitals and diagnostic centres in Guntur city and nearby areas such as Mangalagiri can be enquired about.'
      },
      {
        question: 'Do you cover Mangalagiri and Tadepalle?',
        answer:
          'Enquiries for Mangalagiri, Tadepalle and Pedakakani are accepted, depending on the vehicle available for the requested time.'
      },
      {
        question: 'Can an attendant travel with the patient?',
        answer:
          'Yes, attendant travel is normally possible. Let the team know how many people will accompany the patient so the right vehicle can be suggested.'
      },
      {
        question: 'How are charges for Guntur bookings decided?',
        answer:
          'Charges depend on the vehicle type, the distance between pickup and destination, and any waiting time. A quotation is shared before you confirm.'
      }
    ],
    seoTitle: 'Ambulance Service in Guntur | Venky Ambulance Services',
    metaDescription:
      'Need ambulance booking assistance in Guntur? Venky Ambulance Services handles patient shifting, hospital transfers and freezer box enquiries across Guntur district. Call 6304935877.'
  },
  {
    name: 'Visakhapatnam',
    slug: 'visakhapatnam',
    region: 'Visakhapatnam District / North Coastal AP',
    tagline: 'Coastal AP ambulance coordination',
    intro1:
      'Visakhapatnam is the referral hub for north coastal Andhra Pradesh, and journeys to and from the city are often long. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Visakhapatnam hospitals and localities.',
    intro2:
      'Because of the distance involved, we encourage advance enquiries where possible. Sharing the hospital block, preferred departure time and the patient condition helps the team confirm a vehicle and a realistic arrival estimate.',
    areas: [
      'MVP Colony & Seethammadhara',
      'Dwaraka Nagar & Dabagardens',
      'Gajuwaka & Pedagantyada',
      'Madhurawada & Kommadi',
      'Anakapalle & Gopalapatnam',
      'Bheemunipatnam',
      'NAD & Simhachalam',
      'Steel Plant Township'
    ],
    landmarks: [
      'King George Hospital, Visakhapatnam',
      'KIMS ICON Hospital',
      'CARE Hospitals, Visakhapatnam',
      'Seven Hills Hospital',
      'Visakhapatnam Railway Station & APSRTC Complex'
    ],
    faqs: [
      {
        question: 'Do you operate across the full Visakhapatnam district?',
        answer:
          'Enquiries are accepted for Visakhapatnam city and nearby towns such as Anakapalle and Bheemunipatnam, subject to how far the vehicle must travel.'
      },
      {
        question: 'How much notice is recommended for Visakhapatnam journeys?',
        answer:
          'Because the distance from Nellore is significant, advance notice helps secure a suitable vehicle. Immediate enquiries are still accepted and answered on availability.'
      },
      {
        question: 'Can a Force Tempo be arranged for coastal AP routes?',
        answer:
          'Yes, Force Tempo ambulances are usually the preferred category for these long routes and can be discussed when you call.'
      },
      {
        question: 'Can freezer box transport be arranged to Visakhapatnam?',
        answer:
          'Yes, freezer box ambulance transport to or from Visakhapatnam can be enquired about, with availability and travel time confirmed in advance.'
      }
    ],
    seoTitle: 'Ambulance Service in Visakhapatnam | Venky Ambulance Services',
    metaDescription:
      'Looking for ambulance booking assistance in Visakhapatnam? Venky Ambulance Services coordinates patient transport and freezer box enquiries across north coastal AP. Call 6304935877.'
  },
  {
    name: 'Kurnool',
    slug: 'kurnool',
    region: 'Kurnool District / Rayalaseema',
    tagline: 'Highway transit and hospital transfer enquiries',
    intro1:
      'Kurnool sits on a major highway corridor, which makes it a frequent point for patient transfers between Rayalaseema and the rest of Andhra Pradesh. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Kurnool hospitals and nearby towns.',
    intro2:
      'For highway journeys, confirming the pickup point and expected departure time in advance avoids last-minute delays. Our team discusses the route, vehicle category and charges before the booking is finalised.',
    areas: [
      'Budhwarpet & Ashok Nagar',
      'B Camp & C Camp',
      'Kadapa Road & NH-44 corridor',
      'Adoni & Yemmiganur',
      'Nandyal Road',
      'Dhone & Kurnool Rural',
      'Raj Vihar Center',
      'Venkata Ramana Colony'
    ],
    landmarks: [
      'Kurnool Government General Hospital',
      'KIMS Hospital, Kurnool',
      'Viswabharathi Hospital',
      'Private hospitals around Raj Vihar Center',
      'Kurnool Railway Station & Bus Complex'
    ],
    faqs: [
      {
        question: 'Can I arrange transport from Kurnool to another district?',
        answer:
          'Yes. Outstation transfers from Kurnool are coordinated through the helpline, with the route, vehicle type and charges discussed before confirmation.'
      },
      {
        question: 'Do you cover Adoni and Yemmiganur?',
        answer:
          'Enquiries for Adoni, Yemmiganur and other parts of Kurnool district are accepted, depending on vehicle availability and travel distance.'
      },
      {
        question: 'Is an Eeco ambulance suitable for Kurnool city transfers?',
        answer:
          'Eeco ambulances are often used for city transfers and shorter district journeys. Longer routes are usually better served by a Force Tempo.'
      },
      {
        question: 'Can I confirm the driver details before the journey?',
        answer:
          'Driver and vehicle details are shared after the booking is confirmed, so the family knows who to expect at the pickup point.'
      }
    ],
    seoTitle: 'Ambulance Service in Kurnool | Venky Ambulance Services',
    metaDescription:
      'Need ambulance booking assistance in Kurnool? Venky Ambulance Services handles patient transport, highway transfers and freezer box enquiries across Kurnool district. Call 6304935877.'
  },
  {
    name: 'Kadapa',
    slug: 'kadapa',
    region: 'YSR Kadapa District / Rayalaseema',
    tagline: 'Ambulance enquiries for YSR district',
    intro1:
      'Kadapa (YSR district) relies on a mix of government and private facilities for treatment, and families often need a vehicle for referral travel to bigger centres. Venky Ambulance Services accepts booking enquiries for ambulance transportation in and around Kadapa.',
    intro2:
      'Share whether the journey is local within Kadapa or outstation to another district, since that decides the vehicle category and the time required. Our team then confirms availability and a quotation.',
    areas: [
      'Gandhi Nagar & Trunk Road',
      'Seven Roads & Nagarajupet',
      'Proddatur Road',
      'Pulivendula Road',
      'Proddatur & Mydukur',
      'Badvel & Rajampet',
      'Yerramukkapalli',
      'Kadapa Rural'
    ],
    landmarks: [
      'RIMS, Kadapa',
      'District Hospital, Kadapa',
      'Fathima Hospital',
      'Private hospitals along Trunk Road',
      'Kadapa Railway Station & RTC Bus Station'
    ],
    faqs: [
      {
        question: 'Can I arrange an ambulance from Kadapa to Nellore?',
        answer:
          'Yes. Kadapa to Nellore transfers, and journeys to other districts, can be enquired about through the same 24/7 helpline.'
      },
      {
        question: 'Are Proddatur and Pulivendula covered?',
        answer:
          'Enquiries for Proddatur, Pulivendula, Mydukur and Rajampet are accepted, subject to vehicle availability for the requested date.'
      },
      {
        question: 'Do you offer freezer box service in Kadapa?',
        answer:
          'Freezer box ambulance transport and standalone freezer box arrangements can be discussed for Kadapa addresses, depending on availability.'
      },
      {
        question: 'What should I keep ready when calling?',
        answer:
          'The pickup address, destination hospital or residence, patient condition, preferred time and a contact number are enough for the team to begin.'
      }
    ],
    seoTitle: 'Ambulance Service in Kadapa | Venky Ambulance Services',
    metaDescription:
      'Looking for ambulance booking assistance in Kadapa (YSR district)? Venky Ambulance Services handles patient transport and freezer box enquiries. Call 6304935877.'
  },
  {
    name: 'Ongole',
    slug: 'ongole',
    region: 'Prakasam District / Coastal Andhra Pradesh',
    tagline: 'Midway point between Nellore and Vijayawada',
    intro1:
      'Ongole sits between Nellore and Vijayawada, so it is a common midpoint for patient journeys along the coastal corridor. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Ongole hospitals and nearby towns.',
    intro2:
      'If a patient is being moved from Ongole towards Nellore or further north, sharing the departure time helps the team plan the vehicle and estimate the arrival window more accurately.',
    areas: [
      'Trunk Road & Lawyerpet',
      'Bhagya Nagar',
      'Mangamuru Road',
      'Kurnool Road & Pamuru Road',
      'Chirala & Vetapalem',
      'Markapur & Kandukur',
      'Ongole Rural',
      'Singarayakonda'
    ],
    landmarks: [
      'Government General Hospital, Ongole',
      'RIMS, Ongole',
      'Private hospitals along Trunk Road',
      'Ongole Railway Station & RTC Bus Stand',
      'Diagnostic centres in Lawyerpet'
    ],
    faqs: [
      {
        question: 'Is Ongole covered for Nellore-bound transport?',
        answer:
          'Yes. Ongole to Nellore, and Ongole to other districts, can be enquired about through the helpline with availability confirmed first.'
      },
      {
        question: 'Do you cover Chirala and Kandukur?',
        answer:
          'Enquiries for Chirala, Vetapalem, Kandukur, Markapur and Singarayakonda are accepted depending on the vehicle available.'
      },
      {
        question: 'Can I arrange a pickup from a hospital morgue?',
        answer:
          'Yes, freezer box ambulance pickups from hospital morgues can be coordinated, along with delivery to a residence or another town.'
      },
      {
        question: 'How do I check charges for an Ongole pickup?',
        answer:
          'Share the pickup and destination points and the vehicle category you prefer; the team will share a quotation before you confirm.'
      }
    ],
    seoTitle: 'Ambulance Service in Ongole | Venky Ambulance Services',
    metaDescription:
      'Need ambulance booking assistance in Ongole? Venky Ambulance Services coordinates patient shifting and freezer box enquiries across Prakasam district. Call 6304935877.'
  },
  {
    name: 'Chittoor',
    slug: 'chittoor',
    region: 'Chittoor District / Rayalaseema Border',
    tagline: 'Border district transport enquiries',
    intro1:
      'Chittoor district sits on the state border, and journeys here often cross into neighbouring regions for treatment. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Chittoor district hospitals and towns.',
    intro2:
      'Because routes here can involve hill roads and longer distances, we ask for the exact pickup point and destination so a realistic travel estimate can be shared before booking.',
    areas: [
      'Gandhi Road & Church Street',
      'Greamspet & Katapadi',
      'Bangaru Street',
      'Madanapalle & Punganur',
      'Palamaner & Kuppam',
      'Nagari & Puttur',
      'Chittoor Rural',
      'Bangaru Tirupati Road'
    ],
    landmarks: [
      'Government General Hospital, Chittoor',
      'District Hospital, Madanapalle',
      'Private hospitals in Greamspet',
      'Chittoor Railway Station & Bus Stand',
      'Palamaner and Kuppam bus stands'
    ],
    faqs: [
      {
        question: 'Do you cover Madanapalle and Palamaner?',
        answer:
          'Yes. Enquiries for Madanapalle, Punganur, Palamaner, Kuppam and Puttur are accepted, subject to vehicle availability and route distance.'
      },
      {
        question: 'Can I book a vehicle for a journey from Chittoor to Nellore?',
        answer:
          'Yes. District-to-district journeys can be enquired about at any time, with the route and charges confirmed before dispatch.'
      },
      {
        question: 'Are hill-route transfers possible?',
        answer:
          'Some routes in the district involve hill roads. Share the details in advance so the team can advise on the suitable vehicle and expected duration.'
      },
      {
        question: 'Is freezer box service available in Chittoor district?',
        answer:
          'Freezer box ambulance transport can be discussed for Chittoor district pickups, depending on the vehicle available for the requested time.'
      }
    ],
    seoTitle: 'Ambulance Service in Chittoor | Venky Ambulance Services',
    metaDescription:
      'Looking for ambulance booking assistance in Chittoor? Venky Ambulance Services handles patient transport and freezer box enquiries across Chittoor district. Call 6304935877.'
  },
  {
    name: 'Rajahmundry',
    slug: 'rajahmundry',
    region: 'East Godavari District / Godavari Region',
    tagline: 'Godavari region ambulance enquiries',
    intro1:
      'Rajahmundry serves the Godavari districts and receives patients from a wide surrounding area. Venky Ambulance Services accepts booking enquiries for ambulance transportation connected with Rajahmundry hospitals and nearby towns.',
    intro2:
      'Journeys from this region to Nellore or other districts are long, so early coordination helps. Provide the pickup address, destination and any oxygen or attendant requirements when you call.',
    areas: [
      'Danavaipeta & T Nagar',
      'Aryapuram & Kambala Park',
      'Diwan Cheruvu',
      'Rajanagaram & Korukonda',
      'Kovvur & Nidadavole',
      'Amalapuram Road',
      'Rajahmundry Rural',
      'Morampudi'
    ],
    landmarks: [
      'Government General Hospital, Rajahmundry',
      'KIMS Hospital, Rajahmundry',
      'GSL Medical College & Hospital',
      'Private hospitals in Danavaipeta',
      'Rajahmundry Railway Station & Bus Complex'
    ],
    faqs: [
      {
        question: 'Can I arrange transport from Rajahmundry to Nellore?',
        answer:
          'Yes, this is a long route and is coordinated in advance where possible. Share the pickup and destination so availability and travel time can be confirmed.'
      },
      {
        question: 'Do you cover Kovvur and Nidadavole?',
        answer:
          'Enquiries for Kovvur, Nidadavole, Rajanagaram and Amalapuram Road are accepted, subject to the vehicle available.'
      },
      {
        question: 'Can oxygen support be requested for the journey?',
        answer:
          'Tell the team about any support the patient needs during transit. What can be arranged depends on the vehicle and is confirmed before dispatch.'
      },
      {
        question: 'Is a freezer box ambulance available in this region?',
        answer:
          'Freezer box ambulance transport for Godavari region pickups can be enquired about, with availability confirmed for your date.'
      }
    ],
    seoTitle: 'Ambulance Service in Rajahmundry | Venky Ambulance Services',
    metaDescription:
      'Need ambulance booking assistance in Rajahmundry? Venky Ambulance Services coordinates patient transport and freezer box enquiries across the Godavari region. Call 6304935877.'
  }
];

export const citySlugToPath = (slug: string) => `/ambulance-service-in-${slug}/`;
