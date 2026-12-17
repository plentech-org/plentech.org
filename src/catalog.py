"""The Plentech range. Edit this file to change products, then run build.py.

A family is one tile on a category page (for example "Washing machines").
Each family has dims (the questions asked, in order) and variants (the products).
A variant's name is what it is plus the year. There is one range: every product has
everything. A few product types (see KEEP_EXTRA) also come as an Extra, which only
ever adds luxuries, never programs or settings.
"""
Y = ', 2026'
STD = [['Spare parts', '10 years after last sale'], ['Made in', 'Australia (planned)']]
SAME = 'Everything the standard one does'
ESS, EXT = 'Standard', 'Extra'


def V(name, a, kind, line, specs, does, mod=0, ad=(), tip=None):
    s = [list(x) for x in specs]
    if mod:
        s.append(['Smart module slot', 'Yes, on the back'])
    return {'n': name + Y, 'a': a, 'k': kind, 'l': line, 's': s + STD, 'd': does, 'm': mod,
            'ad': (['module'] if mod else []) + list(ad), 'tip': tip}


def nm(base, tier):
    return base + (' Extra' if tier == EXT else '')


def dim(k, q, notes=None, pic=False):
    return {'k': k, 'q': q, 'notes': notes or {}, 'pic': pic}


RANGE = dim('range', 'Standard or Extra?', {'Standard': 'Everything it needs. The one most people want.'})

# Add-ons offered at the end of the picker.
ADDONS = {
    'module': {'type': 'check', 'label': 'Smart module, 2026', 'note': 'Slides into the back. Shows up in Home Assistant on your own network. Leave it out and there is no Wi-Fi inside at all.'},
    'wallbracket': {'type': 'check', 'label': 'Wall bracket', 'note': 'Hangs the dryer on the wall above a washing machine or a tub.'},
    'stack': {'type': 'check', 'label': 'Stacking kit', 'note': 'Bolts the dryer on top of a Plentech front-load washing machine.'},
    'tvmount': {'type': 'pick', 'label': 'Feet or wall bracket', 'd': 0, 'opts': [
        ['Feet', 'In the box. Stands on a cabinet.'],
        ['Fixed wall bracket', 'The TV hangs flat against the wall.'],
        ['Swivel wall bracket', 'Pulls out from the wall, turns side to side and tilts.']]},
    'monmount': {'type': 'pick', 'label': 'Stand or mount', 'd': 0, 'opts': [
        ['Desk stand', 'In the box. Goes up, down, tilts and swivels.'],
        ['Fixed wall bracket', 'The monitor hangs flat against the wall.'],
        ['Swivel arm', 'Clamps to the desk or bolts to the wall, and moves in every direction.']]},
    'subwoofer': {'type': 'check', 'label': 'Subwoofer, 2026', 'note': 'Adds the bass and turns the Soundbar Extra into a 3.1 system.'},
    'rears': {'type': 'check', 'label': 'Rear speakers (pair), 2026', 'note': 'Plug into the subwoofer for full 5.1 surround. Needs the subwoofer.'},
}

SIZE_Q = 'What size?'

# ============================== LAUNDRY ==============================
SUITS = {5: '1 to 2 people', 7: '1 to 3 people', 8: '3 to 4 people', 10: '5 or more people'}


