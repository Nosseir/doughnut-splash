export const base = 'https://theminidoughnutcompany.com'
export const name = 'The Mini Doughnut Company'
export const email = 'info@theminidoughnutcompany.com'
export const instagram = 'https://instagram.com/theminidoughnutco'
export const area = 'Based in Chino, California, we serve the Inland Empire (San Bernardino and Riverside counties), Orange County and Los Angeles.'
export const story = [
  'We’re a family-owned mini doughnut company based in Chino, California. We bring our doughnut machine to weddings, school celebrations, company gatherings and private parties across Southern California.',
  'Guests can watch each batch drop into the fryer, flip and turn golden. We serve the doughnuts warm with toppings ranging from cinnamon sugar to chocolate drizzle.',
  'Choose from seven flavors or ask us about custom colors and flavors for your event.'
]
export const photos = [
  'Mini doughnuts frying under the hopper of our doughnut machine',
  'Rainbow cereal over vanilla glaze in a pink striped tray',
  'A tray of warm cinnamon sugar mini doughnuts',
  'Chocolate drizzled across freshly made mini doughnuts',
  'Crushed chocolate sandwich cookies on vanilla glaze',
  'Assorted mini doughnuts in front of our smiling doughnut sign',
  'Chocolate and vanilla drizzles beside a pink Mini Doughnut Company cup'
]
export const menu = {
  'The classics': [
    ['Cinnamon Sugar', 'Tossed warm in our signature blend of cinnamon and sugar.'],
    ['Powdered Sugar', 'A generous dusting of confectioners’ sugar.'],
    ['Glazed', 'A smooth coating of our vanilla glaze.']
  ],
  'Premium': [
    ['Chocolate Drizzle', 'Warm milk chocolate drizzled over golden mini doughnuts.'],
    ['Birthday Cake', 'Vanilla glaze topped with rainbow sprinkles.'],
    ['Fruity Pebbles', 'Vanilla glaze topped with Fruity Pebbles.'],
    ['Oreo Crumble', 'Vanilla glaze covered in crushed Oreo cookies.']
  ]
}
export const faq = [
  ['Where do you cater?', area + ' Include your venue city in your request so we can check your location.'],
  ['What does the doughnut station need?', 'Plan for a 10 × 10 ft space, access to power and about an hour for setup before the first batch. Tell us about stairs, outdoor spaces or electrical restrictions so we can check the details with your venue.'],
  ['How much does catering cost?', 'Send your date, city, estimated guest count and serving time for a quote. Ask about minimums and how many guests we can serve in your time slot.'],
  ['How far ahead should we book?', 'Get in touch as soon as you have a date and a venue city. Include your preferred serving time so we can check availability. Sending a request does not reserve the date.'],
  ['Can we choose colors and flavors?', 'Yes. Choose from seven flavors or tell us about your theme. Share your wedding colors, school colors or brand palette so we can discuss custom toppings.'],
  ['What events do you cater?', 'We make doughnuts at weddings, private parties, corporate gatherings, school fundraisers, community festivals and night markets.'],
  ['How do school fundraisers work?', 'Tell us about your school, your fundraising goal and expected attendance. Ask about available give-back options and confirm the terms before promoting your fundraiser.'],
  ['What if our venue requires permits or proof of insurance?', 'Send the venue’s requirements and deadline with your inquiry. Confirm which documents are available for your location before you book.'],
  ['What should guests with food allergies know?', 'Please contact us about ingredients and preparation before booking for a guest with an allergy.']
]
export const services = [
  {
    slug: 'schools-fundraisers', label: 'Schools & Fundraisers', type: 'School Event', icon: 'graduation-cap', photo: 1,
    title: 'School Fundraisers', kicker: 'For your school community',
    description: 'Plan a mini doughnut fundraiser, graduation or teacher appreciation day in Southern California. Bring live doughnut making to your school.',
    intro: 'We make mini doughnuts on site for school fundraisers, graduations and teacher appreciation days.',
    steps: [
      ['School or PTA', 'Include the school name, event city and the organizer’s contact details.'],
      ['Attendance', 'Share your expected guest count and the time available for serving.'],
      ['Fundraising', 'Tell us your fundraising goal and ask about give-back options for your school.']
    ],
    ask: 'Include any vendor requirements or paperwork deadlines from the school.'
  },
  {
    slug: 'weddings', label: 'Weddings', type: 'Wedding', icon: 'heart', photo: 3,
    title: 'Wedding Doughnuts', kicker: 'For your reception',
    description: 'Plan a live mini doughnut station for your Southern California wedding, with seven flavors and custom colors for your reception.',
    intro: 'We make warm mini doughnuts right in front of your wedding guests. Ask about custom colors and flavors for your reception.',
    steps: [
      ['Reception details', 'Share the venue name, city, wedding date and estimated guest count.'],
      ['Dessert timing', 'Tell us when you would like to serve doughnuts and when the venue opens for setup.'],
      ['Colors and flavors', 'Include your wedding colors and the menu flavors you’re interested in.']
    ],
    ask: 'Send any setup instructions from your venue or wedding coordinator.'
  },
  {
    slug: 'corporate-events', label: 'Corporate Events', type: 'Corporate Event', icon: 'building-2', photo: 6,
    title: 'Corporate Events', kicker: 'A break worth sharing',
    description: 'Bring made-to-order mini doughnuts to office pop-ups, employee appreciation days and product launches across Southern California.',
    intro: 'We bring our live mini doughnut station to employee appreciation days, company gatherings and product launches.',
    steps: [
      ['Event location', 'Include your company name, venue city and any building access instructions.'],
      ['Serving window', 'Share your guest count and the start and end times of the event break.'],
      ['Event theme', 'Tell us about your brand colors and any custom flavors you would like to discuss.']
    ],
    ask: 'Include any vendor paperwork or access requirements with your inquiry.'
  },
  {
    slug: 'private-events', label: 'Private Parties', type: 'Private Party', icon: 'party-popper', photo: 4,
    title: 'Private Parties', kicker: 'Make a wish',
    description: 'Celebrate a birthday or backyard party with hot mini doughnuts made on site in Chino and across Southern California.',
    intro: 'We bring the doughnut machine to birthdays, backyard parties and family celebrations. Your guests can watch each batch cook.',
    steps: [
      ['Party details', 'Tell us your date, city and estimated guest count.'],
      ['Setup space', 'Let us know where the station would go and whether power is available.'],
      ['Favorite flavors', 'Tell us which toppings you like or ask about matching the colors of your party.']
    ],
    ask: 'Include your preferred serving time and any questions about the setup.'
  }
]
