/**
 * အကြွေးစာရင်း — THE LEDGER OF DEBTS.
 *
 * Aung Pyae, twenty-eight, works in Yangon. He has not been back to his village
 * in Bago in ten years. His grandfather dies and he goes home to clear the old
 * house, and in a drawer he finds a black ledger: မဆပ်ရသေးသော အကြွေးများ.
 * Twelve villagers' names, and the debts are not money. An apology never
 * spoken. A truth kept hidden. A man's life. Seven names are marked ပြီးပြီ in
 * red ink and all seven of those people are dead. Five are not marked. His own
 * name is one of the five.
 *
 * At sixteen he watched the village elder U Mya Thaung take the monastery's
 * donation money, and watched the village accuse his friend Lin Htet of it. U
 * Mya Thaung promised to drive his parents out if he spoke, so he said nothing.
 * The night before he died Lin Htet stood in the rain outside his door with his
 * face cut and asked for help, and Aung Pyae stood on the other side of that
 * door and did not open it. They found him in the creek the next morning.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * ⚠️ WHAT THE PICTURES KNOW BEFORE THE AUDIENCE DOES — AND MUST NOT SHOW.
 *
 * The grandfather pushed Lin Htet into the creek. May Thet saw it and has
 * carried it for ten years. The ledger is the grandfather's, it collects what
 * it lists, and every villager is in it — including Aung Pyae — but his
 * grandfather's own name is never once on a page. That is the last shot of the
 * film and nothing before it may give it away.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * SEVEN RULES THIS BOARD IS BUILT ON.
 *
 * 1. ⚠️ LIN HTET IS BUILT COMPLETELY ALIVE AND THE PLATE SAYS NOTHING ELSE.
 *    A sixteen-year-old boy in a school-white shirt, warm brown skin, lit like
 *    everybody else and casting the same shadow. The only things that change
 *    about him are rain and a cut lip, and both of those belong to the living
 *    boy on the night he asked for help. Build him pale, cold or half-there and
 *    the film is over the first time he appears. `fade` is ONE shot — the one
 *    where he goes — and it is nowhere else.
 *
 * 2. ⚠️ NOTHING MAKES THE GRANDFATHER SINISTER. He is a respected elder who
 *    lent money, he is dead before shot one, and the audience must like him.
 *    His house, his chair, his drawer and his photograph get ordinary daylight
 *    and ordinary wear. A frame that shoots him like a murderer spends the
 *    ending forty shots early.
 *
 * 3. ⚠️ THE LEDGER IS NEVER ASKED TO SPELL. Thirty-two of the three hundred
 *    lines in this script point a camera at Burmese handwriting. The image
 *    cannot write Burmese and will put something that is not Burmese on the
 *    page. So: rows of small dark marks, soft and a little out of focus, and
 *    the sharp focus on the paper grain, the red ink's colour, the thumb and
 *    the lamp. The narration does every word of the reading. CONT_TEXT rides
 *    on `text: 1` and it is on every one of those shots.
 *
 * 4. ⚠️ THE TWO MOVING BEATS ARE MOVEMENT, NOT TEXT. The ink dot swelling into
 *    a word, and the new line surfacing under his own name. Both are described
 *    as ink spreading in paper — a small wet red bloom, a dark line darkening
 *    out of the fibre — because a prompt that says "the words appear" gets a
 *    caption, and a prompt that says "ink spreads" gets ink.
 *
 * 5. ⚠️ THE WATER IS THE THROUGH-LINE AND IT IS NEVER EXPLAINED. Rain on the
 *    night he did not open the door. Rain on the night the pages turn. A soaked
 *    boy at the door. Small wet footprints from U Mya Thaung's door to his bed.
 *    Nobody in frame ever points at them; the camera just holds them.
 *
 * 6. ⚠️ NOBODY DROWNS ON SCREEN AND THE CREEK IS ALWAYS EMPTY. What is in
 *    frame is water, bank, reeds and daylight. The deaths are all off frame —
 *    a well mouth, a made bed, a lane with people standing in it.
 *
 * 7. ⚠️ THE VILLAGE IS ORDINARY AND POOR AND WARM. Teak boards gone silver,
 *    corrugated iron, a dirt lane, bamboo fences, a monastery roof over the
 *    trees. Not picturesque, not sinister. The horror is entirely in the book.
 */

export const TITLE = "အကြွေးစာရင်း";

export const CAST = [
  { name: "အောင်ပြည့်", en: "Aung Pyae — the narrator, twenty-eight",
    prompt:
      "A Burmese man of twenty-eight, medium height and ordinary build, ⚠️ IN A PLAIN DARK "
      + "BLUE SHORT-SLEEVED SHIRT WITH THE SLEEVES ROLLED ONCE, tucked into a dark brown "
      + "checked longyi, rubber slippers. Short black hair, clean-shaven, a tired open face "
      + "with level brows and shadows under the eyes. ⚠️ HE LOOKS LIKE A MAN WHO WORKS IN AN "
      + "OFFICE IN A CITY AND HAS COME BACK TO A VILLAGE: his clothes are a little newer and "
      + "cleaner than everything around him. ⚠️ WARM ORDINARY BROWN SKIN WITH COLOUR IN IT, "
      + "and ⚠️ HIS FACE, NECK, ARMS AND HANDS ARE ALL ONE SINGLE TONE. ⚠️ HE IS CLEARLY ONE "
      + "PERSON AND ALWAYS THE SAME PERSON." },

  /**
   * ⚠️ RULE 1 LIVES HERE. Everything the audience is told about this boy for
   * sixty shots is true — he was accused of something he did not do, he asked
   * for help, nobody came. He has to be the most ordinary, most solid, most
   * alive person in the film, because the only thing that makes the door beat
   * land is that he was a real boy standing in real rain.
   */
  { name: "လင်းထက်", en: "Lin Htet — the friend, sixteen",
    prompt:
      "A Burmese boy of sixteen, slight and not yet grown into his height, ⚠️ IN A WHITE "
      + "SHORT-SLEEVED SCHOOL SHIRT WORN SOFT AND A LITTLE TOO BIG FOR HIM, tucked into a "
      + "green checked longyi, bare feet or rubber slippers. Black hair cut short and sticking "
      + "up at the crown, a round open boy's face, ⚠️ A WIDE EASY GRIN WITH THE EYES CREASED "
      + "SHUT — the friend everybody had at twelve. ⚠️ BUILD HIM COMPLETELY ALIVE AND WELL: "
      + "warm brown skin with plenty of colour in it, both eyes clear and open, cheeks full. "
      + "⚠️ HIS FACE, NECK, ARMS AND HANDS ARE ALL ONE SINGLE TONE AND HE IS SOLID AND OPAQUE. "
      + "⚠️ HE IS CLEARLY ONE PERSON AND ALWAYS THE SAME PERSON." },

  { name: "စိုးနိုင်", en: "Ko Soe Naing — the grandfather's friend, sixties",
    prompt:
      "A Burmese man in his sixties, short and thickset with a heavy chest and a round belly, "
      + "⚠️ IN A PALE GREEN COLLARLESS COTTON SHIRT WITH THE TOP BUTTONS OPEN and a dark "
      + "checked longyi, rubber slippers. Grey cropped hair, a broad weathered face, deep "
      + "lines from the nose to the mouth, ⚠️ A READY LOUD LAUGH THAT SHOWS HIS TEETH. A "
      + "towel over one shoulder. ⚠️ A VILLAGE MAN WHO HAS WORKED OUTSIDE HIS WHOLE LIFE: "
      + "dark weathered brown skin, thick hands. ⚠️ HIS FACE, NECK, ARMS AND HANDS ARE ALL "
      + "ONE SINGLE TONE." },

  { name: "မေသက်", en: "May Thet — the shopkeeper, twenty-eight",
    prompt:
      "A Burmese woman of twenty-eight, small and neat, ⚠️ IN A FADED PINK COTTON BLOUSE AND "
      + "A DARK PATTERNED LONGYI, rubber slippers. Black hair pulled back and tied low, a calm "
      + "square face with steady eyes and a soft mouth, ⚠️ A ROUND OF THANAKA ON EACH CHEEK. "
      + "⚠️ SHE LOOKS LIKE SOMEBODY WHO HAS KEPT THE SAME SHOP FOR TEN YEARS: capable, "
      + "unhurried, tired around the eyes. ⚠️ WARM ORDINARY BROWN SKIN, and ⚠️ HER FACE, NECK, "
      + "ARMS AND HANDS ARE ALL ONE SINGLE TONE." },

  { name: "မြသောင်း", en: "U Mya Thaung — the village elder, seventies",
    prompt:
      "A Burmese man in his seventies, tall and spare and still upright, ⚠️ IN A CLEAN WHITE "
      + "COLLARED SHIRT AND A DARK MAROON SILK LONGYI, better clothes than anyone around him, "
      + "rubber slippers. Thin white hair combed flat, a long bony face, hollow cheeks, ⚠️ A "
      + "SMALL TIGHT MOUTH THAT DOES NOT SMILE. ⚠️ HE CARRIES HIMSELF LIKE A MAN USED TO BEING "
      + "LISTENED TO. ⚠️ ORDINARY BROWN SKIN WITH COLOUR IN IT and ⚠️ HIS FACE, NECK, ARMS AND "
      + "HANDS ARE ALL ONE SINGLE TONE." },

  /**
   * ⚠️ RULE 2 LIVES HERE. He is dead before the film starts and appears only in
   * a photograph. The plate is a kind old man and nothing else — the audience
   * has to be fond of him for ninety-nine shots so that the hundredth lands.
   */
  { name: "အဘိုး", en: "The grandfather — in the photograph",
    prompt:
      "A Burmese man in his eighties in an old colour photograph gone warm and slightly faded, "
      + "head and shoulders, ⚠️ IN A WHITE COLLARLESS SHIRT, seated and square on to the "
      + "camera. White hair cropped short, a broad soft face, heavy-lidded kind eyes and ⚠️ A "
      + "SMALL CLOSED-MOUTH SMILE. ⚠️ HE LOOKS LIKE A MAN THE WHOLE VILLAGE LIKED: open, "
      + "settled, gentle. ⚠️ THE PHOTOGRAPH IS AN ORDINARY FAMILY PHOTOGRAPH IN A PLAIN WOODEN "
      + "FRAME WITH DUSTY GLASS, nothing formal and nothing funereal about it." },
];

export const PROPS = [
  { name: "စာအုပ်", en: "The ledger of debts",
    prompt:
      "A thick old ledger, foolscap size, ⚠️ A PLAIN MATT BLACK CLOTH COVER WORN GREY AT THE "
      + "CORNERS AND ALONG THE SPINE, the board showing through where it is rubbed. ⚠️ ACROSS "
      + "THE UPPER HALF OF THE COVER THERE IS ONE LINE OF LARGE HANDWRITING IN WHITE INK, and "
      + "⚠️ IT READS AS A ROW OF SMALL PALE MARKS, SOFT AND SLIGHTLY OUT OF FOCUS. The paper "
      + "block is thick and the edges are foxed brown and uneven. ⚠️ AN ORDINARY ACCOUNT BOOK "
      + "THAT HAS BEEN KEPT FOR FORTY YEARS, lying closed and flat. Shallow focus, the cloth "
      + "weave and the worn corners sharp." },

  { name: "စာအိတ်", en: "The envelope under the door",
    prompt:
      "A plain brown paper envelope, foolscap, lying flat on a concrete floor just inside a "
      + "door. ⚠️ THE FACE OF IT IS COMPLETELY BLANK — no writing, no stamp, no marks of any "
      + "kind. The flap is tucked rather than gummed and one corner is soft and slightly "
      + "bent. ⚠️ THE PAPER IS CHEAP AND A LITTLE TRANSLUCENT and the edge of a single folded "
      + "sheet shows through it. Shallow focus, the paper grain sharp." },

  { name: "ဖုန်း", en: "The phone",
    prompt:
      "An ordinary black touchscreen phone a few years old, held upright in one hand, ⚠️ THE "
      + "CASE SCUFFED AT THE CORNERS AND A FINE CRACK RUNNING ACROSS ONE CORNER OF THE GLASS "
      + "WHILE THE SCREEN ITSELF IS WHOLE AND LIT. ⚠️ WHATEVER IS ON THE SCREEN READS AS A "
      + "ROW OF SMALL DARK MARKS, SOFT AND SLIGHTLY OUT OF FOCUS. Shallow focus, the hand and "
      + "the edge of the case sharp." },
];

export const LOCS = [
  { name: "အိမ်ဟောင်း", en: "The grandfather's old house",
    prompt:
      "The main room of an old single-storey village house in Bago, ⚠️ TEAK BOARD WALLS GONE "
      + "SILVER-GREY AND A PLANK FLOOR WORN SMOOTH AND DARK, a corrugated iron roof low "
      + "overhead. A heavy old writing table against one wall with a drawer, a cane chair, a "
      + "wooden cabinet, a rolled sleeping mat, a bare bulb on a flex. Shuttered wooden windows "
      + "with hooks. ⚠️ EVERYTHING IS PLAIN, WORN AND ORDINARY AND THE ROOM IS TIDY AND LIVED "
      + "IN, dusty from being shut up a few weeks. ⚠️ NOTHING IN THE ROOM IS SINISTER." },

  { name: "ရွာလမ်း", en: "The village lane",
    prompt:
      "A narrow dirt lane through a Bago village, ⚠️ RUTTED RED-BROWN EARTH WITH GRASS DOWN "
      + "THE MIDDLE, bamboo fences and low teak houses on stilts to either side, corrugated "
      + "iron roofs, a few tall palms and a monastery roof showing over the trees beyond. "
      + "Washing on a line, a dog, a plastic chair by a gate. ⚠️ AN ORDINARY POOR WARM "
      + "VILLAGE LANE, photographed exactly as it is." },

  { name: "ဆိုင်ခန်း", en: "The shop on the lane",
    prompt:
      "A tiny village shop in the front room of a house, open to the lane, ⚠️ A WOODEN COUNTER "
      + "ACROSS THE FRONT AND SHELVES OF PACKETS, TINS AND JARS BEHIND IT, strips of sachets "
      + "hanging from the lintel, a glass case of biscuits, a cool box. A low bench outside on "
      + "the dirt. One bare bulb. ⚠️ CROWDED, ORDINARY AND WELL KEPT, everything a little "
      + "faded. ⚠️ ALL PACKAGING AND LABELS READ AS SMALL SOFT MARKS, SLIGHTLY OUT OF FOCUS." },

  { name: "ချောင်း", en: "The creek outside the village",
    prompt:
      "A shallow brown creek running between low earth banks outside a village, ⚠️ THE WATER "
      + "SLOW AND OPAQUE AND THE COLOUR OF TEA, reeds and long grass along both banks, a "
      + "fallen palm trunk half in the water, trees closing overhead further down. A worn path "
      + "coming down the bank to the edge. ⚠️ THE CREEK IS EMPTY AND HOLDS ONLY WATER, BANK, "
      + "REEDS AND TREES, photographed exactly as it is." },

  { name: "ရေတွင်း", en: "The old well",
    prompt:
      "An old open well behind a village house, ⚠️ A LOW ROUND BRICK PARAPET RENDERED IN GREY "
      + "CEMENT AND CRACKED AT THE RIM, moss down one side, a frayed rope over a wooden spar "
      + "and a dented tin bucket beside it on wet ground. Banana leaves and long grass around "
      + "it. ⚠️ THE MOUTH OF THE WELL IS DARK AND THE CAMERA NEVER GOES INTO IT. Ordinary, "
      + "old and in daily use." },

  { name: "လူကြီးအခန်း", en: "The elder's bedroom",
    prompt:
      "The bedroom of a better-off village house, ⚠️ VARNISHED TEAK BOARD WALLS AND A POLISHED "
      + "PLANK FLOOR, a heavy carved wooden bed with a thin mattress and a folded cotton "
      + "blanket, a mosquito net gathered up to its hook, a wardrobe with a mirrored door, a "
      + "framed certificate on the wall. Shuttered windows. ⚠️ TIDIER AND BETTER FURNISHED "
      + "THAN ANY OTHER ROOM IN THE FILM and still entirely ordinary." },

  { name: "မီးဖို", en: "The fire pit behind the house",
    prompt:
      "A shallow fire pit of blackened bricks on bare earth behind a village house, ⚠️ A RING "
      + "OF SOOTED BRICK AROUND A BED OF GREY ASH AND CHARRED STICKS, a bamboo fence behind, "
      + "banana leaves overhanging, a kettle and a stack of split wood to one side. ⚠️ AN "
      + "ORDINARY COOKING FIRE PIT A FAMILY HAS USED FOR YEARS." },

  { name: "တိုက်ခန်း", en: "The Yangon flat",
    prompt:
      "The landing outside a flat on an upper floor of an old Yangon block, ⚠️ PAINTED "
      + "CONCRETE WALLS AND A SCUFFED STEEL DOOR WITH A PADLOCK HASP, a bare bulb on a flex, "
      + "an electricity meter and a loop of cable, a worn mat on the concrete, the stairwell "
      + "falling away to one side. ⚠️ PLAIN, WORN AND CITY — nothing of the village in it." },
];

