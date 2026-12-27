export interface FAQ {
  question: string;
  answer: string;
}

export interface RouteSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface IntercityRouteData {
  fromCity: string;
  toCity: string;
  urlSlug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  h1: string;
  heroDescription: string;
  sections: RouteSection[];
  faqs: FAQ[];
  ctaHeading: string;
  ctaDescription: string;
}

export const intercityRoutesData: IntercityRouteData[] = [
  // 1. Nellore -> Tirupati
  {
    fromCity: 'Nellore',
    toCity: 'Tirupati',
    urlSlug: 'ambulance-from-nellore-to-tirupati',
    seoTitle: 'Ambulance from Nellore to Tirupati | Venky Ambulance',
    metaDescription:
      'Looking for an ambulance from Nellore to Tirupati? Contact Venky Ambulance Services for ambulance booking enquiries, vehicle options and route availability. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Tirupati',
    h1: 'Ambulance Service from Nellore to Tirupati',
    heroDescription:
      'Need ambulance transportation from Nellore to Tirupati? Contact Venky Ambulance Services to enquire about suitable ambulance options for your journey. Share your pickup location, destination and preferred travel date to check availability and booking arrangements.',
    sections: [
      {
        title: 'Ambulance Booking from Nellore to Tirupati',
        paragraphs: [
          'When arranging ambulance transportation from Nellore to Tirupati, it is important to share accurate pickup and destination details. Venky Ambulance Services accepts booking enquiries for this route. Customers can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services based on their requirements.',
          'Our team can help you understand the available options and confirm the booking details before proceeding.'
        ]
      },
      {
        title: 'Plan Your Nellore to Tirupati Ambulance Journey',
        paragraphs: [
          'Whether you are arranging transportation from a residence, hospital or another pickup location in Nellore, provide the complete address and the intended destination in Tirupati. Mention your preferred date, time and required service so that availability can be checked.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about an ambulance from Nellore to Tirupati?',
        answer: 'Yes. Contact Venky Ambulance Services with your pickup and destination details to enquire about this route.'
      },
      {
        question: 'Which ambulance types can I request?',
        answer: 'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services. Availability and suitability must be confirmed.'
      },
      {
        question: 'How do I book an ambulance from Nellore to Tirupati?',
        answer: 'Call 6304935877 or send your journey details through WhatsApp.'
      },
      {
        question: 'Can I request a specific travel date?',
        answer: 'Yes. Share your preferred date and time so the team can check availability.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Nellore to Tirupati?',
    ctaDescription:
      'Contact Venky Ambulance Services to enquire about ambulance options and booking arrangements for your journey.'
  },

  // 2. Tirupati -> Nellore
  {
    fromCity: 'Tirupati',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-tirupati-to-nellore',
    seoTitle: 'Ambulance from Tirupati to Nellore | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Tirupati to Nellore? Contact Venky Ambulance Services for booking enquiries and available vehicle options. Call 6304935877.',
    primaryKeyword: 'Ambulance from Tirupati to Nellore',
    h1: 'Ambulance Service from Tirupati to Nellore',
    heroDescription:
      'Looking for ambulance transportation from Tirupati to Nellore? Get in touch with Venky Ambulance Services to enquire about your return journey. Share your exact pickup address in Tirupati and destination in Nellore to check vehicle availability.',
    sections: [
      {
        title: 'Ambulance Booking from Tirupati to Nellore',
        paragraphs: [
          'If you need to arrange ambulance transportation from Tirupati to Nellore, start by confirming the pickup address and the destination address. Venky Ambulance Services accepts enquiries for this route and can provide information about its ambulance service categories.',
          'Customers can enquire about Omni, Eeco, Force Tempo and freezer box ambulance options according to their requirements and availability.'
        ]
      },
      {
        title: 'Arrange Your Journey to Nellore',
        paragraphs: [
          'Provide the location from which the vehicle needs to be arranged in Tirupati and the complete destination address in Nellore. Include the preferred booking date and time when contacting the team. Confirm the requested vehicle and applicable charges before finalising your booking.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I request an ambulance from Tirupati to Nellore?',
        answer: 'You can contact Venky Ambulance Services to enquire about transportation for this direction.'
      },
      {
        question: 'Where should I provide my pickup address?',
        answer: 'Share your complete pickup address in Tirupati through phone or WhatsApp.'
      },
      {
        question: 'Are freezer box ambulance enquiries accepted?',
        answer: 'You can enquire about freezer box ambulance services and confirm the arrangements directly.'
      },
      {
        question: 'How can I check availability?',
        answer: 'Call 6304935877 with your route and preferred booking date.'
      }
    ],
    ctaHeading: 'Looking for an Ambulance from Tirupati to Nellore?',
    ctaDescription:
      'Share your journey details with Venky Ambulance Services and enquire about available transportation options.'
  },

  // 3. Nellore -> Vijayawada
  {
    fromCity: 'Nellore',
    toCity: 'Vijayawada',
    urlSlug: 'ambulance-from-nellore-to-vijayawada',
    seoTitle: 'Ambulance from Nellore to Vijayawada | Venky Ambulance',
    metaDescription:
      'Enquire about ambulance transportation from Nellore to Vijayawada. Contact Venky Ambulance Services for vehicle options and booking confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Vijayawada',
    h1: 'Ambulance Service from Nellore to Vijayawada',
    heroDescription:
      'Planning ambulance transportation from Nellore to Vijayawada? Venky Ambulance Services provides booking enquiry assistance for this route. Contact our team with your pickup location, Vijayawada destination and preferred travel date.',
    sections: [
      {
        title: 'Nellore to Vijayawada Ambulance Booking',
        paragraphs: [
          'Arranging transportation between Nellore and Vijayawada requires clear pickup and destination information. Whether your journey begins at a residence, hospital or another location in Nellore, share the exact address so the requested arrangements can be checked.',
          'Enquiries are accepted for Omni, Eeco, Force Tempo and freezer box ambulance services, subject to vehicle availability and suitability.'
        ]
      },
      {
        title: 'Enquire About Intercity Ambulance Transportation',
        paragraphs: [
          'Before arranging your journey, provide the destination address in Vijayawada and explain which ambulance service you require. The team can check whether the requested vehicle and journey arrangements can be accommodated.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How can I enquire about Nellore to Vijayawada ambulance service?',
        answer: 'Contact 6304935877 and share your pickup and destination addresses.'
      },
      {
        question: 'Can I request an Omni ambulance?',
        answer: 'You can enquire about Omni ambulance service and confirm availability for your journey.'
      },
      {
        question: 'Can I arrange a booking in advance?',
        answer: 'Share your preferred date and time to check the booking arrangements.'
      },
      {
        question: 'How do I receive booking details?',
        answer: 'Contact the team by phone or WhatsApp to discuss availability and applicable charges.'
      }
    ],
    ctaHeading: 'Need Ambulance Transportation to Vijayawada?',
    ctaDescription: 'Contact Venky Ambulance Services for Nellore to Vijayawada booking enquiries.'
  },

  // 4. Vijayawada -> Nellore
  {
    fromCity: 'Vijayawada',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-vijayawada-to-nellore',
    seoTitle: 'Ambulance from Vijayawada to Nellore | Venky Ambulance',
    metaDescription:
      'Looking for an ambulance from Vijayawada to Nellore? Enquire with Venky Ambulance Services about vehicle options and booking arrangements. Call 6304935877.',
    primaryKeyword: 'Ambulance from Vijayawada to Nellore',
    h1: 'Ambulance Service from Vijayawada to Nellore',
    heroDescription:
      'Need to arrange ambulance transportation from Vijayawada to Nellore? Contact Venky Ambulance Services with your Vijayawada pickup address and Nellore destination details to enquire about vehicle availability.',
    sections: [
      {
        title: 'Vijayawada to Nellore Ambulance Booking',
        paragraphs: [
          'For a journey from Vijayawada to Nellore, accurate pickup and destination details help the team understand your transportation requirements. Provide the complete address in Vijayawada and the intended destination in Nellore.',
          'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services. The requested service will need to be checked for availability before booking confirmation.'
        ]
      },
      {
        title: 'Booking Information for Your Nellore Journey',
        paragraphs: [
          'When contacting the team, mention the required ambulance category, preferred date and time. If you have any additional requirements, explain them during the enquiry so that the arrangements can be discussed.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about Vijayawada to Nellore ambulance transportation?',
        answer: 'Yes. Contact Venky Ambulance Services and share your journey details.'
      },
      {
        question: 'Can I specify a hospital as my destination?',
        answer: 'Yes. Provide the complete hospital name and address in Nellore.'
      },
      {
        question: 'What vehicle options can I enquire about?',
        answer: 'Omni, Eeco, Force Tempo and freezer box ambulance services can be requested for availability confirmation.'
      },
      {
        question: 'How do I confirm charges?',
        answer: 'Contact the team with your complete route details and request a booking quotation.'
      }
    ],
    ctaHeading: 'Enquire About an Ambulance from Vijayawada to Nellore',
    ctaDescription:
      'Call or WhatsApp Venky Ambulance Services to discuss your transportation requirements.'
  },

  // 5. Nellore -> Guntur
  {
    fromCity: 'Nellore',
    toCity: 'Guntur',
    urlSlug: 'ambulance-from-nellore-to-guntur',
    seoTitle: 'Ambulance from Nellore to Guntur | Venky Ambulance',
    metaDescription:
      'Need ambulance transportation from Nellore to Guntur? Contact Venky Ambulance Services for booking enquiries and vehicle availability. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Guntur',
    h1: 'Ambulance Service from Nellore to Guntur',
    heroDescription:
      'Searching for ambulance transportation from Nellore to Guntur? Contact Venky Ambulance Services to enquire about vehicle options and journey arrangements. Share your exact pickup and destination details to check availability.',
    sections: [
      {
        title: 'Ambulance Transportation from Nellore to Guntur',
        paragraphs: [
          'Customers planning a journey from Nellore to Guntur can contact Venky Ambulance Services to discuss their transportation requirements. Provide the pickup address in Nellore and the complete destination address in Guntur.',
          'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance service categories, depending on the requirements of your journey.'
        ]
      },
      {
        title: 'Share Your Guntur Destination Details',
        paragraphs: [
          'If your destination is a hospital, residence or another location in Guntur, include its full address in your enquiry. Providing the preferred booking date, time and required service helps the team check the arrangements.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How can I request an ambulance from Nellore to Guntur?',
        answer: 'Call 6304935877 or WhatsApp your pickup and destination details.'
      },
      {
        question: 'Can I request an ambulance for hospital transportation?',
        answer: 'You can enquire about transportation to a hospital in Guntur by sharing its complete address.'
      },
      {
        question: 'Can I choose the ambulance category?',
        answer: 'Yes. Mention your preferred service and confirm its availability with the team.'
      },
      {
        question: 'Is booking assistance available at night?',
        answer: 'Booking and contact assistance is available 24/7. Vehicle availability must be confirmed separately.'
      }
    ],
    ctaHeading: 'Book an Ambulance Enquiry from Nellore to Guntur',
    ctaDescription:
      'Contact Venky Ambulance Services to discuss your route and requested ambulance service.'
  },

  // 6. Guntur -> Nellore
  {
    fromCity: 'Guntur',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-guntur-to-nellore',
    seoTitle: 'Ambulance from Guntur to Nellore | Venky Ambulance',
    metaDescription:
      'Enquire about ambulance transportation from Guntur to Nellore with Venky Ambulance Services. Call 6304935877 for booking and availability information.',
    primaryKeyword: 'Ambulance from Guntur to Nellore',
    h1: 'Ambulance Service from Guntur to Nellore',
    heroDescription:
      'Looking for an ambulance from Guntur to Nellore? Venky Ambulance Services accepts enquiries for intercity transportation. Share your Guntur pickup location and Nellore destination to discuss the available booking options.',
    sections: [
      {
        title: 'Guntur to Nellore Ambulance Transportation',
        paragraphs: [
          'When arranging a journey from Guntur to Nellore, the first step is to provide accurate pickup and destination details. Tell the team where the vehicle needs to arrive in Guntur and where you need to travel in Nellore.',
          'Enquire about Omni, Eeco, Force Tempo and freezer box ambulance service categories based on your requirements.'
        ]
      },
      {
        title: 'Plan Your Pickup and Destination',
        paragraphs: [
          'Provide the full address of your pickup point in Guntur. Also share whether your intended destination is a residence, hospital or another location in Nellore. Confirm the requested service and applicable charges before proceeding.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I request ambulance transportation from Guntur to Nellore?',
        answer: 'Contact Venky Ambulance Services to check arrangements for this route.'
      },
      {
        question: 'Can I share my pickup location through WhatsApp?',
        answer: 'Yes. Send your complete address and journey details to 916304935877.'
      },
      {
        question: 'Can I enquire about Force Tempo ambulance service?',
        answer: 'Yes. Mention Force Tempo in your enquiry and confirm availability.'
      },
      {
        question: 'How do I finalise a booking?',
        answer: 'Confirm the vehicle, date, route and charges directly with the team.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Guntur to Nellore?',
    ctaDescription: 'Send your booking enquiry to Venky Ambulance Services today.'
  },

  // 7. Nellore -> Visakhapatnam
  {
    fromCity: 'Nellore',
    toCity: 'Visakhapatnam',
    urlSlug: 'ambulance-from-nellore-to-visakhapatnam',
    seoTitle: 'Ambulance from Nellore to Visakhapatnam | Venky Ambulance',
    metaDescription:
      'Looking for ambulance transportation from Nellore to Visakhapatnam? Contact Venky Ambulance Services to enquire about vehicle options. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Visakhapatnam',
    h1: 'Ambulance Service from Nellore to Visakhapatnam',
    heroDescription:
      'Need ambulance transportation from Nellore to Visakhapatnam? Contact Venky Ambulance Services to discuss your intercity journey. Share your pickup location, destination address and requested ambulance type to check availability.',
    sections: [
      {
        title: 'Nellore to Visakhapatnam Ambulance Booking',
        paragraphs: [
          'For customers arranging transportation from Nellore to Visakhapatnam, clear journey information is important. Provide your exact pickup location in Nellore and the intended destination in Visakhapatnam.',
          'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services. Each request is subject to availability and confirmation.'
        ]
      },
      {
        title: 'Enquire About Your Destination in Visakhapatnam',
        paragraphs: [
          'If you are travelling to a particular hospital, residence or other destination in Visakhapatnam, include its full address. Share your preferred date and time so the team can discuss the requested arrangements.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about an ambulance from Nellore to Visakhapatnam?',
        answer: 'Yes. Contact Venky Ambulance Services with your journey details.'
      },
      {
        question: 'Can I provide a hospital destination?',
        answer: 'Yes. Share the hospital name and complete address in Visakhapatnam.'
      },
      {
        question: 'Which ambulance types can I enquire about?',
        answer: 'Omni, Eeco, Force Tempo and freezer box ambulance service categories.'
      },
      {
        question: 'How do I confirm vehicle availability?',
        answer: 'Call 6304935877 with the requested date, pickup and destination details.'
      }
    ],
    ctaHeading: 'Enquire About Nellore to Visakhapatnam Ambulance Service',
    ctaDescription: 'Contact Venky Ambulance Services to discuss your transportation requirements.'
  },

  // 8. Visakhapatnam -> Nellore
  {
    fromCity: 'Visakhapatnam',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-visakhapatnam-to-nellore',
    seoTitle: 'Ambulance from Visakhapatnam to Nellore | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Visakhapatnam to Nellore? Contact Venky Ambulance Services for booking enquiries and route availability confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Visakhapatnam to Nellore',
    h1: 'Ambulance Service from Visakhapatnam to Nellore',
    heroDescription:
      'Planning ambulance transportation from Visakhapatnam to Nellore? Contact Venky Ambulance Services to enquire about the requested journey. Share your exact pickup address in Visakhapatnam and destination address in Nellore.',
    sections: [
      {
        title: 'Visakhapatnam to Nellore Ambulance Booking',
        paragraphs: [
          'Customers who need to arrange transportation from Visakhapatnam to Nellore can contact the team with their complete journey information.',
          'Mention your pickup location, Nellore destination, preferred booking date and requested ambulance service. Enquiries can be made for Omni, Eeco, Force Tempo and freezer box ambulance service categories.'
        ]
      },
      {
        title: 'Arrange Your Transportation Enquiry',
        paragraphs: [
          'For better booking coordination, provide the complete pickup address in Visakhapatnam. If your destination is a hospital or residence in Nellore, include its full address. Confirm availability and applicable charges before finalising the booking.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How can I enquire about Visakhapatnam to Nellore ambulance service?',
        answer: 'Contact Venky Ambulance Services at 6304935877.'
      },
      {
        question: 'Can I request a specific pickup address in Visakhapatnam?',
        answer: 'Yes. Provide your full pickup address when submitting your enquiry.'
      },
      {
        question: 'Can I enquire about freezer box ambulance service?',
        answer: 'Yes. Contact the team to discuss the requested service and arrangements.'
      },
      {
        question: 'Are charges fixed for this route?',
        answer: 'Charges should be confirmed directly based on your pickup, destination, requested vehicle and booking details.'
      }
    ],
    ctaHeading: 'Arrange an Ambulance Enquiry from Visakhapatnam to Nellore',
    ctaDescription: 'Call or WhatsApp Venky Ambulance Services with your journey details.'
  },

  // 9. Nellore -> Kurnool
  {
    fromCity: 'Nellore',
    toCity: 'Kurnool',
    urlSlug: 'ambulance-from-nellore-to-kurnool',
    seoTitle: 'Ambulance from Nellore to Kurnool | Venky Ambulance',
    metaDescription:
      'Enquire about ambulance transportation from Nellore to Kurnool. Contact Venky Ambulance Services for vehicle options and booking confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Kurnool',
    h1: 'Ambulance Service from Nellore to Kurnool',
    heroDescription:
      'Looking for ambulance transportation from Nellore to Kurnool? Venky Ambulance Services accepts booking enquiries for this route. Share your pickup location and Kurnool destination to check available service options.',
    sections: [
      {
        title: 'Nellore to Kurnool Ambulance Service',
        paragraphs: [
          'When planning ambulance transportation from Nellore to Kurnool, provide the full pickup and destination addresses. This helps the team understand the requested journey and check whether the required vehicle can be arranged.',
          'Enquire about Omni, Eeco, Force Tempo and freezer box ambulance services according to your requirements.'
        ]
      },
      {
        title: 'Request a Route-Specific Booking Enquiry',
        paragraphs: [
          'Mention the date and preferred time of your journey. If you are travelling to a hospital or another specific location in Kurnool, provide its full address. Confirm vehicle availability and charges before proceeding.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about Nellore to Kurnool ambulance service?',
        answer: 'Yes. Call or WhatsApp Venky Ambulance Services with your journey details.'
      },
      {
        question: 'Can I request an Eeco ambulance?',
        answer: 'You can enquire about Eeco ambulance service and check availability.'
      },
      {
        question: 'Can I provide a specific destination in Kurnool?',
        answer: 'Yes. Share the complete destination address.'
      },
      {
        question: 'How do I confirm my booking?',
        answer: 'Contact the team and confirm the vehicle, date, route and applicable charges.'
      }
    ],
    ctaHeading: 'Need Ambulance Transportation from Nellore to Kurnool?',
    ctaDescription: 'Contact Venky Ambulance Services to enquire about your journey.'
  },

  // 10. Kurnool -> Nellore
  {
    fromCity: 'Kurnool',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-kurnool-to-nellore',
    seoTitle: 'Ambulance from Kurnool to Nellore | Venky Ambulance',
    metaDescription:
      'Looking for an ambulance from Kurnool to Nellore? Enquire with Venky Ambulance Services about vehicle options and booking arrangements. Call 6304935877.',
    primaryKeyword: 'Ambulance from Kurnool to Nellore',
    h1: 'Ambulance Service from Kurnool to Nellore',
    heroDescription:
      'Need to arrange an ambulance from Kurnool to Nellore? Contact Venky Ambulance Services and provide your Kurnool pickup address and Nellore destination to enquire about transportation arrangements.',
    sections: [
      {
        title: 'Kurnool to Nellore Ambulance Booking',
        paragraphs: [
          'For a journey from Kurnool to Nellore, provide the exact pickup address in Kurnool and destination address in Nellore. The team can discuss the requested ambulance service categories and check whether the journey can be accommodated.',
          'Customers can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services.'
        ]
      },
      {
        title: 'Share Your Travel Requirements',
        paragraphs: [
          'Mention whether you require a particular ambulance category and provide your preferred travel date and time. Any additional requirements should be explained during the booking enquiry.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I request ambulance transportation from Kurnool to Nellore?',
        answer: 'Contact Venky Ambulance Services to enquire about this route.'
      },
      {
        question: 'How do I share my location?',
        answer: 'Send your pickup and destination addresses through WhatsApp.'
      },
      {
        question: 'Can I request Omni ambulance service?',
        answer: 'Yes. You can enquire about Omni ambulance service and confirm availability.'
      },
      {
        question: 'When should I confirm the charges?',
        answer: 'Confirm applicable charges with the team before finalising the booking.'
      }
    ],
    ctaHeading: 'Enquire About Kurnool to Nellore Ambulance Service',
    ctaDescription: 'Share your journey information and contact Venky Ambulance Services.'
  },

  // 11. Nellore -> Kadapa
  {
    fromCity: 'Nellore',
    toCity: 'Kadapa',
    urlSlug: 'ambulance-from-nellore-to-kadapa',
    seoTitle: 'Ambulance from Nellore to Kadapa | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Nellore to Kadapa? Contact Venky Ambulance Services for transportation enquiries, vehicle options and booking confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Kadapa',
    h1: 'Ambulance Service from Nellore to Kadapa',
    heroDescription:
      'Looking for an ambulance from Nellore to Kadapa? Contact Venky Ambulance Services to enquire about intercity transportation. Share your pickup and destination details to check the requested vehicle and booking arrangements.',
    sections: [
      {
        title: 'Ambulance Booking from Nellore to Kadapa',
        paragraphs: [
          'Customers planning transportation from Nellore to Kadapa can enquire about the ambulance service categories offered by Venky Ambulance Services.',
          'Provide your full pickup address in Nellore and destination address in Kadapa. Mention whether you prefer Omni, Eeco, Force Tempo or freezer box ambulance service.'
        ]
      },
      {
        title: 'Plan Your Kadapa Journey',
        paragraphs: [
          'Share your preferred booking date, time and destination details. If the destination is a hospital, provide its full name and address. The team can discuss vehicle availability and charges based on the request.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I book an ambulance enquiry from Nellore to Kadapa?',
        answer: 'Yes. Contact Venky Ambulance Services with your journey details.'
      },
      {
        question: 'Can I enquire about Force Tempo ambulance service?',
        answer: 'Yes. Mention your preferred service and check availability.'
      },
      {
        question: 'What details are required for booking?',
        answer: 'Pickup address, destination address, preferred date, time and requested service.'
      },
      {
        question: 'How can I contact the team?',
        answer: 'Call 6304935877 or use WhatsApp.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Nellore to Kadapa?',
    ctaDescription: 'Contact Venky Ambulance Services for booking assistance.'
  },

  // 12. Kadapa -> Nellore
  {
    fromCity: 'Kadapa',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-kadapa-to-nellore',
    seoTitle: 'Ambulance from Kadapa to Nellore | Venky Ambulance',
    metaDescription:
      'Enquire about ambulance transportation from Kadapa to Nellore with Venky Ambulance Services. Call 6304935877 for booking information.',
    primaryKeyword: 'Ambulance from Kadapa to Nellore',
    h1: 'Ambulance Service from Kadapa to Nellore',
    heroDescription:
      'Need ambulance transportation from Kadapa to Nellore? Contact Venky Ambulance Services with your pickup location in Kadapa and destination details in Nellore to enquire about available options.',
    sections: [
      {
        title: 'Kadapa to Nellore Ambulance Transportation',
        paragraphs: [
          'For customers arranging transportation from Kadapa to Nellore, sharing accurate location information is an important first step.',
          'Tell the team your exact pickup address in Kadapa, destination address in Nellore and requested ambulance category. Enquiries can be made for Omni, Eeco, Force Tempo and freezer box ambulance services.'
        ]
      },
      {
        title: 'Enquire About Your Journey',
        paragraphs: [
          'Mention your preferred date and time and any additional booking requirements. The requested vehicle and route must be confirmed before the journey is finalised.'
        ]
      }
    ],
    faqs: [
      {
        question: 'How can I enquire about Kadapa to Nellore ambulance service?',
        answer: 'Call 6304935877 or send your booking details through WhatsApp.'
      },
      {
        question: 'Can I request transportation to a hospital in Nellore?',
        answer: 'Yes. Provide the hospital name and full destination address.'
      },
      {
        question: 'What ambulance categories can I enquire about?',
        answer: 'Omni, Eeco, Force Tempo and freezer box ambulance service categories.'
      },
      {
        question: 'Is vehicle availability guaranteed?',
        answer: 'No. Availability must be confirmed for the requested date and journey.'
      }
    ],
    ctaHeading: 'Arrange Your Kadapa to Nellore Booking Enquiry',
    ctaDescription: 'Contact Venky Ambulance Services to discuss your transportation needs.'
  },

  // 13. Nellore -> Ongole
  {
    fromCity: 'Nellore',
    toCity: 'Ongole',
    urlSlug: 'ambulance-from-nellore-to-ongole',
    seoTitle: 'Ambulance from Nellore to Ongole | Venky Ambulance',
    metaDescription:
      'Looking for an ambulance from Nellore to Ongole? Contact Venky Ambulance Services for booking enquiries and vehicle availability. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Ongole',
    h1: 'Ambulance Service from Nellore to Ongole',
    heroDescription:
      'Need ambulance transportation from Nellore to Ongole? Contact Venky Ambulance Services to discuss your journey requirements. Provide the exact pickup and destination details to enquire about available ambulance options.',
    sections: [
      {
        title: 'Nellore to Ongole Ambulance Booking',
        paragraphs: [
          'Customers requiring transportation from Nellore to Ongole can contact the team with their pickup address and intended destination.',
          'Whether your destination is a hospital, residence or another location in Ongole, provide the complete address. You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance service categories.'
        ]
      },
      {
        title: 'Confirm Your Ongole Booking Requirements',
        paragraphs: [
          'Share the preferred booking date and time along with your requested ambulance category. The team can check availability and communicate applicable charges before confirming the arrangement.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about an ambulance from Nellore to Ongole?',
        answer: 'Yes. Contact Venky Ambulance Services with your journey information.'
      },
      {
        question: 'Can I request a particular pickup time?',
        answer: 'Share your preferred time and confirm whether the arrangement is possible.'
      },
      {
        question: 'Can I enquire about freezer box ambulance transportation?',
        answer: 'Yes. Contact the team to discuss the service and its availability.'
      },
      {
        question: 'How can I request a quotation?',
        answer: 'Share your complete pickup and destination details and requested service.'
      }
    ],
    ctaHeading: 'Ambulance Booking Enquiries from Nellore to Ongole',
    ctaDescription: 'Call or WhatsApp Venky Ambulance Services for your route enquiry.'
  },

  // 14. Ongole -> Nellore
  {
    fromCity: 'Ongole',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-ongole-to-nellore',
    seoTitle: 'Ambulance from Ongole to Nellore | Venky Ambulance',
    metaDescription:
      'Need ambulance transportation from Ongole to Nellore? Contact Venky Ambulance Services for vehicle enquiries and booking confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Ongole to Nellore',
    h1: 'Ambulance Service from Ongole to Nellore',
    heroDescription:
      'Searching for an ambulance from Ongole to Nellore? Venky Ambulance Services accepts enquiries for intercity ambulance transportation. Share your pickup address in Ongole and destination in Nellore to discuss booking arrangements.',
    sections: [
      {
        title: 'Ongole to Nellore Ambulance Booking',
        paragraphs: [
          'For transportation from Ongole to Nellore, customers should provide the exact pickup location and intended destination. This information helps the team understand the requested journey.',
          'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance service categories, subject to confirmation.'
        ]
      },
      {
        title: 'Share Your Nellore Destination',
        paragraphs: [
          'If you need transportation to a hospital, residence or another location in Nellore, provide the complete destination address. Mention your preferred booking date and time and confirm the requested vehicle and charges.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about Ongole to Nellore ambulance transportation?',
        answer: 'Yes. Contact Venky Ambulance Services to discuss your journey.'
      },
      {
        question: 'Can I specify a hospital pickup in Ongole?',
        answer: 'Yes. Share the hospital name and complete pickup address.'
      },
      {
        question: 'Can I request an Omni ambulance?',
        answer: 'You can enquire about Omni ambulance service and confirm availability.'
      },
      {
        question: 'How can I book through WhatsApp?',
        answer: 'Send your journey details to 916304935877.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Ongole to Nellore?',
    ctaDescription: 'Contact Venky Ambulance Services to check your booking arrangements.'
  },

  // 15. Nellore -> Chittoor
  {
    fromCity: 'Nellore',
    toCity: 'Chittoor',
    urlSlug: 'ambulance-from-nellore-to-chittoor',
    seoTitle: 'Ambulance from Nellore to Chittoor | Venky Ambulance',
    metaDescription:
      'Enquire about ambulance transportation from Nellore to Chittoor with Venky Ambulance Services. Contact 6304935877 for booking assistance.',
    primaryKeyword: 'Ambulance from Nellore to Chittoor',
    h1: 'Ambulance Service from Nellore to Chittoor',
    heroDescription:
      'Looking for ambulance transportation from Nellore to Chittoor? Contact Venky Ambulance Services to enquire about vehicle options and booking arrangements. Share your pickup and destination addresses to check availability.',
    sections: [
      {
        title: 'Nellore to Chittoor Ambulance Transportation',
        paragraphs: [
          'When arranging transportation from Nellore to Chittoor, provide the exact location where pickup is required and the full destination address.',
          'Venky Ambulance Services accepts enquiries for Omni, Eeco, Force Tempo and freezer box ambulance services. Customers can specify their preferred service and discuss availability.'
        ]
      },
      {
        title: 'Plan Your Chittoor Destination',
        paragraphs: [
          'Provide your intended destination in Chittoor, whether it is a hospital, residence or another location. Include the requested travel date and time so the team can discuss the booking requirements.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about Nellore to Chittoor ambulance service?',
        answer: 'Yes. Call or WhatsApp Venky Ambulance Services.'
      },
      {
        question: 'Can I provide a specific destination address?',
        answer: 'Yes. Share your full destination address in Chittoor.'
      },
      {
        question: 'Can I request Eeco ambulance service?',
        answer: 'You can enquire about Eeco ambulance service and confirm availability.'
      },
      {
        question: 'How do I confirm my booking?',
        answer: 'Confirm the vehicle, journey date and charges with the team.'
      }
    ],
    ctaHeading: 'Enquire About Nellore to Chittoor Ambulance Service',
    ctaDescription: 'Contact Venky Ambulance Services for your intercity transportation enquiry.'
  },

  // 16. Chittoor -> Nellore
  {
    fromCity: 'Chittoor',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-chittoor-to-nellore',
    seoTitle: 'Ambulance from Chittoor to Nellore | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Chittoor to Nellore? Contact Venky Ambulance Services for booking enquiries and vehicle availability confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Chittoor to Nellore',
    h1: 'Ambulance Service from Chittoor to Nellore',
    heroDescription:
      'Need to arrange ambulance transportation from Chittoor to Nellore? Contact Venky Ambulance Services with your pickup and destination details to enquire about suitable vehicle options.',
    sections: [
      {
        title: 'Chittoor to Nellore Ambulance Booking',
        paragraphs: [
          'For a journey from Chittoor to Nellore, provide the full pickup address in Chittoor and the destination address in Nellore.',
          'You can contact the team to enquire about Omni, Eeco, Force Tempo and freezer box ambulance service categories. The requested vehicle and route will need to be confirmed before booking.'
        ]
      },
      {
        title: 'Provide Complete Booking Details',
        paragraphs: [
          'Mention the intended destination, preferred date and time and any additional requirements. If you are travelling to a hospital in Nellore, provide its full address to help clarify the journey details.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I request an ambulance from Chittoor to Nellore?',
        answer: 'Contact Venky Ambulance Services to enquire about this route.'
      },
      {
        question: 'Can I request a hospital destination in Nellore?',
        answer: 'Yes. Provide the hospital name and complete address.'
      },
      {
        question: 'How can I enquire about freezer box ambulance service?',
        answer: 'Call 6304935877 and explain your requirements.'
      },
      {
        question: 'Are bookings accepted for a specific date?',
        answer: 'Share your preferred date and time to check availability.'
      }
    ],
    ctaHeading: 'Ambulance Booking Enquiry from Chittoor to Nellore',
    ctaDescription: 'Contact Venky Ambulance Services to discuss your journey.'
  },

  // 17. Nellore -> Rajahmundry
  {
    fromCity: 'Nellore',
    toCity: 'Rajahmundry',
    urlSlug: 'ambulance-from-nellore-to-rajahmundry',
    seoTitle: 'Ambulance from Nellore to Rajahmundry | Venky Ambulance',
    metaDescription:
      'Looking for an ambulance from Nellore to Rajahmundry? Contact Venky Ambulance Services to enquire about transportation and vehicle availability. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Rajahmundry',
    h1: 'Ambulance Service from Nellore to Rajahmundry',
    heroDescription:
      'Planning ambulance transportation from Nellore to Rajahmundry? Contact Venky Ambulance Services to enquire about the requested journey. Share your pickup address, Rajahmundry destination and preferred booking date.',
    sections: [
      {
        title: 'Nellore to Rajahmundry Ambulance Service',
        paragraphs: [
          'Customers arranging transportation from Nellore to Rajahmundry can contact the team with complete journey information.',
          'Provide your pickup address in Nellore and the destination address in Rajahmundry. Mention whether you would like to enquire about Omni, Eeco, Force Tempo or freezer box ambulance service.'
        ]
      },
      {
        title: 'Request Your Rajahmundry Journey Details',
        paragraphs: [
          'If the destination is a hospital, residence or another specific location in Rajahmundry, provide the complete address. This helps clarify the route and the requested booking arrangements.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about ambulance transportation from Nellore to Rajahmundry?',
        answer: 'Yes. Contact Venky Ambulance Services with your route details.'
      },
      {
        question: 'Can I request Force Tempo ambulance service?',
        answer: 'You can enquire about Force Tempo service and confirm availability.'
      },
      {
        question: 'Can I book for a particular date?',
        answer: 'Share your preferred date and time with the team.'
      },
      {
        question: 'How do I check the applicable charges?',
        answer: 'Provide the complete journey details and request a quotation before confirming.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Nellore to Rajahmundry?',
    ctaDescription:
      'Call or WhatsApp Venky Ambulance Services to discuss your booking requirements.'
  },

  // 18. Rajahmundry -> Nellore
  {
    fromCity: 'Rajahmundry',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-rajahmundry-to-nellore',
    seoTitle: 'Ambulance from Rajahmundry to Nellore | Venky Ambulance',
    metaDescription:
      'Need ambulance transportation from Rajahmundry to Nellore? Enquire with Venky Ambulance Services about vehicle options and booking arrangements. Call 6304935877.',
    primaryKeyword: 'Ambulance from Rajahmundry to Nellore',
    h1: 'Ambulance Service from Rajahmundry to Nellore',
    heroDescription:
      'Looking for an ambulance from Rajahmundry to Nellore? Contact Venky Ambulance Services to discuss your intercity transportation enquiry. Provide your exact pickup location in Rajahmundry and destination address in Nellore.',
    sections: [
      {
        title: 'Rajahmundry to Nellore Ambulance Booking',
        paragraphs: [
          'For customers planning a journey from Rajahmundry to Nellore, the booking enquiry should include complete pickup and destination information.',
          'Mention the requested ambulance category and preferred date and time. You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services, depending on availability and suitability.'
        ]
      },
      {
        title: 'Enquire About Transportation to Nellore',
        paragraphs: [
          'Provide the exact pickup location in Rajahmundry and destination in Nellore. If the destination is a hospital, include its full address. Confirm the requested service, vehicle availability and charges before proceeding.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about Rajahmundry to Nellore ambulance service?',
        answer: 'Yes. Contact Venky Ambulance Services with your booking requirements.'
      },
      {
        question: 'Can I request transportation to a hospital in Nellore?',
        answer: 'Yes. Provide the hospital name and complete address.'
      },
      {
        question: 'Can I request freezer box ambulance service?',
        answer: 'You can enquire about freezer box ambulance transportation and confirm the arrangements.'
      },
      {
        question: 'How do I check vehicle availability?',
        answer: 'Contact 6304935877 with the requested date and route information.'
      }
    ],
    ctaHeading: 'Arrange an Ambulance Enquiry from Rajahmundry to Nellore',
    ctaDescription: 'Contact Venky Ambulance Services for booking information.'
  },

  // 19. Nellore -> Hyderabad
  {
    fromCity: 'Nellore',
    toCity: 'Hyderabad',
    urlSlug: 'ambulance-from-nellore-to-hyderabad',
    seoTitle: 'Ambulance from Nellore to Hyderabad | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Nellore to Hyderabad? Contact Venky Ambulance Services for intercity booking enquiries, vehicle options and route confirmation. Call 6304935877.',
    primaryKeyword: 'Ambulance from Nellore to Hyderabad',
    h1: 'Ambulance Service from Nellore to Hyderabad',
    heroDescription:
      'Looking for ambulance transportation from Nellore to Hyderabad? Contact Venky Ambulance Services to enquire about intercity ambulance booking arrangements. Share your exact pickup location in Nellore and destination address in Hyderabad to check vehicle availability.',
    sections: [
      {
        title: 'Ambulance Booking from Nellore to Hyderabad',
        paragraphs: [
          'If you are planning ambulance transportation from Nellore to Hyderabad, provide your complete pickup and destination addresses when contacting the team.',
          'Venky Ambulance Services accepts enquiries about its Omni, Eeco, Force Tempo and freezer box ambulance service categories. Customers can discuss the requested vehicle and journey requirements before confirming the booking.'
        ]
      },
      {
        title: 'Plan Your Journey to Hyderabad',
        paragraphs: [
          'Hyderabad may be your destination for a hospital visit, residence or another location. Share the exact destination address so the requested transportation arrangements can be discussed.',
          'The requested route and vehicle must be confirmed before the journey is finalised.'
        ],
        bullets: [
          'Pickup address in Nellore.',
          'Destination address in Hyderabad.',
          'Requested ambulance service.',
          'Preferred date and time.',
          'Additional requirements.'
        ]
      },
      {
        title: 'Intercity Ambulance Booking Enquiry',
        paragraphs: [
          'For transportation enquiries between Nellore and Hyderabad, customers can use the direct phone or WhatsApp booking options. Share the journey details and ask the team to confirm vehicle availability and applicable charges.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I enquire about an ambulance from Nellore to Hyderabad?',
        answer: 'Yes. Contact Venky Ambulance Services to enquire about this intercity route.'
      },
      {
        question: 'Can I request a hospital destination in Hyderabad?',
        answer: 'Yes. Provide the complete hospital name and destination address.'
      },
      {
        question: 'Which ambulance categories can I request?',
        answer: 'You can enquire about Omni, Eeco, Force Tempo and freezer box ambulance services. Availability must be confirmed.'
      },
      {
        question: 'Can I enquire about freezer box ambulance transportation?',
        answer: 'Yes. Contact the team and explain your specific requirements.'
      },
      {
        question: 'How can I confirm the booking charges?',
        answer: 'Share the complete pickup and destination details and request the applicable quotation.'
      },
      {
        question: 'Is booking assistance available 24/7?',
        answer: 'Yes. Contact and booking assistance is available 24/7. Vehicle availability is subject to confirmation.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Nellore to Hyderabad?',
    ctaDescription:
      'Contact Venky Ambulance Services to enquire about intercity ambulance transportation, available vehicle options and booking arrangements.'
  },

  // 20. Hyderabad -> Nellore
  {
    fromCity: 'Hyderabad',
    toCity: 'Nellore',
    urlSlug: 'ambulance-from-hyderabad-to-nellore',
    seoTitle: 'Ambulance from Hyderabad to Nellore | Venky Ambulance',
    metaDescription:
      'Need an ambulance from Hyderabad to Nellore? Venky Ambulance Services takes intercity booking enquiries for patient shifting, discharge trips and freezer box transport. Call 6304935877.',
    primaryKeyword: 'Ambulance from Hyderabad to Nellore',
    h1: 'Ambulance Service from Hyderabad to Nellore',
    heroDescription:
      'Need to move a patient from Hyderabad to Nellore? Venky Ambulance Services takes intercity ambulance booking enquiries for this route. Share your pickup location in Hyderabad, the drop address in Nellore and the time of travel so our team can check vehicle availability.',
    sections: [
      {
        title: 'Ambulance Booking from Hyderabad to Nellore',
        paragraphs: [
          'Hyderabad has many large hospitals, so families from Nellore often go there for treatment and then need a safe ride home. An ambulance from Hyderabad to Nellore is a long highway trip of more than 500 km, so the vehicle and the timing matter.',
          'Venky Ambulance Services accepts booking enquiries for this route. You can ask about Omni, Eeco, Force Tempo, oxygen support, ICU ambulance and freezer box options. Vehicle availability and charges are confirmed before the trip.'
        ]
      },
      {
        title: 'Plan Your Hyderabad to Nellore Ambulance Trip',
        paragraphs: [
          'Share the hospital name, block and ward where the patient is admitted. Also share the discharge time, the drop address in Nellore and the patient condition. Our team uses these details to suggest a suitable vehicle and an expected arrival time.',
          'A long trip needs a little planning. Keep the discharge summary, reports, medicines and ID papers in one folder. Ask the hospital for the discharge time in advance so the vehicle can be scheduled.'
        ],
        bullets: [
          'Pickup hospital or address in Hyderabad.',
          'Drop address in Nellore or a nearby town.',
          'Patient condition and whether a stretcher is needed.',
          'Preferred date, discharge time and number of attendants.',
          'Any oxygen, ventilator or freezer box requirement.'
        ]
      },
      {
        title: 'Choose the Right Vehicle for the Highway',
        paragraphs: [
          'A Force Tempo ambulance is usually preferred for this long route because it has more room for the patient and family attendants. An Eeco is a more economical choice for a stable patient. If the patient is critical and needs oxygen or a monitor, ask for an ICU or ventilator ambulance. For a body transport, ask for a freezer box ambulance.',
          'Whatever the need, ask what is inside the vehicle and confirm the full charge on the call before the trip starts.'
        ]
      },
      {
        title: 'Booking Help on Phone and WhatsApp',
        paragraphs: [
          'You can call 6304935877 or message us on WhatsApp with the journey details. Our phone line works 24 hours a day. Advance booking helps us confirm a suitable vehicle for the long trip from Hyderabad to Nellore.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I book an ambulance from Hyderabad to Nellore?',
        answer: 'Yes. Venky Ambulance Services takes intercity booking enquiries for this route. Call 6304935877 with your pickup and drop details to check vehicle availability.'
      },
      {
        question: 'How long does an ambulance from Hyderabad to Nellore take?',
        answer: 'Travel time depends on the pickup point in Hyderabad, traffic, the route and rest stops. Our team shares an expected duration when confirming the booking.'
      },
      {
        question: 'Which ambulance is best for Hyderabad to Nellore?',
        answer: 'A Force Tempo ambulance is often chosen for this long route because it has more space for attendants. An Eeco is a budget friendly option for a stable patient. ICU, oxygen and freezer box options can also be discussed.'
      },
      {
        question: 'Can a family member travel with the patient?',
        answer: 'Yes. Attendants can usually travel along. Tell us how many people will come so we can suggest a vehicle with enough space.'
      },
      {
        question: 'How are the charges for this route decided?',
        answer: 'Charges depend on the vehicle type, the distance and any waiting time. Our team shares a clear quotation on the call before the trip starts.'
      },
      {
        question: 'Can freezer box transport be arranged from Hyderabad to Nellore?',
        answer: 'Yes. Freezer box ambulance transport for this route can be enquired about, subject to availability confirmation.'
      }
    ],
    ctaHeading: 'Need an Ambulance from Hyderabad to Nellore?',
    ctaDescription:
      'Contact Venky Ambulance Services at 6304935877 for 24/7 booking assistance on the Hyderabad to Nellore route.'
  }
];