def washers():
    """Every washing machine has the same five programs. Extra only adds luxuries."""
    out = []
    fd = {7: '600 × 550 × 850 mm', 8: '600 × 600 × 850 mm', 10: '600 × 640 × 850 mm'}
    td = {7: '560 × 580 × 950 mm', 8: '600 × 620 × 980 mm', 10: '640 × 670 × 1000 mm'}
    base = ['Seven programs on one dial. Pick one and it sets the temperature, spin and water for you', 'Change the temperature, spin or water with one button each', 'Weighs the load and uses only the water it needs',
            'Direct-drive motor with no belt to wear out', 'Delay start, set with one button', 'Plain fault codes, explained on a sticker inside the door',
            'Hot and cold water inlets, so solar hot water gets used']
    for kg in (7, 8, 10):
        for t in (ESS, EXT):
            e = t == ESS
            out.append(V(nm(f'{kg} kg front-load washing machine', t), {'type': 'Front load', 'size': f'{kg} kg', 'range': t}, 'washer',
                f'{kg} kg drum. One dial, a plain screen and real buttons.' if e else 'The same machine, with a drum light and automatic dosing.',
                [['Capacity', f'{kg} kg'], ['Suits', SUITS[kg]], ['Programs', '7 on one dial'], ['Temperature', 'Cold, 30, 40, 50, 60, 70, 80 or 90°'], ['Spin', 'No spin, 400, 600, 800, 1000, 1200 or 1400 rpm'], ['Water', 'Auto, or add more'], ['Controls', 'Dial, LED screen and sealed push buttons'], ['Size (W × D × H)', fd[kg]],
                 ['Motor', 'Brushless, direct drive'], ['Load sensing', 'Yes'], ['Drum light', 'No' if e else 'Yes'], ['Automatic dosing', 'No' if e else 'Yes, liquid and softener, with pre-wash. Dose: auto, less or more'],
                 ['Energy rating (target)', '5 stars'], ['Water rating (target)', '5 stars'], ['Power', '230 V / 50 Hz / 10 A plug'], ['Cabinet', 'Powder-coated steel, screwed not glued']],
                base if e else [SAME, 'Drum light, so you can find the last sock', 'Automatic dosing: fill the tanks with liquid and softener about once a month',
                                'Pre-wash button, with its own dose, for the really dirty loads'], 1))
    for kg in (7, 8, 10):
        out.append(V(f'{kg} kg top-load washing machine', {'type': 'Top load', 'size': f'{kg} kg'}, 'toploader', f'{kg} kg steel tub. One dial, a plain screen and real buttons.',
            [['Capacity', f'{kg} kg'], ['Suits', SUITS[kg]], ['Programs', '7 on one dial'], ['Temperature', 'Cold, 30, 40, 50 or 60°'], ['Spin', 'No spin, 400, 600, 800 or 1000 rpm'], ['Water', 'Auto, or add more'], ['Controls', 'Dial, LED screen and sealed push buttons'], ['Size (W × D × H)', td[kg]],
             ['Motor', 'Brushless, direct drive'], ['Load sensing', 'Yes'], ['Lid', 'Soft-close glass'], ['Energy rating (target)', '4 stars'], ['Water rating (target)', '4 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
            ['Seven programs on one dial. Pick one and it sets the temperature, spin and water for you', 'Change the temperature, spin or water with one button each', 'Weighs the load and uses only the water it needs', 'Direct-drive motor with no belt to wear out',
             'Lid you can open mid-cycle to add the sock you dropped', 'Hot and cold water inlets, so solar hot water gets used'], 1))
    return out


def heatpumps():
    out = []
    d = {7: '600 × 600 × 850 mm', 8: '600 × 620 × 850 mm', 10: '600 × 660 × 850 mm'}
    for kg in (7, 8, 10):
        for t in (ESS, EXT):
            e = t == ESS
            out.append(V(nm(f'{kg} kg heat pump dryer', t), {'size': f'{kg} kg', 'range': t}, 'dryer',
                f'{kg} kg. Three heats, one dial, no vent needed.' if e else 'The same dryer, with a drum light.',
                [['Capacity', f'{kg} kg'], ['Suits', SUITS[kg]], ['Type', 'Heat pump, no vent needed'], ['Settings', 'Hot, Warm, Cool and a timer, on one dial'], ['Controls', 'Dial, LED screen and sealed push buttons'], ['Size (W × D × H)', d[kg]],
                 ['Stops when dry', 'Yes, it senses the moisture'], ['Door', 'Hinge swaps to either side'], ['Drum light', 'No' if e else 'Yes'],
                 ['Water', 'Tank or drain hose, both in the box'], ['Energy rating (target)', '9 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
                ['Hot, Warm or Cool on one dial, and it stops by itself when the clothes are dry', 'A plain timer for when you just want 30 or 60 minutes', 'Lint filter and condenser filter both pull out by hand',
                 'Door hinge swaps to either side', 'Uses well under half the power of a vented dryer'] if e else [SAME, 'Drum light, so nothing gets left behind'], 1, ['stack']))
    return out


def vented():
    d = {5: '600 × 480 × 690 mm', 7: '600 × 560 × 850 mm', 8: '600 × 590 × 850 mm', 10: '600 × 650 × 850 mm'}
    return [V(f'{kg} kg vented dryer', {'size': f'{kg} kg'}, 'dryer', f'{kg} kg. Cheap to buy and quick to dry.',
        [['Capacity', f'{kg} kg'], ['Suits', SUITS[kg]], ['Type', 'Vented, front or rear'], ['Size (W × D × H)', d[kg]], ['Controls', 'Timer dial and 3 heat settings'],
         ['Mounting', 'Floor, or wall with the wall bracket'], ['Energy rating (target)', '2 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
        ['One timer dial and three heat settings', 'Hangs on the wall, upside down if you like, with the wall bracket', 'Lint filter in the door, cleaned in seconds', 'Element, belt and motor all swap with one screwdriver'], 1, ['wallbracket']) for kg in (5, 7, 8, 10)]


LAUNDRY = {'key': 'laundry', 'title': 'Laundry', 'long': 'Laundry, cleaning and ironing',
 'blurb': 'Washing machines and dryers in the sizes Australians actually buy, plus the cleaning and ironing basics. One dial, steel cabinets, and every part for sale.',
 'doesnt': ['Ask you to make an account or install an app', 'Send usage data anywhere', 'Lock out parts or detergent from other brands', 'Charge you later for programs it already has'],
 'families': [
  {'id': 'washing-machines', 'sec': 'Washing and drying', 'title': 'Washing machines', 'sum': 'Front or top load · 7, 8 and 10 kg', 'tile': ['washer', 'toploader'], 'fw': 1,
   'blurb': 'Front load or top load, in the three sizes most households buy.',
   'dims': [dim('type', 'Front load or top load?', {'Front load': 'Gentle on clothes and light on water. Stacks under a dryer.', 'Top load': 'Faster cycles and no bending down. Uses more water.'}, True),
            dim('size', SIZE_Q, {'7 kg': '1 to 3 people', '8 kg': '3 to 4 people. The size most households buy.', '10 kg': '5 or more people, or big doonas'}), RANGE],
   'parts': [['Door or lid seal', 'Easy · 15 min'], ['Drain pump', 'Easy · 20 min'], ['Drive belt (belt-drive models)', 'Easy · 20 min'], ['Control board', 'Medium · 30 min'], ['Program dial and knob', 'Easy · 10 min']],
   'variants': washers()},
  {'id': 'heat-pump-dryers', 'sec': 'Washing and drying', 'title': 'Heat pump dryers', 'sum': '7, 8 and 10 kg', 'tile': ['dryer'], 'fw': 1,
   'blurb': 'The cheapest dryers to run, and they need no vent, so they go anywhere.',
   'dims': [dim('size', SIZE_Q, {'7 kg': '1 to 3 people', '8 kg': '3 to 4 people', '10 kg': '5 or more people'}), RANGE],
   'parts': [['Lint filter', 'Easy · 1 min'], ['Door seal', 'Easy · 10 min'], ['Drum belt', 'Medium · 40 min'], ['Water tank', 'Easy · 1 min'], ['Control board', 'Medium · 30 min']],
   'variants': heatpumps()},
  {'id': 'vented-dryers', 'sec': 'Washing and drying', 'title': 'Vented dryers', 'sum': '5, 7, 8 and 10 kg', 'tile': ['dryer'], 'fw': 1,
   'blurb': 'The simple, low-cost dryer. It costs more to run, so it suits people who only dry now and then.',
   'dims': [dim('size', SIZE_Q, {'5 kg': '1 to 2 people. The small one for the wall.', '7 kg': '1 to 3 people', '8 kg': '3 to 4 people', '10 kg': '5 or more people'})],
   'parts': [['Heating element', 'Medium · 30 min'], ['Drum belt', 'Easy · 20 min'], ['Lint filter', 'Easy · 1 min'], ['Door switch', 'Easy · 10 min'], ['Timer dial', 'Easy · 10 min']],
   'variants': vented()},
  {'id': 'stick-vacuums', 'sec': 'Cleaning', 'title': 'Stick vacuum', 'sum': 'Cordless, 70 minutes', 'tile': ['vacuum'], 'fw': 0,
   'blurb': 'Cordless, with a battery that clips out when it wears out.',
   'doesnt': ['Use a battery you can’t change', 'Need filters only we sell', 'Hide screws under glued panels', 'Stop working when a newer one comes out'],
   'dims': [RANGE],
   'parts': [['Battery pack', 'Easy · 1 min'], ['Filter set', 'Easy · 1 min'], ['Floor head', 'Easy · 1 min'], ['Brush roll', 'Easy · 2 min'], ['Charger', 'Easy · 1 min']],
   'variants': [
    V('Stick vacuum', {'range': ESS}, 'vacuum', 'Cordless, with a battery that clips out.', [['Run time', 'Up to 45 minutes'], ['Battery', 'Clip-out pack, sold separately too'], ['Bin', '0.6 L, washable'], ['Filter', 'Washable, standard size'], ['Charging', 'USB-C'], ['Weight', '2.6 kg']],
      ['Three power levels on one switch', 'Battery clips out, so a worn one is a 5 second swap', 'Washable filter and bin', 'Charges over USB-C with any decent charger']),
    V('Stick vacuum Extra', {'range': EXT}, 'vacuum', 'A bigger battery, a stronger motor and a second floor head.', [['Run time', 'Up to 70 minutes'], ['Battery', 'Larger clip-out pack, fits the Essential too'], ['Bin', '0.8 L, washable'], ['Filter', 'Washable, standard size'], ['Floor heads', 'Carpet head and soft hard-floor head'], ['Charging', 'USB-C'], ['Weight', '2.9 kg']],
      [SAME, 'Runs for up to 70 minutes', 'Stronger motor for carpet and pet hair', 'Second soft head for hard floors'])]},
  {'id': 'barrel-vacuums', 'sec': 'Cleaning', 'title': 'Barrel vacuum', 'sum': 'Corded and bagged', 'tile': ['vacuum:Barrel'], 'fw': 0,
   'blurb': 'Corded, bagged and strong. The one that lasts.',
   'doesnt': ['Need bags only we sell', 'Use odd-sized tools', 'Hide screws under glued panels', 'Stop working when a newer one comes out'],
   'dims': [],
   'parts': [['Motor brushes', 'Medium · 20 min'], ['Power cord', 'Medium · 20 min'], ['Hose', 'Easy · 2 min'], ['Floor head', 'Easy · 1 min'], ['Filter set', 'Easy · 1 min']],
   'variants': [V('Barrel vacuum', {}, 'vacuum', 'Corded, bagged and strong. The one that lasts.', [['Power', '1400 W'], ['Bag', '3 L, standard size sold everywhere'], ['Cord', '8 m, replaceable'], ['Hose', 'Standard 32 mm fittings'], ['Weight', '5.2 kg']],
      ['One power dial', 'Takes standard bags and 32 mm tools from any brand', 'Motor brushes and cord are replaceable', 'Metal wand that doesn’t snap'])]},
  {'id': 'steam-mops', 'sec': 'Cleaning', 'title': 'Steam mops', 'sum': 'Pad or rotary', 'tile': ['steammop', 'steammop:Rotary'], 'fw': 0,
   'blurb': 'Two steam mops. One with a flat pad, and one with two spinning pads that scrub for you.',
   'doesnt': ['Need pads only we sell', 'Need cleaning chemicals', 'Use a sealed tank you can’t descale', 'Snap at the handle'],
   'dims': [dim('type', 'Which one?', {'Steam mop': 'A flat pad. Light and simple.', 'Rotary steam mop': 'Two spinning pads that scrub as they steam.'}, True)], 'parts': [],
   'variants': [
    V('Steam mop', {'type': 'Steam mop'}, 'steammop', 'Steam from tap water, ready in 30 seconds.', [['Power', '1500 W'], ['Tank', '400 mL, lifts out'], ['Heat-up', 'About 30 seconds'], ['Steam', 'Low, medium and high, on a dial'], ['Pads', '3 washable pads in the box'], ['Cord', '6 m, replaceable']],
      ['One steam dial and a trigger', 'Uses plain tap water, no chemicals', 'Washable pads that go in the washing machine', 'Descales with vinegar, no cartridges']),
    V('Rotary steam mop', {'type': 'Rotary steam mop'}, 'steammop', 'Two spinning pads that scrub while they steam.', [['Power', '1600 W'], ['Tank', '450 mL, lifts out'], ['Heat-up', 'About 30 seconds'], ['Steam', 'Low, medium and high, on a dial'], ['Pads', '2 spinning pads, with 2 spare pairs in the box'], ['Cord', '6 m, replaceable']],
      ['Two pads spin to scrub off dried-on mess', 'One steam dial and a trigger', 'Uses plain tap water, no chemicals', 'Washable pads that go in the washing machine', 'Pad motors unclip and swap by hand'])]},
  {'id': 'ironing-and-steaming', 'sec': 'Ironing', 'title': 'Ironing and steaming', 'sum': 'Steam iron · garment steamer', 'tile': ['iron', 'steamer'], 'fw': 0,
   'blurb': 'A steam iron for the board, and a garment steamer for clothes on the hanger. Buy either one.',
   'doesnt': ['Need cartridges or special water', 'Use a cord you can’t replace', 'Have a screen', 'Get thrown out over a worn thermostat'],
   'dims': [dim('type', 'Which one?', {'Steam iron': 'For shirts on the board.', 'Garment steamer': 'For suits, dresses and curtains on the hanger.'}, True)], 'parts': [],
   'variants': [
    V('Steam iron', {'type': 'Steam iron'}, 'iron', 'Heats up, makes steam, presses clothes.', [['Power', '2400 W'], ['Tank', '350 mL'], ['Soleplate', 'Stainless steel'], ['Controls', 'Temperature dial and a steam button'], ['Cord', '2.5 m, replaceable'], ['Safety', 'Auto-off after 8 minutes flat']],
      ['One temperature dial and a steam button', 'Turns itself off if you leave it', 'Descales with vinegar, no cartridges', 'Cord and thermostat can be replaced']),
    V('Garment steamer', {'type': 'Garment steamer'}, 'steamer', 'An upright steamer for clothes on the hanger.', [['Power', '1800 W'], ['Tank', '1.5 L, lifts off. About 45 minutes of steam'], ['Heat', 'Low and high, on a dial'], ['Stand', 'Steel telescopic pole with a hanger bar'], ['Cord', 'Replaceable'], ['Safety', 'Turns off when the tank is empty']],
      ['Steams suits, dresses and curtains on the hanger', 'One dial: off, low, high', 'Descales with vinegar, no cartridges', 'Hose, head and pole all unscrew and swap'])]},
 ]}

# ============================== KITCHEN ==============================
FUNCS = '4: fan bake, bake, grill, fan grill'


def oven(name, a, kind, cap, dims_, funcs, line, does):
    return V(name, a, kind, line, [['Capacity', cap], ['Functions', funcs], ['Size (W × H × D)', dims_], ['Fits', 'Standard Australian cabinet cut-out'], ['Controls', 'Knobs and a simple timer'],
                                   ['Door', 'Triple glazed, lifts off for cleaning'], ['Connection', 'Hardwired by a licensed electrician']], does, 1)


HOOD_FOR = {30: 60, 60: 90, 90: 90}


def cooktops():
    out = []
    kw = {30: 3.7, 60: 7.4, 90: 11.1}; zones = {30: 2, 60: 4, 90: 5}; kind = {30: 'cooktop2', 60: 'cooktop', 90: 'cooktop5'}
    what = {30: 'Two zones for a small kitchen, granny flat or caravan.', 60: 'The standard four zones. Fits a 60 cm bench cut-out.', 90: 'Five zones with a long centre zone for big pans.'}
    for w in (30, 60, 90):
        for t in (ESS, EXT):
            e = t == ESS; z = zones[w]
            tip = f'<strong>Pair it with a {HOOD_FOR[w]} cm rangehood.</strong> A rangehood should be wider than the cooktop under it, so steam and smoke don’t get past the sides.' + (' At 90 cm, a 90 cm rangehood still does the job.' if w == 90 else '') + ' <a href="@/kitchen/rangehoods/">See rangehoods →</a>'
            out.append(V(nm(f'{w} cm induction cooktop', t), {'size': f'{w} cm', 'range': t}, kind[w],
                what[w] if e else f'{z} zones with timers, boost and zones that join together.',
                [['Zones', str(z)], ['Width', f'{w} cm'], ['Total power', f'{kw[w]} kW'], ['Controls', 'One knob per zone' if e else 'One knob per zone, each with its own timer'],
                 ['Boost', 'No' if e else 'Yes, on every zone'], ['Joining zones', 'No' if e else 'Yes, for a griddle or a long pan'],
                 ['Surface', 'Flat glass, wipes clean'], ['Safety', 'Pan detection, child lock, hot-surface lights'], ['Connection', 'Hardwired by a licensed electrician']],
                [f'{z} zones, one knob each', 'Turns itself off when you lift the pan', 'Each zone’s coil and board swap separately', 'Real knobs that work with wet hands'] if e else
                [SAME, 'A timer on every zone that turns it off when it’s done', 'Boost for boiling a big pot fast', 'Two zones join into one for a griddle or long pan'], 0, tip=tip))
    return out


def hoods():
    out = []
    flow = {(60, ESS): 600, (60, EXT): 800, (90, ESS): 800, (90, EXT): 1000}
    fits = {60: 'a 30 cm cooktop', 90: 'a 60 cm or 90 cm cooktop'}
    for w in (60, 90):
        for t in (ESS, EXT):
            e = t == ESS; f = flow[(w, t)]
            tip = f'<strong>This is the size for {fits[w]}.</strong> A rangehood should be wider than the cooktop under it, so steam and smoke don’t get past the sides. <a href="@/kitchen/induction-cooktops/">See cooktops →</a>'
            out.append(V(nm(f'{w} cm rangehood', t), {'size': f'{w} cm', 'range': t}, 'rangehood',
                f'{f} m³ an hour, three speeds, metal filters.' if e else f'{f} m³ an hour, quieter, with a run-on timer.',
                [['Width', f'{w} cm'], ['Goes over', fits[w][0].upper() + fits[w][1:]], ['Airflow', f'{f} m³/h'], ['Speeds', '3, on push buttons' if e else '4, on push buttons'], ['Noise', 'From 52 dB' if e else 'From 44 dB'],
                 ['Filters', 'Metal mesh, dishwasher safe'], ['Lights', 'Standard LED globes you can buy anywhere'], ['Ducting', 'Ducted outside or recirculating']],
                ['Three speeds and a light switch', 'Metal filters that go in the dishwasher', 'Standard light globes, not a sealed strip', 'Fan motor comes out with four screws'] if e else
                [SAME, 'Quieter motor that moves more air', 'Run-on timer clears the air, then turns itself off', 'A fourth, flat-out speed for searing'], 0, tip=tip))
    return out


def dishwashers():
    out = []
    for w, places, d in ((60, (14, 15), '598 × 600 × 845 mm'), (45, (10, 10), '448 × 600 × 845 mm')):
        for i, t in enumerate((ESS, EXT)):
            e = t == ESS
            out.append(V(nm(f'{w} cm dishwasher', t), {'size': f'{w} cm', 'range': t}, 'dishwasher' if w == 60 else 'slimdishwasher',
                f'{places[i]} place settings.' if e else f'{places[i]} place settings, quiet, with a cutlery tray and a clean front.',
                [['Capacity', f'{places[i]} place settings'], ['Size (W × D × H)', d], ['Programs', '6 on one dial' if e else '8 on one dial'], ['Noise', '47 dB' if e else '43 dB'],
                 ['Energy rating (target)', ('4 stars' if w == 60 else '3.5 stars') if e else ('4.5 stars' if w == 60 else '4 stars')], ['Water rating (target)', '4.5 stars' if e else '5 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
                ['Six programs on one dial, including a 30 minute quick wash', 'Takes any detergent: tablets, powder or liquid', 'Filter twists out for a rinse', 'Racks, wheels and spray arms sold one at a time'] if e else
                [SAME, 'Third rack on top for cutlery', 'Door pops open at the end to dry without heat', 'Quieter at 43 dB'], 1))
    return out


def fridges():
    out = []
    size = {200: ('500 × 550 × 1420 mm', '1 person', 50), 250: ('550 × 600 × 1450 mm', '1 to 2 people', 60), 350: ('600 × 660 × 1680 mm', '2 to 3 people', 90),
            450: ('700 × 720 × 1720 mm', '3 to 4 people', 120), 520: ('790 × 730 × 1750 mm', '4 to 5 people', 150), 620: ('900 × 740 × 1780 mm', '6 to 8 people', 190)}
    types = (('Freezer on top', 'topfridge', (200, 250, 350, 450), 'fridge, freezer on top'),
             ('Freezer on the bottom', 'fridge', (250, 350, 450, 520), 'fridge, freezer on the bottom'),
             ('Two doors', 'frenchfridge', (520, 620), 'two-door fridge, freezer on the bottom'))
    for tname, kind, sizes, label in types:
        for L in sizes:
            d, suits, fz = size[L]
            for t in (ESS, EXT):
                e = t == ESS
                out.append(V(nm(f'{L} L {label}', t), {'type': tname, 'size': f'{L} L', 'range': t}, kind,
                    f'{L} L for {suits}. Two dials, no dispenser.' if e else f'{L} L for {suits}. Quieter, brighter and cheaper to run.',
                    [['Total capacity', f'{L} L'], ['Freezer', f'{fz} L'], ['Suits', suits[0].upper() + suits[1:]], ['Size (W × D × H)', d], ['Cooling', 'Frost free'],
                     ['Compressor', 'Standard size, any fridge mechanic can swap it' if e else 'Inverter, standard mount, any fridge mechanic can swap it'],
                     ['Water or ice dispenser', 'No'], ['Energy rating (target)', '4 stars' if e else '4.5 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
                    ['One temperature dial for the fridge, one for the freezer', 'Door seals pull out and press back in, no tools', 'Shelves and drawers sold one at a time',
                     'Doors swap to open from either side' if kind != 'frenchfridge' else 'Fits a standard 90 cm fridge gap'] if e else
                    [SAME, 'Quieter inverter compressor that uses less power', 'Door-open beeper and brighter LED lighting', 'Full-width glass shelves and soft-close drawers'], 1))
    return out


def convertibles():
    out = []
    d = {45: ('440 × 470 × 500 mm', 'Desk size, for a bedroom or office.', 'cube'), 90: ('480 × 500 × 840 mm', 'Bar-fridge size. Fits under a bench.', 'cube'),
         130: ('550 × 560 × 850 mm', 'Underbench size, for a second fridge or freezer.', 'cube'), 240: ('550 × 600 × 1450 mm', 'Upright, for the garage or laundry.', 'uprightfreezer'),
         380: ('600 × 680 × 1850 mm', 'Full height. Pair two for a side-by-side.', 'uprightfreezer')}
    for L, (dm, line, kind) in d.items():
        out.append(V(f'{L} L fridge or freezer', {'size': f'{L} L', 'door': 'Solid door'}, kind, line,
            [['Capacity', f'{L} L'], ['Mode', 'Fridge or freezer, one switch inside'], ['Door', 'Solid steel, reversible'], ['Size (W × D × H)', dm], ['Energy rating (target)', '3 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
            ['One switch turns it from a fridge into a freezer', 'One temperature dial', 'Door swaps to open from either side', 'Runs happily in a hot shed or garage'], 1))
        if L in (90, 130):
            out.append(V(f'{L} L glass-door fridge', {'size': f'{L} L', 'door': 'Glass door'}, 'barfridge', 'See what’s inside without opening the door. Fridge only.',
                [['Capacity', f'{L} L'], ['Mode', 'Fridge only'], ['Door', 'Double-glazed glass, reversible'], ['Light', 'LED with its own switch'], ['Size (W × D × H)', dm], ['Energy rating (target)', '2.5 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
                ['One temperature dial', 'Light with its own on and off switch', 'Adjustable wire shelves', 'Quiet enough for a living room or bar'], 1))
    return out


def sized(base, kind, sizes, unit, line, specs, does, mod=0):
    """One-version products that only differ by size. sizes: {value: extra spec rows}."""
    return [V(f"{s.replace(' cup', '-cup')} {base}", {'size': s}, kind, line(s), [list(x) for x in rows] + specs, does, mod) for s, rows in sizes.items()]


KITCHEN = {'key': 'kitchen', 'title': 'Kitchen', 'long': 'Kitchen',
 'blurb': 'Ovens, cooktops, dishwashers, fridges, freezers and the benchtop basics. Standard Australian sizes, so they fit the gap you already have.',
 'doesnt': ['Need an account, an app or Wi-Fi', 'Show ads or suggest recipes', 'Have a water or ice dispenser to leak and break', 'Lock you into our parts or our repairers'],
 'families': [
  {'id': 'wall-ovens', 'sec': 'Cooking', 'title': 'Wall ovens', 'sum': '60 cm, 60 cm double and 90 cm', 'tile': ['oven', 'doubleoven'], 'fw': 1,
   'blurb': '60 cm is the standard Australian wall oven. 90 cm is for big families and big roasts.',
   'dims': [dim('size', SIZE_Q, {'60 cm': 'The standard. 72 L, fits almost every kitchen.', '60 cm double': 'Two ovens in one tall cut-out.', '90 cm': '125 L. Two full trays side by side.'}, True), RANGE],
   'parts': [['Fan element', 'Medium · 30 min'], ['Grill element', 'Easy · 15 min'], ['Door seal', 'Easy · 5 min'], ['Fan motor', 'Medium · 40 min'], ['Knob set', 'Easy · 2 min']],
   'variants': [
    oven('60 cm wall oven', {'size': '60 cm', 'range': ESS}, 'oven', '72 L', '595 × 595 × 570 mm', FUNCS, '72 L, four functions, three knobs.', ['Four cooking functions on one knob', 'Temperature on a second knob, timer on a third', 'Telescopic shelf runners', 'Elements and fan come out from the front', 'Door lifts off so you can clean it in the sink']),
    oven('60 cm wall oven Extra', {'size': '60 cm', 'range': EXT}, 'oven', '72 L', '595 × 595 × 570 mm', FUNCS, 'The same oven, and it cleans itself.', [SAME, 'Cleans itself by burning spills to ash (pyrolytic)', 'Soft-close door']),
    oven('60 cm double wall oven', {'size': '60 cm double'}, 'doubleoven', '72 L and 46 L', '595 × 888 × 570 mm', FUNCS + ', in each oven', 'Two ovens in one tall cut-out.', ['Two separate ovens, each with its own knobs', 'Cook a roast and a dessert at different temperatures', 'Main oven cleans itself (pyrolytic)', 'Both doors lift off for cleaning']),
    oven('90 cm wall oven', {'size': '90 cm'}, 'wideoven', '125 L', '895 × 595 × 570 mm', FUNCS, '125 L for big families and big trays.', ['Fits two full-size trays side by side', 'Two fans for even heat across the width', 'Cleans itself (pyrolytic)', 'Telescopic runners on three shelf levels'])]},
  {'id': 'freestanding-ovens', 'sec': 'Cooking', 'title': 'Freestanding ovens', 'sum': '60 and 90 cm, induction top', 'tile': ['freestanding'], 'fw': 1,
   'blurb': 'An oven and an induction cooktop in one. Slides into the gap where the old stove was.',
   'dims': [dim('size', SIZE_Q, {'60 cm': '4 zones and a 72 L oven. The standard.', '90 cm': '5 zones and a 125 L oven.'}, True)], 'parts': [],
   'variants': [V(f'{w} cm freestanding oven', {'size': f'{w} cm'}, 'freestanding', f'{z} induction zones on top, a {cap} oven underneath.',
        [['Cooktop', f'{z} induction zones, one knob each'], ['Oven', cap], ['Functions', FUNCS], ['Size (W × D × H)', f'{w * 10} × 600 × 900 mm'], ['Controls', 'Knobs, an LED screen and sealed push buttons'], ['Drawer', 'Storage drawer underneath'], ['Connection', 'Hardwired by a licensed electrician']],
        ['One knob for each cooking zone', 'Four oven functions on one knob, temperature on another', 'Oven door lifts off for cleaning', 'Cooktop, oven elements and fan all come out from the front or top'], 1) for w, z, cap in ((60, 4, '72 L'), (90, 5, '125 L'))]},
  {'id': 'induction-cooktops', 'sec': 'Cooking', 'title': 'Induction cooktops', 'sum': '30, 60 and 90 cm', 'tile': ['cooktop'], 'fw': 1,
   'blurb': 'Fast, safe and easy to clean. Every zone has its own knob.',
   'doesnt': ['Use touch sliders that fail with wet hands', 'Need Wi-Fi, an app or an account', 'Beep at you for no reason', 'Pair zones to one control board'],
   'dims': [dim('size', SIZE_Q, {'30 cm': '2 zones', '60 cm': '4 zones. The standard.', '90 cm': '5 zones, with a long one in the middle'}, True), RANGE],
   'parts': [['Zone coil', 'Medium · 30 min'], ['Zone power board', 'Medium · 40 min'], ['Glass top', 'Medium · 30 min'], ['Knob', 'Easy · 1 min'], ['Cooling fan', 'Easy · 20 min']],
   'variants': cooktops()},
  {'id': 'rangehoods', 'sec': 'Cooking', 'title': 'Rangehoods', 'sum': '60 and 90 cm', 'tile': ['rangehood'], 'fw': 0,
   'blurb': 'Go one size wider than your cooktop: 60 cm over a 30 cm cooktop, and 90 cm over a 60 or 90 cm cooktop.',
   'dims': [dim('size', SIZE_Q, {'60 cm': 'For a 30 cm cooktop', '90 cm': 'For a 60 cm or 90 cm cooktop'}), RANGE],
   'parts': [['Mesh filter', 'Easy · 1 min'], ['Fan motor', 'Medium · 30 min'], ['Switch panel', 'Easy · 15 min'], ['Light globe', 'Easy · 1 min'], ['Carbon filter', 'Easy · 2 min']],
   'variants': hoods()},
  {'id': 'microwaves', 'sec': 'Cooking', 'title': 'Microwaves', 'sum': '25 and 34 L', 'tile': ['microwave'], 'fw': 0,
   'blurb': 'Two dials and a door handle.',
   'dims': [dim('size', SIZE_Q, {'25 L': '900 W. Fits a dinner plate.', '34 L': '1100 W. Fits a big casserole dish.'})],
   'parts': [['Turntable plate', 'Easy · 1 min'], ['Door latch', 'Medium · 20 min'], ['Light globe', 'Easy · 10 min'], ['Timer dial', 'Medium · 20 min'], ['Magnetron', 'Licensed technician']],
   'variants': [
    V('25 L microwave', {'size': '25 L'}, 'microwave', '900 W. One dial for power, one for time.', [['Capacity', '25 L'], ['Power', '900 W'], ['Controls', 'Two dials'], ['Turntable', '27 cm glass'], ['Size (W × D × H)', '485 × 400 × 290 mm']], ['Power dial and time dial, nothing else', 'A real door handle, not a button that wears out', 'Bell when it’s done', 'Fits a dinner plate with room to spare']),
    V('34 L microwave', {'size': '34 L'}, 'microwave', '1100 W. One dial for power, one for time.', [['Capacity', '34 L'], ['Power', '1100 W'], ['Controls', 'Two dials'], ['Turntable', '34 cm glass'], ['Size (W × D × H)', '525 × 440 × 320 mm']], ['Power dial and time dial, nothing else', 'A real door handle, not a button that wears out', 'Bell when it’s done', 'Fits a large casserole dish'])]},
  {'id': 'dishwashers', 'sec': 'Cleaning up', 'title': 'Dishwashers', 'sum': '60 cm and 45 cm slimline', 'tile': ['dishwasher', 'slimdishwasher'], 'fw': 1,
   'blurb': 'Full size for families, slimline for small kitchens.',
   'dims': [dim('size', SIZE_Q, {'60 cm': 'Full size. 3 to 5 people.', '45 cm': 'Slimline. 1 to 2 people, or a small kitchen.'}, True), RANGE],
   'parts': [['Door seal', 'Easy · 10 min'], ['Spray arm', 'Easy · 1 min'], ['Drain pump', 'Easy · 20 min'], ['Basket wheels', 'Easy · 1 min'], ['Heating element', 'Medium · 40 min']],
   'variants': dishwashers()},
  {'id': 'fridges', 'sec': 'Fridges and freezers', 'title': 'Fridges', 'sum': 'Three layouts · 200 to 620 L', 'tile': ['topfridge', 'fridge', 'frenchfridge'], 'fw': 1,
   'blurb': 'Pick where you want the freezer, then the size. From one person up to a household of eight. No water dispensers.',
   'dims': [dim('type', 'Where do you want the freezer?', {'Freezer on top': 'The classic. Cheapest to buy.', 'Freezer on the bottom': 'Fresh food at eye level.', 'Two doors': 'For big households. Fits a 90 cm gap.'}, True),
            dim('size', SIZE_Q, {'200 L': '1 person', '250 L': '1 to 2 people', '350 L': '2 to 3 people', '450 L': '3 to 4 people', '520 L': '4 to 5 people', '620 L': '6 to 8 people'}), RANGE],
   'parts': [['Door seal', 'Easy · 10 min'], ['Thermostat', 'Medium · 20 min'], ['Shelf or drawer', 'Easy · 1 min'], ['Fan motor', 'Medium · 30 min'], ['Compressor', 'Licensed technician']],
   'variants': fridges()},
  {'id': 'fridge-or-freezers', 'sec': 'Fridges and freezers', 'title': 'Fridge-or-freezers', 'sum': '45 to 380 L · solid or glass door', 'tile': ['cube', 'uprightfreezer', 'barfridge'], 'fw': 1,
   'blurb': 'One box that can be a fridge or a freezer, from desk size to full height. The glass-door ones are fridges for drinks.',
   'dims': [dim('size', SIZE_Q, {'45 L': 'Desk size', '90 L': 'Bar-fridge size', '130 L': 'Underbench', '240 L': 'Upright', '380 L': 'Full height'}),
            dim('door', 'Solid door or glass door?', {'Solid door': 'Fridge or freezer, with one switch.', 'Glass door': 'Fridge only. See what’s inside.'}, True)],
   'parts': [['Door seal', 'Easy · 10 min'], ['Thermostat', 'Medium · 20 min'], ['Shelf', 'Easy · 1 min'], ['Door hinge set', 'Easy · 15 min'], ['Compressor', 'Licensed technician']],
   'variants': convertibles()},
  {'id': 'chest-freezers', 'sec': 'Fridges and freezers', 'title': 'Chest freezers', 'sum': '140 to 500 L · freezer or fridge', 'tile': ['chestfreezer'], 'fw': 1,
   'blurb': 'The cheapest way to keep a lot of food cold. Every one runs as a freezer or a fridge.',
   'dims': [dim('size', SIZE_Q, {'140 L': 'A couple, or overflow', '200 L': 'A small family', '320 L': 'A family that buys in bulk', '500 L': 'A whole beast, or a shop'})],
   'parts': [['Lid seal', 'Easy · 15 min'], ['Thermostat', 'Medium · 20 min'], ['Wire basket', 'Easy · 1 min'], ['Lid hinge', 'Easy · 15 min'], ['Compressor', 'Licensed technician']],
   'variants': [V(f'{L} L chest freezer or fridge', {'size': f'{L} L'}, 'chestfreezer', f'{L} L. Runs as a freezer or a fridge.',
        [['Capacity', f'{L} L'], ['Mode', 'Freezer or fridge, one switch'], ['Size (W × D × H)', d], ['Baskets', '2 lift-out wire baskets'], ['Lid', 'Counterbalanced, lockable'], ['Energy rating (target)', '3.5 stars'], ['Power', '230 V / 50 Hz / 10 A plug']],
        ['One switch turns it from a freezer into a fridge', 'One dial for temperature', 'Drain plug at the front for easy defrosting', 'Lid lock and a power-on light you can see from across the shed'], 1)
        for L, d in ((140, '730 × 560 × 850 mm'), (200, '940 × 560 × 850 mm'), (320, '1120 × 700 × 850 mm'), (500, '1650 × 740 × 850 mm'))]},
  {'id': 'kettles', 'sec': 'Benchtop', 'title': 'Kettles', 'sum': 'Steel or glass · 1 L and 1.7 L', 'tile': ['kettle', 'kettle:glass'], 'fw': 1,
   'blurb': 'A steel one, or a glass one with a light so you can watch it boil. Two sizes of each.',
   'doesnt': ['Need an app to boil water', 'Have a screen', 'Use a sealed base you can’t open', 'Hide the element under plastic'],
   'dims': [dim('type', 'Steel or glass?', {'Steel': 'Stainless steel, inside and out.', 'Glass': 'See the water boil. Level marks you can read, and a light.'}, True), dim('size', SIZE_Q, {'1 L': 'One or two cups at a time', '1.7 L': 'The family size'})], 'parts': [],
   'variants': [V(f'{L} L {mat.lower()} kettle', {'type': mat, 'size': f'{L} L'}, 'kettle', ('Stainless steel. ' if mat == 'Steel' else 'Glass, with a light. ') + ('For one or two cups.' if L == 1 else 'The family size.'),
        [['Capacity', f'{L} L'], ['Body', 'Stainless steel' if mat == 'Steel' else 'Glass with level marks and a light'], ['Power', '2200 W' if L == 1 else '2400 W'], ['Base', 'Cordless, turns either way'], ['Safety', 'Turns off at the boil, and if it’s empty'], ['Smart module', 'Fits under the base plate']],
        ['One switch. It boils and turns itself off', 'Wide lid, so you can get a hand in to clean it', 'Switch and element are held in with screws'] + (['Light comes on while it’s heating', 'Level marks you can actually read'] if mat == 'Glass' else ['Steel inside and out, with nothing to stain']) + ['With the smart module, Home Assistant can boil it for you in the morning'], 1)
        for mat in ('Steel', 'Glass') for L in (1, 1.7)]},
  {'id': 'toasters', 'sec': 'Benchtop', 'title': 'Toasters', 'sum': '2 and 4 slice', 'tile': ['toaster'], 'fw': 0,
   'blurb': 'A timer dial and a crumb tray.',
   'doesnt': ['Have a screen', 'Connect to anything', 'Have a bagel mode nobody uses', 'Get thrown out over a $5 switch'],
   'dims': [dim('size', 'How many slices?', {'2 slice': 'One timer dial', '4 slice': 'Two sides that work separately'})],
   'parts': [['Timer dial', 'Easy · 10 min'], ['Heating element', 'Medium · 20 min'], ['Power cord', 'Easy · 10 min'], ['Crumb tray', 'Easy · 1 min'], ['Lever and latch', 'Medium · 20 min']],
   'variants': [
    V('2-slice toaster', {'size': '2 slice'}, 'toaster', 'A timer dial and a crumb tray.', [['Slots', '2, wide enough for sourdough'], ['Power', '900 W'], ['Controls', 'Timer dial and a lever'], ['Crumb tray', 'Slides out']], ['Timer dial you can stop any time', 'Wide slots for thick bread', 'Crumb tray slides out', 'Elements and timer are replaceable']),
    V('4-slice toaster', {'size': '4 slice'}, 'toaster', 'Four slots, two dials.', [['Slots', '4, wide'], ['Power', '1800 W'], ['Controls', 'Two timer dials, two levers'], ['Crumb tray', 'Two, slide out']], ['Two sides that work separately', 'Wide slots for thick bread', 'Crumb trays slide out', 'Elements and timers are replaceable'])]},
  {'id': 'sandwich-presses', 'sec': 'Benchtop', 'title': 'Sandwich press', 'sum': '4 slice', 'tile': ['sandwichpress'], 'fw': 0,
   'blurb': 'Flat plates and a floating hinge.',
   'doesnt': ['Have a screen', 'Connect to anything', 'Use plates you can’t take off', 'Get thrown out over a $5 switch'],
   'dims': [], 'parts': [['Top plate', 'Easy · 1 min'], ['Bottom plate', 'Easy · 1 min'], ['Thermostat', 'Medium · 20 min'], ['Power cord', 'Easy · 10 min'], ['Hinge', 'Medium · 15 min']],
   'variants': [V('Sandwich press', {}, 'sandwichpress', 'Flat plates, floating hinge.', [['Plates', 'Flat, 4 slice, unclip for washing'], ['Power', '2000 W'], ['Hinge', 'Floating, for thick sandwiches']], ['Heats up, light goes green, presses sandwiches', 'Plates unclip for washing', 'Floating hinge for thick fillings', 'Stands on its end to store'])]},
  {'id': 'rice-cookers', 'sec': 'Benchtop', 'title': 'Rice cookers', 'sum': '4, 6, 8 and 10 cup', 'tile': ['ricecooker'], 'fw': 0,
   'blurb': 'One switch: cook, then keep warm. Same cooker, four sizes.',
   'doesnt': ['Have a screen', 'Connect to anything', 'Use a coated bowl that peels', 'Get thrown out over a $5 switch'],
   'dims': [dim('size', SIZE_Q, {'4 cup': '1 to 2 people', '6 cup': '2 to 4 people', '8 cup': '4 to 6 people', '10 cup': '6 or more, or meal prep'})],
   'parts': [['Bowl', 'Easy · 1 min'], ['Lid', 'Easy · 1 min'], ['Thermostat', 'Medium · 20 min'], ['Heating plate', 'Medium · 30 min'], ['Power cord', 'Easy · 1 min']],
   'variants': sized('rice cooker', 'ricecooker', {f'{c} cup': [['Capacity', f'{c} cups cooked'], ['Power', f'{w} W']] for c, w in ((4, 350), (6, 500), (8, 650), (10, 800))}, 'cup',
        lambda s: f'{s.split(" ")[0]} cups, one switch.', [['Bowl', 'Stainless steel, removable'], ['Controls', 'Cook and warm switch']],
        ['One switch: cook, then keep warm', 'Steel bowl with no coating to wear off', 'Lid and bowl go in the dishwasher', 'Thermostat and element are replaceable'])},
  {'id': 'slow-cookers', 'sec': 'Benchtop', 'title': 'Slow cookers', 'sum': '3.5, 5.5 and 7 L', 'tile': ['ricecooker'], 'fw': 0,
   'blurb': 'Low, high and warm. Same cooker, three sizes.',
   'doesnt': ['Have a screen', 'Connect to anything', 'Need a special bowl', 'Get thrown out over a $5 switch'],
   'dims': [dim('size', SIZE_Q, {'3.5 L': '1 to 3 people', '5.5 L': '4 to 6 people', '7 L': '6 or more, or a whole lamb shoulder'})],
   'parts': [['Ceramic bowl', 'Easy · 1 min'], ['Glass lid', 'Easy · 1 min'], ['Control dial', 'Easy · 10 min'], ['Heating band', 'Medium · 30 min'], ['Power cord', 'Easy · 10 min']],
   'variants': sized('slow cooker', 'ricecooker', {f'{L} L': [['Capacity', f'{L} L'], ['Power', f'{w} W']] for L, w in (('3.5', 200), ('5.5', 280), ('7', 340))}, 'L',
        lambda s: f'{s}. Low, high and warm.', [['Bowl', 'Ceramic, removable'], ['Controls', 'One dial: low, high, warm']],
        ['One dial with three settings', 'Ceramic bowl goes from cooker to table', 'Glass lid', 'Replacement bowls and lids for sale'])},
  {'id': 'air-fryers', 'sec': 'Benchtop', 'title': 'Air fryers', 'sum': '3, 5 and 7 L', 'tile': ['airfryer'], 'fw': 0,
   'blurb': 'Two dials and a steel basket. Same fryer, three sizes.',
   'doesnt': ['Have a screen', 'Connect to anything', 'Use a coated basket that peels', 'Get thrown out over a $5 switch'],
   'dims': [dim('size', SIZE_Q, {'3 L': '1 to 2 people', '5 L': '3 to 4 people', '7 L': '5 or more, or a whole chicken'})],
   'parts': [['Basket', 'Easy · 1 min'], ['Fan motor', 'Medium · 30 min'], ['Heating element', 'Medium · 30 min'], ['Timer dial', 'Easy · 10 min'], ['Power cord', 'Easy · 10 min']],
   'variants': sized('air fryer', 'airfryer', {f'{L} L': [['Capacity', f'{L} L'], ['Power', f'{w} W']] for L, w in ((3, 1300), (5, 1700), (7, 2000))}, 'L',
        lambda s: f'{s}. Two dials and a steel basket.', [['Basket', 'Stainless steel, dishwasher safe'], ['Controls', 'Temperature dial and timer dial']],
        ['Temperature dial and timer dial', 'Steel basket with no coating to peel', 'Basket goes in the dishwasher', 'Fan and element are replaceable'])},
 ]}

# ============================== COOLING ==============================
def splits():
    out = []
    for kw, heat, room, en in ((2.5, 3.2, 20, 5.5), (3.5, 3.7, 30, 5.5), (5.0, 6.0, 45, 4.5), (7.1, 8.0, 60, 3.5), (8.0, 9.0, 70, 3.5)):
        out.append(V(f'{kw} kW split system', {'size': f'{kw} kW'}, 'splitsystem', f'Cools and heats rooms up to about {room} m². Quiet, and built for salt air.',
            [['Cooling', f'{kw} kW'], ['Heating', f'{heat} kW'], ['Room size', f'Up to about {room} m²'], ['Type', 'Reverse cycle heat pump, inverter'], ['Refrigerant', 'R32'], ['Indoor noise', 'From 19 dB'],
             ['Outdoor coil', 'Coated for coastal air'], ['Energy rating (target)', f'{en} stars cooling'], ['Remote', 'Buttons, takes AAA batteries'], ['Install', 'By a licensed installer']],
            ['Cools in summer and heats in winter', 'Simple remote with real buttons: on, off, mode, temperature, fan', 'Filters slide out and rinse under the tap', 'Coated outdoor coil that stands up to salt air',
             'Wide louvres that push air right across the room', 'Standard pipe sizes and fittings, so any installer can fit it'], 1))
    return out


def fans():
    out = []
    mount = {'type': 'pick', 'label': 'Mount', 'd': 0, 'opts': [['Pedestal pole', 'In the box.'], ['Wall mount', 'A steel wall plate and arm instead of the pole and base.']]}
    for cm, nm_, line, stand in ((40, '40 cm pedestal and desk fan', 'One fan, two heights. The pole unscrews in the middle.', 'Pedestal at 1.2 m, or desk height with the top half of the pole'),
                                 (60, '60 cm pedestal fan', 'The big one, for sheds, patios and large rooms.', 'Height adjusts from 1.3 to 1.6 m')):
        for t in (ESS, EXT):
            e = t == ESS
            v = V(nm(nm_, t), {'size': f'{cm} cm', 'range': t}, 'pedestalfan', line if e else 'The same fan, with a remote and a sleep timer.',
                  [['Size', f'{cm} cm'], ['Speeds', '3, on sealed push buttons'], ['Stand', stand], ['Guard', 'Steel, unclips for cleaning'], ['Swing', 'Side to side, with a pull-up knob'],
                   ['Remote', 'No' if e else 'Yes, ordinary infrared, takes AAA batteries'], ['Timer', 'No' if e else '1, 2 or 4 hours']],
                  ['Three speeds and an off button you can feel in the dark', 'Steel guard unclips so you can wipe the blades', 'Heavy base that doesn’t tip', 'Motor, switch and cord are replaceable']
                  + (['Unscrew the pole in the middle and it becomes a desk fan'] if cm == 40 else []) if e else [SAME, 'A plain infrared remote with five buttons', 'Sleep timer for 1, 2 or 4 hours', 'Still works fully from the buttons on the fan'], 1)
            v['ad'] = v['ad'] + [mount]
            out.append(v)
    return out


COOLING = {'key': 'cooling', 'title': 'Cooling', 'long': 'Cooling',
 'blurb': 'Split systems, fans and dehumidifiers for Australian summers. The split systems heat too, so one unit does the whole year.',
 'doesnt': ['Need a cloud account to change the temperature', 'Send your usage to anyone', 'Use odd pipe sizes that lock you to one installer', 'Stop being supported when a new model comes out'],
 'families': [
  {'id': 'split-systems', 'sec': 'Air conditioning', 'title': 'Split systems', 'sum': '2.5 to 8.0 kW', 'tile': ['splitsystem'], 'fw': 1,
   'blurb': 'Wall-mounted heat pump air conditioners. Pick the size by the room: too big wastes power, too small never keeps up.',
   'dims': [dim('size', 'How big is the room?', {'2.5 kW': 'Up to about 20 m². A bedroom or study.', '3.5 kW': 'Up to about 30 m². A big bedroom or small lounge.', '5.0 kW': 'Up to about 45 m². A lounge room.', '7.1 kW': 'Up to about 60 m². Open-plan living.', '8.0 kW': 'Up to about 70 m². Big open-plan living.'}), RANGE],
   'parts': [['Air filter set', 'Easy · 2 min'], ['Remote control', 'Easy · 1 min'], ['Louvre motor', 'Medium · 30 min'], ['Indoor control board', 'Medium · 40 min'], ['Outdoor fan motor', 'Licensed technician']],
   'variants': splits()},
  {'id': 'ceiling-fans', 'sec': 'Fans', 'title': 'Ceiling fans', 'sum': '122, 132 and 142 cm', 'tile': ['ceilingfan'], 'fw': 1,
   'blurb': 'One ceiling fan, done properly, in the three sizes most rooms need.',
   'doesnt': ['Need an app or a hub', 'Use a remote you can’t replace', 'Have a sealed light you can’t change', 'Hum'],
   'dims': [dim('size', SIZE_Q, {'122 cm': '48 inch. Bedrooms and small rooms.', '132 cm': '52 inch. The standard size.', '142 cm': '56 inch. Big living areas.'})], 'parts': [],
   'variants': [V(f'{cm} cm ceiling fan', {'size': f'{cm} cm'}, 'ceilingfan', 'Quiet motor, five speeds, wall control, and a light.', [['Size', f'{cm} cm ({inch} inch)'], ['Suits', room], ['Motor', 'DC, 5 speeds'], ['Control', 'Wall panel with sealed push buttons'], ['Blades', '3, painted steel'], ['Light', 'Takes a standard LED globe'], ['Install', 'By a licensed electrician']],
      ['Five speeds, from barely moving to flat out', 'Summer and winter switch on the wall panel', 'Steel blades for coastal and covered outdoor areas', 'Light takes a standard globe, not a sealed panel'], 1) for cm, inch, room in ((122, 48, 'Rooms up to about 13 m²'), (132, 52, 'Rooms of about 13 to 20 m²'), (142, 56, 'Rooms over about 20 m²'))]},
  {'id': 'pedestal-and-desk-fans', 'sec': 'Fans', 'title': 'Pedestal fans', 'sum': '40 cm pedestal and desk · 60 cm pedestal', 'tile': ['pedestalfan'], 'fw': 1,
   'blurb': 'The cheapest cooling there is. The 40 cm one is a pedestal fan and a desk fan in one. The Extra adds a plain remote.',
   'doesnt': ['Need an app or a hub', 'Use a remote you can’t replace', 'Have a sealed motor you can’t service', 'Hum'],
   'dims': [dim('size', SIZE_Q, {'40 cm': 'Pedestal and desk fan in one. The usual size.', '60 cm': 'Pedestal only. Big rooms, sheds and patios.'}), dim('range', 'Standard or Extra?', {'Standard': 'Buttons on the fan.', 'Extra': 'Adds a remote and a sleep timer.'})],
   'parts': [], 'variants': fans()},
  {'id': 'dehumidifiers', 'sec': 'Air', 'title': 'Dehumidifiers', 'sum': 'Mini, 12, 20 and 35 L a day', 'tile': ['dehumidifier'], 'fw': 1,
   'blurb': 'For the wet season, laundries and mouldy wardrobes. From a small one for a cupboard up to one for the whole living area.',
   'dims': [dim('size', SIZE_Q, {'1 L': 'Mini. Wardrobes, bathrooms and caravans.', '12 L': 'A bedroom or study', '20 L': 'Rooms up to about 40 m²', '35 L': 'Up to about 70 m², or drying washing indoors'})], 'parts': [],
   'variants': [
    V('1 L mini dehumidifier', {'size': '1 L'}, 'dehumidifier', 'Small and silent, for a wardrobe, bathroom or caravan.', [['Removes', 'About 1 L a day'], ['Tank', '1.5 L, lifts out'], ['Size (W × D × H)', '170 × 130 × 280 mm'], ['Controls', 'One push button'], ['Noise', 'Near silent, no compressor']], ['One button: on and off', 'Turns off when the tank is full', 'No compressor, so it makes almost no noise', 'Runs off a USB-C power supply']),
   ] + [V(f'{L} L dehumidifier', {'size': f'{L} L'}, 'dehumidifier', line, [['Removes', f'{L} L a day'], ['Tank', tank + ', or drain hose'], ['Room size', room], ['Size (W × D × H)', dm], ['Controls', 'One dial and an LED screen']] + ([['Laundry setting', 'Yes, one push button']] if L == 35 else []),
        ['One dial for how dry you want it', 'Screen shows the humidity in the room', 'Turns off when the tank is full', 'Drain hose in the box for running it non-stop'] + (['Laundry button runs it flat out to dry washing'] if L == 35 else []), 1)
        for L, line, tank, room, dm in ((12, 'Pulls 12 L a day out of the air. For a bedroom or study.', '2.5 L', 'Up to about 25 m²', '300 × 220 × 480 mm'), (20, 'Pulls 20 L a day out of the air.', '4 L', 'Up to about 40 m²', '340 × 250 × 540 mm'), (35, '35 L a day, with a laundry-drying setting.', '6 L', 'Up to about 70 m²', '400 × 290 × 640 mm'))]},
 ]}

# ============================== TECH ==============================
IO = '2 × HDMI, 2 × DisplayPort, 1 × USB-C (power, video and audio)'


def tvs():
    out = []
    for inch in (32, 43, 50, 55):
        out.append(V(f'{inch}-inch Full HD TV', {'size': f'{inch} inch', 'screen': 'Full HD LED'}, 'tv', 'A 1080p screen with inputs. Nothing else.',
            [['Screen', f'{inch} inch LED'], ['Resolution', 'Full HD (1080p)'], ['Refresh', '60 Hz'], ['Inputs', IO], ['Audio out', 'Optical and 3.5 mm'], ['Smart software', 'None. It’s a big monitor.'], ['Mount', 'Standard VESA'], ['Energy rating (target)', '4 stars']],
            ['Turns on straight to your last input, in about a second', 'Remote with power, input and volume. That’s it.', 'TV box clips to the back and runs off the USB-C port', 'Power supply and main board swap separately from the panel'], 0, ['tvmount']))
    for inch in (55, 65, 77):
        out.append(V(f'{inch}-inch 4K OLED TV', {'size': f'{inch} inch', 'screen': '4K OLED'}, 'tv', '4K OLED with HDR and Dolby Vision. Still just a screen.',
            [['Screen', f'{inch} inch OLED'], ['Resolution', '4K Ultra HD'], ['HDR', 'HDR10 and Dolby Vision'], ['Refresh', '120 Hz with variable refresh'], ['Inputs', IO], ['Audio out', 'HDMI eARC, optical and 3.5 mm'], ['Smart software', 'None. It’s a big monitor.'], ['Mount', 'Standard VESA'], ['Energy rating (target)', '4 stars']],
            ['Turns on straight to your last input, in about a second', 'No ads, no home screen, nothing watching what you watch', 'TV box clips to the back and runs off the USB-C port', 'Power supply and main board swap separately from the panel'], 0, ['tvmount']))
    out.sort(key=lambda v: int(v['a']['size'].split()[0]))
    return out


def mon(name, a, line, specs, does):
    return V(name, a, 'monitor', line, specs + [['Inputs', IO], ['Stand', 'In the box. Height, tilt and swivel.'], ['Mount', 'Standard VESA 100']], does, 0, ['monmount'])


def pc(tier, who, cpu, intel, ram, ssd, ram_opts, ssd_opts, si, does):
    v = V(f'Mini PC {tier}', {'range': tier}, 'minipc', who,
          [['Processor', f'{cpu} or {intel}, your pick'], ['Memory', ram + ', two standard slots'], ['Storage', ssd + ' SSD, two M.2 slots'], ['Ports', '2 × HDMI, 1 × DisplayPort, 2 × USB-C (power, video and audio), 4 × USB-A, Ethernet, 3.5 mm'],
           ['Wireless', 'Wi-Fi 6E and Bluetooth, on a swappable card'], ['Operating system', 'Your pick of Ubuntu, Fedora, Debian or Bazzite'], ['Opens with', 'One thumb screw'], ['Size', '130 × 130 × 50 mm']], does)
    pick = lambda label, opts, d: {'type': 'pick', 'label': label, 'd': d, 'opts': [[o, ''] for o in opts]}
    v['ad'] = [{'type': 'pick', 'label': 'Processor', 'd': 0, 'opts': [[cpu, ''], [intel, '']]},
               {'type': 'pick', 'label': 'Operating system', 'd': 0, 'opts': [['Ubuntu', 'The easy all-rounder.'], ['Fedora', 'Newer software, sooner.'], ['Debian', 'Steady and unchanging.'], ['Bazzite', 'Built for games.']]},
               pick('Memory', ram_opts, 0), pick('Storage', ssd_opts, si)]
    return v


def VR(*a, **k):
    v = V(*a, **k)
    v['ad'] = v['ad'] + [{'type': 'pick', 'label': 'Remote', 'd': 0, 'opts': [['Simple remote', 'Small. Home, back, a ring and volume. For people who only stream.'], ['Full remote', 'Full size, with numbers and channel buttons for live TV.']]}]
    return v


TECH = {'key': 'tech', 'title': 'Tech', 'long': 'Tech',
 'blurb': 'TVs that are just screens, a TV box you can swap when it gets old, monitors, mini PCs that ship with Linux, and sound you can add to.',
 'doesnt': ['Show ads or sponsored rows', 'Watch what you watch', 'Need an account to turn on', 'Slow down so you’ll buy a new one'],
 'families': [
  {'id': 'tvs', 'sec': 'Screens', 'title': 'TVs', 'sum': '32 to 77 inch · Full HD or 4K OLED', 'tile': ['tv'], 'fw': 1,
   'blurb': 'Big monitors, really. There’s no smart software inside. Plug in our TV box or anything else you like, and when the box gets old, swap the box and keep the screen.',
   'dims': [dim('size', SIZE_Q, {'32 inch': 'Bedroom or kitchen', '43 inch': 'Small lounge or bedroom', '50 inch': 'Lounge room', '55 inch': 'Lounge room. Full HD or 4K OLED.', '65 inch': 'The size most lounge rooms suit', '77 inch': 'Big room, big screen'}),
            dim('screen', 'Which screen?', {'Full HD LED': '1080p on an ordinary LED panel. Simple and sharp enough.', '4K OLED': '4K, HDR and Dolby Vision on an OLED panel.'})],
   'parts': [['Power supply board', 'Medium · 30 min'], ['Main board', 'Medium · 30 min'], ['Remote control', 'Easy · 1 min'], ['Feet', 'Easy · 5 min'], ['Backlight strips (LED models)', 'Advanced · 2 hr']],
   'variants': tvs()},
  {'id': 'monitors', 'sec': 'Screens', 'title': 'Monitors', 'sum': '24, 27 and 34 inch', 'tile': ['monitor'], 'fw': 0,
   'blurb': 'The popular sizes, with proper stands and plenty of ports.',
   'dims': [dim('size', SIZE_Q, {'24 inch': 'Full HD. The everyday screen.', '27 inch': 'More room to work. 1440p or 4K.', '34 inch': 'Ultrawide, gently curved'}),
            dim('screen', 'Which screen?', {'1440p': '2560 × 1440 at 100 Hz', '4K': '3840 × 2160, with 90 W USB-C charging'})],
   'parts': [['Power supply', 'Easy · 1 min'], ['Stand', 'Easy · 2 min'], ['Main board', 'Medium · 30 min'], ['Button board', 'Easy · 15 min'], ['Cables', 'Easy · 1 min']],
   'variants': [
    mon('24-inch monitor', {'size': '24 inch', 'screen': 'Full HD'}, '1080p, 100 Hz. The everyday screen.', [['Screen', '24 inch IPS'], ['Resolution', '1920 × 1080'], ['Refresh', '100 Hz']], ['Real buttons for input, brightness and power', 'USB-C runs a laptop with one cable', 'Stand goes up, down, tilts and swivels', 'Power supply is a separate, swappable part']),
    mon('27-inch 1440p monitor', {'size': '27 inch', 'screen': '1440p'}, '1440p, 100 Hz. More room to work.', [['Screen', '27 inch IPS'], ['Resolution', '2560 × 1440'], ['Refresh', '100 Hz']], ['Real buttons for input, brightness and power', 'USB-C runs a laptop with one cable', 'Stand goes up, down, tilts and swivels', 'Power supply is a separate, swappable part']),
    mon('27-inch 4K monitor', {'size': '27 inch', 'screen': '4K'}, 'Sharp 4K with 90 W USB-C charging.', [['Screen', '27 inch IPS'], ['Resolution', '3840 × 2160'], ['Refresh', '60 Hz'], ['HDR', 'HDR10'], ['USB-C charging', '90 W']], ['Real buttons for input, brightness and power', '4K sharpness for text and photos', 'Charges a laptop at 90 W over the same USB-C cable', 'Built-in USB hub for keyboard and mouse']),
    mon('34-inch ultrawide monitor', {'size': '34 inch', 'screen': 'Ultrawide'}, 'Ultrawide 1440p, 120 Hz, gently curved.', [['Screen', '34 inch VA, curved'], ['Resolution', '3440 × 1440'], ['Refresh', '120 Hz'], ['USB-C charging', '90 W']], ['Real buttons for input, brightness and power', 'Two windows side by side with room to spare', '120 Hz for smoother scrolling and games', 'Charges a laptop at 90 W over USB-C'])]},
  {'id': 'tv-boxes', 'sec': 'Screens', 'title': 'TV box', 'sum': 'Android TV, no ads', 'tile': ['tvbox'], 'fw': 1,
   'blurb': 'The smart part, kept separate. It runs Android TV with our own clean home screen: your apps, your inputs, no ads.',
   'dims': [RANGE],
   'parts': [['Remote control', 'Easy · 1 min'], ['Power supply', 'Easy · 1 min'], ['Storage card', 'Easy · 5 min'], ['Mounting clip', 'Easy · 1 min'], ['Main board', 'Medium · 20 min']],
   'variants': [
    VR('TV box', {'range': ESS}, 'tvbox', '4K streaming with a clean home screen.', [['Video', '4K, HDR10'], ['Memory', '4 GB'], ['Storage', '32 GB, plus microSD'], ['Ports', '1 × HDMI, 1 × DisplayPort, 1 × USB-C (power, video and audio), 2 × USB-A, Ethernet'], ['Antenna in', 'Yes, for free-to-air TV'], ['Software', 'Android TV with the Plentech home screen'], ['Wireless', 'Wi-Fi 6 and Bluetooth']],
      ['Home screen with your apps and inputs, and nothing else', 'Free-to-air TV through the antenna port', 'Clips to the back of the TV and runs off its USB-C port', 'Works with any TV or monitor, not just ours']),
    VR('TV box Extra', {'range': EXT}, 'tvbox', 'Faster, with Dolby Vision and Dolby Atmos.', [['Video', '4K, HDR10 and Dolby Vision'], ['Audio', 'Dolby Atmos pass-through'], ['Memory', '8 GB'], ['Storage', '128 GB, plus microSD'], ['Ports', '1 × HDMI, 1 × DisplayPort, 1 × USB-C (power, video and audio), 2 × USB-A, Ethernet'], ['Antenna in', 'Yes, twin tuner'], ['Software', 'Android TV with the Plentech home screen'], ['Wireless', 'Wi-Fi 6E and Bluetooth']],
      [SAME, 'Twin tuner: watch one channel, record another to USB', 'Dolby Vision and Dolby Atmos', 'Quicker to open apps and switch between them'])]},
  {'id': 'mini-pcs', 'sec': 'Computers', 'title': 'Mini PCs', 'sum': 'Three models, with Linux', 'tile': ['minipc'], 'fw': 0,
   'blurb': 'Small desktop computers that ship with Linux. Pick a model, then choose Intel or Ryzen, the operating system, memory and storage. Everything inside is a standard part.',
   'doesnt': ['Come loaded with trial software', 'Solder the memory or storage down', 'Need an online account to set up', 'Stop getting updates: Linux keeps going'],
   'dims': [dim('range', 'Which model?', {'Essential': 'Ryzen 3 or Core i3, 8 GB. Email, videos and documents.', 'Family': 'Ryzen 5 or Core i5, 16 GB. The family computer.', 'Extra': 'Ryzen 7 or Core i7, 32 GB. Work, editing and games.'})],
   'parts': [['Memory stick', 'Easy · 2 min'], ['SSD', 'Easy · 5 min'], ['Wi-Fi card', 'Easy · 5 min'], ['Fan', 'Easy · 10 min'], ['Power supply', 'Easy · 1 min']],
   'variants': [
    pc('Essential', 'For email, videos, documents and drawing. Great for kids and grandparents.', 'AMD Ryzen 3', 'Intel Core i3', '8 GB', '256 GB', ['8 GB', '16 GB'], ['256 GB', '512 GB', '1 TB'], 0, ['Email, web, video calls and documents without fuss', 'Silent most of the time', 'Set up and ready to use out of the box', 'Add memory or storage later with one thumb screw']),
    pc('Family', 'The family computer. Homework, photos, a bit of everything.', 'AMD Ryzen 5', 'Intel Core i5', '16 GB', '512 GB', ['16 GB', '32 GB'], ['512 GB', '1 TB', '2 TB'], 0, ['Everything the Essential does, faster', 'Plenty of tabs, photo editing and light games', 'Runs two 4K screens', 'Add memory or storage later with one thumb screw']),
    pc('Extra', 'The quick one. Work, video editing and games.', 'AMD Ryzen 7', 'Intel Core i7', '32 GB', '2 TB', ['32 GB', '64 GB'], ['1 TB', '2 TB', '4 TB'], 1, ['Video editing, coding and proper gaming', 'Runs three 4K screens', 'Bazzite turns it into a lounge-room games machine', 'Add memory or storage later with one thumb screw'])]},
  {'id': 'sound', 'sec': 'Sound', 'title': 'Sound', 'sum': 'Soundbars, subwoofer and rear speakers', 'tile': ['soundbar', 'subwoofer'], 'fw': 1,
   'blurb': 'Start with a soundbar. Add the subwoofer when you’re ready, then plug rear speakers into the subwoofer for full 5.1 surround. Buy it in steps, not all at once.',
   'dims': [dim('type', 'What are you after?', {'Soundbar': 'Start here.', 'Subwoofer': 'Adds bass to the Soundbar Extra.', 'Rear speakers': 'The last step to 5.1. They plug into the subwoofer.'}, True), RANGE],
   'parts': [['Remote control', 'Easy · 1 min'], ['Power supply', 'Easy · 1 min'], ['Speaker driver', 'Medium · 20 min'], ['Amplifier board', 'Medium · 30 min'], ['Fabric grille', 'Easy · 2 min']],
   'variants': [
    V('Soundbar', {'type': 'Soundbar', 'range': ESS}, 'soundbar', 'Better sound than any TV. Works by itself.', [['Channels', '2.0'], ['Inputs', 'HDMI eARC, optical, USB-C, 3.5 mm, Bluetooth'], ['Width', '90 cm'], ['Add-ons', 'None needed, none supported']], ['Clear voices and fuller sound than TV speakers', 'One HDMI cable to the TV', 'Volume follows your TV remote', 'Wall bracket in the box']),
    V('Soundbar Extra', {'type': 'Soundbar', 'range': EXT}, 'soundbar', 'Three channels, and it grows into 5.1.', [['Channels', '3.0, grows to 5.1'], ['Inputs', 'HDMI eARC, optical, USB-C, 3.5 mm, Bluetooth'], ['Audio', 'Dolby Atmos decoding'], ['Width', '110 cm'], ['Add-ons', 'Subwoofer, then rear speakers']], [SAME, 'Centre speaker just for voices', 'Add the subwoofer any time for 3.1', 'Add rear speakers after that for full 5.1'], 0, ['subwoofer', 'rears']),
    V('Subwoofer', {'type': 'Subwoofer'}, 'subwoofer', 'Adds the bass to the Soundbar Extra, and powers the rear speakers.', [['Driver', '20 cm'], ['Links to', 'Soundbar Extra, by cable or wirelessly'], ['Rear speaker outputs', '2, standard speaker terminals'], ['Size', '300 × 300 × 380 mm']], ['Turns the Soundbar Extra into a 3.1 system', 'Has the amplifier for two rear speakers built in', 'Standard speaker terminals, so any speakers will work', 'Sits anywhere in the room'], 0, ['rears']),
    V('Rear speakers (pair)', {'type': 'Rear speakers'}, 'speaker', 'The last step to 5.1 surround.', [['Speakers', '2, wall or shelf'], ['Connects to', 'The subwoofer, with ordinary speaker wire'], ['Wire', '2 × 10 m in the box'], ['Size', '110 × 180 × 110 mm each']], ['Plug into the subwoofer for full 5.1 surround', 'Ordinary speaker wire, nothing special', 'Wall brackets in the box', 'Work with any amplifier if you ever change systems'])]},
 ]}

# ---------------------------------------------------------------- one range
# Only these product types keep an Extra, and it only ever adds luxuries.
KEEP_EXTRA = {'washing-machines', 'heat-pump-dryers', 'wall-ovens', 'sound', 'mini-pcs', 'pedestal-and-desk-fans'}
WORDS = [('Quieter', 'Quiet'), ('brighter LED', 'bright LED'), ('Stronger motor', 'Strong motor'), ('quieter', 'quiet'),
         ('Larger clip-out pack, fits the Essential too', 'Clip-out pack, sold separately too'), ('8 on one dial', '5, on push buttons inside the door'),
         ('Six programs on one dial, including a 30 minute quick wash', 'Five programs: Everyday, Heavy, Glassware, Quick and Rinse. Each sets its own temperature'),
         ('Three speeds and a light switch', 'Four speeds and a light switch'), ('The same fan, with a remote and a timer.', 'Three speeds, a plain remote and a timer.'),
         ('A bigger battery, a stronger motor and a second floor head.', 'Cordless, up to 70 minutes, with a battery that clips out.'),
         ('Faster, with Dolby Vision and Dolby Atmos.', '4K streaming with a clean home screen. No ads.'), ('Quiet, brighter and cheaper to run.', 'Quiet inverter compressor, two dials, no dispenser.'),
         ('Brighter', 'Bright')]
DROP = {SAME, 'A fourth, flat-out speed for searing', 'Quicker to open apps and switch between them', 'Three power levels on one switch and nothing else'}


def _w(t):
    for a, b in WORDS:
        t = t.replace(a, b)
    return t


def one_range(f):
    """Fold Essential and Extra into one product that has everything."""
    groups = {}
    for v in f['variants']:
        key = tuple(sorted((k, x) for k, x in v['a'].items() if k != 'range'))
        groups.setdefault(key, {})[v['a'].get('range')] = v
    out = []
    for g in groups.values():
        e, x = g.get(ESS), g.get(EXT)
        v = dict(x or e or list(g.values())[0])
        if e and x:
            v['d'] = e['d'] + x['d']
        v['d'] = [_w(d) for d in v['d'] if d not in DROP]
        v['n'] = v['n'].replace(' Extra, ', ', ')
        v['l'] = _w(v['l'])
        v['s'] = [[k, _w(val)] for k, val in v['s']]
        v['a'] = {k: val for k, val in v['a'].items() if k != 'range'}
        out.append(v)
    f['variants'] = out
    f['dims'] = [d for d in f['dims'] if d['k'] != 'range']


for _c in (LAUNDRY, KITCHEN, COOLING, TECH):
    for _f in _c['families']:
        if _f['id'] not in KEEP_EXTRA:
            one_range(_f)

for _f in KITCHEN['families']:
    if _f['id'] == 'induction-cooktops':
        _v = [v for v in _f['variants'] if v['a']['size'] == '90 cm'][0]
        _long = dict(_v, n='90 cm induction cooktop with long zone' + Y, a={'size': '90 cm', 'layout': 'Long zone in the middle'},
                     l='4 round zones and a long zone in the middle for a griddle or fish pan.', d=['A long zone in the middle that fits a griddle or two small pans'] + _v['d'])
        _v['a'] = {'size': '90 cm', 'layout': 'Five round zones'}
        _f['variants'].append(_long)
        _f['dims'].append(dim('layout', 'Which layout?', {'Five round zones': 'Four zones and a big round one in the middle.', 'Long zone in the middle': 'Four zones and a long one in the middle for a griddle.'}))
        _f['sum'] = '30, 60 and 90 cm · two 90 cm layouts'

    if _f['id'] == 'dishwashers':
        for _v in _f['variants']:
            _v['d'][1:1] = ['Buttons sit on the top edge of the door. The screen on the front shows the time left', 'Delay start, so it can run on solar or off-peak']
            _v['s'].insert(3, ['Delay start', 'Up to 24 hours'])

# Standard features every buyer expects, added to the spec sheets.
STANDARD = {
    'washing-machines': [['Child lock', 'Yes, hold two buttons'], ['Add clothes', 'Pause and open the door once the water is low enough'], ['End beeper', 'On or off'], ['Out of balance', 'Spreads the load and tries again by itself']],
    'heat-pump-dryers': [['Anti-crease', 'Tumbles now and then after it stops'], ['Reverse tumble', 'Yes, so sheets don’t ball up'], ['Child lock', 'Yes, hold two buttons'], ['End beeper', 'On or off']],
    'vented-dryers': [['Reverse tumble', 'Yes'], ['Safety', 'Cuts out if it overheats']],
    'dishwashers': [['Rinse aid light', 'Yes'], ['Child lock', 'Yes'], ['Leak protection', 'Shuts the water off if it finds a leak']],
    'wall-ovens': [['Light', 'On whenever it’s running. Standard globe'], ['Cooling fan', 'Keeps the knobs and the cabinet cool'], ['Child lock', 'Yes']],
    'freestanding-ovens': [['Light', 'On whenever it’s running. Standard globe'], ['Cooling fan', 'Keeps the knobs cool'], ['Child lock', 'Yes'], ['Safety', 'Anti-tilt bracket in the box']],
    'induction-cooktops': [['Child lock', 'Yes'], ['Auto-off', 'If a zone is left on too long']],
    'fridges': [['Lighting', 'LED'], ['Door alarm', 'Beeps if a door is left open'], ['Built for', 'Hot kitchens: rated for 43° rooms']],
    'fridge-or-freezers': [['Built for', 'Sheds and garages: rated for 43° rooms']],
    'chest-freezers': [['Built for', 'Sheds and garages: rated for 43° rooms']],
    'microwaves': [['Inside', 'Light, and a wipe-clean steel cavity']],
    'split-systems': [['Modes', 'Cool, heat, dry, fan and auto'], ['Timer', 'On and off timers, and a sleep mode'], ['After a power cut', 'Starts again where it was']],
    'dehumidifiers': [['After a power cut', 'Starts again where it was']],
    'tvs': [['Speakers', '2 × 10 W. A soundbar is better'], ['Remote', 'Power, input, volume and brightness. Real buttons']],
    'monitors': [['Controls', 'Four push buttons on the back you can find by feel']],
    'rangehoods': [['Controls', 'Sealed push buttons']],
    'air-fryers': [['Safety', 'Stops when you pull the drawer out']],
    'kettles': [['Boil time', 'About 2 minutes for 1 L']],
}
for _c in (LAUNDRY, KITCHEN, COOLING, TECH):
    for _f in _c['families']:
        for _v in _f['variants']:
            _i = next((n for n, r_ in enumerate(_v['s']) if r_[0] == 'Spare parts'), len(_v['s']))
            _v['s'][_i:_i] = [list(x) for x in STANDARD.get(_f['id'], [])]

CATS = [LAUNDRY, KITCHEN, COOLING, TECH]
