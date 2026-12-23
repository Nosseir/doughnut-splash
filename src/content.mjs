export const base = 'https://theminidoughnutcompany.com'
export const name = 'The Mini Doughnut Company'
export const email = 'info@theminidoughnutcompany.com'
export const instagram = 'https://instagram.com/theminidoughnutco'
export const area = 'Based in Chino, California, we serve the Inland Empire (San Bernardino and Riverside counties), Orange County and Los Angeles.'
export const story = [
  'We’re a family-owned mini doughnut business from Chino, California. Our favorite spot at a party is right by the doughnut machine, where guests gather to watch the first batch turn golden.',
  'We bring the machine to you. Each little ring drops into the fryer, flips, then rolls out ready for a shake of cinnamon sugar or a drizzle of chocolate. Guests can follow their batch all the way to the pink striped tray.',
  'On a school night, that might mean sharing a tray with teammates after the last game. At a wedding, it might be a warm snack on the way back to the dance floor. Tell us when you want that first tray ready and we’ll plan around it.'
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
  ['How far ahead should we book?', 'Get in touch as soon as you have a date and a venue city. We’ll check availability and follow up by email. Sending a request does not reserve the date.'],
  ['Can we choose colors and flavors?', 'Yes. Choose from seven flavors or tell us about your theme. Share your wedding colors, school colors or brand palette so we can discuss custom toppings.'],
  ['What events do you cater?', 'We make doughnuts at weddings, private parties, corporate gatherings, school fundraisers, community festivals and night markets.'],
  ['How do school fundraisers work?', 'Tell us about your school, your fundraising goal and expected attendance. We’ll discuss a give-back arrangement with your organizers before you promote the event.'],
  ['What if our venue requires permits or proof of insurance?', 'Send the venue’s requirements and deadline with your inquiry. We can review the specific documents needed for your location before you book.'],
  ['What should guests with food allergies know?', 'Ask us about ingredients and shared preparation equipment before booking. Please check with us before serving a guest with an allergy.']
]
export const services = [
  {
    slug: 'schools-fundraisers', label: 'Schools & Fundraisers', type: 'School Event', icon: 'graduation-cap', photo: 1,
    title: 'School Fundraisers', kicker: 'For your school community',
    description: 'Plan a mini doughnut fundraiser, graduation or teacher appreciation day in Southern California. Bring live doughnut making to your school.',
    intro: 'Give families a spot to meet after the game. We make mini doughnuts on campus for school fairs, PTA fundraisers, graduations and teacher appreciation days.',
    steps: [
      ['Pick a format', 'Is the school treating everyone, or are families buying their own trays? Tell us who is hosting and what you hope to raise so we can talk through give-back options.'],
      ['Plan for the bell', 'A lunch break and a two-hour carnival bring very different lines. Share your dismissal times, expected attendance and any class rotations.'],
      ['Check with the office', 'Ask about campus access, power, vendor paperwork and approval deadlines. Include a contact for the person who can show us where to set up.']
    ],
    ask: 'Send the school name, your PTA or club contact, the event date and your fundraising goal.'
  },
  {
    slug: 'weddings', label: 'Weddings', type: 'Wedding', icon: 'heart', photo: 3,
    title: 'Wedding Doughnuts', kicker: 'Fresh off the dance floor',
    description: 'Plan a live mini doughnut station for your Southern California wedding, from reception timing to custom colors and a late-night dessert.',
    intro: 'Serve warm mini doughnuts as dessert after dinner, or surprise the dance floor with a late-night batch. Guests can watch each tray come together.',
    steps: [
      ['Choose your moment', 'Tell us when dinner ends, when you’re cutting the cake or when you want the late-night snack to arrive. We’ll work backward from the first serving.'],
      ['Make the tray yours', 'Pair cinnamon sugar with a chocolate drizzle or ask about a glaze that picks up the colors in your flowers. Send a swatch or a description of your palette.'],
      ['Loop in your coordinator', 'Share the floor plan, load-in window and venue rules. A spot near the reception with space for a short line keeps guests close to the party.']
    ],
    ask: 'Include the venue, guest count, reception timeline and the colors you have in mind.'
  },
  {
    slug: 'corporate-events', label: 'Corporate Events', type: 'Corporate Event', icon: 'building-2', photo: 6,
    title: 'Corporate Events', kicker: 'A break worth sharing',
    description: 'Bring made-to-order mini doughnuts to office pop-ups, employee appreciation days and product launches across Southern California.',
    intro: 'Give colleagues a reason to step away from their desks. We set up a live mini doughnut station for team breaks, employee appreciation days and launches.',
    steps: [
      ['Map the rush', 'A conference break brings everyone at once. An office pop-up can run across shifts. Share your head count and busiest window so we can discuss serving capacity.'],
      ['Match the occasion', 'Ask about custom colors for your launch or pick familiar favorites for a team treat. Tell us if the station needs to fit a particular booth layout.'],
      ['Coordinate building access', 'Send loading dock instructions, elevator reservations and any vendor, invoicing or insurance requirements with your request.']
    ],
    ask: 'Include the company name, building address, serving window and any vendor onboarding deadlines.'
  },
  {
    slug: 'private-events', label: 'Private Parties', type: 'Private Party', icon: 'party-popper', photo: 4,
    title: 'Private Parties', kicker: 'Make a wish',
    description: 'Celebrate a birthday, shower or backyard party with hot mini doughnuts made on site in Chino and across Southern California.',
    intro: 'Let the birthday crowd watch the doughnuts flip, then pass around warm trays. We bring the machine to backyard parties, showers and family celebrations.',
    steps: [
      ['Find a spot', 'Choose a place with access to power and space for guests to watch. For backyard parties, let us know about gates, steps and the path from the driveway.'],
      ['Pick a favorite', 'Go for Birthday Cake with rainbow sprinkles or let us know what colors you’re decorating with. We can talk through topping ideas together.'],
      ['Time the first tray', 'Tell us when guests arrive and whether you want doughnuts with the candles or later in the party. Include the number of adults and children in your estimate.']
    ],
    ask: 'Share your party date, guest count, location and theme, plus any special access instructions.'
  }
]