/* ─────────────────────────────────────────────────────────────────────── */

/** Where the camera is. One of these per shot, chosen by `k`. */
const CAM = {
  room: "INSIDE THE ROOM. Camera at chest height in the middle of the room, the writing table against the wall across the frame and the shuttered window beside it.",
  table: "AT THE TABLE. Camera at seated eye height level with the table top, the worn table surface running away across the bottom of the frame.",
  drawer: "AT THE DRAWER. Camera at chest height close over an open table drawer, ⚠️ THE OPEN DRAWER AND WHAT IS IN IT FILLING MOST OF THE FRAME.",
  book: "TIGHT ON THE BOOK. ⚠️ THE CLOSED LEDGER FILLS THE FRAME AND THE FRAME ENDS AT ITS EDGES, shallow focus, everything beyond it soft.",
  page: "DOWN ONTO THE PAGE. Camera directly above an open page, ⚠️ THE PAGE SQUARE ON AND FILLING THE FRAME, the hands holding it at the very edges.",
  aung: "CLOSE ON AUNG PYAE. Camera at his eye height, square on, ⚠️ A TIGHT HEAD-AND-SHOULDERS CROP — HIS FACE AND THE TOPS OF HIS SHOULDERS FILL THE FRAME AND THE FRAME ENDS THERE.",
  lin: "CLOSE ON LIN HTET. Camera at his eye height, square on, ⚠️ A TIGHT HEAD-AND-SHOULDERS CROP — HIS FACE AND THE TOPS OF HIS SHOULDERS FILL THE FRAME AND THE FRAME ENDS THERE.",
  soe: "CLOSE ON KO SOE NAING. Camera at his eye height, square on, ⚠️ A TIGHT HEAD-AND-SHOULDERS CROP — HIS FACE AND THE TOPS OF HIS SHOULDERS FILL THE FRAME AND THE FRAME ENDS THERE.",
  may: "CLOSE ON MAY THET. Camera at her eye height, square on, ⚠️ A TIGHT HEAD-AND-SHOULDERS CROP — HER FACE AND THE TOPS OF HER SHOULDERS FILL THE FRAME AND THE FRAME ENDS THERE.",
  mya: "CLOSE ON U MYA THAUNG. Camera at his eye height, square on, ⚠️ A TIGHT HEAD-AND-SHOULDERS CROP — HIS FACE AND THE TOPS OF HIS SHOULDERS FILL THE FRAME AND THE FRAME ENDS THERE.",
  two: "TWO SHOT. Camera at chest height from the side, ⚠️ BOTH PEOPLE FULL IN THE FRAME FROM THE WAIST UP AND A CLEAR GAP OF ROOM VISIBLE BETWEEN THEM.",
  over: "OVER A SHOULDER. Camera just behind and above one person's shoulder, that shoulder large and dark in the near corner of frame and the other person sharp beyond it.",
  hands: "ON THE HANDS. Camera close on a pair of hands and what they are holding, ⚠️ THE FRAME ENDING AT THE WRISTS AND THE FACES WELL OUT OF FRAME ABOVE.",
  shut: "AT THE SHUT DOOR. Camera at chest height inside the house a pace back from one closed plank door, ⚠️ THE DOOR AND ITS FRAME FILLING MOST OF THE FRAME.",
  open: "THROUGH THE OPEN DOOR. Camera at chest height inside the house looking out through the open doorway, ⚠️ THE DARK DOOR FRAME SQUARE AROUND WHAT IS OUTSIDE.",
  step: "ON THE STEPS. Camera at chest height out on the dirt in front of the house, the short wooden steps and the doorway above them across the frame.",
  lane: "IN THE LANE. Camera at chest height in the middle of the dirt lane, the fences and the houses running away on both sides.",
  shop: "IN THE SHOP. Camera at seated eye height across the low bench, the counter and the lit shelves behind.",
  bank: "ON THE BANK. Camera at chest height on the earth bank, the brown water running away across the bottom of the frame.",
  well: "AT THE WELL. Camera at chest height a pace back from the well, ⚠️ THE LOW ROUND PARAPET ACROSS THE FRAME AND ITS DARK MOUTH IN THE MIDDLE.",
  bed: "ACROSS THE BED. Camera at chest height at the foot of the bed, the mattress and the folded blanket running away across the frame.",
  feet: "AT ANKLE HEIGHT. Camera set low and close to the floor holding the floor and what is on it, ⚠️ THE FRAME ENDING WELL BELOW THE KNEE.",
  fire: "AT THE FIRE PIT. Camera at chest height a pace back from the brick ring, ⚠️ THE PIT AND THE FIRE IN IT ACROSS THE LOWER FRAME.",
  window: "AT THE WINDOW. Camera at chest height inside looking toward the shuttered window, the gaps between the boards the brightest thing in frame.",
  phone: "ON THE SCREEN. Camera at chest height looking straight at a phone screen held up in a hand, ⚠️ THE SCREEN SQUARE ON AND SHARP AND FILLING THE MIDDLE OF THE FRAME.",
  insert: "TIGHT INSERT. ⚠️ ONE OBJECT FILLS THE FRAME AND THE FRAME ENDS AT ITS EDGES, shallow focus, everything beyond it soft.",
  wide: "WIDE AND BACK. Camera at chest height well back, the whole space across the frame and the people small in it.",
  back: "FROM BEHIND. Camera at chest height behind one person, ⚠️ THE BACK OF HIS HEAD AND HIS SHOULDERS IN THE NEAR FRAME and what he is facing beyond him.",
};

/** The light, by time of day. */
const TIME = {
  day: "TIME: FLAT BRIGHT OVERCAST DAYLIGHT. Even shadowless light, pale sky, colours a little washed.",
  sun: "TIME: HARD MIDDAY SUN. Short black shadows straight down, the dirt bleached pale, the shade under the houses almost black.",
  morning: "TIME: EARLY MORNING. Low soft daylight coming in level from one side, long gentle shadows, the air pale.",
  evening: "TIME: LATE AFTERNOON GOING GOLD. Long warm light low across everything, the shadows stretched and soft.",
  night: "TIME: NIGHT INDOORS. One bare bulb carrying the whole room, warm and uneven, the corners falling away dark.",
  late: "TIME: VERY LATE AT NIGHT. One bulb left on and long stretches of unlit floor, the frame mostly dark.",
  rain: "TIME: NIGHT, HEAVY RAIN. Wet black surfaces throwing light back, rain standing in the air and running off every edge, the light cold and broken.",
  lamp: "TIME: ONE OIL LAMP ON THE TABLE. A small warm pool of light on the table top and the rest of the room sliding away into blue-black.",
  dark: "TIME: AN UNLIT ROOM AT NIGHT. What light there is comes in through the window shutters from outside, cool and low, the room beyond it in shadow.",
  blaze: "TIME: FIRELIGHT AFTER DARK. A low fire is the whole light of the frame, orange and moving, throwing long shifting shadows out behind everything.",
};

const CONT =
  "Continuity: present day, a small village in Bago Region and one flat in Yangon — teak "
  + "boards gone silver, corrugated iron, red dirt lanes, bamboo fences, a monastery roof "
  + "over the trees. Cotton shirts, longyis, rubber slippers, thanaka. ⚠️ EVERYTHING IN FRAME "
  + "IS PLAIN, WORN AND LIVED IN, photographed exactly as it is. ⚠️ THE FRAME HOLDS EXACTLY "
  + "WHAT THIS SHOT DESCRIBES, AND EVERY OBJECT IN IT IS ONE THIS SHOT NAMES.";

/**
 * ⚠️ RULE 1 RIDES ON LIN HTET'S REFERENCE, NOT ON A FLAG.
 *
 * Every shot he is attached to gets this, so there is no way to write him into
 * a frame and have him come back cold, pale or faintly see-through. `fade` is
 * the one shot in the film where that is deliberately untrue.
 */
const CONT_LIN =
  " ⚠️ LIN HTET IS SIXTEEN AND IN HIS WHITE SCHOOL SHIRT AND GREEN CHECKED LONGYI, as he is "
  + "in every frame. ⚠️ HE IS PHOTOGRAPHED EXACTLY AS ANY LIVING BOY IN THE SHOT IS: the same "
  + "light falls on him, he is the same sharpness as everything beside him, ⚠️ HIS SKIN IS "
  + "WARM ORDINARY BROWN WITH COLOUR IN IT AND HIS FACE, NECK, ARMS AND HANDS ARE ALL ONE "
  + "SINGLE TONE, and ⚠️ HE IS SOLID AND OPAQUE AND CASTS THE SAME SHADOW AS EVERYTHING ELSE.";

/** The one shot where he goes. Nowhere else in the film. */
const CONT_FADE =
  " ⚠️ LIN HTET IS SIXTEEN AND IN HIS WHITE SCHOOL SHIRT AND GREEN CHECKED LONGYI. ⚠️ IN THIS "
  + "ONE FRAME HE IS THINNING INTO THE FALLING RAIN: the rain is sharp and he is soft, the "
  + "dark of the lane shows faintly through his shirt and his shoulders, and his edges are "
  + "breaking up into the water in the air. ⚠️ HIS FACE IS STILL CLEAR AND STILL HIS OWN AND "
  + "STILL SMILING.";

/**
 * ⚠️ RULE 3. Thirty-two lines of this script point a camera at handwriting and
 * the image cannot write Burmese. This rides on `text: 1`.
 */
const CONT_TEXT =
  " ⚠️ ALL WRITING ON THE PAGE IN THIS FRAME STAYS SOFT AND SLIGHTLY OUT OF FOCUS AND READS "
  + "AS ROWS OF SMALL DARK MARKS, evenly spaced and handwritten, and ⚠️ THE SHARP FOCUS FALLS "
  + "ON THE PAPER GRAIN, THE RULED LINES, THE COLOUR OF THE INK AND THE HANDS HOLDING IT. "
  + "⚠️ NO LETTER ANYWHERE IN FRAME IS LEGIBLE.";

/** Water where no water has been brought in. Never pointed at, only held. */
const CONT_WET =
  " ⚠️ THERE IS WATER IN THIS FRAME THAT NOBODY BROUGHT IN: a dark wet patch soaking into dry "
  + "boards. ⚠️ IT IS SIMPLY THERE AND NOBODY IN FRAME IS LOOKING AT IT.";

const STYLE =
  "Bago Region, Myanmar, present day. Photorealism, 16:9, 35mm grain, level camera, natural "
  + "depth of field. Ordinary clothes, ordinary village houses and dirt lanes, honest "
  + "available light — bare tungsten bulb, oil lamp, grey overcast daylight, hard midday sun, "
  + "firelight, cold blue rain. One still instant. ⚠️ ALL WRITTEN AND PRINTED TEXT STAYS SOFT "
  + "AND SLIGHTLY OUT OF FOCUS AND READS AS A ROW OF SMALL DARK MARKS.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "အဖွင့် · မဆပ်ရသေးသော အကြွေးများ",
  5: "အခန်း ၁ · ကျွန်တော့်နာမည် အောင်ပြည့်",
  9: "အခန်း ၂ · ပထမစာမျက်နှာ",
  15: "အခန်း ၃ · ကိုစိုးနိုင်",
  23: "အခန်း ၄ · ည ၁၂ နာရီ",
  31: "အခန်း ၅ · ရေတွင်းဟောင်း",
  36: "အခန်း ၆ · မေသက်",
  41: "အခန်း ၇ · လင်းထက်",
  50: "အခန်း ၈ · မိုးရွာတဲ့ည",
  54: "အခန်း ၉ · တံခါးခေါက်သံ",
  62: "အခန်း ၁၀ · ငါ ကတိပေးတယ်",
  68: "အခန်း ၁၁ · ဝန်ခံချက်",
  76: "အခန်း ၁၂ · ခြေရာ",
  82: "အခန်း ၁၃ · မီးရှို့ခြင်း",
  88: "အခန်း ၁၄ · စာအိတ်",
  94: "နောက်ဆုံးအခန်း · အဘိုးရဲ့အကြွေး",
};

/* ─────────────────────────────────────────────────────────────────────── */

