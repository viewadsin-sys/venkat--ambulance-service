// Landing pages for "near me" search terms.
// Each page has its own title, description, copy and FAQs.
// scripts/prerender.cjs reads slug, image, seoTitle and metaDescription from
// this file with a regex. Keep these four fields first and on one line each.

export interface NearMeSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface NearMeFAQ {
  question: string;
  answer: string;
}

export interface NearMePageData {
  slug: string;
  image: string;
  seoTitle: string;
  metaDescription: string;
  keyword: string;
  badge: string;
  intro: string;
  keywords: string[];
  checklist: string[];
  sections: NearMeSection[];
  faqs: NearMeFAQ[];
  blogSlug: string;
}

export const nearMePages: NearMePageData[] = [
  {
    slug: 'ambulance-service-near-me',
    image: '/gallery/venky-ambulance-omni-and-force-tempo-nellore.jpeg',
    seoTitle: 'Ambulance Service Near Me | 24/7 Booking in Nellore | Venky',
    metaDescription: 'Looking for an ambulance service near you? Venky Ambulance Services in Nellore takes booking enquiries 24/7 for Omni, Eeco, Force Tempo and freezer box vehicles. Call 6304935877.',
    keyword: 'Ambulance Service Near Me',
    badge: '24/7 Booking Assistance in Nellore',
    intro: 'When you search for an ambulance service near me, you want a vehicle at your door without delay. Venky Ambulance Services is based in Nellore and takes booking enquiries around the clock. Call us, share your pickup point and destination, and our team confirms the nearest available vehicle.',
    keywords: ['ambulance service near me', 'ambulance near me', 'nearby ambulance service', 'nearest ambulance', 'local ambulance service', 'ambulance around me'],
    checklist: [
      'Your pickup address, with a nearby landmark.',
      'The patient age and the health problem.',
      'The hospital or address where you need to go.',
      'The time you need the vehicle.',
      'Your mobile number, so the driver can call you.'
    ],
    sections: [
      {
        heading: 'A local ambulance, with a clear answer',
        paragraphs: [
          'A near me search tells us that you need a vehicle close by. Our team is in Nellore, so we know the roads, the hospitals and the traffic at each hour. Share the exact pickup point and we check which vehicle can reach you first.',
          'We do not promise a fixed arrival time on a web page. Travel time depends on traffic, the pickup point and the vehicle. When you call, we give you a clear picture before you confirm the booking.'
        ]
      },
      {
        heading: 'Which ambulance fits your trip',
        bullets: [
          'Omni ambulance: compact and quick in narrow city streets.',
          'Eeco ambulance: more cabin space for the patient and one attendant.',
          'Force Tempo ambulance: large interior for long trips and more attendants.',
          'ICU or oxygen support: ask on the call so we can check the right vehicle.',
          'Freezer box ambulance: respectful dead body transport and freezer box service.'
        ]
      },
      {
        heading: 'Where we take booking enquiries from',
        paragraphs: [
          'We accept enquiries from all parts of Nellore city, including Stonehousepet, Vedayapalem, Magunta Layout and Balaji Nagar. We also take calls for nearby towns such as Kovur, Kavali, Gudur and Sullurpeta, and for long distance trips across Andhra Pradesh.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How fast can I get an ambulance near me in Nellore?',
        answer: 'Nellore is our base, so we can usually confirm a vehicle quickly. Call 6304935877 with your pickup point and destination. The team tells you the earliest available vehicle and the expected time.'
      },
      {
        question: 'Is the ambulance service near me available at night?',
        answer: 'Yes. Our phone line and WhatsApp work 24 hours a day, including Sundays and public holidays. Night and early morning bookings are accepted subject to vehicle availability.'
      },
      {
        question: 'Can I book an ambulance for a nearby town?',
        answer: 'Yes. We take booking enquiries for Kavali, Gudur, Sullurpeta, Kovur and other nearby towns. Share the town name and the destination so we can discuss the trip and the charges.'
      },
      {
        question: 'How do I know the charges before booking?',
        answer: 'Charges depend on the vehicle type, the distance and any waiting time. Our team shares a clear quotation on the call before you confirm the booking.'
      }
    ],
    blogSlug: 'best-ambulance-service-nellore'
  },
  {
    slug: 'ambulance-near-me-nellore',
    image: '/gallery/omni-ambulance-front-three-quarter-nellore.jpeg',
    seoTitle: 'Ambulance Near Me in Nellore | Venky Ambulance Services',
    metaDescription: 'Need an ambulance near you in Nellore? Venky Ambulance Services offers 24/7 booking help for patient shifting, hospital discharge, outstation trips and freezer box service. Call 6304935877.',
    keyword: 'Ambulance Near Me in Nellore',
    badge: 'Nellore Based Service',
    intro: 'If you are in Nellore and need an ambulance near you, call Venky Ambulance Services at 6304935877. We are a Nellore based service and we take booking enquiries for patient shifting, hospital discharge, outstation trips and freezer box transport. Our phone line is open 24/7.',
    keywords: ['ambulance service nellore', 'ambulance in nellore', 'nellore ambulance service', 'ambulance service in nellore', 'ambulance near me nellore'],
    checklist: [
      'The area of Nellore where you are now.',
      'The hospital or home address for the drop.',
      'The patient condition and age.',
      'Whether the patient needs a stretcher.',
      'How many attendants will travel.'
    ],
    sections: [
      {
        heading: 'Based in Nellore, ready for your call',
        paragraphs: [
          'Nellore is our home town. That makes a real difference when you need a vehicle fast. We know which hospital is on which road, where the traffic slows down, and how to guide a driver to a narrow lane.',
          'Our fleet has Omni, Eeco and Force Tempo ambulances. Tell us how the patient will travel and how many people will come along. We suggest the vehicle that fits the trip and confirm availability.'
        ]
      },
      {
        heading: 'Common trips in Nellore',
        bullets: [
          'Home to hospital for admission or a scan.',
          'Hospital to home after discharge.',
          'One hospital to another for a higher level of care.',
          'Hospital to a railway station or bus stand for a planned trip.',
          'Freezer box transport for a family in need.'
        ]
      },
      {
        heading: 'Hospitals and areas we cover',
        paragraphs: [
          'Families call us from Stonehousepet, Vedayapalem, Magunta Layout, Balaji Nagar, Podalakur Road and Muthukur Road. Common pickup and drop points include the Government General Hospital, ACSR Government Medical College, Narayana Medical College Hospital and private hospitals along Trunk Road.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Which areas of Nellore do you cover?',
        answer: 'We take booking enquiries from across Nellore city and the surrounding mandals. Share your exact location with a landmark so the driver can find you without delay.'
      },
      {
        question: 'Can I book an ambulance from a Nellore hospital to another city?',
        answer: 'Yes. We coordinate outstation patient transport from Nellore to cities across Andhra Pradesh. Tell us the hospital, the discharge time and the drop address so we can confirm a vehicle.'
      },
      {
        question: 'Do you provide a freezer box ambulance in Nellore?',
        answer: 'Yes. We accept freezer box ambulance and standalone freezer box enquiries in Nellore, 24 hours a day, subject to availability.'
      },
      {
        question: 'Can the driver call me before pickup?',
        answer: 'Yes. Driver and vehicle details are shared after the booking is confirmed, and the driver can call you to coordinate the pickup point.'
      }
    ],
    blogSlug: 'patient-transport-nellore'
  },
  {
    slug: '24-hour-ambulance-near-me',
    image: '/gallery/omni-ambulance-side-view-nellore.jpeg',
    seoTitle: '24 Hour Ambulance Near Me | Night Booking in Nellore',
    metaDescription: 'Need a 24 hour ambulance near you? Venky Ambulance Services in Nellore answers calls at night, on Sundays and on holidays. Call 6304935877 for booking assistance.',
    keyword: '24 Hour Ambulance Near Me',
    badge: 'Open All Night, Every Day',
    intro: 'Falls, fevers and accidents do not wait for morning. A 24 hour ambulance near you should be one phone call away. Venky Ambulance Services in Nellore answers calls at any hour, including Sundays and public holidays. Call 6304935877 and our team will help you arrange a vehicle.',
    keywords: ['24 hours ambulance services near me', 'ambulance near me now', 'ambulance available near me', '24 hours ambulance near me', 'night ambulance near me'],
    checklist: [
      'Your full address with a landmark.',
      'What happened and how the patient is now.',
      'The hospital you want to reach.',
      'One person to guide the driver to your door.',
      'A phone that stays switched on.'
    ],
    sections: [
      {
        heading: 'Help at night, on Sunday and on holidays',
        paragraphs: [
          'Many ambulance calls come after dark. A discharge that runs late, a sudden fever in a child, or a fall at home. Our booking line does not close, so you can call and speak to a real person at any hour.',
          'Vehicle availability is checked at the time of your call. If a vehicle is free, we confirm the booking. If not, we tell you clearly so you can decide the next step.'
        ]
      },
      {
        heading: 'What to say on the phone',
        paragraphs: [
          'Speak slowly and give the most important details first. Start with the patient condition and the pickup address. Then tell us the destination and the time. Keep the phone near you so we can call back with confirmation.'
        ]
      },
      {
        heading: 'A calm plan for the family',
        bullets: [
          'Collect the patient ID papers and past reports.',
          'Keep a small bag with water and a phone charger.',
          'Clear the path near the door for the stretcher.',
          'Send one person to the road to wave down the driver.',
          'Do not give food or water to the patient without medical advice.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Is the ambulance booking line open 24 hours?',
        answer: 'Yes. You can call 6304935877 or send a WhatsApp message at any time. Booking and enquiry assistance is available 24 hours a day, 7 days a week.'
      },
      {
        question: 'Can I get an ambulance at 2 am in Nellore?',
        answer: 'Night bookings are accepted at any hour. Availability is confirmed at the time of your call, and the team tells you the earliest possible vehicle.'
      },
      {
        question: 'Do you take night enquiries for other cities?',
        answer: 'Yes. You can call at night to plan an early morning outstation trip from Nellore to another city in Andhra Pradesh.'
      },
      {
        question: 'What if the patient is very critical at night?',
        answer: 'For a life threatening emergency, call 108 or the nearest emergency room first. Then call us at 6304935877 so we can help with an ICU or ventilator ambulance enquiry.'
      }
    ],
    blogSlug: '24-hour-ambulance-service-nellore'
  },
  {
    slug: 'emergency-ambulance-near-me',
    image: '/gallery/omni-ambulance-front-bull-bar-nellore.jpeg',
    seoTitle: 'Emergency Ambulance Near Me | Call Venky Ambulance Nellore',
    metaDescription: 'Need an emergency ambulance near you in Nellore? Venky Ambulance Services takes 24/7 booking calls at 6304935877. For a life-threatening emergency, call 108 first.',
    keyword: 'Emergency Ambulance Near Me',
    badge: '24/7 Emergency Booking Help',
    intro: 'In an emergency, every minute matters. If you need an emergency ambulance near you in Nellore, call Venky Ambulance Services at 6304935877. We answer booking calls 24 hours a day and help you get a vehicle to the patient as fast as possible.',
    keywords: ['emergency ambulance service near me', 'emergency ambulance near me', 'ambulance near me now', 'ambulance dispatch near me', 'ambulance call centre near me'],
    checklist: [
      'The exact spot, with a landmark or shop name.',
      'What happened and if the patient is awake.',
      'The patient age and any known illness.',
      'The hospital you want to reach.',
      'A second phone number in case the first does not connect.'
    ],
    sections: [
      {
        heading: 'When it is an emergency',
        paragraphs: [
          'Call for help at once if the person has chest pain, trouble breathing, heavy bleeding, a serious accident, a seizure or sudden weakness on one side of the body. For a life threatening emergency, call 108 first. Then call us for booking help.',
          'Do not drive an unstable patient to hospital in a car or on a bike. A trained driver with a stretcher keeps the patient safer on the road.'
        ]
      },
      {
        heading: 'What to do while the ambulance comes',
        bullets: [
          'Keep the patient lying still and calm.',
          'Do not give food, water or unknown medicine.',
          'Loosen tight clothes if the person has trouble breathing.',
          'Clear the doorway and lift the gate or gate lock.',
          'Send a family member to the main road to guide the driver.'
        ]
      },
      {
        heading: 'If you are outside Nellore',
        paragraphs: [
          'We take emergency booking enquiries from nearby towns such as Kavali, Gudur and Sullurpeta, and for long distance transfers across Andhra Pradesh. Tell us your location and the destination. Our team checks which vehicle can reach you and how long it will take.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Should I call 108 or a private emergency ambulance?',
        answer: 'For a life threatening emergency, call 108 first. You can also call Venky Ambulance Services at 6304935877 for a private ambulance booking enquiry. Our team checks vehicle availability and responds quickly.'
      },
      {
        question: 'What information do you need on an emergency call?',
        answer: 'Give the exact location with a landmark, the patient condition and age, the hospital you want, and your phone number. Stay on the line until the dispatcher confirms the details.'
      },
      {
        question: 'Can a family member ride with the patient?',
        answer: 'Yes. One or more attendants can usually travel, depending on the vehicle. Tell the team how many people will come so the right vehicle is sent.'
      },
      {
        question: 'Is the emergency booking line open on holidays?',
        answer: 'Yes. Our phone and WhatsApp booking line works 24 hours a day, including Sundays and public holidays.'
      }
    ],
    blogSlug: 'road-accident-emergency-nellore'
  },
  {
    slug: 'icu-ambulance-near-me',
    image: '/gallery/force-tempo-mobile-icu-ambulance-night-nellore.jpeg',
    seoTitle: 'ICU Ambulance Near Me | Ventilator and Cardiac Ambulance Enquiry',
    metaDescription: 'Looking for an ICU ambulance near you in Nellore? Venky Ambulance Services takes 24/7 booking enquiries for ICU, ventilator and cardiac ambulance transport. Call 6304935877.',
    keyword: 'ICU Ambulance Near Me',
    badge: 'ICU and Ventilator Enquiries',
    intro: 'A serious patient may need more than a stretcher and a driver. They may need oxygen, a monitor or a ventilator on the way. If you are looking for an ICU ambulance near you, Venky Ambulance Services takes enquiries for ICU, ventilator and cardiac ambulance transport in Nellore and across Andhra Pradesh.',
    keywords: ['icu ambulance near me', 'icu ambulance service near me', 'ventilator ambulance near me', 'cardiac ambulance near me', 'critical care ambulance near me', 'acls ambulance near me'],
    checklist: [
      'The patient condition and current treatment.',
      'The name of the doctor in charge.',
      'The pickup hospital, block and ward number.',
      'The receiving hospital and bed confirmation.',
      'Whether a doctor or nurse must travel with the patient.'
    ],
    sections: [
      {
        heading: 'ICU, ventilator and cardiac ambulance enquiries',
        paragraphs: [
          'An ICU ambulance is built to move a critical patient. It can carry a stretcher, oxygen support and monitoring equipment, depending on the vehicle. A ventilator ambulance adds breathing support for a patient who cannot breathe well alone.',
          'The exact equipment and staff depend on the vehicle confirmed for your trip. Ask us clearly on the call so there is no confusion at the time of pickup.'
        ]
      },
      {
        heading: 'When an ICU ambulance is needed',
        bullets: [
          'Moving a critical patient from one hospital to a bigger centre.',
          'A patient who needs oxygen or a monitor during travel.',
          'A patient on a ventilator who must be shifted for a scan or a higher level of care.',
          'A cardiac patient who needs careful, stable transport after treatment.'
        ]
      },
      {
        heading: 'What to ask before the trip',
        paragraphs: [
          'Ask what is inside the vehicle, who will travel with the patient, and how long the trip will take. Also confirm the charges in advance. For a life threatening emergency, call 108 or the nearest emergency room first.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do you provide an ICU ambulance near me in Nellore?',
        answer: 'We take 24/7 booking enquiries for ICU and ventilator ambulance transport from Nellore and nearby areas. Call 6304935877 with your pickup and destination details to check vehicle availability.'
      },
      {
        question: 'What is the difference between an ICU ambulance and a normal ambulance?',
        answer: 'A normal ambulance is used for stable patients who only need a stretcher and a safe ride. An ICU ambulance may carry oxygen, a monitor and other equipment for a serious patient. The exact fit depends on the confirmed vehicle.'
      },
      {
        question: 'Can a doctor travel in the ICU ambulance?',
        answer: 'Ask us on the call. Doctor or nurse accompaniment depends on the booking and the vehicle arranged for the trip.'
      },
      {
        question: 'Can you arrange a ventilator ambulance for another city?',
        answer: 'Yes. We take long distance ICU and ventilator ambulance enquiries from Nellore to cities across Andhra Pradesh. Advance notice helps us confirm a suitable vehicle.'
      }
    ],
    blogSlug: 'icu-ambulance-nellore'
  },
  {
    slug: 'oxygen-ambulance-near-me',
    image: '/gallery/force-tempo-ambulance-rear-door-open-nellore.jpeg',
    seoTitle: 'Oxygen Ambulance Near Me | Ambulance with Oxygen in Nellore',
    metaDescription: 'Need an oxygen ambulance near you? Venky Ambulance Services in Nellore takes 24/7 booking enquiries for ambulances with oxygen support. Call 6304935877 for help.',
    keyword: 'Oxygen Ambulance Near Me',
    badge: 'Oxygen Support Enquiries 24/7',
    intro: 'Some patients need oxygen on the road, not only at the hospital. If you are searching for an oxygen ambulance near you, Venky Ambulance Services in Nellore takes booking enquiries for ambulances with oxygen support. Call 6304935877 and tell us what the patient needs.',
    keywords: ['oxygen ambulance near me', 'ambulance with oxygen near me', 'o2 ambulance near me', 'ambulance service with oxygen near me'],
    checklist: [
      'The patient oxygen level, if it is known.',
      'Whether the patient is already on oxygen support.',
      'The name of the treating doctor.',
      'The pickup address and the destination hospital.',
      'The time the patient must reach.'
    ],
    sections: [
      {
        heading: 'Ambulance with oxygen support',
        paragraphs: [
          'A patient with breathlessness, asthma, a chest infection or a heart problem may need oxygen during travel. An ambulance with oxygen support helps keep the patient comfortable and stable on the way to hospital.',
          'Tell us clearly if the patient is on oxygen at home or in the ward. That helps our team check the right vehicle and the oxygen arrangement before dispatch.'
        ]
      },
      {
        heading: 'When oxygen is needed on the road',
        bullets: [
          'Breathlessness or a low oxygen reading.',
          'Asthma or a long standing lung problem.',
          'A chest infection with fever and cough.',
          'A cardiac patient who becomes breathless on effort.',
          'A hospital to hospital transfer with oxygen support.'
        ]
      },
      {
        heading: 'Questions to ask',
        paragraphs: [
          'Ask if oxygen will be available for the full trip, and whether a person trained to check it will travel. Confirm the charges before the vehicle starts. If the patient is very critical, call 108 or the nearest emergency room first.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do you have an oxygen ambulance near me in Nellore?',
        answer: 'We take booking enquiries for ambulances with oxygen support in Nellore and nearby towns. Call 6304935877 with the patient details to check availability.'
      },
      {
        question: 'Can an oxygen cylinder be used during a long trip?',
        answer: 'Ask us on the call. Oxygen capacity depends on the vehicle and the patient requirement. For a long trip, share the distance so we can discuss the arrangement.'
      },
      {
        question: 'Is an oxygen ambulance the same as a ventilator ambulance?',
        answer: 'No. Oxygen support and ventilator support are different levels of care. Tell us what the doctor advised, and we will guide you to the right vehicle enquiry.'
      },
      {
        question: 'Can a family member travel with the patient?',
        answer: 'Yes. One attendant can usually travel in the ambulance. Tell us the number of people so we can suggest a vehicle with enough space.'
      }
    ],
    blogSlug: 'oxygen-ambulance-nellore'
  },
  {
    slug: 'private-ambulance-near-me',
    image: '/gallery/omni-ambulance-side-view-checkered-nellore.jpeg',
    seoTitle: 'Private Ambulance Near Me | 24/7 Booking in Nellore | Venky',
    metaDescription: 'Looking for a private ambulance near you in Nellore? Venky Ambulance Services offers 24/7 booking assistance for Omni, Eeco and Force Tempo ambulances. Call 6304935877.',
    keyword: 'Private Ambulance Near Me',
    badge: 'Private Ambulance Booking Help',
    intro: 'A private ambulance gives your family a direct booking line and a clear answer. If you need a private ambulance near you in Nellore, Venky Ambulance Services takes calls 24 hours a day. Share your pickup and destination, and we confirm the vehicle and the charges before the trip.',
    keywords: ['private ambulance near me', 'private ambulance service near me', 'private ambulance companies near me', 'private emergency ambulance near me', 'paid ambulance services near me'],
    checklist: [
      'Your pickup address and the drop location.',
      'The patient condition and age.',
      'Whether the patient needs a stretcher.',
      'The date and time of travel.',
      'The number of attendants travelling with the patient.'
    ],
    sections: [
      {
        heading: 'A private ambulance, booked by phone',
        paragraphs: [
          'With a private ambulance, you speak to the same team from booking to pickup. You know the vehicle type, the driver details and the price before the trip starts. There is no waiting in a queue while a vehicle is found.',
          'Our fleet has Omni, Eeco and Force Tempo ambulances, and freezer box vehicles for dead body transport. Tell us what the patient needs and we suggest the right one.'
        ]
      },
      {
        heading: 'Why families choose a private ambulance',
        bullets: [
          'Direct booking on phone or WhatsApp at any hour.',
          'A clear quotation before you confirm.',
          'Vehicle choice based on space and patient condition.',
          'Driver details shared after confirmation.',
          'Local and outstation trips across Andhra Pradesh.'
        ]
      },
      {
        heading: 'Clear charges before the trip',
        paragraphs: [
          'Private ambulance charges depend on the vehicle type, the distance and the waiting time. Ask for the full price on the call. That way you can plan without worry. We tell you what is included and what is extra before the vehicle starts.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How is a private ambulance different from a government ambulance?',
        answer: 'A government ambulance such as 108 is run for emergencies. A private ambulance can be booked for planned trips, hospital discharges, outstation travel and freezer box service. For a life threatening emergency, call 108 first.'
      },
      {
        question: 'Are there private ambulance services near me in Nellore?',
        answer: 'Yes. Venky Ambulance Services takes private ambulance booking enquiries in Nellore and nearby towns, 24 hours a day. Call 6304935877 to check availability.'
      },
      {
        question: 'What does a private ambulance cost?',
        answer: 'The price depends on the vehicle type, the trip distance and waiting time. Call us for a clear quotation before you confirm the trip.'
      },
      {
        question: 'Can I book a private ambulance for a planned hospital visit?',
        answer: 'Yes. You can book in advance for a scan, dialysis, a planned admission or hospital discharge. Tell us the date and time so we can confirm a vehicle.'
      }
    ],
    blogSlug: 'ambulance-charges-nellore'
  },
  {
    slug: 'patient-transport-near-me',
    image: '/gallery/ambulance-stretcher-interior-nellore.jpeg',
    seoTitle: 'Patient Transport Near Me | Hospital Trips in Nellore',
    metaDescription: 'Need patient transport near you? Venky Ambulance Services in Nellore takes enquiries for scan, dialysis, discharge and hospital to hospital trips. Call 6304935877.',
    keyword: 'Patient Transport Near Me',
    badge: 'Planned and Local Trips',
    intro: 'Not every ambulance trip is an emergency. Some are planned visits for a scan, dialysis, a check up or a hospital discharge. If you need patient transport near you in Nellore, Venky Ambulance Services takes bookings for planned and local trips. Call 6304935877.',
    keywords: ['patient transport near me', 'ambulance transport services near me', 'medical transport near me', 'hospital transport services near me', 'ambulatory transportation services near me', 'ambulance transport near me'],
    checklist: [
      'The appointment date and time.',
      'The pickup address and the hospital block.',
      'Whether the patient can sit or must lie down.',
      'The number of people who will travel along.',
      'The pickup time for the return trip.'
    ],
    sections: [
      {
        heading: 'Transport for planned hospital visits',
        paragraphs: [
          'A planned trip needs a calm plan. Book the ambulance a day or more in advance if you can. Share the appointment time and the hospital block so the driver can reach the right gate.',
          'We also accept same day enquiries. Call with the details and the team checks what is free at that hour.'
        ]
      },
      {
        heading: 'Stretcher or seat? Choose the vehicle',
        bullets: [
          'A patient who can sit: Omni or Eeco ambulance.',
          'A patient who must lie on a stretcher: Eeco or Force Tempo.',
          'A patient who needs oxygen or a monitor: ask for ICU or oxygen support.',
          'A long trip with many attendants: Force Tempo ambulance.'
        ]
      },
      {
        heading: 'Make the trip smoother',
        paragraphs: [
          'Keep the patient ID, reports, medicine list and discharge papers in one folder. Ask the hospital if a bed or wheelchair will be ready at the gate. For a return trip, tell us the expected time of discharge so the vehicle can wait or come back.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I book patient transport in advance?',
        answer: 'Yes. Advance booking is better for planned visits such as a scan, dialysis or a discharge. Share the date, time and pickup address so we can confirm a vehicle.'
      },
      {
        question: 'Do you take enquiries for hospital to hospital transfer?',
        answer: 'Yes. We take local and outstation transfer enquiries between hospitals. Tell us the ward, the receiving hospital and whether a stretcher is needed.'
      },
      {
        question: 'Can a wheelchair be carried?',
        answer: 'Ask us on the call. It depends on the vehicle and the amount of luggage. Share the details so we can suggest the right ambulance.'
      },
      {
        question: 'What are the charges for patient transport?',
        answer: 'Charges depend on the vehicle type, the distance and waiting time. Our team gives a clear price on the call before the booking is confirmed.'
      }
    ],
    blogSlug: 'patient-transport-nellore'
  },
  {
    slug: 'outstation-ambulance-near-me',
    image: '/gallery/force-tempo-ambulance-side-view-nellore.jpeg',
    seoTitle: 'Outstation Ambulance Near Me | Long Distance from Nellore',
    metaDescription: 'Need an outstation ambulance near you? Venky Ambulance Services in Nellore coordinates long distance patient transport to cities across Andhra Pradesh. Call 6304935877.',
    keyword: 'Outstation Ambulance Near Me',
    badge: 'Long Distance Transport Enquiries',
    intro: 'Sometimes the right hospital is in another city. If you need an outstation ambulance near you, Venky Ambulance Services coordinates long distance patient transport from Nellore to cities across Andhra Pradesh. Call 6304935877 to discuss the route, the vehicle and the charges.',
    keywords: ['outstation ambulance service near me', 'ambulance transport near me', 'long distance ambulance near me', 'intercity ambulance near me', 'ambulance transport services near me'],
    checklist: [
      'The pickup address and the city you are going to.',
      'The receiving hospital name and admission details.',
      'The patient condition and travel needs.',
      'The preferred date and start time.',
      'The number of attendants travelling with the patient.'
    ],
    sections: [
      {
        heading: 'Long distance trips from Nellore',
        paragraphs: [
          'Families often travel from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Hyderabad and Chennai for treatment. A long trip needs a vehicle that is ready for the highway and a driver who plans rest stops.',
          'We also take reverse trips, such as Tirupati to Nellore or Vijayawada to Nellore. Share both the pickup city and the destination city on the call.'
        ]
      },
      {
        heading: 'Choose the vehicle for the road',
        bullets: [
          'Force Tempo: large cabin for long trips and more attendants.',
          'Eeco: a smaller and more budget friendly option for a stable patient.',
          'Omni: useful for a short outstation trip with one attendant.',
          'ICU or oxygen support: ask on the call for a critical patient.'
        ]
      },
      {
        heading: 'Plan the journey',
        paragraphs: [
          'Book in advance where possible. Share the discharge time and the route. Carry reports, medicine and a phone charger. Confirm the total charge before the trip starts, including any toll or waiting charge, so there is no surprise on the road.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Which cities do you cover for outstation trips?',
        answer: 'We take booking enquiries from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry and Hyderabad. Other routes can be discussed on the call.'
      },
      {
        question: 'How long does an outstation ambulance take?',
        answer: 'Travel time depends on the distance, traffic, route and rest stops. Our team shares an expected duration when confirming the booking.'
      },
      {
        question: 'Is the price fixed for an outstation trip?',
        answer: 'Charges depend on the vehicle type, the distance and any waiting time. Our team shares a clear quotation on the call before the trip.'
      },
      {
        question: 'Can I book an outstation ambulance at short notice?',
        answer: 'We accept urgent enquiries at any hour. Availability is checked at the time of your call. Advance notice helps us confirm a suitable vehicle for a long trip.'
      }
    ],
    blogSlug: 'ambulance-from-nellore-to-other-cities'
  },
  {
    slug: 'freezer-box-ambulance-near-me',
    image: '/gallery/ambulance-interior-rear-doors-open-nellore.jpeg',
    seoTitle: 'Freezer Box Ambulance Near Me | Mortuary Transport in Nellore',
    metaDescription: 'Looking for a freezer box ambulance near you in Nellore? Venky Ambulance Services provides 24/7 dead body transport and freezer box service enquiries. Call 6304935877.',
    keyword: 'Freezer Box Ambulance Near Me',
    badge: 'Respectful Transport, 24/7',
    intro: 'Losing a family member is a hard moment, and the arrangements should not add more stress. If you need a freezer box ambulance near you in Nellore, Venky Ambulance Services helps with dead body transport and freezer box service. Call 6304935877 at any hour and our team will guide you.',
    keywords: ['mortuary ambulance near me', 'freezer box ambulance near me', 'dead body transport near me', 'freezer box near me', 'freezer box ambulance service near me'],
    checklist: [
      'The pickup address and the hospital or mortuary name.',
      'The destination address or the last rites location.',
      'Whether transport is local or to another city.',
      'The time the vehicle is needed.',
      'A family member phone number for coordination.'
    ],
    sections: [
      {
        heading: 'Dignified dead body transport',
        paragraphs: [
          'A freezer box ambulance carries a cooling box that keeps the body at a low temperature during the journey. This helps when the family is far away, when last rites need time, or when the body must travel to another town.',
          'Our team handles the arrangement with care and respect. Call us at any hour. We guide you through the steps without pressure.'
        ]
      },
      {
        heading: 'Freezer box ambulance or freezer box at home',
        bullets: [
          'Freezer box ambulance: for transport from a hospital, home or mortuary to another place.',
          'Standalone freezer box: for cooling at home before last rites.',
          'Local trips within Nellore city and nearby towns.',
          'Outstation trips to other districts and states, subject to availability.'
        ]
      },
      {
        heading: 'Steps to arrange the vehicle',
        paragraphs: [
          'Call 6304935877 or message on WhatsApp. Share the pickup place and the destination. We confirm the vehicle and the charges. Keep the death certificate or hospital papers and the ID proof ready for the journey.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How quickly can a freezer box ambulance reach me?',
        answer: 'Nellore is our base, so we can usually confirm a vehicle quickly. Call 6304935877 with your location and the team tells you the earliest available vehicle.'
      },
      {
        question: 'Do you provide a standalone freezer box at home?',
        answer: 'Yes. We take enquiries for portable freezer box units at home or at a venue before last rites. Our team explains the delivery and setup arrangement.'
      },
      {
        question: 'Can a freezer box ambulance travel to another city?',
        answer: 'Yes. Outstation dead body transport can be arranged to other cities and districts, subject to availability and confirmation of the route.'
      },
      {
        question: 'What is the cost of a freezer box ambulance?',
        answer: 'The charge depends on the distance, the time and whether the vehicle must wait. Our team shares a clear price on the call before the trip begins.'
      }
    ],
    blogSlug: 'freezer-box-ambulance-nellore'
  },
  {
    slug: 'mini-ambulance-near-me',
    image: '/gallery/ambulance-rear-view-eeco-nellore.jpeg',
    seoTitle: 'Mini Ambulance Near Me | Omni and Eeco Ambulance in Nellore',
    metaDescription: 'Need a mini ambulance near you in Nellore? Venky Ambulance Services takes booking enquiries for compact Omni and Eeco ambulances for patient shifting. Call 6304935877.',
    keyword: 'Mini Ambulance Near Me',
    badge: 'Compact Omni and Eeco Vehicles',
    intro: 'Narrow streets and busy lanes can slow a large vehicle. A mini ambulance can reach your door and move through Nellore traffic with less trouble. If you need a mini ambulance near you, Venky Ambulance Services takes booking enquiries for compact Omni and Eeco ambulances. Call 6304935877.',
    keywords: ['mini ambulance service near me', 'mini ambulance near me', 'omni ambulance service near me', 'small ambulance near me'],
    checklist: [
      'The pickup address, with a landmark and lane name.',
      'Whether the patient can walk or needs a stretcher.',
      'The destination hospital or home address.',
      'The time you need the vehicle.',
      'The number of attendants travelling with the patient.'
    ],
    sections: [
      {
        heading: 'Small ambulances for city streets',
        paragraphs: [
          'A mini ambulance is a compact vehicle fitted with a stretcher and basic space for a patient and an attendant. Our Omni and Eeco ambulances are a good fit for short city trips, narrow lanes and quick patient shifting.',
          'They are easy to park near a hospital gate and can turn in tight roads where a large van may struggle. That saves time on short trips inside Nellore.'
        ]
      },
      {
        heading: 'When an Omni or Eeco is enough',
        bullets: [
          'A stable patient who needs a stretcher for a short city trip.',
          'A hospital discharge trip to a home nearby.',
          'A scan, dialysis or follow up visit within Nellore.',
          'A patient with one attendant travelling along.'
        ]
      },
      {
        heading: 'When to ask for a bigger vehicle',
        paragraphs: [
          'Ask for a Force Tempo or an ICU ambulance if the patient is critical, needs oxygen or a monitor, or if many family members must travel. For a long outstation trip, a bigger vehicle is usually more comfortable. Tell us the patient condition and we will guide you.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What is a mini ambulance?',
        answer: 'A mini ambulance is a small vehicle such as an Omni or Eeco, fitted with a stretcher for patient transport. It is useful for short trips in narrow city lanes.'
      },
      {
        question: 'Can a mini ambulance carry a stretcher patient?',
        answer: 'Yes. Our Omni and Eeco ambulance interiors have a stretcher arrangement. Tell us the patient condition so we can confirm the right vehicle.'
      },
      {
        question: 'Is a mini ambulance cheaper than a large ambulance?',
        answer: 'Charges depend on the vehicle type and the distance. A compact vehicle is usually more budget friendly for a short city trip. Call us for a clear price.'
      },
      {
        question: 'Can I use a mini ambulance for a long trip?',
        answer: 'It is possible for a stable patient with one attendant, but a Force Tempo is often more comfortable for long routes. Ask us on the call and we will suggest the best option.'
      }
    ],
    blogSlug: 'omni-eeco-force-tempo-ambulance-nellore'
  }
];
