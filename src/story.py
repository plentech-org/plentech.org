"""The "Learn more" story for each product type.

ctl:    the controls. h = heading, p = a line under it, cols = column names, rows = one row per setting.
blocks: [heading, words, which drawing to show beside it (hero, front, side, back, top)].
box:    what comes in the box.
"""
SET = ['Setting', 'Use it for', 'What it does']
BACK = ['Round the back', 'One steel panel, held on with ordinary cross-head screws. Take it off and every part is in front of you. The small cover near the top hides the smart module tray. Leave it empty and there is no Wi-Fi inside at all.', 'back']
BACK_PLAIN = ['Round the back', 'One steel panel, held on with ordinary cross-head screws. Take it off and every part is in front of you.', 'back']

WASH_ROWS = [
    ['Everyday', 'Cottons, mixed loads, most things', '40°, full spin. The one you’ll use nine times out of ten.'],
    ['Hot', 'Sheets, towels, nappies, work gear', '60°, full spin, longer wash.'],
    ['Delicates', 'Wool, silk, lace, anything fragile', '30°, gentle drum, slow spin.'],
    ['Quick', 'A few things, lightly worn', '30°, done in about 30 minutes.'],
    ['Rinse', 'Hand-washed items, or a rinse and spin', 'Cold rinse, then spin.'],
]

