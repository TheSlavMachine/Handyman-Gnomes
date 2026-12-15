// src/data/services.js
// One page per appliance type. Problems mirror backend/info_jsons/appliances.json.

export const SERVICES = [
  {
    slug: 'refrigerator-repair',
    name: 'Refrigerator Repair',
    appliance: 'refrigerator',
    title: 'Refrigerator Repair in Phoenix, Tempe & Scottsdale',
    description:
      'Refrigerator not cooling, leaking or noisy? Sun State Appliance Repair fixes fridges and freezers across the Phoenix Valley. Book online or call (480) 457-9660.',
    intro:
      'A refrigerator that stops cooling can spoil a week of groceries, especially in an Arizona summer. We repair refrigerators and freezers of all major brands in homes across the Phoenix Valley.',
    problems: [
      { name: 'Not cooling', detail: 'Warm fresh-food or freezer sections, often caused by a failed fan, defrost problem, thermostat or sealed-system issue.' },
      { name: 'Leaking water', detail: 'Water under or inside the fridge, usually from a clogged defrost drain, a cracked line or a faulty water inlet valve.' },
      { name: 'Making noise', detail: 'Buzzing, clicking or grinding from the compressor, condenser fan or evaporator fan.' },
    ],
  },
  {
    slug: 'washer-dryer-repair',
    name: 'Washer & Dryer Repair',
    appliance: 'washer or dryer',
    title: 'Washer & Dryer Repair in Phoenix, Tempe & Scottsdale',
    description:
      'Washer not draining or dryer drum not spinning? Sun State Appliance Repair fixes washers and dryers across the Phoenix Valley. Book online or call (480) 457-9660.',
    intro:
      'When the washer or dryer goes down, the laundry piles up fast. We repair top-load and front-load washers and gas and electric dryers across the Phoenix Valley.',
    problems: [
      { name: 'Drum not spinning', detail: 'Often a worn drive belt, motor coupling, lid switch or control problem.' },
      { name: 'Not draining', detail: 'Standing water after a cycle, usually from a blocked or failed drain pump or a kinked hose.' },
      { name: 'Making noise', detail: 'Banging, squealing or grinding from worn bearings, rollers, idler pulleys or shock absorbers.' },
    ],
  },
  {
    slug: 'dishwasher-repair',
    name: 'Dishwasher Repair',
    appliance: 'dishwasher',
    title: 'Dishwasher Repair in Phoenix, Tempe & Scottsdale',
    description:
      'Dishwasher not draining, leaking or leaving dishes dirty? Sun State Appliance Repair fixes dishwashers across the Phoenix Valley. Book online or call (480) 457-9660.',
    intro:
      'Hard Phoenix-area water is tough on dishwashers. We repair built-in and portable dishwashers of all major brands.',
    problems: [
      { name: 'Not draining', detail: 'Water left in the tub, typically a clogged filter, drain hose or failed drain pump.' },
      { name: 'Not cleaning dishes', detail: 'Spotty or dirty dishes from blocked spray arms, a weak circulation pump or a water inlet problem.' },
      { name: 'Leaking water', detail: 'Water on the floor from a worn door gasket, loose connection or cracked component.' },
    ],
  },
  {
    slug: 'oven-repair',
    name: 'Oven, Stove & Microwave Repair',
    appliance: 'oven, cooktop or microwave',
    title: 'Oven, Stove & Microwave Repair in Phoenix, Tempe & Scottsdale',
    description:
      'Oven not heating or temperature off? Sun State Appliance Repair fixes ovens, cooktops and microwaves across the Phoenix Valley. Book online or call (480) 457-9660.',
    intro:
      'We repair gas and electric ovens, ranges, cooktops and microwaves, from a single burner that won\'t light to an oven that won\'t hold temperature.',
    problems: [
      { name: 'Not heating', detail: 'A failed bake or broil element, igniter, or control board can leave the oven cold.' },
      { name: 'Temperature inaccurate', detail: 'Food burning or undercooked, often a bad temperature sensor or thermostat.' },
      { name: "Door won't close", detail: 'Bent hinges or a broken latch let heat escape and can stop self-clean from running.' },
    ],
  },
];
