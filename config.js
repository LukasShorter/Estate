/*
  Estate config — everything about the world lives here.
  Change this file to build a new client's estate; index.html never needs editing.

  Layout: a 3 x 3 house grid plus an optional logistics yard.
    Top row    z = -14   (depth 10)
    Middle row z =   0   (depth 12)   — the center slot [0,0] is the Great Hall
    Bottom row z =  14   (depth 10)
    Left column x = -21 (width 20) · Center x = 0 (width 18) · Right column x = 21 (width 20)
    Yard: [56, 0, 16, 26] with road:true for the truck road.

  Room format: [id, name, furniture kind, short description, tool (optional)]
    Furniture kinds: strategy, studio, office, phone, edit, writing, post, cooler, counter, window,
      map, lab, garage, chapel, garden, library, bed, gym, family, home, safe, dock, racks, dispatch
    Tools: stock, sales, daily, weekly, posts, clients, clients:Lead|Talking, habits:id|id

  Task format: [wing, room, title, status (todo|doing|done), due in hours, needs-you (0/1), notes, next step]
*/
window.ESTATE = {
  id: 'juniper-demo',                 // storage prefix — give every client their own
  title: 'Juniper Estate',
  owner: 'Jordan',
  monogram: 'J',
  accent: '#2F6BFF',
  sampleData: true,                   // fills two weeks of history so the demo looks lived-in

  wings: [
    { id: 'hq', name: 'Great Hall', v: 'Reyes HQ', col: '#2F6BFF', rect: [0, 0, 18, 12],
      blurb: 'The big picture: goals, brand and the calls only you can make.',
      rooms: [
        ['table', 'Strategy table', 'strategy', 'Big decisions and the weekly review.'],
        ['studio', 'Brand studio', 'studio', 'Personal brand and build-in-public posts.'],
        ['desk', 'Decisions desk', 'office', 'Calls only you can make.']
      ] },
    { id: 'kitchen', name: 'Kitchen', v: 'Juniper Juice Bar', col: '#ff8a3d', rect: [-21, -14, 20, 10],
      blurb: 'The juice bar: stock and ordering, sales, outreach and socials.',
      rooms: [
        ['cooler', 'Walk-in cooler', 'cooler', 'Count stock and place orders. Red shelves mean order now.', 'stock'],
        ['counter', 'Counter', 'counter', 'Daily sales and how the week compares.', 'sales'],
        ['window', 'Street window', 'window', 'Outreach and local partnerships.', 'weekly'],
        ['social', 'Social booth', 'studio', 'Juice bar posts and content.'],
        ['office', 'Back office', 'office', 'Daily routines and shop to-dos.', 'daily']
      ] },
    { id: 'workshop', name: 'Workshop', v: 'Freelance design', col: '#d4a72c', rect: [0, -14, 18, 10],
      blurb: 'Website and brand design for local businesses.',
      rooms: [
        ['leads', 'Leads + DMs', 'phone', 'Who you are talking to and who needs a follow-up.', 'clients:Lead|Talking'],
        ['builds', 'Client builds', 'edit', 'Each project in progress.', 'clients:Building|Delivered'],
        ['offer', 'Offer + pricing', 'studio', 'Packages, pricing and portfolio.'],
        ['pay', 'Payments', 'safe', 'Who paid and who still owes.', 'clients']
      ] },
    { id: 'studio', name: 'Studio', v: 'Content', col: '#ff4fa3', rect: [21, -14, 20, 10],
      blurb: 'Lifestyle content on TikTok, Instagram and X. Goal: post daily.',
      rooms: [
        ['write', 'Writing desk', 'writing', 'Ideas, scripts and drafts.'],
        ['film', 'Filming studio', 'studio', 'What needs to be recorded.'],
        ['edit', 'Editing bay', 'edit', 'Clips being cut and captioned.'],
        ['post', 'Posting + analytics', 'post', 'Daily posting and how posts did.', 'posts']
      ] },
    { id: 'garage', name: 'Garage', v: 'Mobile detailing', col: '#e8506a', rect: [-21, 0, 20, 12],
      blurb: 'Weekend side hustle: detailing and tint.',
      rooms: [
        ['bay', 'Detail bay', 'garage', 'Jobs, supplies and add-ons.'],
        ['bookings', 'Bookings desk', 'office', 'Inquiries and confirmations.']
      ] },
    { id: 'lab', name: 'Map Room', v: 'App idea', col: '#1fb6d6', rect: [21, 0, 20, 12],
      blurb: 'A booking app for local service businesses.',
      rooms: [
        ['research', 'Research table', 'map', 'Customers, competitors and the plan.'],
        ['build', 'Build bench', 'lab', 'Code and prototypes.', 'habits:code|git'],
        ['company', 'Company setup', 'office', 'Entity, name and paperwork.']
      ] },
    { id: 'sanctuary', name: 'Sanctuary', v: 'Mind + spirit', col: '#e9c98a', rect: [-21, 14, 20, 10],
      blurb: 'Quiet time, reflection and gratitude.',
      rooms: [
        ['quiet', 'Quiet room', 'chapel', 'Meditation, prayer and reading.', 'habits:meditate|read'],
        ['garden', 'Gratitude garden', 'garden', 'Wins, gratitude and people to pray for.']
      ] },
    { id: 'library', name: 'Library', v: 'Learning', col: '#5b8cff', rect: [0, 14, 18, 10],
      blurb: 'School, coding and new skills.',
      rooms: [
        ['classes', 'Classes', 'library', 'Assignments, exams and registration.'],
        ['code', 'Code desk', 'edit', 'Code every day and push to GitHub.', 'habits:code|git'],
        ['lang', 'Languages', 'library', 'What you are learning next.']
      ] },
    { id: 'quarters', name: 'Quarters', v: 'Personal', col: '#9a86ff', rect: [21, 14, 20, 10],
      blurb: 'Errands, health, family and home.',
      rooms: [
        ['bed', 'Bedroom', 'bed', 'Errands and appointments. Sticky notes land on the bed.'],
        ['gym', 'Home gym', 'gym', 'Training and health.', 'habits:gym'],
        ['family', 'Family room', 'family', 'Family and the people in your life.'],
        ['home', 'Home + chores', 'home', 'Chores and things around the house.']
      ] },
    { id: 'yard', name: 'Logistics Yard', v: 'Online store', col: '#ffb23f', rect: [56, 0, 16, 26], road: true,
      blurb: 'Fulfillment for the juice bar’s online cleanse kits.',
      rooms: [
        ['dock', 'Loading dock', 'dock', 'Inbound supplies and outbound orders.'],
        ['racks', 'Warehouse floor', 'racks', 'Kit inventory on the racks.'],
        ['dispatch', 'Dispatch office', 'dispatch', 'Orders, shipping and schedules.']
      ] }
  ],

  tasks: [
    ['hq', 'table', 'Weekly review', 'todo', 70, 0, '', ''],
    ['hq', 'table', 'Set Q1 goals for each wing', 'doing', 120, 0, 'One goal per wing, measurable.', 'Draft the juice bar goal first'],
    ['hq', 'studio', 'Post a build-in-public update', 'todo', 30, 0, '', ''],
    ['hq', 'desk', 'Decide: hire a weekend employee?', 'todo', 96, 1, 'Compare cost vs. hours freed up.', ''],
    ['kitchen', 'cooler', 'Count stock and place this week’s order', 'todo', 20, 0, 'Use the shelves in the walk-in cooler.', ''],
    ['kitchen', 'counter', 'Log every day’s sales this week', 'doing', 50, 0, '', ''],
    ['kitchen', 'window', 'Partner with the gym next door', 'doing', 30, 0, 'Post-workout discount for members.', 'Bring samples Thursday'],
    ['kitchen', 'window', 'Launch a student discount', 'todo', 48, 1, '', ''],
    ['kitchen', 'social', 'Plan this week’s posts', 'todo', 26, 0, '', ''],
    ['kitchen', 'social', 'Film 3 drink-making clips', 'todo', 44, 0, '', ''],
    ['kitchen', 'office', 'Ask 5 regulars for a Google review', 'todo', 80, 0, '', ''],
    ['kitchen', 'office', 'Cooler temp check', 'done', -20, 0, '', ''],
    ['workshop', 'leads', 'DM 10 local businesses', 'todo', 28, 0, '', ''],
    ['workshop', 'leads', 'Follow up with Corner Barber', 'todo', 16, 0, '', ''],
    ['workshop', 'builds', 'Finish Bloom Nail Studio homepage', 'doing', 40, 0, '', 'Send the mobile preview'],
    ['workshop', 'offer', 'Update packages and pricing', 'todo', 60, 1, '', ''],
    ['workshop', 'pay', 'Send invoice to Bloom Nail Studio', 'todo', 22, 0, '', ''],
    ['studio', 'write', 'Write 7 video ideas for the week', 'todo', 22, 0, '', ''],
    ['studio', 'film', 'Batch-film 3 videos', 'todo', 34, 0, '', ''],
    ['studio', 'edit', 'Edit and caption tomorrow’s post', 'doing', 14, 0, '', ''],
    ['studio', 'post', 'Post daily on TikTok, Instagram and X', 'doing', 10, 0, 'Check them off in this room each day.', ''],
    ['garage', 'bookings', 'Confirm Saturday detail job', 'todo', 30, 0, '', ''],
    ['garage', 'bay', 'Restock microfiber towels', 'todo', 62, 0, '', ''],
    ['lab', 'research', 'Interview 5 barbers about booking', 'doing', 90, 0, '', ''],
    ['lab', 'build', 'Ship the booking prototype', 'todo', 140, 0, '', ''],
    ['lab', 'company', 'Pick a name for the app', 'todo', 160, 1, '', ''],
    ['sanctuary', 'quiet', 'Morning quiet time', 'todo', 14, 0, '', ''],
    ['sanctuary', 'garden', 'Write 3 wins from this week', 'todo', 60, 0, '', ''],
    ['library', 'classes', 'Register for spring classes', 'todo', 150, 0, '', ''],
    ['library', 'code', 'Finish the JavaScript course module', 'doing', 36, 0, '', ''],
    ['library', 'lang', 'Practice Spanish 15 minutes', 'todo', 20, 0, '', ''],
    ['quarters', 'bed', 'Schedule dentist appointment', 'todo', 70, 0, '', ''],
    ['quarters', 'gym', 'Gym 4 days this week', 'doing', 100, 0, '', ''],
    ['quarters', 'family', 'Call Mom on Sunday', 'todo', 60, 0, '', ''],
    ['quarters', 'home', 'Laundry and room reset', 'todo', 30, 0, '', ''],
    ['yard', 'racks', 'Count cleanse kit inventory', 'todo', 40, 0, '', ''],
    ['yard', 'dispatch', 'Ship 6 online orders', 'doing', 18, 0, '', ''],
    ['yard', 'dock', 'Schedule supplier pickup', 'todo', 72, 0, '', '']
  ],

  notes: [
    { w: 'quarters', r: 'bed', t: 'Book a haircut', c: 'Yellow' },
    { w: 'quarters', r: 'bed', t: 'Grocery run', c: 'Pink' },
    { w: 'quarters', r: 'bed', t: 'Pick up dry cleaning', c: 'Green' },
    { w: 'studio', r: 'write', t: 'Idea: a day running a juice bar in 60s', c: 'Blue' },
    { w: 'kitchen', r: 'office', t: 'Ice machine filter due', c: 'Orange' }
  ],

  habits: [
    { id: 'gym', t: 'Gym' }, { id: 'code', t: 'Code' }, { id: 'git', t: 'GitHub push' },
    { id: 'meditate', t: 'Quiet time' }, { id: 'read', t: 'Read 10 pages' },
    { id: 'tt', t: 'Post TikTok' }, { id: 'ig', t: 'Post Instagram' }, { id: 'x', t: 'Post X' }
  ],
  platforms: [{ id: 'tt', label: 'TikTok' }, { id: 'ig', label: 'Instagram' }, { id: 'x', label: 'X' }],

  stock: [
    ['Greens & roots', [
      ['spinach', 'Spinach', 'cases', 2, 'Leaves crisp and dry, no slime. Oldest case first.'],
      ['kale', 'Kale', 'cases', 1, 'Deep green, stems firm, no yellowing.'],
      ['ginger', 'Ginger', 'lb', 5, 'Firm with smooth skin. Toss shriveled pieces.'],
      ['beets', 'Beets', 'lb', 10, 'Firm, no soft spots. Keep cold and dry.']]],
    ['Fruit', [
      ['bananas', 'Bananas', 'cases', 3, 'Keep a mix of ripe and greener. Freeze overripe ones.'],
      ['straw', 'Strawberries (frozen)', 'cases', 4, 'Freezer at 0°F, no freezer burn.'],
      ['mango', 'Mango (frozen)', 'cases', 3, 'Top seller, count it first.'],
      ['pine', 'Pineapple (frozen)', 'cases', 3, ''],
      ['blue', 'Blueberries (frozen)', 'cases', 2, ''],
      ['acai', 'Açaí packs', 'cases', 2, 'Bowls sell out on weekends.']]],
    ['Supplies', [
      ['cups', 'Cups + lids', 'sleeves', 10, 'Check both sizes.'],
      ['straws', 'Straws', 'boxes', 2, '']]]
  ],
  daily: ['Fridge at or below 41°F, freezer at 0°F', 'Produce rotated first in, first out', 'Blenders sanitized', 'Post one story or reel', 'Reply to every DM and review', 'Log today’s sales at the counter'],
  weekly: ['Message 2 local businesses about a partnership', 'Flyers at the campus or gym', 'Update Google Business photos and hours', 'Count loyalty sign-ups', 'Compare sales to last week', 'Repost a customer post'],

  stages: ['Lead', 'Talking', 'Building', 'Delivered'],
  clients: [
    { n: 'Bloom Nail Studio', st: 'Building', p: 450, paid: true },
    { n: 'Corner Barber Co.', st: 'Talking', p: 300, paid: false },
    { n: 'Hilltop Fitness', st: 'Lead', p: '', paid: false },
    { n: 'Rivera Tacos', st: 'Delivered', p: 600, paid: false }
  ],

  presets: {
    'kitchen:cooler': ['Count stock', 'Place produce order', 'Place frozen fruit order', 'Check expiry dates'],
    'kitchen:window': ['Partner with a local business', 'Flyers', 'Ask for Google reviews'],
    'kitchen:social': ['Plan posts', 'Film drink clips', 'Reply to comments'],
    'workshop:leads': ['DM a local business', 'Follow up with a lead', 'Book a discovery call'],
    'workshop:builds': ['Client interview', 'Build homepage', 'Send preview', 'Collect feedback'],
    'workshop:pay': ['Send invoice', 'Follow up on payment'],
    'studio:write': ['Write video ideas', 'Write a script', 'Save a trend'],
    'studio:post': ['Post on TikTok', 'Post on Instagram', 'Post on X', 'Check analytics'],
    'quarters:bed': ['Doctor appointment', 'Haircut', 'Errand'],
    'quarters:gym': ['Gym session', 'Meal prep'],
    'quarters:home': ['Laundry', 'Clean room', 'Pay a bill'],
    'library:code': ['Code for 1 hour', 'Push to GitHub', 'Finish a tutorial'],
    'yard:dispatch': ['Ship orders', 'Print labels', 'Plan routes']
  },

  numbers: [
    { label: 'Gym streak', calc: 'streak:gym', wing: 'quarters', suffix: ' days' },
    { label: 'Coding streak', calc: 'streak:code', wing: 'library', suffix: ' days' },
    { label: 'Posts, last 7 days', calc: 'posts7', wing: 'studio' },
    { label: 'Sales, last 7 days', calc: 'sales7', wing: 'kitchen' },
    { label: 'Design clients', calc: 'clients', wing: 'workshop' },
    { label: 'Client revenue paid', calc: 'paid', wing: 'workshop' },
    { label: 'Low stock items', calc: 'low', wing: 'kitchen' },
    { label: 'Open tasks', calc: 'open', wing: 'hq' }
  ]
};