STORY = {
    'washing-machines': {
        'ctl': {'h': 'One dial. Five programs.', 'p': 'Pick what you’re washing. The machine sets the temperature, the spin and the water. There’s nothing else to choose, and nothing hidden in a menu.',
                'cols': ['Program', 'Use it for', 'What it sets'], 'rows': WASH_ROWS + [['Delay button', 'Running it on solar, or off-peak', 'Each press adds an hour, up to 24.'], ['Start button', 'Starting and pausing', 'Press to start. Press again to pause and add something.']]},
        'blocks': [
            ['It weighs the wash', 'Every machine sold in Australia has to meet water and energy rules, so ours senses the load and uses only the water it needs. We don’t sell that as a feature. It’s just how a washing machine should work.', 'hero'],
            ['A motor with no belt', 'The motor bolts straight to the drum. There’s no belt to slip or snap, it’s quiet, and it comes out with six bolts if it ever needs to.', 'side'],
            ['Steel where it matters', 'Steel cabinet, steel drum, metal door hinge. The panels are screwed on, not glued or clipped, so they come off and go back on as often as you like.', 'top'],
            ['Round the back', 'Hot and cold inlets, so solar hot water gets used. One steel panel on ordinary screws. The small cover near the top hides the smart module tray. Leave it empty and there is no Wi-Fi inside at all.', 'back'],
        ],
        'box': ['The washing machine', 'Hot and cold inlet hoses', 'Drain hose and hook', 'User manual, printed', 'Transit bolt caps'],
    },
    'heat-pump-dryers': {
        'ctl': {'h': 'One dial. Three heats and a timer.', 'p': 'Pick a heat and press Start. It feels how damp the clothes are and stops when they’re dry.', 'cols': SET,
                'rows': [['Hot', 'Towels, sheets, cottons', 'Dries fastest. Stops when dry.'], ['Warm', 'Everyday clothes', 'Gentler heat. Stops when dry.'], ['Cool', 'Delicates, or airing things out', 'Lowest heat. Stops when dry.'],
                         ['30 min', 'One damp thing', 'Runs for 30 minutes on warm.'], ['60 min', 'When you just want an hour', 'Runs for 60 minutes on warm.']]},
        'blocks': [
            ['No vent, no steamy laundry', 'A heat pump dryer pulls the water out of the air inside it and reuses the heat. Nothing gets blown into the room, so it can go in a cupboard, a bathroom or a hallway.', 'hero'],
            ['Two filters you clean by hand', 'The lint filter is in the door. The condenser filter is behind the flap at the bottom. Both pull out, rinse and go back in. No tools.', 'front'],
            ['Water where you want it', 'Collect it in the tank at the top left and tip it on the garden, or plug in the drain hose and forget about it. Both are in the box.', 'side'],
            BACK,
        ],
        'box': ['The dryer', 'Drain hose', 'User manual, printed'],
    },
    'vented-dryers': {
        'ctl': {'h': 'A timer and a heat switch.', 'p': 'Turn the dial to how long you want. Pick cool, warm or hot. That’s all of it.', 'cols': SET,
                'rows': [['Timer dial', 'How long to dry', 'Turn it to anything up to 120 minutes. It ticks down and stops.'], ['Cool', 'Airing and delicates', 'Fan only, no heat.'], ['Warm', 'Everyday clothes', 'Half heat.'], ['Hot', 'Towels and cottons', 'Full heat.']]},
        'blocks': [
            ['Simple on purpose', 'A drum, a fan, an element and a timer. There’s very little to go wrong, and all of it swaps with one screwdriver.', 'hero'],
            ['On the floor or on the wall', 'It sits on the floor, or hangs on the wall with the wall bracket, upside down if that puts the dial where you can reach it.', 'side'],
            ['Round the back', 'The vent blows out the back or the front, your pick. The small cover near the top hides the smart module tray.', 'back'],
        ],
        'box': ['The dryer', 'Vent duct adaptor', 'User manual, printed'],
    },
    'stick-vacuums': {
        'ctl': {'h': 'One switch.', 'p': 'Low, medium, high. The battery light shows how much is left.', 'cols': SET,
                'rows': [['Low', 'Hard floors, quick tidy-ups', 'Quietest. Up to 70 minutes.'], ['Medium', 'Rugs and everyday carpet', 'About 40 minutes.'], ['High', 'Deep carpet and pet hair', 'About 15 minutes.']]},
        'blocks': [
            ['A battery that clips out', 'Batteries wear out. Ours unclips in five seconds and a new one clips in. It charges over USB-C, on the vacuum or off it.', 'side'],
            ['Wash it, don’t replace it', 'The bin and the filter rinse under the tap. The filter is a standard size, so you’re never stuck buying ours.', 'hero'],
            ['Two floor heads', 'A carpet head with a brush roll and a soft head for hard floors. Both click on and off the same tube.', 'front'],
        ],
        'box': ['Stick vacuum and battery', 'Carpet head and soft hard-floor head', 'USB-C charger and wall hook', 'User manual, printed'],
    },
    'barrel-vacuums': {
        'ctl': {'h': 'One dial.', 'p': 'Turn it up for carpet and down for curtains.', 'cols': SET, 'rows': [['Power dial', 'More or less suction', 'Turns from gentle to flat out.'], ['Foot switch', 'On and off', 'Press with your foot.']]},
        'blocks': [
            ['Bags you can buy anywhere', 'It takes a standard bag size sold in every supermarket. The hose and tools are the standard 32 mm fitting, so anyone’s tools fit.', 'hero'],
            ['Built to be opened', 'The motor brushes and the power cord are the two things that wear on a vacuum. Both are replaceable in about twenty minutes.', 'back'],
            ['A metal wand', 'The wand is steel, not plastic, so it doesn’t snap at the join.', 'side'],
        ],
        'box': ['Barrel vacuum', 'Hose, steel wand and floor head', '3 bags', 'User manual, printed'],
    },
    'mops': {
        'blocks': [
            ['Tap water, nothing else', 'The steam mop boils plain tap water. No detergent, no cartridges. Descale it with vinegar now and then.', 'hero'],
            ['Pads that go in the wash', 'Both mops come with three washable pads. Throw them in the washing machine. Any pad of the same size fits.', 'front'],
            ['A steel handle', 'The handle is steel and comes apart in sections. If a section bends, you replace that section.', 'side'],
        ],
        'box': ['The mop', '3 washable pads', 'User manual, printed'],
    },
    'ironing-and-steaming': {
        'ctl': {'h': 'One dial.', 'p': 'Turn it to the fabric. The steam iron adds one steam switch.', 'cols': SET,
                'rows': [['Low', 'Synthetics and silk', 'About 110°.'], ['Medium', 'Wool and blends', 'About 150°.'], ['High', 'Cotton and linen', 'About 200°.'], ['Steam switch', 'Steam irons only', 'Steam on or off.']]},
        'blocks': [
            ['It turns itself off', 'Leave it flat for 8 minutes and it switches off. Pick it up and it heats again.', 'hero'],
            ['A cord you can replace', 'Cords are what kill irons. Ours unscrews and a new one goes on in fifteen minutes.', 'back'],
            ['Vinegar, not cartridges', 'The steam iron and the garment steamer both descale with white vinegar. There’s nothing to buy.', 'side'],
        ],
        'box': ['The iron', 'Filling jug (steam models)', 'User manual, printed'],
    },
    'wall-ovens': {
        'ctl': {'h': 'Three knobs. Four functions.', 'p': 'The left knob picks how it cooks. The right knob sets the temperature. The middle one is the timer.', 'cols': SET,
                'rows': [['Fan bake', 'Most things. Roasts, trays, biscuits', 'Heat from the back with the fan. Even on every shelf.'], ['Bake', 'Cakes, bread, slow cooking', 'Heat from top and bottom, no fan.'],
                         ['Grill', 'Toasties, browning, snags', 'Heat from the top only.'], ['Fan grill', 'Chicken pieces, thick cuts', 'Grill with the fan, so it cooks through.'],
                         ['Temperature', '50° to 250°', 'A light goes out when it’s up to heat.'], ['Timer', 'Up to 2 hours', 'Rings and turns the oven off.']]},
        'blocks': [
            ['Knobs you can use with wet hands', 'No touch screen and no menus. Turn a knob and it does what the knob says.', 'hero'],
            ['A door that lifts off', 'Flip two hinge clips and the door lifts off, so you can clean it in the sink. The inner glass slides out too.', 'side'],
            ['Everything comes out the front', 'The elements, the fan and the light all come out from inside the oven. A repair doesn’t mean pulling the oven out of the wall.', 'front'],
            BACK,
        ],
        'box': ['The oven', '2 wire shelves and a baking tray', 'Telescopic runners', 'User manual, printed'],
    },
    'induction-cooktops': {
        'ctl': {'h': 'One knob for each zone.', 'p': 'Turn it up, turn it down. Push it in for boost. That’s how a cooktop should work.', 'cols': SET,
                'rows': [['Turn', 'Heat, from 1 to 9', 'Each zone has its own knob, right in front of it.'], ['Push and hold', 'Boost', 'Flat out for 5 minutes to boil a big pot, then back to 9.'],
                         ['Push twice', 'Timer', 'Turn to set minutes. The zone turns itself off when it’s done.'], ['Two knobs together', 'Join two zones', 'Makes one long zone for a griddle or a fish pan.']]},
        'blocks': [
            ['Real knobs', 'Touch sliders fail the moment there’s water or oil on the glass. Knobs don’t. Ours pull straight off for cleaning.', 'hero'],
            ['It knows when the pan is gone', 'Lift the pan and the zone stops. Put it back and it carries on. A light stays on while the glass is still hot.', 'top'],
            ['Each zone is its own part', 'Every zone has its own coil and its own power board. If one fails, the others keep working, and you replace just that one.', 'side'],
        ],
        'box': ['The cooktop', 'Bench seal and fixing clips', 'User manual, printed'],
    },
    'rangehoods': {
        'ctl': {'h': 'Five buttons.', 'p': 'Four speeds and a light.', 'cols': SET,
                'rows': [['1', 'Simmering', 'Quiet, just enough to clear steam.'], ['2', 'Everyday cooking', 'The usual setting.'], ['3', 'Frying', 'Strong.'], ['4', 'Searing and smoke', 'Flat out.'],
                         ['Light', 'Seeing the pan', 'On and off.'], ['Hold any speed', 'Clearing the air', 'Runs for 10 more minutes, then turns itself off.']]},
        'blocks': [
            ['Filters that go in the dishwasher', 'The metal filters drop out with one catch. Put them in the dishwasher and click them back in.', 'hero'],
            ['Ordinary light globes', 'The lights are standard LED globes from the supermarket, not a sealed strip you have to order.', 'front'],
            ['Out the wall or back into the room', 'Duct it outside if you can. If you can’t, it runs through a carbon filter and back into the kitchen.', 'side'],
        ],
        'box': ['The rangehood', '2 metal filters', 'Chimney cover and duct adaptor', 'User manual, printed'],
    },
    'microwaves': {
        'ctl': {'h': 'Two dials.', 'p': 'Power on top, time underneath. Turn the time dial and it starts.', 'cols': SET,
                'rows': [['Power', 'How hard', 'Low, defrost, medium, high.'], ['Minutes', 'How long', 'Turn it to anything up to 30 minutes. It rings when it’s done.']]},
        'blocks': [
            ['A door handle', 'A handle you pull, not a button that wears out and jams the door shut.', 'hero'],
            ['No keypad', 'Nobody uses the popcorn button. Two dials do everything a microwave is for.', 'front'],
            BACK_PLAIN,
        ],
        'box': ['The microwave', 'Glass turntable and ring', 'User manual, printed'],
    },
    'dishwashers': {
        'ctl': {'h': 'One dial. Four programs.', 'p': 'Pick one and press Start.', 'cols': ['Program', 'Use it for', 'What it sets'],
                'rows': [['Everyday', 'A normal mixed load', '55°, about an hour and a half.'], ['Heavy', 'Pots, pans, baked-on trays', '70°, longer wash.'], ['Quick', 'Lightly dirty, needed soon', '30 minutes.'], ['Rinse', 'Half a load waiting for later', 'Cold rinse so nothing dries on.']]},
        'blocks': [
            ['Any detergent', 'Tablets, powder or liquid, from any brand. It doesn’t know or care.', 'hero'],
            ['Dries with the door', 'When it finishes, the door pops open a few centimetres and the dishes dry by themselves. No heating element running for an hour.', 'side'],
            ['Parts sold one at a time', 'A wheel, a spray arm, a rack. If one thing breaks you buy that one thing.', 'front'],
            BACK,
        ],
        'box': ['The dishwasher', 'Inlet and drain hoses', 'Cutlery tray', 'User manual, printed'],
    },
    'fridges': {
        'ctl': {'h': 'Two dials, inside.', 'p': 'One for the fridge and one for the freezer. Colder one way, warmer the other.', 'cols': SET,
                'rows': [['Fridge dial', '1 to 7', 'Set it to 4 and leave it.'], ['Freezer dial', '1 to 7', 'Set it to 4 and leave it.']]},
        'blocks': [
            ['No dispenser', 'Water and ice dispensers are the part of a fridge that leaks and breaks. We leave them out. A jug in the door works every time.', 'hero'],
            ['Seals that press in', 'Door seals pull out by hand and press back in. A worn seal is a ten minute job, not a new fridge.', 'front'],
            ['A compressor any mechanic can change', 'It’s a standard size on a standard mount. Any fridge mechanic can swap it without special parts.', 'side'],
            BACK,
        ],
        'box': ['The fridge', 'Shelves, door bins and drawers', 'User manual, printed'],
    },
    'fridge-or-freezers': {
        'ctl': {'h': 'One switch, one dial.', 'p': 'The switch picks fridge or freezer. The dial sets how cold.', 'cols': SET,
                'rows': [['Mode switch', 'Fridge or freezer', 'Flip it, wait a few hours.'], ['Dial', '1 to 7', 'Set it to 4 and leave it.']]},
        'blocks': [
            ['It’s whatever you need this year', 'A freezer for the garage now, a drinks fridge later. One switch changes it.', 'hero'],
            ['Happy in a hot shed', 'It’s built to keep working in a garage or shed through an Australian summer.', 'side'],
            BACK,
        ],
        'box': ['The fridge-or-freezer', 'Shelves', 'User manual, printed'],
    },
    'chest-freezers': {
        'ctl': {'h': 'One switch, one dial.', 'p': 'The switch picks freezer or fridge. The dial sets how cold.', 'cols': SET,
                'rows': [['Mode switch', 'Freezer or fridge', 'Flip it, wait a few hours.'], ['Dial', '1 to 7', 'Set it to 4 and leave it.'], ['Light', 'Power is on', 'You can see it from across the shed.']]},
        'blocks': [
            ['The cheapest cold there is', 'Cold air sinks, so a chest loses almost none of it when you open the lid.', 'hero'],
            ['A drain at the front', 'Defrosting means pulling one plug at the front, not tipping the whole thing over.', 'front'],
            BACK,
        ],
        'box': ['The chest freezer', '2 wire baskets', 'Lid lock keys', 'User manual, printed'],
    },
    'kettles': {
        'blocks': [['One switch', 'It boils water and turns itself off. That’s the whole job.', 'hero'], ['Steel inside', 'Stainless steel inside and out, with a lid wide enough to get your hand in for cleaning.', 'front'],
                   ['The base comes apart', 'The switch and the element are the parts that fail in a kettle. Both are held in with screws.', 'back']],
        'box': ['Kettle and base', 'User manual, printed'],
    },
    'toasters': {
        'ctl': {'h': 'A lever and a dial.', 'p': 'Push the lever down. Turn the dial for lighter or darker.', 'cols': SET, 'rows': [['Browning dial', '1 to 6', 'Higher is darker.'], ['Lever', 'Start and stop', 'Lift it to pop the toast early.']]},
        'blocks': [['Wide, long slots', 'They fit thick bread, crumpets and the long slices from a proper loaf.', 'hero'], ['A crumb tray', 'Slides out from the bottom.', 'front'],
                   ['Elements you can replace', 'Undo four screws and the elements lift out.', 'back']],
        'box': ['The toaster', 'User manual, printed'],
    },
    'sandwich-presses': {
        'blocks': [['Plug it in', 'There’s no switch and no dial. Plug it in, the light goes blue when it’s hot, and you make a toastie.', 'hero'], ['Flat plates', 'Flat non-stick plates, so it takes thick bread, wraps and steaks.', 'front'],
                   ['A hinge that floats', 'The top plate lifts level, so it presses evenly instead of squashing the back.', 'back']],
        'box': ['The sandwich press', 'User manual, printed'],
    },
    'rice-cookers': {
        'ctl': {'h': 'One lever.', 'p': 'Push it down to cook. It clicks up to warm when the rice is done.', 'cols': SET, 'rows': [['Cook', 'Cooking', 'Push the lever down.'], ['Warm', 'Keeping it hot', 'Happens by itself.']]},
        'blocks': [['The old way works', 'A spring and a magnet tell it when the water is gone. No chip, no screen.', 'hero'], ['A pot you can replace', 'The inner pot lifts out. If the coating wears, buy a pot, not a cooker.', 'front'],
                   ['Marks inside', 'Cup lines inside the pot show how much water to add.', 'back']],
        'box': ['Rice cooker and inner pot', 'Measuring cup and paddle', 'User manual, printed'],
    },
    'slow-cookers': {
        'ctl': {'h': 'One dial.', 'p': 'Off, low, high, warm.', 'cols': SET, 'rows': [['Low', 'All day', '8 to 10 hours.'], ['High', 'Half a day', '4 to 6 hours.'], ['Warm', 'Holding until dinner', 'Keeps it hot without cooking it further.']]},
        'blocks': [['A ceramic pot', 'The pot lifts out and goes in the dishwasher, or straight on the table.', 'hero'], ['A glass lid', 'So you can look without lifting it and letting the heat out.', 'front'],
                   ['Nothing to program', 'No timer to set and no screen to fail. Turn the dial and go to work.', 'back']],
        'box': ['Slow cooker, pot and lid', 'User manual, printed'],
    },
    'air-fryers': {
        'ctl': {'h': 'Two dials.', 'p': 'Temperature on the left, minutes on the right.', 'cols': SET, 'rows': [['Temperature', '80° to 200°', 'Turn to set.'], ['Minutes', 'Up to 60', 'Turn it and it starts. It rings when it’s done.']]},
        'blocks': [['A drawer and a basket', 'Both go in the dishwasher.', 'hero'], ['No presets', 'The chips button is just a temperature and a time. So are the dials.', 'front'],
                   ['The fan and element come out', 'Four screws on the back and the two parts that do the work are in your hand.', 'back']],
        'box': ['Air fryer, drawer and basket', 'User manual, printed'],
    },
    'split-systems': {
        'ctl': {'h': 'A remote with real buttons.', 'p': 'Five buttons. It takes AAA batteries and it’s cheap to replace.', 'cols': SET,
                'rows': [['On / off', 'The obvious', 'One button.'], ['Mode', 'Cool, heat, dry or fan', 'Press to step through.'], ['Temperature', 'Up and down', '16° to 30°.'], ['Fan', 'Low, medium, high, auto', 'Press to step through.'], ['Swing', 'Louvres', 'Sweep, or stop where you like.']]},
        'blocks': [
            ['Sized for the room', 'Too big wastes power. Too small never catches up. Pick by the size of the room and it will sit quietly and hold the temperature.', 'hero'],
            ['Filters under the tap', 'The front lifts up, the two filters slide out, and you rinse them in the sink.', 'front'],
            ['Made for salt air', 'The outdoor coil is coated, so it stands up to life near the coast.', 'side'],
            ['Any installer can fit it', 'Standard pipe sizes and flare fittings. Nothing that locks you to one installer.', 'back'],
        ],
        'box': ['Indoor unit and outdoor unit', 'Remote and batteries', 'Wall plate', 'User manual, printed'],
    },
    'ceiling-fans': {
        'ctl': {'h': 'A wall panel with buttons.', 'p': 'It replaces a light switch.', 'cols': SET, 'rows': [['Speed up, speed down', '5 speeds', 'From barely moving to flat out.'], ['Light', 'On and off', 'Takes a standard globe.'], ['Summer / winter', 'Direction', 'Winter pushes warm air back down.']]},
        'blocks': [['A quiet motor', 'A DC motor. It uses very little power and doesn’t hum.', 'hero'], ['Steel blades', 'Painted steel, so it’s fine on a covered deck or near the coast.', 'top'],
                   ['A globe, not a panel', 'The light takes an ordinary LED globe you can change standing on a chair.', 'front']],
        'box': ['Fan, blades and downrod', 'Wall panel', 'User manual, printed'],
    },
    'pedestal-and-desk-fans': {
        'ctl': {'h': 'Three buttons and a remote.', 'p': 'Everything on the remote is also on the fan.', 'cols': SET, 'rows': [['1, 2, 3', 'Speed', 'Push buttons on the fan.'], ['Swing', 'Side to side', 'Pull-up knob on the back.'], ['Timer', '1, 2 or 4 hours', 'On the remote.']]},
        'blocks': [['A guard that unclips', 'Four clips and the front comes off, so you can wipe the blades.', 'hero'], ['A heavy base', 'It doesn’t tip when the dog walks past.', 'side'],
                   ['A motor you can service', 'The motor, the switch and the cord are all replaceable. The small cover on the back is the smart module tray.', 'back']],
        'box': ['The fan', 'Remote and batteries', 'User manual, printed'],
    },
    'dehumidifiers': {
        'ctl': {'h': 'One dial.', 'p': 'Turn it to how dry you want the room.', 'cols': SET, 'rows': [['Dial', 'Damp to dry', 'It runs until the room gets there, then rests.'], ['Laundry switch (35 L)', 'Drying washing indoors', 'Runs flat out.']]},
        'blocks': [['Tank or hose', 'Empty the tank, or plug in the hose and let it drain by itself.', 'hero'], ['It stops when it’s full', 'A float turns it off before the tank overflows.', 'front'], BACK],
        'box': ['The dehumidifier', 'Drain hose', 'User manual, printed'],
    },
    'tvs': {
        'ctl': {'h': 'A remote with a few buttons.', 'p': 'There are no menus to get lost in, because there’s no software to have menus.', 'cols': SET, 'rows': [['Power', 'On and off', 'On in about a second.'], ['Input', 'Which plug', 'Steps through HDMI, DisplayPort and USB-C.'], ['Volume and mute', 'Sound', 'Also controls a soundbar on eARC.'], ['Brightness', 'Up and down', 'Remembers each input.']]},
        'blocks': [
            ['It’s a screen', 'No apps, no ads, no account, no updates. It shows whatever you plug into it.', 'hero'],
            ['The smart part is separate', 'Our TV box clips on the back and runs off the USB-C port. When it’s old, change the box. Keep the screen.', 'side'],
            ['Proper ports', 'Two HDMI, two DisplayPort and USB-C, all on a panel you can reach. Standard VESA holes for any wall bracket.', 'back'],
            ['Boards that swap', 'The power supply and the main board are separate from the panel. They’re the parts that fail, and they come out with a screwdriver.', 'front'],
        ],
        'box': ['The TV', 'Feet and screws', 'Remote and batteries', 'Power lead', 'User manual, printed'],
    },
    'monitors': {
        'blocks': [['Real buttons', 'Four buttons on the back edge: input, brightness up, brightness down, power.', 'hero'], ['One cable to a laptop', 'USB-C carries the picture and charges the laptop.', 'back'],
                   ['A stand that moves', 'Up, down, tilt and swivel. Or take it off and use the VESA holes.', 'side']],
        'box': ['Monitor and stand', 'USB-C, HDMI and power leads', 'User manual, printed'],
    },
    'tv-boxes': {
        'ctl': {'h': 'A remote, not a keyboard.', 'p': 'Home, back, a ring to move around, and volume.', 'cols': SET, 'rows': [['Home', 'Back to your apps', 'One press.'], ['Ring and centre', 'Move and choose', 'Up, down, left, right, OK.'], ['Back', 'Go back', 'One press.'], ['Volume', 'Sound', 'Controls the TV or soundbar.']]},
        'blocks': [['A home screen with nothing to sell', 'Your apps and your inputs. No sponsored row and no suggestions.', 'hero'], ['Free-to-air built in', 'Plug in the antenna and watch TV. A second tuner lets you record one channel while you watch another.', 'back'],
                   ['Works with any screen', 'It clips to the back of our TVs, but it plugs into anything with HDMI.', 'top']],
        'box': ['TV box', 'Remote and batteries', 'HDMI and USB-C leads', 'Mounting clip', 'User manual, printed'],
    },
    'mini-pcs': {
        'blocks': [['Linux, ready to go', 'It arrives set up with the system you picked. Turn it on and use it.', 'hero'], ['One thumb screw', 'Undo it and the lid slides off. Memory, storage and the Wi-Fi card are all standard parts in sockets.', 'top'],
                   ['Plenty of ports', 'Two HDMI, DisplayPort, two USB-C, four USB-A and Ethernet.', 'back']],
        'box': ['Mini PC', 'Power supply', 'VESA plate, to hang it behind a monitor', 'User manual, printed'],
    },
    'sound': {
        'blocks': [['Buy it in steps', 'Start with a soundbar. Add the subwoofer when you’re ready. Add the rear speakers after that.', 'hero'], ['One cable to the TV', 'HDMI eARC. The TV remote controls the volume.', 'back'],
                   ['Ordinary speaker wire', 'The rear speakers plug into the subwoofer with normal speaker wire, so there are no batteries and nothing to pair.', 'front']],
        'box': ['The speaker', 'Leads', 'User manual, printed'],
    },
}