export const SCENES = [
  { t: "A Book in the House", l: "အိမ်ဟောင်း", k: "book", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော့်အဘိုး သေသွားပြီးနောက် သူ့အိမ်ထဲမှာ အကြွေးစာရင်းစာအုပ်တစ်အုပ် တွေ့ခဲ့တယ်။",
    p: "The closed black ledger lying square on the worn table top in the middle of the frame, a "
      + "clean rectangle in the dust around it where something else has been lifted away. ⚠️ ONE LINE "
      + "OF LARGE PALE HANDWRITING RUNS ACROSS THE UPPER HALF OF THE COVER. Grey daylight from the "
      + "window falls across it from one side and the cloth weave and the rubbed corners are sharp.",
    u: ["ကျွန်တော့်အဘိုး သေသွားပြီးနောက် သူ့အိမ်ထဲမှာ အကြွေးစာရင်းစာအုပ်တစ်အုပ် တွေ့ခဲ့တယ်။",
      { text: "စာအုပ်ထဲမှာ ရွာသား ၁၂ ယောက်ရဲ့နာမည်တွေ ရေးထားတယ်။",
        say: "စာအုပ်ထဲမှာ ရွာသား ဆယ့်နှစ် ယောက်ရဲ့နာမည်တွေ ရေးထားတယ်။" },
      "ဒါပေမဲ့ သူတို့အကြွေးတင်ထားတာ ပိုက်ဆံတွေ မဟုတ်ဘူး။"] },

  { t: "An Apology, a Truth, a Life", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "တချို့က တောင်းပန်စကားတစ်ခွန်း။",
    p: "The ledger open flat on the table, ⚠️ THE TWO PAGES FILLING THE FRAME, faint blue ruled "
      + "lines running across and a column rule down the left. ⚠️ THREE SHORT HANDWRITTEN ENTRIES SIT "
      + "ON THREE SEPARATE RULED LINES WITH CLEAR EMPTY LINES BETWEEN THEM, each a name and then a "
      + "longer run of marks. A thumb rests at the outer margin.",
    u: ["တချို့က တောင်းပန်စကားတစ်ခွန်း။",
      "တချို့က မပြောခဲ့တဲ့ အမှန်တရားတစ်ခု။",
      "တချို့ကတော့ လူတစ်ယောက်ရဲ့အသက်။"] },

  { t: "Settled, in Red", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ပိုထူးဆန်းတာက နာမည်တချို့ရဲ့ဘေးမှာ “ပြီးပြီ” လို့ ရေးထားတယ်။",
    p: "The open ledger from above, ⚠️ A NARROW RIGHT-HAND COLUMN RULED OFF DOWN THE PAGE AND A "
      + "SHORT MARK IN BRIGHT RED INK SITTING IN IT BESIDE SOME OF THE ENTRIES AND NOT OTHERS. The "
      + "red is the only colour on a page of grey-black marks and brown paper, and ⚠️ IT HAS SOAKED "
      + "SLIGHTLY INTO THE FIBRE AT ITS EDGES.",
    u: ["ပိုထူးဆန်းတာက နာမည်တချို့ရဲ့ဘေးမှာ “ပြီးပြီ” လို့ ရေးထားတယ်။",
      "အဲဒီနာမည်ပိုင်ရှင်တွေဟာ အကုန်လုံး သေဆုံးပြီးသားလူတွေ ဖြစ်နေတယ်။",
      "ကျွန်တော် စာအုပ်ရဲ့နောက်ဆုံးစာမျက်နှာကို လှန်လိုက်တဲ့အချိန်မှာတော့…"] },

  { t: "My Own Name", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော့်နာမည်ကို တွေ့လိုက်ရတယ်။",
    p: "A page of the ledger from above with ⚠️ ONLY ONE SHORT HANDWRITTEN ENTRY ON IT, high on the "
      + "page, and every ruled line below it empty to the bottom. ⚠️ THE RIGHT-HAND COLUMN BESIDE IT "
      + "IS BARE BROWN PAPER WITH NO RED IN IT. Two hands hold the page open at the very edges of the "
      + "frame.",
    u: ["ကျွန်တော့်နာမည်ကို တွေ့လိုက်ရတယ်။",
      "“အောင်ပြည့် — အကြွေးတစ်ခု ကျန်ရှိသည်။”",
      "ကျွန်တော် မေ့ထားခဲ့တဲ့ အတိတ်တစ်ခုကို ပြန်သတိရလာခဲ့တယ်။"] },

  { t: "My Name Is Aung Pyae", l: "အိမ်ဟောင်း", k: "aung", tm: "day",
    w: ["အောင်ပြည့်"],
    g: "ကျွန်တော့်နာမည် အောင်ပြည့်ပါ။",
    p: "⚠️ HE IS LOOKING DOWN AT SOMETHING BELOW THE FRAME WITH HIS CHIN DROPPED AND HIS BROWS DRAWN "
      + "IN, his mouth closed and set. Grey daylight from one side. The silver-grey teak boards of "
      + "the room are soft behind him.",
    u: ["ကျွန်တော့်နာမည် အောင်ပြည့်ပါ။",
      { text: "အသက် ၂၈ နှစ်ရှိပြီး ရန်ကုန်မှာ အလုပ်လုပ်ပါတယ်။",
        say: "အသက် နှစ်ဆယ့်ရှစ် နှစ်ရှိပြီး ရန်ကုန်မှာ အလုပ်လုပ်ပါတယ်။" },
      "ကျွန်တော့်ဇာတိက ပဲခူးတိုင်းထဲက ရွာငယ်လေးတစ်ရွာပါ။"] },

  { t: "Ten Years Away", l: "ရွာလမ်း", k: "lane", tm: "sun",
    w: ["အောင်ပြည့်"],
    g: "အဲဒီရွာကို ကျွန်တော် မပြန်ဖြစ်တာ ဆယ်နှစ်ကျော်ပြီ။",
    p: "⚠️ AUNG PYAE STANDS IN THE MIDDLE OF THE DIRT LANE WITH A CANVAS BAG OVER ONE SHOULDER, side "
      + "on to the camera and looking off along the lane, small in the frame. Hard midday light, his "
      + "shadow short and black on the red earth. His city clothes are cleaner than everything around "
      + "him.",
    u: ["အဲဒီရွာကို ကျွန်တော် မပြန်ဖြစ်တာ ဆယ်နှစ်ကျော်ပြီ။",
      "အဘိုးဆုံးသွားတော့မှ အိမ်ဟောင်းကို ရှင်းဖို့ ပြန်ရောက်လာခဲ့တာ။",
      "အဘိုးက ရွာမှာ လူတိုင်းလေးစားကြတဲ့ လူကြီးတစ်ယောက်ပါ။"] },

  { t: "He Kept Accounts", l: "အိမ်ဟောင်း", k: "drawer", tm: "day",
    w: ["စာအုပ်"],
    g: "အသက်ရှင်တုန်းက အကြွေးပေးတဲ့အလုပ်လည်း လုပ်ဖူးတယ်။",
    p: "A table drawer pulled out, ⚠️ FOUR OR FIVE OLD LEDGERS LYING STACKED FLAT IN IT WITH THEIR "
      + "SPINES ACROSS THE FRAME, the covers brown and green and faded. ⚠️ THE BLACK ONE LIES ON TOP "
      + "OF THE STACK AND IS PLAINER AND DARKER THAN ANY OF THE OTHERS. Dust, a dried rubber band, a "
      + "bone button.",
    u: ["အသက်ရှင်တုန်းက အကြွေးပေးတဲ့အလုပ်လည်း လုပ်ဖူးတယ်။",
      "ဒါကြောင့် အဘိုးရဲ့အိမ်ထဲမှာ အကြွေးစာရင်းစာအုပ်တွေ ရှိတာ ကျွန်တော် မအံ့ဩခဲ့ဘူး။",
      "ဒါပေမဲ့ အဲဒီစာအုပ်ကတော့ တခြားစာအုပ်တွေနဲ့ မတူဘူး။"] },

  { t: "The Cover", l: "အိမ်ဟောင်း", k: "book", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "အဖုံးက အနက်ရောင်။",
    p: "⚠️ THE BLACK COVER FILLS THE FRAME EDGE TO EDGE, matt and worn grey at the corners. ⚠️ ONE "
      + "LINE OF LARGE CONFIDENT HANDWRITING IN WHITE INK RUNS ACROSS THE UPPER HALF OF IT, taller "
      + "than anything else on the board and still only a row of soft pale marks. Raking daylight "
      + "picks up the weave of the cloth.",
    u: ["အဖုံးက အနက်ရောင်။",
      "အပေါ်မှာ စာလုံးကြီးကြီးနဲ့ ရေးထားတယ်။",
      "“မဆပ်ရသေးသော အကြွေးများ”"] },

  { t: "The First Page", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော် ဖွင့်ကြည့်လိုက်တယ်။",
    p: "The ledger open at its first written page, ⚠️ ONE ENTRY ALONE ON THE TOP RULED LINE AND THE "
      + "REST OF THE PAGE EMPTY, the paper browner at the edge than in the middle. The gutter and the "
      + "stitching show at the centre of the frame. A thumb holds the corner flat.",
    u: ["ကျွန်တော် ဖွင့်ကြည့်လိုက်တယ်။",
      "ပထမစာမျက်နှာမှာ ရေးထားတာက—",
      "“ဦးဘသာ — မမှန်မကန် သက်သေခံခဲ့သော စကားတစ်ခွန်း။”"] },

  { t: "U Ba Tha", l: "အိမ်ဟောင်း", k: "insert", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ဘေးမှာ အနီရောင်မှင်နဲ့ “ပြီးပြီ” လို့ ရေးထားတယ်။",
    p: "⚠️ A TIGHT INSERT ON THE RIGHT-HAND MARGIN OF THE PAGE: a short mark in bright red ink "
      + "sitting alone in its ruled column, filling the middle of the frame. ⚠️ THE RED HAS BLED A "
      + "LITTLE INTO THE PAPER FIBRE ALONG ITS EDGES. The ruled line and the paper grain are sharp "
      + "and everything beyond is soft.",
    u: ["ဘေးမှာ အနီရောင်မှင်နဲ့ “ပြီးပြီ” လို့ ရေးထားတယ်။",
      "ဦးဘသာဆိုတာ ရွာမှာ အရင်က နေခဲ့တဲ့ လူကြီးတစ်ယောက်။",
      "လွန်ခဲ့တဲ့ သုံးနှစ်က သေသွားပြီ။"] },

  { t: "The Second Page", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ဒုတိယစာမျက်နှာမှာ—",
    p: "The ledger turned to the next page, ⚠️ ONE ENTRY ON THE TOP LINE AND A SHORT RED MARK IN THE "
      + "COLUMN BESIDE IT, the rest of the page ruled and empty. The turned leaf lies curved against "
      + "the left side of the frame, not yet settled flat.",
    u: ["ဒုတိယစာမျက်နှာမှာ—",
      "“ဒေါ်စိန်မြ — ဖုံးကွယ်ထားသော အမှန်တရားတစ်ခု။”",
      "ဘေးမှာလည်း “ပြီးပြီ” လို့ ရေးထားတယ်။"] },

  { t: "Seven of Them", l: "အိမ်ဟောင်း", k: "hands", tm: "day",
    w: ["အောင်ပြည့်", "စာအုပ်"], text: 1,
    g: "ဒေါ်စိန်မြလည်း သေပြီးသား။",
    p: "⚠️ A MAN'S TWO HANDS OVER THE OPEN LEDGER, THE RIGHT HAND LIFTING A PAGE BY ITS OUTER CORNER "
      + "AND THE LEFT FLAT ON THE PAGE BELOW IT. ⚠️ THE FRAME ENDS AT HIS WRISTS. The lifted page is "
      + "translucent against the light and the marks on its far side show through faintly.",
    u: ["ဒေါ်စိန်မြလည်း သေပြီးသား။",
      "ကျွန်တော် စာမျက်နှာတွေ ဆက်လှန်ကြည့်တယ်။",
      "နာမည်ခုနစ်ခုမှာ “ပြီးပြီ” လို့ ရေးထားတယ်။"] },

  { t: "Five Left", l: "အိမ်ဟောင်း", k: "aung", tm: "day",
    w: ["အောင်ပြည့်"],
    g: "ကျန်တဲ့ငါးခုမှာတော့ ဘာမှမရေးထားဘူး။",
    p: "⚠️ HE HAS STOPPED STILL WITH HIS EYES FIXED DOWN AND SLIGHTLY OFF TO ONE SIDE AND HIS LIPS "
      + "PARTED, the frown gone out of his face and nothing arrived to replace it. Flat grey daylight "
      + "from the window.",
    u: ["ကျန်တဲ့ငါးခုမှာတော့ ဘာမှမရေးထားဘူး။",
      "အဲဒီငါးခုထဲမှာ ကျွန်တော့်နာမည် ပါနေတယ်။",
      "ကျွန်တော် စိတ်ထဲ ထူးဆန်းသွားတယ်။"] },

  { t: "A Voice at the Front", l: "အိမ်ဟောင်း", k: "open", tm: "sun",
    w: [],
    g: "အဘိုးက ကျွန်တော့်ကို ဘာအကြွေးတင်တယ်လို့ ရေးထားတာလဲ။",
    p: "The open doorway of the house seen from inside, ⚠️ THE DARK PLANK DOOR FRAME SQUARE AROUND A "
      + "RECTANGLE OF HARD BRIGHT LANE, the short wooden steps and the red dirt beyond blown out pale "
      + "against the black of the room. ⚠️ THE DOORWAY IS EMPTY AND HOLDS ONLY THE STEPS, THE DIRT "
      + "AND THE FENCE ACROSS THE LANE.",
    u: ["အဘိုးက ကျွန်တော့်ကို ဘာအကြွေးတင်တယ်လို့ ရေးထားတာလဲ။",
      "အဲဒီအချိန်မှာ အိမ်ရှေ့ကနေ အသံတစ်ခု ကြားလိုက်ရတယ်။",
      "“အောင်ပြည့်!”"] },

  { t: "Ko Soe Naing", l: "အိမ်ဟောင်း", k: "open", tm: "sun",
    w: ["စိုးနိုင်"],
    g: "ကျွန်တော် လှည့်ကြည့်လိုက်တော့ ရွာက ကိုစိုးနိုင်။",
    p: "⚠️ KO SOE NAING STANDS ON THE DIRT AT THE FOOT OF THE STEPS, FULL LENGTH AND FRAMED BY THE "
      + "DARK DOORWAY, one hand lifted in greeting and ⚠️ HIS MOUTH OPEN IN A BROAD LAUGH. Hard sun "
      + "on him, the room around the frame almost black.",
    u: ["ကျွန်တော် လှည့်ကြည့်လိုက်တော့ ရွာက ကိုစိုးနိုင်။",
      "အဘိုးနဲ့ ရင်းနှီးတဲ့လူတစ်ယောက်ပါ။",
      "“ဟေ့ကောင်… မင်း ပြန်ရောက်နေတာလား?”"] },

  { t: "I Closed the Book", l: "အိမ်ဟောင်း", k: "two", tm: "day",
    w: ["အောင်ပြည့်", "စိုးနိုင်"],
    g: "ကျွန်တော် စာအုပ်ကို ပိတ်ပြီး သူ့ကို နှုတ်ဆက်လိုက်တယ်။",
    p: "⚠️ THE TWO MEN STAND FACING EACH OTHER JUST INSIDE THE DOORWAY WITH A CLEAR GAP OF ROOM "
      + "BETWEEN THEM, Aung Pyae with his hands empty at his sides, Ko Soe Naing with the towel over "
      + "his shoulder and his weight on one leg. ⚠️ BOTH ARE EASY AND UNHURRIED AND BOTH ARE HALF "
      + "SMILING.",
    u: ["ကျွန်တော် စာအုပ်ကို ပိတ်ပြီး သူ့ကို နှုတ်ဆက်လိုက်တယ်။",
      "စကားပြောရင်း ကျွန်တော် စာအုပ်အကြောင်း မေးကြည့်တယ်။",
      "“ကိုစိုးနိုင်… အဘိုးက အကြွေးစာရင်းတွေ အခုထိ ရေးနေသေးတာလား?”"] },

  { t: "He Laughed", l: "အိမ်ဟောင်း", k: "soe", tm: "day",
    w: ["စိုးနိုင်"],
    g: "သူက ရယ်တယ်။",
    p: "⚠️ HIS HEAD IS TIPPED BACK AND HIS MOUTH IS OPEN IN A LAUGH WITH HIS EYES CREASED ALMOST "
      + "SHUT, the lines from his nose to his mouth deep. Daylight from the doorway side, the dark "
      + "room behind him.",
    u: ["သူက ရယ်တယ်။",
      "“မင်းအဘိုးက အဲဒီအလုပ် မလုပ်တာကြာပြီကွ။”",
      "“ဒါဆို ဒီစာအုပ်က ဘာလဲ?”"] },

  { t: "The Smile Went", l: "အိမ်ဟောင်း", k: "two", tm: "day",
    w: ["အောင်ပြည့်", "စိုးနိုင်", "စာအုပ်"],
    g: "ကျွန်တော် စာအုပ်ကို ပြလိုက်တယ်။",
    p: "⚠️ AUNG PYAE HOLDS THE BLACK LEDGER UP FLAT IN BOTH HANDS AT CHEST HEIGHT AND KO SOE NAING "
      + "HAS TAKEN A STEP BACK FROM IT, his weight gone onto his back foot and ⚠️ HIS FACE COMPLETELY "
      + "STILL AND HIS MOUTH SHUT. The gap between them is wider than it was.",
    u: ["ကျွန်တော် စာအုပ်ကို ပြလိုက်တယ်။",
      "ကိုစိုးနိုင်ရဲ့အပြုံး ချက်ချင်း ပျောက်သွားတယ်။",
      "သူက စာအုပ်ကို ကြည့်ပြီး နောက်တစ်လှမ်း ဆုတ်သွားတယ်။"] },

  { t: "Where Did You Find It", l: "အိမ်ဟောင်း", k: "soe", tm: "day",
    w: ["စိုးနိုင်"],
    g: "“မင်း… ဒီစာအုပ်ကို ဘယ်မှာတွေ့တာလဲ?”",
    p: "⚠️ HIS EYES ARE FIXED LOW AND STEADY ON SOMETHING BELOW THE FRAME AND HIS JAW IS SET, the "
      + "laugh entirely gone, a sheen of sweat along his hairline. ⚠️ HIS MOUTH IS HALF OPEN ON A "
      + "QUIET QUESTION.",
    u: ["“မင်း… ဒီစာအုပ်ကို ဘယ်မှာတွေ့တာလဲ?”",
      "“အဘိုးအံဆွဲထဲမှာလေ။”",
      "သူက တံခါးအပြင်ကို လှမ်းကြည့်တယ်။"] },

  { t: "Put It Back", l: "အိမ်ဟောင်း", k: "over", tm: "day",
    w: ["အောင်ပြည့်", "စိုးနိုင်"],
    g: "ပြီးတော့ တိုးတိုးလေး ပြောတယ်။",
    p: "⚠️ OVER AUNG PYAE'S SHOULDER, THAT SHOULDER LARGE AND DARK IN THE NEAR CORNER, Ko Soe Naing "
      + "sharp beyond it leaning in close with his chin dropped and ⚠️ HIS MOUTH SHAPING A SHORT "
      + "QUIET WORD, one hand half raised between them.",
    u: ["ပြီးတော့ တိုးတိုးလေး ပြောတယ်။",
      "“အောင်ပြည့်… အဲဒီစာအုပ်ကို ပြန်ထားလိုက်။ မင်းနဲ့မဆိုင်ဘူး။”",
      "“ဘာဖြစ်လို့လဲ?”"] },

  { t: "He Left Quickly", l: "အိမ်ဟောင်း", k: "step", tm: "sun",
    w: ["စိုးနိုင်"],
    g: "သူက ဘာမှမဖြေဘူး။",
    p: "⚠️ KO SOE NAING IS WALKING AWAY FROM THE HOUSE WITH HIS BACK TO THE CAMERA, already past the "
      + "foot of the steps and out on the red dirt, his shoulders up and his stride long. ⚠️ HE IS "
      + "NOT LOOKING BACK. The empty doorway stands open behind him.",
    u: ["သူက ဘာမှမဖြေဘူး။",
      "အိမ်ကနေ အလျင်အမြန် ပြန်ထွက်သွားတယ်။",
      "ကျွန်တော် ပိုပြီး သိချင်လာခဲ့တယ်။"] },

  { t: "Rain That Night", l: "အိမ်ဟောင်း", k: "window", tm: "rain",
    w: [],
    g: "အဲဒီညမှာ မိုးရွာတယ်။",
    p: "The shuttered wooden window from inside the dark room, ⚠️ THIN BRIGHT LINES OF WET NIGHT "
      + "SHOWING BETWEEN THE BOARDS AND THE WALL AROUND THEM ALMOST BLACK. Water runs down the "
      + "outside of the shutter and the sill below is dark with it. ⚠️ THE ROOM HOLDS ONLY THE "
      + "WINDOW, THE WALL AND THE SILL.",
    u: ["အဲဒီညမှာ မိုးရွာတယ်။",
      "အဘိုးအိမ်ဟောင်းထဲမှာ ကျွန်တော်တစ်ယောက်တည်း အိပ်နေတယ်။",
      { text: "ည ၁၂ နာရီလောက်မှာ စာရွက်လှန်သံတစ်ခု ကြားလိုက်ရတယ်။",
        say: "ည ဆယ့်နှစ် နာရီလောက်မှာ စာရွက်လှန်သံတစ်ခု ကြားလိုက်ရတယ်။" }] },

  { t: "A Sound of Paper", l: "အိမ်ဟောင်း", k: "aung", tm: "dark",
    w: ["အောင်ပြည့်"],
    g: "ရှပ်…",
    p: "⚠️ HE IS LYING ON HIS SIDE ON A SLEEPING MAT WITH HIS HEAD ON HIS ARM AND HIS EYES JUST "
      + "OPENED, wide and fixed on something across the room out of frame. Cold low light from the "
      + "window shutters lies in bars across his face and the boards.",
    u: ["ရှပ်…",
      "ရှပ်…",
      "ကျွန်တော် မျက်လုံးဖွင့်လိုက်တယ်။"] },

  { t: "The Book Is Open", l: "အိမ်ဟောင်း", k: "table", tm: "dark",
    w: ["စာအုပ်"], text: 1,
    g: "အသံက စားပွဲပေါ်ကနေ လာနေတာ။",
    p: "The table top running away across the bottom of the frame in the dark, ⚠️ THE LEDGER LYING "
      + "OPEN ON IT WITH BOTH PAGES UP, pale against the black boards. Cold light from the shutters "
      + "catches only the paper. ⚠️ NOBODY IS IN THE FRAME AND NOTHING IS TOUCHING THE BOOK.",
    u: ["အသံက စားပွဲပေါ်ကနေ လာနေတာ။",
      "နေ့လယ်က ပိတ်ထားခဲ့တဲ့ အကြွေးစာရင်းစာအုပ်။",
      "အခု ပွင့်နေတယ်။"] },

  { t: "No Wind", l: "အိမ်ဟောင်း", k: "insert", tm: "dark",
    w: ["စာအုပ်"], text: 1,
    g: "ပြတင်းပေါက်တွေလည်း ပိတ်ထားတာ။",
    p: "⚠️ A TIGHT INSERT ON THE OPEN LEDGER WITH ONE PAGE CAUGHT UPRIGHT HALF WAY THROUGH ITS TURN, "
      + "curved and standing on its edge, the pages beneath it lying flat. ⚠️ NO HAND IS ANYWHERE IN "
      + "THE FRAME. The lifted leaf is translucent in the cold light and the marks on its far side "
      + "show through.",
    u: ["ပြတင်းပေါက်တွေလည်း ပိတ်ထားတာ။",
      "လေမတိုက်ဘူး။",
      "ဒါပေမဲ့ စာမျက်နှာတွေက တစ်ရွက်ချင်း လှန်နေတယ်။"] },

  { t: "It Stopped on a Page", l: "အိမ်ဟောင်း", k: "page", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော် အိပ်ရာကထပြီး စားပွဲနားကို လျှောက်သွားလိုက်တယ်။",
    p: "The ledger lying open and still under a small oil lamp, ⚠️ THE TWO PAGES FILLING THE FRAME "
      + "AND ONE SHORT ENTRY SITTING ALONE ON A RULED LINE HALF WAY DOWN. Warm lamplight falls from "
      + "one side and the paper is gold where it is lit and blue-black where it is not. ⚠️ NO HAND IS "
      + "IN THE FRAME.",
    u: ["ကျွန်တော် အိပ်ရာကထပြီး စားပွဲနားကို လျှောက်သွားလိုက်တယ်။",
      "စာအုပ်က စာမျက်နှာတစ်ခုမှာ ရပ်သွားတယ်။",
      "“ကိုစိုးနိုင် — အမှန်တရားကို ဖုံးကွယ်ထားခြင်း။”"] },

  { t: "The Ink Spreads", l: "အိမ်ဟောင်း", k: "insert", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "အဲဒီစာကြောင်းအောက်မှာ အနီရောင်မှင်စက်တစ်စက် ပေါ်လာတယ်။",
    p: "⚠️ A TIGHT INSERT ON ONE EMPTY RULED LINE OF THE PAGE WITH A SINGLE SMALL ROUND BEAD OF WET "
      + "RED INK SITTING ON IT, bright and domed and catching the lamplight. ⚠️ THE PAPER AROUND THE "
      + "BEAD IS DARKENING IN A RING AS IT DRINKS, the fibres drawing thin red threads outward. The "
      + "paper grain is sharp and everything beyond the line is soft.",
    u: ["အဲဒီစာကြောင်းအောက်မှာ အနီရောင်မှင်စက်တစ်စက် ပေါ်လာတယ်။",
      "ကျွန်တော် မျက်တောင်ခတ်လိုက်တယ်။",
      "မှင်စက်က တဖြည်းဖြည်း စာလုံးဖြစ်လာတယ်။"] },

  { t: "Tomorrow", l: "အိမ်ဟောင်း", k: "aung", tm: "lamp",
    w: ["အောင်ပြည့်"],
    g: "“မနက်ဖြန်”",
    p: "⚠️ HIS EYES ARE WIDE AND FIXED DOWN AND HIS WHOLE FACE HAS GONE SLACK, the lamplight low and "
      + "warm from below and one side so the shadows run upward. A sheen of sweat on his forehead. ⚠️ "
      + "HE IS LEANING BACK AWAY FROM SOMETHING BELOW THE FRAME.",
    u: ["“မနက်ဖြန်”",
      "ကျွန်တော် လန့်ပြီး စာအုပ်ကို ပိတ်ချလိုက်တယ်။",
      "အဲဒီညက ကျွန်တော် မအိပ်ရဲတော့ဘူး။"] },

  { t: "News in the Morning", l: "ရွာလမ်း", k: "wide", tm: "morning",
    w: [],
    g: "နောက်နေ့မနက်မှာတော့ ရွာထဲကနေ သတင်းတစ်ခု ကြားရတယ်။",
    p: "⚠️ SIX OR SEVEN VILLAGERS STANDING IN A LOOSE KNOT IN THE DIRT LANE, SMALL IN THE FRAME AND "
      + "ALL TURNED AWAY FROM THE CAMERA toward something off frame, their heads together. Low level "
      + "morning light down the lane, long soft shadows behind them. ⚠️ NOTHING IS VISIBLE OF WHAT "
      + "THEY ARE LOOKING AT.",
    u: ["နောက်နေ့မနက်မှာတော့ ရွာထဲကနေ သတင်းတစ်ခု ကြားရတယ်။",
      "ကိုစိုးနိုင် မနေ့ညက သေဆုံးသွားပြီတဲ့။",
      "သူ့အိမ်နောက်က ရေတွင်းဟောင်းထဲ ပြုတ်ကျသွားတာ။"] },

  { t: "The Man I Spoke To Yesterday", l: "ရေတွင်း", k: "well", tm: "morning",
    w: [],
    g: "ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
    p: "The old well behind a house, ⚠️ THE LOW ROUND CEMENT PARAPET ACROSS THE FRAME AND ITS MOUTH "
      + "A FLAT BLACK DISC IN THE MIDDLE. The tin bucket lies on its side on the wet ground beside it "
      + "and the rope hangs slack over the spar. ⚠️ THERE IS NOBODY IN THE FRAME. Low morning light "
      + "from one side, the grass around it still grey with dew.",
    u: ["ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
      "မနေ့က ကျွန်တော်နဲ့ စကားပြောနေတဲ့လူ။",
      "အခု သေသွားပြီ။"] },

  { t: "Two Marks in Red", l: "အိမ်ဟောင်း", k: "page", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော် အဘိုးအိမ်ကို အမြန်ပြန်ပြေးလာတယ်။",
    p: "The open ledger from above in flat grey daylight, ⚠️ ONE ENTRY ON A RULED LINE AND A SHORT "
      + "MARK IN BRIGHT RED INK IN THE COLUMN BESIDE IT. ⚠️ THE RED IS COMPLETELY DRY AND SITS FLAT "
      + "IN THE PAPER. Two hands hold the page open at the very edges of the frame and one of them is "
      + "not quite steady.",
    u: ["ကျွန်တော် အဘိုးအိမ်ကို အမြန်ပြန်ပြေးလာတယ်။",
      "စာအုပ်ကို ဖွင့်ကြည့်လိုက်တယ်။",
      "ကိုစိုးနိုင်ရဲ့နာမည်ဘေးမှာ အနီရောင်စာလုံးနှစ်လုံး ပေါ်နေတယ်။"] },

  { t: "I Thought of Burning It", l: "အိမ်ဟောင်း", k: "aung", tm: "day",
    w: ["အောင်ပြည့်"],
    g: "“ပြီးပြီ”",
    p: "⚠️ HE IS LOOKING STRAIGHT DOWN AT SOMETHING BELOW THE FRAME WITH HIS JAW SET HARD AND HIS "
      + "BROWS LOW, his mouth a flat line. Flat grey daylight. ⚠️ HIS EYES ARE DRY AND STEADY AND HE "
      + "IS NOT FRIGHTENED, he is deciding.",
    u: ["“ပြီးပြီ”",
      "ကျွန်တော် စာအုပ်ကို မီးရှို့ပစ်ဖို့ စဉ်းစားခဲ့တယ်။",
      "ဒါပေမဲ့ အဲဒီစာအုပ်ထဲမှာ ကျွန်တော့်နာမည်ပါနေတယ်။"] },

  { t: "May Thet", l: "ဆိုင်ခန်း", k: "shop", tm: "evening",
    w: ["မေသက်"],
    g: "ကျွန်တော် ဘာအကြွေးတင်နေတာလဲဆိုတာ သိချင်တယ်။",
    p: "⚠️ MAY THET STANDS BEHIND THE WOODEN COUNTER OF HER SHOP WITH BOTH HANDS FLAT ON IT, seen "
      + "from across the low bench, the crowded shelves lit behind her. Late gold light comes in from "
      + "the lane on one side of her face. ⚠️ SHE IS LOOKING STRAIGHT OUT AT THE CAMERA AND HER FACE "
      + "IS CALM AND UNSURPRISED.",
    u: ["ကျွန်တော် ဘာအကြွေးတင်နေတာလဲဆိုတာ သိချင်တယ်။",
      "နောက်ဆုံးတော့ ရွာမှာ ကျွန်တော်နဲ့ ငယ်ငယ်ကတည်းက ခင်ခဲ့တဲ့ မိန်းကလေးတစ်ယောက်ဆီ သွားခဲ့တယ်။",
      "သူ့နာမည် မေသက်။"] },

  { t: "She Listened", l: "ဆိုင်ခန်း", k: "two", tm: "evening",
    w: ["အောင်ပြည့်", "မေသက်"],
    g: "အခု ရွာမှာပဲ ဆိုင်ဖွင့်ထားတယ်။",
    p: "⚠️ THE TWO OF THEM SEATED ON EITHER SIDE OF THE LOW BENCH OUTSIDE THE SHOP WITH A CLEAR GAP "
      + "BETWEEN THEM, Aung Pyae leaning forward with his forearms on his knees and ⚠️ MAY THET "
      + "SITTING BACK AND COMPLETELY STILL WITH HER HANDS IN HER LAP AND HER EYES DOWN. Long gold "
      + "light down the lane behind them.",
    u: ["အခု ရွာမှာပဲ ဆိုင်ဖွင့်ထားတယ်။",
      "ကျွန်တော်တို့ စကားပြောရင်း အကြွေးစာအုပ်အကြောင်း ပြောပြလိုက်တယ်။",
      "မေသက်က အကြောင်းစုံနားထောင်ပြီး ခဏတိတ်နေတယ်။"] },

  { t: "Do You Remember Lin Htet", l: "ဆိုင်ခန်း", k: "may", tm: "evening",
    w: ["မေသက်"],
    g: "ပြီးတော့ မေးတယ်။",
    p: "⚠️ SHE HAS LIFTED HER FACE AND HER EYES ARE STEADY ON THE CAMERA AND HER MOUTH IS SHAPING A "
      + "SHORT QUESTION, the creases at her mouth deep. Warm low light from one side, the lit shelves "
      + "soft behind her.",
    u: ["ပြီးတော့ မေးတယ်။",
      "“အောင်ပြည့်… နင် လင်းထက်ကို မှတ်မိသေးလား?”",
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။"] },

  { t: "A Name I Did Not Want", l: "ဆိုင်ခန်း", k: "aung", tm: "evening",
    w: ["အောင်ပြည့်"],
    g: "လင်းထက်။",
    p: "⚠️ HIS FACE HAS GONE COMPLETELY STILL AND HIS EYES HAVE DROPPED AND UNFOCUSED PAST THE "
      + "CAMERA, his lips just parted. Warm low light from one side and the shadowed lane behind. ⚠️ "
      + "HE IS NOT REACTING YET, HE IS ONLY HEARING IT.",
    u: ["လင်းထက်။",
      "အဲဒီနာမည်ကို ကျွန်တော် မကြားချင်ခဲ့တာ ဆယ်နှစ်ကျော်ပြီ။",
      "လင်းထက်က ကျွန်တော့်ငယ်သူငယ်ချင်းပါ။"] },

  { t: "We Grew Up Here", l: "ရွာလမ်း", k: "lane", tm: "evening",
    w: ["လင်းထက်"],
    g: "ကျွန်တော်တို့နှစ်ယောက်က တစ်ရွာတည်း ကြီးပြင်းခဲ့ကြတာ။",
    p: "⚠️ LIN HTET ALONE IN THE MIDDLE OF THE DIRT LANE, FULL LENGTH AND SMALL IN THE FRAME, caught "
      + "mid-stride at a run with one arm swinging and ⚠️ HIS HEAD THROWN BACK IN A WIDE LAUGH. "
      + "Barefoot, the red dust kicked up around his ankles. Long warm low light straight down the "
      + "lane behind him.",
    u: ["ကျွန်တော်တို့နှစ်ယောက်က တစ်ရွာတည်း ကြီးပြင်းခဲ့ကြတာ။",
      { text: "ဒါပေမဲ့ အသက် ၁၆ နှစ်အရွယ်မှာ လင်းထက် ပျောက်သွားခဲ့တယ်။",
        say: "ဒါပေမဲ့ အသက် ဆယ့်ခြောက် နှစ်အရွယ်မှာ လင်းထက် ပျောက်သွားခဲ့တယ်။" },
      "ရွာထဲက ဘုန်းကြီးကျောင်းအလှူငွေ ပျောက်ဆုံးမှုနဲ့ သူ့ကို စွပ်စွဲခဲ့ကြတယ်။"] },

  { t: "They Stood Around Him", l: "ရွာလမ်း", k: "wide", tm: "day",
    w: ["လင်းထက်"],
    g: "အဲဒီနေ့က ရွာသားတွေ သူ့ကို ဝိုင်းစစ်မေးကြတယ်။",
    p: "⚠️ LIN HTET STANDS ALONE IN THE MIDDLE OF THE LANE WITH EIGHT OR NINE ADULT VILLAGERS IN A "
      + "LOOSE RING AROUND HIM, all of them facing in and him small between them, ⚠️ HIS ARMS "
      + "STRAIGHT DOWN AT HIS SIDES AND HIS CHIN UP. Flat shadowless daylight. ⚠️ NOBODY IS TOUCHING "
      + "HIM AND NOBODY IS HOLDING ANYTHING.",
    u: ["အဲဒီနေ့က ရွာသားတွေ သူ့ကို ဝိုင်းစစ်မေးကြတယ်။",
      "လင်းထက်က မခိုးဘူးလို့ အကြိမ်ကြိမ် ငြင်းခဲ့တယ်။",
      "ဒါပေမဲ့ ဘယ်သူမှ မယုံခဲ့ဘူး။"] },

  { t: "The Creek", l: "ချောင်း", k: "bank", tm: "morning",
    w: [],
    g: "ညနေပိုင်းမှာ သူ ရွာကနေ ထွက်ပြေးသွားတယ်။",
    p: "The brown creek running slow between its earth banks, ⚠️ THE WATER FLAT AND OPAQUE ACROSS "
      + "THE LOWER FRAME AND REEDS AND LONG GRASS LEANING OVER IT FROM BOTH SIDES. The fallen palm "
      + "trunk lies half in the water. Low morning light through the trees downstream. ⚠️ THE CREEK "
      + "HOLDS ONLY WATER, BANK, REEDS AND TREES AND THERE IS NOBODY IN THE FRAME.",
    u: ["ညနေပိုင်းမှာ သူ ရွာကနေ ထွက်ပြေးသွားတယ်။",
      "နောက်နေ့မနက်မှာ ရွာအပြင်က ချောင်းထဲမှာ သူ့အလောင်းကို တွေ့ခဲ့ကြတယ်။",
      "မေသက်က ကျွန်တော့်ကို ကြည့်တယ်။"] },

  { t: "I Remember", l: "ဆိုင်ခန်း", k: "aung", tm: "evening",
    w: ["အောင်ပြည့်"],
    g: "“နင် အဲဒီနေ့က ဘာဖြစ်ခဲ့လဲ မှတ်မိသေးလား?”",
    p: "⚠️ HIS HEAD IS DROPPED FORWARD AND DOWN SO THE LIGHT FALLS ON THE TOP OF IT AND HIS EYES ARE "
      + "HIDDEN, only the line of his jaw and his mouth showing, and ⚠️ HIS MOUTH IS SHAPING TWO "
      + "QUIET WORDS. Warm low light from one side.",
    u: ["“နင် အဲဒီနေ့က ဘာဖြစ်ခဲ့လဲ မှတ်မိသေးလား?”",
      "ကျွန်တော် ခေါင်းငုံ့လိုက်တယ်။",
      "“မှတ်မိပါတယ်…”"] },

  { t: "Then You Knew", l: "ဆိုင်ခန်း", k: "over", tm: "evening",
    w: ["အောင်ပြည့်", "မေသက်"],
    g: "“ဒါဆို လင်းထက် ပိုက်ဆံမခိုးဘူးဆိုတာ နင် သိခဲ့တယ်မဟုတ်လား?”",
    p: "⚠️ OVER AUNG PYAE'S SHOULDER, THAT SHOULDER LARGE AND DARK IN THE NEAR CORNER OF FRAME, May "
      + "Thet sharp beyond it with her eyes level on him and ⚠️ HER FACE PATIENT AND UNMOVING. The "
      + "lit shop front behind her, the lane gone blue past it.",
    u: ["“ဒါဆို လင်းထက် ပိုက်ဆံမခိုးဘူးဆိုတာ နင် သိခဲ့တယ်မဟုတ်လား?”",
      "ကျွန်တော် ဘာမှမဖြေခဲ့ဘူး။",
      "ဘာလို့လဲဆိုတော့…"] },

  { t: "The One Who Took It", l: "ရွာလမ်း", k: "hands", tm: "day",
    w: ["မြသောင်း"],
    g: "ကျွန်တော် သိခဲ့တယ်။",
    p: "⚠️ AN OLD MAN'S TWO HANDS LIFTING A THIN FOLDED BUNDLE OF WORN BANKNOTES OUT OF A CARVED "
      + "WOODEN COLLECTION BOX, ⚠️ THE FRAME ENDING AT HIS WRISTS AND HIS FACE WELL OUT OF FRAME "
      + "ABOVE. A clean white shirt cuff at one wrist. Flat daylight, the lid of the box tipped back.",
    u: ["ကျွန်တော် သိခဲ့တယ်။",
      "အလှူငွေကို လင်းထက် မခိုးခဲ့ဘူး။",
      "တကယ်ခိုးခဲ့တာ ရွာလူကြီး ဦးမြသောင်း။"] },

  { t: "He Threatened Me", l: "ရွာလမ်း", k: "mya", tm: "evening",
    w: ["မြသောင်း"],
    g: "အဲဒီနေ့က ကျွန်တော် သူ ပိုက်ဆံယူနေတာကို ကိုယ်တိုင်မြင်ခဲ့တယ်။",
    p: "⚠️ HE IS LOOKING STRAIGHT INTO THE CAMERA AND SLIGHTLY DOWN AT IT, his chin lowered and his "
      + "eyes steady and flat, and ⚠️ HIS SMALL TIGHT MOUTH IS SHAPING A SHORT QUIET SENTENCE. Long "
      + "low gold light raking across one side of his face. ⚠️ HE IS COMPLETELY CALM.",
    u: ["အဲဒီနေ့က ကျွန်တော် သူ ပိုက်ဆံယူနေတာကို ကိုယ်တိုင်မြင်ခဲ့တယ်။",
      "ဒါပေမဲ့ ဦးမြသောင်းက ကျွန်တော့်ကို ခြိမ်းခြောက်ခဲ့တယ်။",
      "“ဒီကိစ္စကို ဘယ်သူ့မှ မပြောနဲ့။ မင်းမိဘတွေ ဒီရွာမှာ ဆက်နေလို့ မရအောင် လုပ်ပစ်မယ်။”"] },

  { t: "I Said Nothing", l: "ရွာလမ်း", k: "wide", tm: "day",
    w: ["လင်းထက်"],
    g: "ကျွန်တော် ကြောက်ခဲ့တယ်။",
    p: "⚠️ THE RING OF VILLAGERS AND LIN HTET SMALL AMONG THEM SEEN FROM FURTHER BACK DOWN THE LANE "
      + "AND PART HIDDEN BEHIND A BAMBOO GATEPOST IN THE NEAR FRAME, the post dark and sharp and the "
      + "group beyond it soft. Flat daylight. ⚠️ NOBODY IN THE GROUP IS LOOKING THIS WAY.",
    u: ["ကျွန်တော် ကြောက်ခဲ့တယ်။",
      "ဒါကြောင့် နှုတ်ဆိတ်နေခဲ့တယ်။",
      "လင်းထက်ကို ရွာသားတွေ ဝိုင်းစွပ်စွဲနေချိန်မှာတောင် ကျွန်တော် ဘာမှမပြောခဲ့ဘူး။"] },

  { t: "He Came to Your House", l: "ဆိုင်ခန်း", k: "may", tm: "evening",
    w: ["မေသက်"],
    g: "မေသက်က တိုးတိုးလေး ပြောတယ်။",
    p: "⚠️ SHE HAS LEANED IN CLOSER TO THE CAMERA WITH HER HEAD LOW AND HER EYES UP AND STEADY, her "
      + "voice gone down into her chest, ⚠️ HER MOUTH SHAPING A SHORT WORD. The last gold light "
      + "nearly gone, the shop bulb now the stronger light on her.",
    u: ["မေသက်က တိုးတိုးလေး ပြောတယ်။",
      "“လင်းထက် မသေခင်ညက နင့်အိမ်ကို လာခဲ့သေးတယ်မဟုတ်လား?”",
      "ကျွန်တော် မျက်လုံးပိတ်လိုက်မိတယ်။"] },

  { t: "That Night", l: "အိမ်ဟောင်း", k: "step", tm: "rain",
    w: ["လင်းထက်"],
    g: "အဲဒီညကို ကျွန်တော် ဘယ်တော့မှ မမေ့နိုင်ခဲ့ဘူး။",
    p: "⚠️ LIN HTET STANDS ALONE ON THE BARE WET EARTH AT THE FOOT OF THE WOODEN STEPS, FULL LENGTH "
      + "AND FACING THE CLOSED DOOR ABOVE HIM, his arms at his sides. ⚠️ HE IS SOAKED THROUGH: his "
      + "white shirt is stuck flat to his shoulders and his hair is down over his forehead and water "
      + "runs off his chin. Heavy rain standing in the air, the one lit window the only warm thing in "
      + "frame.",
    u: ["အဲဒီညကို ကျွန်တော် ဘယ်တော့မှ မမေ့နိုင်ခဲ့ဘူး။",
      "မိုးတွေ အရမ်းရွာနေခဲ့တယ်။",
      "လင်းထက်က ကျွန်တော့်အိမ်ရှေ့မှာ ရပ်နေတယ်။"] },

  { t: "Help Me", l: "အိမ်ဟောင်း", k: "lin", tm: "rain",
    w: ["လင်းထက်"],
    g: "သူ့မျက်နှာမှာ ဒဏ်ရာတွေ ရှိနေတယ်။",
    p: "⚠️ HIS FACE TIPPED UP TOWARD THE DOOR AND THE RAIN RUNNING OVER IT, his hair flat to his "
      + "forehead, ⚠️ A SPLIT IN HIS LOWER LIP AND A GRAZE ALONG ONE CHEEKBONE, both of them clean "
      + "and recent. ⚠️ HIS EYES ARE WIDE AND OPEN AND HIS MOUTH IS SHAPING A SHORT WORD. Cold broken "
      + "light from one side.",
    u: ["သူ့မျက်နှာမှာ ဒဏ်ရာတွေ ရှိနေတယ်။",
      "“အောင်ပြည့်… ငါ့ကို ကူညီပါကွာ…”",
      "ကျွန်တော် တံခါးနောက်မှာ ရပ်နေခဲ့တယ်။"] },

  { t: "You Know the Truth", l: "အိမ်ဟောင်း", k: "shut", tm: "rain",
    w: [],
    g: "“မင်း အမှန်ကို သိတယ်မဟုတ်လား?”",
    p: "The closed plank door seen from inside the dark house, ⚠️ THE DOOR AND ITS FRAME FILLING "
      + "MOST OF THE FRAME, the boards grey and the gaps between them thin and bright with wet night. "
      + "Water has come under it and lies in a thin dark line along the floor. ⚠️ THERE IS NOBODY IN "
      + "THE FRAME.",
    u: ["“မင်း အမှန်ကို သိတယ်မဟုတ်လား?”",
      "ကျွန်တော် ဘာမှမပြောခဲ့ဘူး။",
      "သူက ဆက်ပြောတယ်။"] },

  { t: "I Did Not Open It", l: "အိမ်ဟောင်း", k: "hands", tm: "rain",
    w: [],
    g: "“ငါ ပိုက်ဆံမခိုးဘူးဆိုတာ မင်းသိတယ်လေ…”",
    p: "⚠️ ONE YOUNG MAN'S HAND PRESSED FLAT AGAINST THE INSIDE OF A PLANK DOOR AT CHEST HEIGHT, ⚠️ "
      + "THE FRAME ENDING AT THE WRIST AND NO FACE ANYWHERE IN IT. The fingers are spread and the "
      + "knuckles pale where they press. Thin bright lines of wet night show between the boards "
      + "beside the hand.",
    u: ["“ငါ ပိုက်ဆံမခိုးဘူးဆိုတာ မင်းသိတယ်လေ…”",
      "ကျွန်တော် ကြောက်လို့ တံခါးကို မဖွင့်ခဲ့ဘူး။",
      "နောက်ဆုံး သူ ပြောခဲ့တဲ့စကားက—"] },

  { t: "Who Will Believe Me", l: "အိမ်ဟောင်း", k: "lin", tm: "rain",
    w: ["လင်းထက်"],
    g: "“ငါ့ကို မင်းတောင် မယုံဘူးဆိုရင် ဘယ်သူ ယုံတော့မှာလဲကွာ…”",
    p: "⚠️ HE HAS TURNED HIS FACE AWAY FROM THE DOOR AND DOWN AND HIS EYES HAVE DROPPED, the rain "
      + "still running over him, ⚠️ HIS MOUTH CLOSED AND HIS JAW LOOSE. The split lip and the graze "
      + "on the cheekbone. ⚠️ HE IS NOT ANGRY, HE HAS SIMPLY FINISHED ASKING.",
    u: ["“ငါ့ကို မင်းတောင် မယုံဘူးဆိုရင် ဘယ်သူ ယုံတော့မှာလဲကွာ…”",
      "အဲဒီနောက် သူ ထွက်သွားခဲ့တယ်။",
      "နောက်နေ့မှာ သူ သေဆုံးသွားခဲ့တယ်။"] },

  { t: "The Page With My Name", l: "အိမ်ဟောင်း", k: "table", tm: "lamp",
    w: ["အောင်ပြည့်", "စာအုပ်"], text: 1,
    g: "မေသက်ဆီက ပြန်လာတဲ့ညမှာ ကျွန်တော် အဘိုးအိမ်ထဲမှာ ထိုင်နေမိတယ်။",
    p: "⚠️ AUNG PYAE SEATED AT THE TABLE SEEN FROM TABLE-TOP HEIGHT WITH THE OPEN LEDGER RUNNING "
      + "AWAY ACROSS THE BOTTOM OF THE FRAME, the oil lamp beside it throwing his shadow up the teak "
      + "wall behind. ⚠️ HE IS LOOKING DOWN AT THE PAGE WITH BOTH HANDS FLAT ON THE TABLE EITHER SIDE "
      + "OF IT.",
    u: ["မေသက်ဆီက ပြန်လာတဲ့ညမှာ ကျွန်တော် အဘိုးအိမ်ထဲမှာ ထိုင်နေမိတယ်။",
      "စာအုပ်ကို ဖွင့်လိုက်တယ်။",
      "ကျွန်တော့်နာမည်ပါတဲ့ စာမျက်နှာ။"] },

  { t: "A New Line", l: "အိမ်ဟောင်း", k: "insert", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "“အောင်ပြည့် — အကြွေးတစ်ခု ကျန်ရှိသည်။”",
    p: "⚠️ A TIGHT INSERT ON TWO RULED LINES OF THE PAGE: the upper one carries a short dry "
      + "handwritten entry, and ⚠️ ON THE EMPTY LINE BENEATH IT A DARK WET MARK IS SPREADING OUTWARD "
      + "THROUGH THE PAPER FIBRE, the leading edge feathered and uneven and the paper around it "
      + "swelling slightly. The lamplight is warm and raking and the grain is sharp.",
    u: ["“အောင်ပြည့် — အကြွေးတစ်ခု ကျန်ရှိသည်။”",
      "အဲဒီစာကြောင်းအောက်မှာ စာအသစ်တစ်ကြောင်း ပေါ်လာတယ်။",
      "“သူ့ကို ဘာကြောင့် တံခါးမဖွင့်ပေးခဲ့တာလဲ?”"] },

  { t: "Someone Knocked", l: "အိမ်ဟောင်း", k: "shut", tm: "rain",
    w: [],
    g: "ကျွန်တော် ကြက်သီးထသွားတယ်။",
    p: "The closed front door from inside in the lamplight, ⚠️ THE DOOR AND ITS FRAME ACROSS MOST OF "
      + "THE FRAME, the iron hasp and the drawn wooden bar sharp in the warm light and the rest of "
      + "the room sliding away black. Rain beyond the boards. ⚠️ THE FRAME HOLDS ONLY THE DOOR, THE "
      + "BAR AND THE FLOOR IN FRONT OF IT.",
    u: ["ကျွန်တော် ကြက်သီးထသွားတယ်။",
      "အဲဒီအချိန်မှာ အိမ်ရှေ့တံခါးကို တစ်ယောက်ယောက် ခေါက်လိုက်တယ်။",
      "ဒေါက်…"] },

  { t: "I Could Not Move", l: "အိမ်ဟောင်း", k: "aung", tm: "lamp",
    w: ["အောင်ပြည့်"],
    g: "ဒေါက်…",
    p: "⚠️ HE IS HELD COMPLETELY STILL WITH HIS HEAD TURNED TOWARD THE DOOR OUT OF FRAME AND HIS "
      + "EYES WIDE AND FIXED, his shoulders up and his breath stopped. The lamp is low and warm from "
      + "one side and most of his face is in shadow.",
    u: ["ဒေါက်…",
      "ဒေါက်…",
      "ကျွန်တော် မလှုပ်ရဲဘူး။"] },

  { t: "A Voice Outside", l: "အိမ်ဟောင်း", k: "window", tm: "rain",
    w: [],
    g: "အပြင်မှာ မိုးရွာနေတယ်။",
    p: "The shuttered window from inside, ⚠️ THIN BRIGHT LINES OF WET NIGHT BETWEEN THE BOARDS AND "
      + "THE WALL AROUND THEM ALMOST BLACK, the lamplight reaching only the near edge of the sill. "
      + "Rain running steadily down the outside. ⚠️ THE FRAME HOLDS ONLY THE SHUTTER, THE SILL AND "
      + "THE WALL.",
    u: ["အပြင်မှာ မိုးရွာနေတယ်။",
      "ပြီးတော့ အသံတစ်ခု ကြားလိုက်ရတယ်။",
      "“အောင်ပြည့်…”"] },

  { t: "Lin Htet's Voice", l: "အိမ်ဟောင်း", k: "aung", tm: "lamp",
    w: ["အောင်ပြည့်"],
    g: "ကျွန်တော် အသက်ရှူရပ်မတတ် ဖြစ်သွားတယ်။",
    p: "⚠️ HIS LIPS HAVE PARTED AND HIS EYES HAVE GONE WIDE AND UNFOCUSED PAST THE CAMERA AND HIS "
      + "WHOLE FACE HAS DROPPED OPEN, every bit of colour gone out of his expression. Low warm "
      + "lamplight from one side, the rest of him in shadow. ⚠️ HE IS NOT LOOKING AT ANYTHING, HE IS "
      + "LISTENING.",
    u: ["ကျွန်တော် အသက်ရှူရပ်မတတ် ဖြစ်သွားတယ်။",
      "လင်းထက်ရဲ့အသံ။",
      "ဆယ်နှစ်ကျော် မကြားခဲ့ရတဲ့အသံ။"] },

  { t: "I Walked to the Door", l: "အိမ်ဟောင်း", k: "back", tm: "lamp",
    w: ["အောင်ပြည့်"],
    g: "“ငါ့ကို တံခါးဖွင့်ပေးပါကွာ…”",
    p: "⚠️ FROM BEHIND AUNG PYAE, THE BACK OF HIS HEAD AND HIS SHOULDERS LARGE AND DARK IN THE NEAR "
      + "FRAME, the closed plank door sharp beyond him across the room with the bar still drawn. ⚠️ "
      + "HE IS MID-STEP AND ONE ARM IS LIFTED SLIGHTLY AWAY FROM HIS SIDE. The lamp is behind the "
      + "camera and his shadow runs forward to the door.",
    u: ["“ငါ့ကို တံခါးဖွင့်ပေးပါကွာ…”",
      "ကျွန်တော် တံခါးနားကို ဖြည်းဖြည်း လျှောက်သွားတယ်။",
      "အပြင်ကအသံက ဆက်ပြောတယ်။"] },

  { t: "I Opened It", l: "အိမ်ဟောင်း", k: "hands", tm: "rain",
    w: [],
    g: "“ဒီတစ်ခါတော့ မင်း ငါ့ကို ကူညီမှာလား?”",
    p: "⚠️ TWO HANDS LIFTING A HEAVY WOODEN BAR UP AND OUT OF ITS IRON BRACKETS ACROSS A PLANK DOOR, "
      + "⚠️ THE FRAME ENDING AT THE WRISTS AND NO FACE IN IT. The grain of the bar and the rust on "
      + "the brackets sharp. ⚠️ ONE HAND IS VISIBLY UNSTEADY. Thin wet light comes through the gap "
      + "already opening at the jamb.",
    u: ["“ဒီတစ်ခါတော့ မင်း ငါ့ကို ကူညီမှာလား?”",
      "ကျွန်တော် လက်တုန်တုန်နဲ့ တံခါးကို ဖွင့်လိုက်တယ်။",
      "အပြင်မှာ လူတစ်ယောက် ရပ်နေတယ်။"] },

  { t: "Lin Htet", l: "အိမ်ဟောင်း", k: "open", tm: "rain",
    w: ["လင်းထက်"],
    g: "လင်းထက်။",
    p: "⚠️ LIN HTET STANDING ON THE WET EARTH BEYOND THE OPEN DOORWAY, FULL LENGTH AND SQUARE ON AND "
      + "FRAMED BY THE DARK DOOR FRAME, arms at his sides. ⚠️ HE IS SOAKED: his white shirt stuck "
      + "flat to him, his hair down over his forehead, water running off his hands. The rain falls "
      + "hard between him and the camera.",
    u: ["လင်းထက်။",
      "သူ့မျက်နှာက ဆယ်နှစ်ကျော်အရင်ကအတိုင်းပဲ။",
      { text: "အသက် ၁၆ နှစ်အရွယ်။",
        say: "အသက် ဆယ့်ခြောက် နှစ်အရွယ်။" }] },

  { t: "Soaked Through", l: "အိမ်ဟောင်း", k: "lin", tm: "rain",
    w: ["လင်းထက်"],
    g: "အဝတ်အစားတွေ ရေစိုနေတယ်။",
    p: "⚠️ HIS FACE FILLING THE FRAME WITH THE RAIN RUNNING OVER IT AND HIS HAIR FLAT TO HIS "
      + "FOREHEAD, ⚠️ HIS EYES LEVEL AND STEADY ON THE CAMERA AND HIS MOUTH CLOSED. ⚠️ THE SPLIT LIP "
      + "AND THE GRAZE ON HIS CHEEKBONE ARE EXACTLY AS THEY WERE TEN YEARS AGO AND NOT HEALED AT ALL. "
      + "Warm lamplight on one side of him from the doorway and cold rain-light on the other.",
    u: ["အဝတ်အစားတွေ ရေစိုနေတယ်။",
      "သူက ကျွန်တော့်ကို ကြည့်တယ်။",
      "“အောင်ပြည့်…”"] },

  { t: "I Am Sorry", l: "အိမ်ဟောင်း", k: "aung", tm: "rain",
    w: ["အောင်ပြည့်"],
    g: "ကျွန်တော် မျက်ရည်ကျလာတယ်။",
    p: "⚠️ HIS FACE IS CRUMPLED AND WET AND HIS MOUTH IS PULLED DOWN AND OPEN, ⚠️ TEARS RUNNING "
      + "CLEARLY DOWN BOTH CHEEKS, his brows drawn hard together. Warm lamplight from behind him and "
      + "cold light from the open door on his face.",
    u: ["ကျွန်တော် မျက်ရည်ကျလာတယ်။",
      "“လင်းထက်… ငါ တောင်းပန်ပါတယ်ကွာ…”",
      "သူက ဘာမှမပြောဘူး။"] },

  { t: "I Knew", l: "အိမ်ဟောင်း", k: "two", tm: "rain",
    w: ["အောင်ပြည့်", "လင်းထက်"],
    g: "ကျွန်တော် ဆက်ပြောတယ်။",
    p: "⚠️ THE TWO OF THEM FACING EACH OTHER ACROSS THE OPEN DOORWAY FROM THE SIDE, FULL IN THE "
      + "FRAME FROM THE WAIST UP AND A CLEAR GAP OF WET NIGHT BETWEEN THEM — the grown man inside in "
      + "the warm light, the boy outside in the rain. ⚠️ THE MAN'S SHOULDERS ARE DOWN AND HIS HANDS "
      + "ARE OPEN AT HIS SIDES.",
    u: ["ကျွန်တော် ဆက်ပြောတယ်။",
      "“ငါ အဲဒီနေ့က အမှန်ကို သိခဲ့တယ်…”",
      "“ဒါပေမဲ့ ငါ ကြောက်ခဲ့တယ်…”"] },

  { t: "He Looked at Me", l: "အိမ်ဟောင်း", k: "lin", tm: "rain",
    w: ["လင်းထက်"],
    g: "“ငါ မင်းကို မကူညီခဲ့ဘူး…”",
    p: "⚠️ HIS EYES ARE NARROWED SLIGHTLY AND FIXED HARD ON THE CAMERA AND HIS JAW IS SET, the rain "
      + "still running over his face, ⚠️ HIS MOUTH CLOSED AND FLAT. ⚠️ HE IS NOT ANGRY AND NOT KIND, "
      + "HE IS WAITING FOR AN ANSWER.",
    u: ["“ငါ မင်းကို မကူညီခဲ့ဘူး…”",
      "လင်းထက်က ကျွန်တော့်ကို စူးစူးစိုက်စိုက် ကြည့်နေတယ်။",
      "ပြီးတော့ မေးတယ်။"] },

  { t: "Are You Still Afraid", l: "အိမ်ဟောင်း", k: "aung", tm: "rain",
    w: ["အောင်ပြည့်"],
    g: "“အခုရော မင်း ကြောက်နေသေးလား?”",
    p: "⚠️ HIS CHIN IS UP AND HIS EYES ARE OPEN AND STEADY ON THE CAMERA FOR THE FIRST TIME, the "
      + "tears still wet on his face but his mouth firm. ⚠️ HIS HEAD IS TURNED VERY SLIGHTLY TO ONE "
      + "SIDE AS THOUGH JUST FINISHING A SHAKE OF IT.",
    u: ["“အခုရော မင်း ကြောက်နေသေးလား?”",
      "ကျွန်တော် ခေါင်းခါလိုက်တယ်။",
      "“မကြောက်တော့ဘူး…”"] },

  { t: "Do One Thing", l: "အိမ်ဟောင်း", k: "two", tm: "rain",
    w: ["အောင်ပြည့်", "လင်းထက်"],
    g: "“ဒါဆို ငါ့အတွက် တစ်ခုလုပ်ပေး…”",
    p: "⚠️ THE TWO OF THEM ACROSS THE DOORWAY AGAIN FROM THE SIDE WITH A CLEAR GAP BETWEEN THEM, ⚠️ "
      + "THE BOY HAS TAKEN HALF A STEP IN TOWARD THE THRESHOLD AND THE MAN HAS NOT MOVED BACK. Warm "
      + "light from inside reaching the boy's face now. Rain standing in the air behind him.",
    u: ["“ဒါဆို ငါ့အတွက် တစ်ခုလုပ်ပေး…”",
      "“ဘာလုပ်ပေးရမလဲ?”",
      "သူက ပြောတယ်။"] },

  { t: "I Promise", l: "အိမ်ဟောင်း", k: "lin", tm: "rain",
    w: ["လင်းထက်"],
    g: "“ငါ ပိုက်ဆံမခိုးခဲ့ဘူးဆိုတာ ရွာသားတွေကို ပြောပေးပါ…”",
    p: "⚠️ HIS FACE SQUARE ON AND HIS EYES WIDE AND CLEAR AND HIS MOUTH SHAPING A SHORT SENTENCE, "
      + "the hard set gone out of his jaw. Warm lamplight now full on his face from the open door. "
      + "The rain behind him has gone soft and far.",
    u: ["“ငါ ပိုက်ဆံမခိုးခဲ့ဘူးဆိုတာ ရွာသားတွေကို ပြောပေးပါ…”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။",
      "“ငါ ပြောမယ်… ငါ ကတိပေးတယ်…”"] },

  { t: "The Same Smile", l: "အိမ်ဟောင်း", k: "open", tm: "rain",
    w: ["လင်းထက်"], fade: 1,
    g: "လင်းထက်က ပြုံးလိုက်တယ်။",
    p: "⚠️ LIN HTET FULL LENGTH IN THE OPEN DOORWAY WITH HIS HEAD TIPPED SLIGHTLY BACK AND ⚠️ A WIDE "
      + "EASY GRIN ON HIS FACE AND HIS EYES CREASED ALMOST SHUT — the exact grin of a boy of twelve. "
      + "The rain falls hard and sharp between him and the camera and the dark of the lane shows "
      + "faintly through his shoulders and his shirt.",
    u: ["လင်းထက်က ပြုံးလိုက်တယ်။",
      "အဲဒီအပြုံးက ငယ်ငယ်က ကျွန်တော်တို့ အတူတူကစားခဲ့တုန်းက အပြုံးအတိုင်းပဲ။",
      "ပြီးတော့ သူ့ခန္ဓာကိုယ်က မိုးရေတွေကြားမှာ တဖြည်းဖြည်း ပျောက်ကွယ်သွားတယ်။"] },

  { t: "I Told Them", l: "ရွာလမ်း", k: "wide", tm: "morning",
    w: ["အောင်ပြည့်"],
    g: "နောက်နေ့မနက်မှာ ကျွန်တော် ရွာလူကြီးတွေဆီ သွားခဲ့တယ်။",
    p: "⚠️ AUNG PYAE STANDING ALONE AND SMALL IN THE MIDDLE OF THE LANE FACING A LOOSE GROUP OF "
      + "OLDER VILLAGERS SEATED AND STANDING UNDER A HOUSE ON STILTS, all of them turned toward him. "
      + "⚠️ HIS BACK IS STRAIGHT AND HIS ARMS ARE AT HIS SIDES. Low level morning light straight down "
      + "the lane.",
    u: ["နောက်နေ့မနက်မှာ ကျွန်တော် ရွာလူကြီးတွေဆီ သွားခဲ့တယ်။",
      "အဲဒီနေ့က ဖြစ်ခဲ့တဲ့အကြောင်းအရာတွေကို အကုန်ပြောပြလိုက်တယ်။",
      "ဦးမြသောင်း ပိုက်ဆံခိုးခဲ့တာ။"] },

  { t: "I Saw It Myself", l: "ရွာလမ်း", k: "aung", tm: "morning",
    w: ["အောင်ပြည့်"],
    g: "ကျွန်တော် ကိုယ်တိုင်မြင်ခဲ့တာ။",
    p: "⚠️ HE IS LOOKING STRAIGHT INTO THE CAMERA WITH HIS CHIN LEVEL AND HIS EYES STEADY AND HIS "
      + "MOUTH SHAPING A PLAIN SENTENCE, no tears and no appeal in his face. Low soft morning light "
      + "from one side. ⚠️ HE LOOKS LIKE A MAN SAYING SOMETHING HE HAS OWED FOR TEN YEARS.",
    u: ["ကျွန်တော် ကိုယ်တိုင်မြင်ခဲ့တာ။",
      "ခြိမ်းခြောက်ခံခဲ့ရတာ။",
      "လင်းထက်ကို မကူညီခဲ့တာ။"] },

  { t: "He Denied It", l: "ရွာလမ်း", k: "mya", tm: "day",
    w: ["မြသောင်း"],
    g: "အားလုံးကို ဝန်ခံခဲ့တယ်။",
    p: "⚠️ HIS CHIN IS LIFTED AND HIS HEAD TURNED SLIGHTLY AWAY FROM THE CAMERA AND HIS EYES ARE "
      + "HALF LOWERED, ⚠️ HIS SMALL TIGHT MOUTH SET HARD. Flat shadowless daylight shows every line "
      + "in his face. A sheen of sweat at his temple.",
    u: ["အားလုံးကို ဝန်ခံခဲ့တယ်။",
      "ရွာသားတွေ အံ့ဩသွားကြတယ်။",
      "ဦးမြသောင်းကတော့ အစပိုင်းမှာ ငြင်းတယ်။"] },

  { t: "The Old Papers", l: "အိမ်ဟောင်း", k: "drawer", tm: "day",
    w: [], text: 1,
    g: "ဒါပေမဲ့ ကျွန်တော့်အဘိုး သိမ်းထားခဲ့တဲ့ စာရွက်စာတမ်းဟောင်းတွေထဲမှာ အဲဒီအလှူငွေ ပျောက်ဆုံးမှုနဲ့ပတ်သက်တဲ့ သက်သေတချို့ ရှိနေခဲ့တယ်။",
    p: "A table drawer pulled right out, ⚠️ A THICK BUNDLE OF OLD LOOSE PAPERS TIED ACROSS WITH "
      + "FADED STRING LYING IN IT, the edges brown and curled and uneven. ⚠️ THE TOP SHEET CARRIES A "
      + "FEW LINES OF HANDWRITING AND A COLUMN OF FIGURES AND ALL OF IT READS AS SOFT SMALL MARKS. "
      + "Flat daylight from above.",
    u: ["ဒါပေမဲ့ ကျွန်တော့်အဘိုး သိမ်းထားခဲ့တဲ့ စာရွက်စာတမ်းဟောင်းတွေထဲမှာ အဲဒီအလှူငွေ ပျောက်ဆုံးမှုနဲ့ပတ်သက်တဲ့ သက်သေတချို့ ရှိနေခဲ့တယ်။",
      "အဘိုးက အဲဒီကိစ္စကို သိခဲ့ပေမဲ့ ရွာထဲမှာ ပြဿနာကြီးမဖြစ်စေချင်လို့ နှုတ်ဆိတ်နေခဲ့တာ။",
      "နောက်ဆုံး ဦးမြသောင်းက အမှန်ကို ဝန်ခံခဲ့ရတယ်။"] },

  { t: "His Name Was Cleared", l: "အိမ်ဟောင်း", k: "page", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "လင်းထက်ရဲ့နာမည်ကို ရွာသားတွေ ပြန်လည်အပြစ်ကင်းကြောင်း အသိအမှတ်ပြုခဲ့ကြတယ်။",
    p: "The ledger open under the lamp, ⚠️ ONE ENTRY ON A RULED LINE AND A SHORT FRESH MARK IN RED "
      + "SITTING IN THE COLUMN BESIDE IT, ⚠️ THE RED STILL SLIGHTLY DOMED AND WET AND CATCHING THE "
      + "LAMPLIGHT ALONG ITS TOP EDGE. The rest of the page is dry brown paper and grey-black marks.",
    u: ["လင်းထက်ရဲ့နာမည်ကို ရွာသားတွေ ပြန်လည်အပြစ်ကင်းကြောင်း အသိအမှတ်ပြုခဲ့ကြတယ်။",
      "အဲဒီနေ့ညမှာ ကျွန်တော် အကြွေးစာရင်းစာအုပ်ကို ပြန်ဖွင့်ကြည့်လိုက်တယ်။",
      "ကျွန်တော့်နာမည်ဘေးမှာ စာအသစ်တစ်ကြောင်း ပေါ်နေတယ်။"] },

  { t: "My Debt Is Paid", l: "အိမ်ဟောင်း", k: "aung", tm: "lamp",
    w: ["အောင်ပြည့်"],
    g: "“ပြီးပြီ”",
    p: "⚠️ HIS EYES ARE CLOSED AND HIS HEAD IS TIPPED BACK A LITTLE AND HIS SHOULDERS HAVE DROPPED, "
      + "his mouth open on a long breath let go. Warm low lamplight from one side. ⚠️ FOR THE FIRST "
      + "TIME IN THE FILM HIS FACE IS NOT HOLDING ANYTHING.",
    u: ["“ပြီးပြီ”",
      "ကျွန်တော် သက်ပြင်းချလိုက်မိတယ်။",
      "ဒါဆို ကျွန်တော့်အကြွေး ကျေသွားပြီပေါ့။"] },

  { t: "No Mark Beside It", l: "အိမ်ဟောင်း", k: "page", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "ဒါပေမဲ့ စာမျက်နှာတွေ ဆက်လှန်ကြည့်လိုက်တော့ ဦးမြသောင်းရဲ့နာမည်ကို တွေ့တယ်။",
    p: "A further page of the ledger under the lamp, ⚠️ ONE ENTRY ON A RULED LINE AND THE RED COLUMN "
      + "BESIDE IT COMPLETELY BARE — plain brown paper with nothing in it at all. ⚠️ ON THE LINE "
      + "BENEATH THE ENTRY THERE IS A SECOND RUN OF HANDWRITING IN THE SAME GREY-BLACK INK.",
    u: ["ဒါပေမဲ့ စာမျက်နှာတွေ ဆက်လှန်ကြည့်လိုက်တော့ ဦးမြသောင်းရဲ့နာမည်ကို တွေ့တယ်။",
      "သူ့နာမည်ဘေးမှာတော့ “ပြီးပြီ” လို့ မရေးထားသေးဘူး။",
      "အဲဒီအစား စာတစ်ကြောင်း ရှိနေတယ်။"] },

  { t: "Not Yet Heard", l: "အိမ်ဟောင်း", k: "insert", tm: "lamp",
    w: ["စာအုပ်"], text: 1,
    g: "“တောင်းပန်စကားကို မကြားရသေးပါ။”",
    p: "⚠️ A TIGHT INSERT ON ONE RULED LINE CARRYING A SHORT RUN OF HANDWRITTEN MARKS, filling the "
      + "middle of the frame, the paper grain and the fibre of the ruled line sharp and everything "
      + "above and below soft. Warm raking lamplight. ⚠️ THE EMPTY RED COLUMN SHOWS AT THE EDGE OF "
      + "FRAME.",
    u: ["“တောင်းပန်စကားကို မကြားရသေးပါ။”",
      "ကျွန်တော် နားလည်သွားတယ်။",
      "ဦးမြသောင်းက ရွာသားတွေရှေ့မှာ အမှန်ကို ဝန်ခံခဲ့ပေမဲ့ လင်းထက်ကို တစ်ခါမှ တောင်းပန်မခဲ့ဘူး။"] },

  { t: "The Dogs", l: "ရွာလမ်း", k: "lane", tm: "late",
    w: [],
    g: "သူ့အပြစ်ကို ဝန်ခံခဲ့တာလည်း သက်သေတွေ ပေါ်လာလို့သာ ဖြစ်တယ်။",
    p: "The dirt lane at night seen down its length, ⚠️ ONE THIN DOG STANDING SQUARE IN THE MIDDLE "
      + "OF IT FACING AWAY FROM THE CAMERA TOWARD THE DARK AT THE FAR END, its head up. One bulb on a "
      + "post throws a small pool of light and the fences on both sides fall away black. ⚠️ THERE IS "
      + "NOBODY ELSE IN THE FRAME.",
    u: ["သူ့အပြစ်ကို ဝန်ခံခဲ့တာလည်း သက်သေတွေ ပေါ်လာလို့သာ ဖြစ်တယ်။",
      "ကျွန်တော် စာအုပ်ကို ပိတ်လိုက်တယ်။",
      "အဲဒီညမှာ ရွာအပြင်ဘက်ကနေ ခွေးဟောင်သံတွေ အဆက်မပြတ် ကြားနေရတယ်။"] },

  { t: "They Gathered", l: "ရွာလမ်း", k: "wide", tm: "morning",
    w: [],
    g: "နောက်နေ့မနက်မှာတော့ ဦးမြသောင်းရဲ့အိမ်ရှေ့မှာ လူတွေ စုနေကြတယ်။",
    p: "⚠️ TEN OR TWELVE VILLAGERS STANDING CLOSE TOGETHER AT THE FOOT OF THE STEPS OF A BETTER "
      + "HOUSE, SMALL IN THE FRAME AND ALL FACING THE OPEN DOOR ABOVE THEM, their backs to the "
      + "camera. Low level morning light from one side. ⚠️ THE DOORWAY THEY ARE LOOKING AT IS DARK "
      + "AND EMPTY.",
    u: ["နောက်နေ့မနက်မှာတော့ ဦးမြသောင်းရဲ့အိမ်ရှေ့မှာ လူတွေ စုနေကြတယ်။",
      "ဦးမြသောင်း သေဆုံးသွားပြီတဲ့။",
      "သူ့အိပ်ရာပေါ်မှာပဲ အသက်မရှိတော့တာ။"] },

  { t: "Small Wet Footprints", l: "လူကြီးအခန်း", k: "feet", tm: "morning",
    w: [], wet: 1,
    g: "ဒါပေမဲ့ ထူးဆန်းတာက သူ့အခန်းကြမ်းပြင်မှာ ရေစိုနေတဲ့ ခြေရာသေးသေးလေးတွေ တွေ့ခဲ့ကြတယ်။",
    p: "⚠️ THE POLISHED TEAK FLOORBOARDS OF THE BEDROOM SEEN FROM ALMOST FLOOR LEVEL, THE FRAME "
      + "ENDING WELL BELOW KNEE HEIGHT, and ⚠️ A LINE OF SMALL BARE WET FOOTPRINTS COMING TOWARD THE "
      + "CAMERA ACROSS THEM — a child's size or a slight boy's, each one a dark patch soaking into "
      + "the wax. ⚠️ THERE ARE NO FEET AND NOBODY IN THE FRAME. Low morning light rakes along the "
      + "boards and catches the wet.",
    u: ["ဒါပေမဲ့ ထူးဆန်းတာက သူ့အခန်းကြမ်းပြင်မှာ ရေစိုနေတဲ့ ခြေရာသေးသေးလေးတွေ တွေ့ခဲ့ကြတယ်။",
      "ခြေရာတွေက အိမ်တံခါးကနေ စပြီး ဦးမြသောင်းရဲ့ကုတင်အထိ ရောက်နေတယ်။",
      "ကျွန်တော် အဘိုးအိမ်ကို ပြန်လာပြီး စာအုပ်ကို ဖွင့်ကြည့်လိုက်တယ်။"] },

  { t: "Settled, Again", l: "အိမ်ဟောင်း", k: "insert", tm: "day",
    w: ["စာအုပ်"], text: 1,
    g: "ဦးမြသောင်းရဲ့နာမည်ဘေးမှာလည်း…",
    p: "⚠️ A TIGHT INSERT ON THE RED COLUMN OF THE PAGE WITH A SHORT MARK IN BRIGHT RED INK NOW "
      + "SITTING IN IT, dry and flat in the paper. Flat grey daylight. ⚠️ THE LINE OF HANDWRITING "
      + "THAT WAS BENEATH THE ENTRY IS GONE AND THE PAPER THERE IS BLANK AND UNMARKED.",
    u: ["ဦးမြသောင်းရဲ့နာမည်ဘေးမှာလည်း…",
      "“ပြီးပြီ”",
      "လို့ ရေးထားတယ်။"] },

  { t: "I Burned It", l: "မီးဖို", k: "fire", tm: "blaze",
    w: ["စာအုပ်"],
    g: "အဲဒီနေ့မှာ ကျွန်တော် စာအုပ်ကို မီးရှို့ပစ်ဖို့ ဆုံးဖြတ်လိုက်တယ်။",
    p: "⚠️ THE BLACK LEDGER LYING OPEN FACE UP IN THE BED OF A LOW FIRE INSIDE THE RING OF SOOTED "
      + "BRICKS, ⚠️ THE EDGES OF ITS PAGES CURLING UP AND GOING ORANGE AND THEN GREY, flames low and "
      + "moving around it. The ash bed beneath is white-grey. Firelight is the whole light of the "
      + "frame.",
    u: ["အဲဒီနေ့မှာ ကျွန်တော် စာအုပ်ကို မီးရှို့ပစ်ဖို့ ဆုံးဖြတ်လိုက်တယ်။",
      "အဘိုးအိမ်နောက်ဘက်မှာ မီးဖိုတစ်ခုလုပ်ပြီး စာအုပ်ကို ထည့်လိုက်တယ်။",
      "မီးတောက်တွေကြားမှာ စာမျက်နှာတွေ တစ်ရွက်ပြီးတစ်ရွက် ပြာဖြစ်သွားတယ်။"] },

  { t: "As the Last Page Burned", l: "မီးဖို", k: "insert", tm: "blaze",
    w: ["စာအုပ်"], text: 1,
    g: "ကျွန်တော် စိတ်သက်သာရာရသွားခဲ့တယ်။",
    p: "⚠️ A TIGHT INSERT ON ONE LAST PAGE STILL WHOLE IN THE FIRE, lifted and curling at one "
      + "corner, ⚠️ A SINGLE RUN OF HANDWRITTEN MARKS ACROSS THE MIDDLE OF IT STANDING OUT DARK "
      + "AGAINST PAPER GONE ORANGE-BROWN FROM BENEATH. The char line is creeping inward from the "
      + "edges. Firelight only.",
    u: ["ကျွန်တော် စိတ်သက်သာရာရသွားခဲ့တယ်။",
      "ဒီအဖြစ်အပျက်တွေ အဆုံးသတ်သွားပြီလို့ ထင်ခဲ့တယ်။",
      "ဒါပေမဲ့ နောက်ဆုံးစာမျက်နှာ မီးလောင်နေတဲ့အချိန်မှာ စာတစ်ကြောင်း ပေါ်လာတယ်။"] },

  { t: "A Man With No Debt", l: "မီးဖို", k: "aung", tm: "blaze",
    w: ["အောင်ပြည့်"],
    g: "“အကြွေးမရှိတဲ့လူဆိုတာ တကယ်ရှိလား?”",
    p: "⚠️ HIS FACE LIT ONLY FROM BELOW BY THE FIRE, ORANGE AND MOVING, his eyes open and fixed down "
      + "on it and ⚠️ HIS MOUTH SLIGHTLY OPEN, the shadows running upward across his cheeks. ⚠️ HE IS "
      + "NOT RELIEVED. The night behind him is completely black.",
    u: ["“အကြွေးမရှိတဲ့လူဆိုတာ တကယ်ရှိလား?”",
      "ကျွန်တော် အဲဒီစာကြောင်းကို ကြည့်နေမိတယ်။",
      "မီးတောက်တွေကြားမှာ စာအုပ်တစ်အုပ်လုံး ပြာဖြစ်သွားခဲ့တယ်။"] },

  { t: "Back to Yangon", l: "တိုက်ခန်း", k: "wide", tm: "night",
    w: ["အောင်ပြည့်"],
    g: "အဲဒီညမှာ ကျွန်တော် ရန်ကုန်ကို ပြန်လာခဲ့တယ်။",
    p: "⚠️ AUNG PYAE SMALL IN THE FRAME ON THE CONCRETE LANDING OUTSIDE HIS FLAT WITH HIS BACK TO "
      + "THE CAMERA, unlocking the steel door, a bag at his feet. One bare bulb above throws a hard "
      + "pool of light and the stairwell falls away black to one side. ⚠️ THE LANDING IS OTHERWISE "
      + "EMPTY.",
    u: ["အဲဒီညမှာ ကျွန်တော် ရန်ကုန်ကို ပြန်လာခဲ့တယ်။",
      "ရွာကို ထပ်မပြန်ဖြစ်တော့ဘူး။",
      "အချိန်တွေ ကြာလာတော့ အဲဒီအဖြစ်အပျက်တွေကို မေ့သွားနိုင်မယ်လို့ ထင်ခဲ့တယ်။"] },

  { t: "Three Months Later", l: "တိုက်ခန်း", k: "insert", tm: "night",
    w: ["စာအိတ်"],
    g: "ဒါပေမဲ့ သုံးလအကြာမှာ…",
    p: "⚠️ THE BROWN ENVELOPE LYING FLAT AND ALONE ON THE CONCRETE JUST INSIDE THE BOTTOM OF THE "
      + "STEEL DOOR, filling the middle of the frame, ⚠️ ITS FACE COMPLETELY BLANK. The hard bulb "
      + "light from above falls across it and the concrete around it is bare and grey.",
    u: ["ဒါပေမဲ့ သုံးလအကြာမှာ…",
      "တစ်ည ကျွန်တော် အလုပ်ကနေ အိမ်ပြန်ရောက်တော့ တံခါးရှေ့မှာ စာအိတ်တစ်အိတ် တွေ့လိုက်တယ်။",
      "စာအိတ်ပေါ်မှာ ပို့သူနာမည် မပါဘူး။"] },

  { t: "One Sheet", l: "တိုက်ခန်း", k: "hands", tm: "night",
    w: ["အောင်ပြည့်", "စာအိတ်"], text: 1,
    g: "ကျွန်တော် ဖွင့်ကြည့်လိုက်တယ်။",
    p: "⚠️ TWO HANDS DRAWING A SINGLE FOLDED SHEET OUT OF THE OPEN ENVELOPE, ⚠️ THE FRAME ENDING AT "
      + "THE WRISTS. The sheet is thick brown ledger paper with ⚠️ A RULED LINE ACROSS IT AND A TORN "
      + "LEFT EDGE WHERE IT HAS BEEN PULLED FROM A STITCHED BINDING. Hard overhead light.",
    u: ["ကျွန်တော် ဖွင့်ကြည့်လိုက်တယ်။",
      "အထဲမှာ စာရွက်တစ်ရွက်။",
      "အကြွေးစာရင်းစာအုပ်ထဲက စာမျက်နှာတစ်ရွက်လိုပဲ။"] },

  { t: "A Name at the Top", l: "တိုက်ခန်း", k: "page", tm: "night",
    w: [], text: 1,
    g: "အပေါ်ဆုံးမှာ နာမည်တစ်ခု ရေးထားတယ်။",
    p: "The single sheet held flat and square on to the camera and filling the frame, ⚠️ ONE SHORT "
      + "RUN OF HANDWRITING ALONE ON THE TOP RULED LINE AND THE REST OF THE SHEET EMPTY. ⚠️ THE LEFT "
      + "EDGE IS TORN AND RAGGED. The paper is the same brown as the ledger's and the ruling is the "
      + "same faint blue.",
    u: ["အပေါ်ဆုံးမှာ နာမည်တစ်ခု ရေးထားတယ်။",
      "“မေသက်”",
      "ကျွန်တော် အံ့ဩသွားတယ်။"] },

  { t: "What Debt", l: "တိုက်ခန်း", k: "aung", tm: "night",
    w: ["အောင်ပြည့်"],
    g: "မေသက်က ကျွန်တော့်ကို အမှန်တရားပြောပြခဲ့တဲ့ ငယ်သူငယ်ချင်း။",
    p: "⚠️ HIS BROWS ARE PULLED TOGETHER AND HIS EYES ARE DOWN AND MOVING ACROSS SOMETHING BELOW THE "
      + "FRAME, his mouth slightly open. Hard bulb light straight down from above, the hollows under "
      + "his eyes dark. ⚠️ HE IS PUZZLED, NOT YET FRIGHTENED.",
    u: ["မေသက်က ကျွန်တော့်ကို အမှန်တရားပြောပြခဲ့တဲ့ ငယ်သူငယ်ချင်း။",
      "သူ ဘာအကြွေးတင်နေတာလဲ။",
      "နာမည်အောက်က စာကြောင်းကို ဖတ်လိုက်တော့ ကျွန်တော့်လက်တွေ တုန်လာတယ်။"] },

  { t: "What She Saw", l: "တိုက်ခန်း", k: "insert", tm: "night",
    w: [], text: 1,
    g: "“လင်းထက် သေဆုံးခဲ့သည့်ညက မြင်ခဲ့သောအရာကို ဖုံးကွယ်ထားခြင်း။”",
    p: "⚠️ A TIGHT INSERT ON THE LINE BENEATH THE NAME: a longer run of handwritten marks filling "
      + "the middle of the frame, the paper grain and the faint blue ruling sharp and everything "
      + "above and below soft. ⚠️ A THUMB AT THE EDGE OF FRAME IS PRESSING HARD ENOUGH TO DIMPLE THE "
      + "PAPER.",
    u: ["“လင်းထက် သေဆုံးခဲ့သည့်ညက မြင်ခဲ့သောအရာကို ဖုံးကွယ်ထားခြင်း။”",
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
      "မေသက်က အဲဒီညမှာ ဘာတွေမြင်ခဲ့တာလဲ။"] },

  { t: "I Turned It Over", l: "တိုက်ခန်း", k: "hands", tm: "night",
    w: ["အောင်ပြည့်"], text: 1,
    g: "လင်းထက်ရဲ့သေဆုံးမှုမှာ ကျွန်တော်တို့ မသိသေးတဲ့ အကြောင်းတစ်ခု ရှိနေသေးတာလား။",
    p: "⚠️ TWO HANDS TURNING THE SHEET OVER, THE PAPER CAUGHT HALF WAY AND CURVED AND TRANSLUCENT "
      + "AGAINST THE LIGHT ABOVE, ⚠️ THE FRAME ENDING AT THE WRISTS. The marks on the far side show "
      + "through the sheet faintly and backwards.",
    u: ["လင်းထက်ရဲ့သေဆုံးမှုမှာ ကျွန်တော်တို့ မသိသေးတဲ့ အကြောင်းတစ်ခု ရှိနေသေးတာလား။",
      "ကျွန်တော် စာရွက်ကို ပြန်လှန်ကြည့်လိုက်တယ်။",
      "နောက်ကျောမှာ စာတစ်ကြောင်း ရေးထားတယ်။"] },

  { t: "He Did Not Drown", l: "တိုက်ခန်း", k: "insert", tm: "night",
    w: [], text: 1,
    g: "“လင်းထက် ရေနစ်သေဆုံးခဲ့တာ မဟုတ်ဘူး။”",
    p: "⚠️ A TIGHT INSERT ON THE BACK OF THE SHEET: one short run of handwritten marks alone in the "
      + "middle of an otherwise completely blank page, ⚠️ NO RULING ON THIS SIDE AND NOTHING ELSE "
      + "ANYWHERE ON IT. The writing sits slightly crooked to the edge of the paper.",
    u: ["“လင်းထက် ရေနစ်သေဆုံးခဲ့တာ မဟုတ်ဘူး။”",
      "ကျွန်တော် တောင့်တင်းသွားတယ်။",
      "အဲဒီအချိန်မှာ ဖုန်းမြည်လာတယ်။"] },

  { t: "She Rang", l: "တိုက်ခန်း", k: "phone", tm: "night",
    w: ["ဖုန်း"],
    g: "မေသက်ဆီက ဖုန်း။",
    p: "⚠️ THE PHONE HELD UP IN ONE HAND WITH ITS SCREEN SQUARE ON AND SHARP AND FILLING THE MIDDLE "
      + "OF THE FRAME, lit and showing an incoming call — ⚠️ A NAME AND TWO LARGE ROUND BUTTONS, THE "
      + "NAME READING AS A SHORT ROW OF SMALL DARK MARKS. The scuffed case and the cracked corner are "
      + "sharp.",
    u: ["မေသက်ဆီက ဖုန်း။",
      "ကျွန်တော် ချက်ချင်း ကိုင်လိုက်တယ်။",
      "“မေသက်… ငါ မေးစရာရှိတယ်!”"] },

  { t: "Crying on the Line", l: "တိုက်ခန်း", k: "aung", tm: "night",
    w: ["အောင်ပြည့်", "ဖုန်း"],
    g: "ဖုန်းတစ်ဖက်ကနေ မေသက်ရဲ့ငိုသံ ကြားရတယ်။",
    p: "⚠️ HE HAS THE PHONE PRESSED HARD TO HIS EAR WITH ONE HAND AND HIS OTHER HAND IS HALF LIFTED, "
      + "his head tipped toward it and ⚠️ HIS EYES FIXED ON NOTHING AND HIS MOUTH OPEN. Hard light "
      + "from above. ⚠️ HIS FACE HAS STOPPED.",
    u: ["ဖုန်းတစ်ဖက်ကနေ မေသက်ရဲ့ငိုသံ ကြားရတယ်။",
      "“အောင်ပြည့်…”",
      "“ဘာဖြစ်လို့လဲ?”"] },

  { t: "I Saw Everything", l: "ဆိုင်ခန်း", k: "shop", tm: "night",
    w: ["မေသက်"],
    g: "သူက အသံတုန်တုန်နဲ့ ပြောတယ်။",
    p: "⚠️ MAY THET SEATED ALONE ON THE LOW BENCH OUTSIDE HER CLOSED SHOP IN THE DARK WITH A PHONE "
      + "AT HER EAR, small in the frame and hunched forward over her knees. One bare bulb above the "
      + "shuttered counter is the only light and the lane beyond is black. ⚠️ THERE IS NOBODY ELSE IN "
      + "THE FRAME.",
    u: ["သူက အသံတုန်တုန်နဲ့ ပြောတယ်။",
      "“ငါ အဲဒီညက အားလုံးမြင်ခဲ့တယ်…”",
      "“ဘာကို မြင်ခဲ့တာလဲ?”"] },

  { t: "The One Who Pushed Him", l: "ဆိုင်ခန်း", k: "may", tm: "night",
    w: ["မေသက်"],
    g: "သူက ခဏတိတ်သွားတယ်။",
    p: "⚠️ HER FACE WET AND CRUMPLED WITH THE PHONE AGAINST HER EAR AT THE EDGE OF FRAME, ⚠️ HER "
      + "EYES SQUEEZED SHUT AND HER MOUTH PULLED OPEN AND DOWN. Hard bulb light from directly above, "
      + "the shadows deep under her brows. ⚠️ SHE IS SAYING SOMETHING SHE HAS NOT SAID BEFORE.",
    u: ["သူက ခဏတိတ်သွားတယ်။",
      "ပြီးတော့ ပြောတယ်။",
      "“လင်းထက်ကို ချောင်းထဲ တွန်းချခဲ့တဲ့သူကို…”"] },

  { t: "Who", l: "တိုက်ခန်း", k: "aung", tm: "night",
    w: ["အောင်ပြည့်"],
    g: "ကျွန်တော် အသက်ရှူရပ်မတတ် ဖြစ်သွားတယ်။",
    p: "⚠️ HIS FACE SQUARE ON WITH THE PHONE AT HIS EAR, HIS EYES WIDE AND HIS BROWS HIGH AND HIS "
      + "MOUTH OPEN ON A SINGLE SHORT WORD. Hard overhead light. ⚠️ HE IS LEANING FORWARD TOWARD THE "
      + "CAMERA.",
    u: ["ကျွန်တော် အသက်ရှူရပ်မတတ် ဖြစ်သွားတယ်။",
      "“ဘယ်သူလဲ?”",
      "မေသက်က ငိုနေတယ်။"] },

  { t: "Ten Years Hidden", l: "ဆိုင်ခန်း", k: "may", tm: "night",
    w: ["မေသက်"],
    g: "“ငါ အဲဒီအကြောင်းကို ဆယ်နှစ်ကျော် ဖုံးကွယ်ထားခဲ့တာ…”",
    p: "⚠️ HER FACE TURNED DOWN AND AWAY FROM THE PHONE WITH HER EYES OPEN AND STREAMING AND HER "
      + "MOUTH SHUT HARD, the tears running clear down both cheeks. Hard bulb light from above. ⚠️ "
      + "SHE IS NOT SPEAKING IN THIS FRAME.",
    u: ["“ငါ အဲဒီအကြောင်းကို ဆယ်နှစ်ကျော် ဖုံးကွယ်ထားခဲ့တာ…”",
      "“မေသက်! ဘယ်သူလဲလို့!”",
      "ဖုန်းတစ်ဖက်မှာ တိတ်ဆိတ်သွားတယ်။"] },

  { t: "Your Grandfather", l: "တိုက်ခန်း", k: "feet", tm: "night",
    w: ["ဖုန်း"],
    g: "ခဏကြာတော့ သူက တိုးတိုးလေး ပြောတယ်။",
    p: "⚠️ THE PHONE LYING FACE UP ON THE BARE CONCRETE FLOOR WHERE IT HAS FALLEN, SEEN FROM ALMOST "
      + "FLOOR LEVEL AND THE FRAME ENDING WELL BELOW KNEE HEIGHT, its screen still lit and a man's "
      + "bare feet standing a little way behind it, ⚠️ BOTH FEET STILL AND SQUARE AND NOT MOVING "
      + "TOWARD IT.",
    u: ["ခဏကြာတော့ သူက တိုးတိုးလေး ပြောတယ်။",
      "“နင့်အဘိုး…”",
      "ကျွန်တော့်လက်ထဲက ဖုန်း ပြုတ်ကျသွားတယ်။"] },

  { t: "Then I Remembered", l: "တိုက်ခန်း", k: "aung", tm: "night",
    w: ["အောင်ပြည့်"],
    g: "အဲဒီအချိန်မှာ ကျွန်တော် တစ်ခုကို သတိရလာတယ်။",
    p: "⚠️ HIS EYES HAVE GONE STILL AND FOCUSED ON NOTHING AND HIS LIPS HAVE PARTED, the shock gone "
      + "out of his face and something slower arriving behind it. Hard light from above, deep shadows "
      + "in his eye sockets. ⚠️ HE IS WORKING SOMETHING OUT.",
    u: ["အဲဒီအချိန်မှာ ကျွန်တော် တစ်ခုကို သတိရလာတယ်။",
      "အဘိုးရဲ့အကြွေးစာအုပ်ထဲမှာ ရွာသားတွေရဲ့နာမည်တွေ ပါခဲ့တယ်။",
      "ကျွန်တော့်နာမည်လည်း ပါခဲ့တယ်။"] },

  { t: "His Name Was Never There", l: "တိုက်ခန်း", k: "insert", tm: "night",
    w: ["အဘိုး"],
    g: "ဒါပေမဲ့…",
    p: "⚠️ THE FRAMED PHOTOGRAPH OF THE GRANDFATHER STANDING ON A SHELF, FILLING THE FRAME AND "
      + "SQUARE ON, the dusty glass catching a little of the hard overhead light across one corner. "
      + "⚠️ THE OLD MAN IN IT IS SMILING HIS SMALL CLOSED SMILE EXACTLY AS HE ALWAYS HAS. The plain "
      + "wooden frame and the dust on the glass are sharp.",
    u: ["ဒါပေမဲ့…",
      "အဘိုးရဲ့နာမည်ကိုတော့ ကျွန်တော် တစ်ခါမှ မတွေ့ခဲ့ဘူး။",
      "အဲဒီညမှာ ကျွန်တော် အိပ်မပျော်ခဲ့ဘူး။"] },

  { t: "Who Will Pay It", l: "တိုက်ခန်း", k: "shut", tm: "dark",
    w: [],
    g: "မနက်မိုးလင်းခါနီးမှာ ကျွန်တော့်အခန်းတံခါးကို တစ်ယောက်ယောက် ခေါက်လိုက်တယ်။",
    p: "The steel flat door seen from inside in the dark, ⚠️ THE DOOR AND ITS FRAME FILLING MOST OF "
      + "THE FRAME, ⚠️ A THIN FLAT BAR OF PALE GREY DAWN LIGHT LYING ALONG THE FLOOR UNDER IT and the "
      + "rest of the room black. The bolt is across. ⚠️ THERE IS NOBODY IN THE FRAME AND NOTHING IS "
      + "TOUCHING THE DOOR.",
    u: ["မနက်မိုးလင်းခါနီးမှာ ကျွန်တော့်အခန်းတံခါးကို တစ်ယောက်ယောက် ခေါက်လိုက်တယ်။",
      "ပြီးတော့ တံခါးအပြင်ကနေ အဘိုးရဲ့အသံ ကြားလိုက်ရတယ်။",
      "“အောင်ပြည့်… အဘိုးရဲ့အကြွေးကို ဘယ်သူဆပ်ပေးမှာလဲကွယ်…”"] },

];

/* ─────────────────────────────────────────────────────────────────────── */

/**
 * ⚠️ A UNIT THAT IS TOO SHORT IS NOT A CAPTION PROBLEM, IT IS A DEAD SCENE.
 *
 * Under roughly ten Burmese characters the synthesiser 502s, reads the line in
 * the wrong language, or comes back in a different voice. This board has
 * thirteen such lines — ရှပ်…, ဒေါက်…, “ပြီးပြီ”, လင်းထက်။, “မေသက်” — and every
 * one of them is a beat that has to be heard. So they are folded into the line
 * beside them, which reads better anyway: a knock belongs with the man who
 * cannot move.
 */
const MIN_UNIT = 14;
SCENES.forEach((s) => {
  const text = (u) => (typeof u === "string" ? u : u.text);
  const said = (u) => (typeof u === "string" ? u : u.say);
  const join = (a, b) =>
    typeof a === "string" && typeof b === "string"
      ? a + " " + b
      : { text: text(a) + " " + text(b), say: said(a) + " " + said(b) };
  const out = [];
  for (const u of s.u) {
    if (out.length && text(out[out.length - 1]).length < MIN_UNIT) {
      out[out.length - 1] = join(out[out.length - 1], u);
    } else out.push(u);
  }
  while (out.length > 1 && text(out[out.length - 1]).length < MIN_UNIT) {
    const last = out.pop();
    out[out.length - 1] = join(out[out.length - 1], last);
  }
  s.u = out;
});

/**
 * ⚠️ TWO REPEATS PASS AND THREE HARD-400, AND THE WHOLE SCENE LOSES ITS AUDIO.
 *
 * On heels, ten scenes refused to record and every one held the same unit —
 * ဒေါက်… ဒေါက်… ဒေါက်…. It is a degenerate-repetition guard, it is terminal,
 * and it takes the lines beside it down with it. This script knocks three times
 * and the merge above is what decides whether those three land in one unit. So
 * the rule is checked rather than remembered: if a unit ever carries the same
 * token three times, give it a `say` with two and keep all three on screen.
 */
SCENES.forEach((s, i) => {
  for (const u of s.u) {
    const spoken = typeof u === "string" ? u : (u.say ?? u.text);
    const counts = {};
    for (const w of spoken.split(/[\s…。]+/).filter(Boolean)) counts[w] = (counts[w] || 0) + 1;
    const bad = Object.entries(counts).find(([, c]) => c >= 3);
    if (bad) {
      throw new Error(
        `shot ${i + 1} "${s.t}" says "${bad[0]}" ${bad[1]} times in one unit — `
        + `that is a terminal 400. Give the unit a \`say\` with two.`);
    }
  }
});

SCENES.forEach((s) => {
  s.cam = CAM[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "day"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  /* Rule 1 rides on the reference, not on a flag: attach Lin Htet and the
   * white shirt, the ordinary skin and the ordinary shadow come with him. */
  const w = s.w ?? [];
  let cont = CONT;
  if (w.includes("လင်းထက်")) cont += s.fade ? CONT_FADE : CONT_LIN;
  if (s.text) cont += CONT_TEXT;
  if (s.wet) cont += CONT_WET;
  s.cont = cont;
  s.style = STYLE;
});

/** ⚠️ `fade` without Lin Htet attached is the clause landing on nobody. */
SCENES.forEach((s, i) => {
  if (s.fade && !(s.w ?? []).includes("လင်းထက်")) {
    throw new Error(`shot ${i + 1} "${s.t}" sets \`fade\` without attaching "လင်းထက်"`);
  }
});

/** ⚠️ And it is ONE shot. Two is a ghost story told twice. */
{
  const fades = SCENES.filter((s) => s.fade).length;
  if (fades !== 1) throw new Error(`\`fade\` is set on ${fades} shots — it is the one he goes in`);
}

/**
 * ⚠️ EVERY NAME IN `w` MUST BE A REFERENCE THIS BOARD ACTUALLY CARRIES.
 *
 * A name with a dropped character reads to the flow bot as a reference it
 * cannot find, which it reports as a staging failure rather than as the typo it
 * is. Checking here means the board refuses to load instead.
 */
const NAMES = new Set([...CAST, ...PROPS, ...LOCS].map((r) => r.name));
SCENES.forEach((s, i) => {
  for (const n of [...(s.w ?? []), ...(s.l ? [s.l] : [])]) {
    if (!NAMES.has(n)) throw new Error(`shot ${i + 1} "${s.t}" attaches unknown reference "${n}"`);
  }
});

/**
 * ⚠️ NO REFERENCE NAME MAY BE A SUBSTRING OF ANOTHER. THIS COST AN EVENING.
 *
 * On withoutyou, ဟန်လင်း is inside ဟန်လင်းအခန်း. Flow's asset picker filters on
 * a loose substring, so a search for the man returned the man AND the room, and
 * whichever the list happened to put first won both references — the second
 * attach then clicked a row that was already attached, Flow toggled it off, and
 * the shot went out one chip short. Twelve shots carried that pair.
 *
 * The engine now matches the whole label first and refuses on ambiguity, which
 * is the right behaviour and still a refusal. The fix is upstream: do not name
 * a person and their room so that one is inside the other. The obvious names
 * for this board walk straight into it — အဘိုး inside an "အဘိုးအိမ်", မေသက်
 * inside a "မေသက့်ဆိုင်" — so the house is အိမ်ဟောင်း and the shop is ဆိုင်ခန်း.
 */
{
  const all = [...CAST, ...PROPS, ...LOCS].map((r) => r.name);
  for (const a of all) {
    for (const b of all) {
      if (a !== b && b.includes(a)) {
        throw new Error(`reference "${a}" is inside "${b}" — Flow's picker cannot tell them apart`);
      }
    }
  }
}

/**
 * ⚠️ SIX FACES AND A PLACE IS THE CEILING, AND THE PLACE IS ALWAYS ATTACHED.
 *
 * push-board sends `[...w, l]`, so a shot with seven names in `w` arrives at
 * Flow asking for eight tiles and the bot stalls on the one it cannot fit.
 */
SCENES.forEach((s, i) => {
  const total = new Set([...(s.w ?? []), ...(s.l ? [s.l] : [])]).size;
  if (total > 7) throw new Error(`shot ${i + 1} "${s.t}" attaches ${total} references`);
});

export { CONT, STYLE };
