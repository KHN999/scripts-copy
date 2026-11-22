/**
 * ည ၂:၁၃ မှာ solo မဝင်နဲ့ — DO NOT GO SOLO AT 2:13. 127 shots.
 *
 * Aung Min, twenty-five, queues a solo ranked match at 2:13 in the morning. The
 * four teammates have no profile pictures and no rank borders. Player3 messages
 * him before the match starts: do not go top lane. Not this time either.
 *
 * He goes top anyway, steps into the grass, and for a few seconds the game is
 * replaced by a wet road at night with a motorbike lying on its side and a
 * person still beside it. Teammates start dying without respawning. The phone
 * will not close. An enemy walks out of the dark using the hero his university
 * friend Ye Htun always played — and Ye Htun died three years ago.
 *
 * ⚠️ WHAT THE STORY IS ABOUT. Three years ago Ye Htun was killed on that road
 * while in a match with him. Something took Ye Htun's account, finished the
 * match wearing him, and asked Aung Min to open his door. He opened it. What
 * came in did not take his memory — it took his place. Player3 is the real Ye
 * Htun, locked out of his own account and sitting in a nameless one for three
 * years trying to warn him. The voice outside the door at the end is Aung Min's
 * own, asking to be let back in, and it has been waiting three years.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * SIX RULES THIS BOARD IS BUILT ON.
 *
 * 1. ⚠️ THE GAME IS INVENTED AND CARRIES NO BRAND. The script names a real
 *    game; the pictures must not. Every in-game frame is a generic fantasy
 *    battle-arena title designed once in the ဂိမ်း plate and restated by
 *    CONT_GAME. Say the brand in a prompt and it comes back refused or wearing
 *    somebody's trade dress.
 *
 * 2. ⚠️ GAME ART IS NEVER PHOTOREAL AND THE ROOM IS NEVER STYLISED. Half this
 *    film is a screen. STYLE splits the image: whatever is the world is 35mm
 *    photography, whatever is the game's own picture is flat saturated game art
 *    with hard edges and no grain. Blur that line once and every screen shot
 *    comes back looking like a film set.
 *
 * 3. ⚠️ TEXT IS INTERFACE, NOT WORDS — EXCEPT WHERE A SHOT NAMES ONE STRING.
 *    Thirty shots turn on something written. Only the one short Latin string a
 *    shot names is crisp (MATCH FOUND, VICTORY, Player3, AungMin, YT1999, 2:13
 *    AM); everything else on the glass stays soft. Burmese is never set as
 *    on-screen type — the generator cannot draw it and a mangled line reads as
 *    a mistake rather than as a message.
 *
 * 4. ⚠️ THE FIGURE'S FACE IS NEVER IN FRAME. On the road, at the door, in the
 *    profile photograph at the end — back turned, head dropped, or the light
 *    behind it. It is a man-shaped outline in wet dark clothes and nothing
 *    about it is exaggerated. A complete ghost is never shown.
 *
 * 5. ⚠️ YE HTUN IS BUILT LIVING. His plate is an ordinary twenty-five-year-old
 *    with colour in his face, because he is alive in the flashback and the
 *    audience has to like him. The three shots where he is otherwise grade him
 *    per shot — wet, still, face out of the light — and do not carry CONT_HTUN.
 *
 * 6. ⚠️ THE ROOM IS LIT BY THE PHONE AND BY ALMOST NOTHING ELSE. One rented
 *    room, one mattress, one door. The blue rectangle in his hands is the only
 *    light in most of the film, and it falls away to black within a foot of
 *    him. That is the whole visual idea: a small bright window, and a dark room
 *    with a door in it.
 */

/** The project title in the lab. */
export const TITLE = "ည ၂:၁၃ မှာ solo မဝင်နဲ့";

export const CAST = [
  { name: "အောင်မင်း", en: "Aung Min — the narrator, twenty-five",
    prompt:
      "A Burmese man of twenty-five, slight build, ⚠️ IN A PLAIN BLACK ROUND-NECK T-SHIRT AND A "
      + "CHECKED COTTON LONGYI, barefoot, hair a little long over the forehead and pushed back, "
      + "clean-shaven. ⚠️ AN ORDINARY YOUNG OFFICE WORKER WHO PLAYS TOO LATE — healthy but tired "
      + "around the eyes, the face of somebody who is usually half amused by things. ⚠️ HE IS "
      + "CLEARLY ONE PERSON AND ALWAYS THE SAME PERSON: the same face, the same build, the same "
      + "clothes, in every shot he appears in." },

  { name: "ရဲထွန်း", en: "Ye Htun — the friend, twenty-five",
    prompt:
      "A Burmese man of twenty-five, broader and a little taller, ⚠️ IN A DARK BLUE ZIP-UP "
      + "WINDBREAKER OVER A GREY T-SHIRT, dark jeans and trainers, hair cropped short at the "
      + "sides. ⚠️ A WIDE EASY FACE THAT IS USUALLY LAUGHING — warm skin, clear bright eyes, good "
      + "colour in his cheeks, strong and entirely well. ⚠️ BUILD HIM AS A COMPLETELY ORDINARY "
      + "LIVING YOUNG MAN. ⚠️ HE IS CLEARLY ONE PERSON AND ALWAYS THE SAME PERSON: the same face, "
      + "the same jacket, in every shot he appears in." },

  { name: "သူငယ်ချင်း", en: "The friend — the one who kept the screenshots",
    prompt:
      "A Burmese man of twenty-five, heavier set, ⚠️ IN A WHITE SHORT-SLEEVED SHIRT WORN LOOSE "
      + "OVER A PLAIN LONGYI, rubber slippers, round metal-framed glasses, hair flattened down. "
      + "⚠️ A MILD, CAREFUL, SLIGHTLY AWKWARD FACE — the friend who keeps things, who still has "
      + "the old group chat on his phone four handsets later. Ordinary and kind and faintly "
      + "embarrassed to be saying any of this out loud." },

  { name: "လူရိပ်", en: "The figure — the one on the road",
    pose: "The subject stands with the back three-quarters turned to the camera and the head "
      + "dropped and turned away, full figure in frame, arms hanging at the sides, so that the "
      + "face is not in the picture at all",
    prompt:
      "A man-shaped figure of ordinary height and ordinary build, ⚠️ IN A LONG DARK JACKET SOAKED "
      + "THROUGH WITH RAIN AND DARK TROUSERS, the cloth heavy and clinging and running water, hair "
      + "flat and wet to the skull. ⚠️ THE HEAD IS DROPPED AND TURNED AWAY AND THE FACE IS NOT IN "
      + "THE PICTURE. ⚠️ NOTHING ABOUT IT IS EXAGGERATED — ordinary shoulders, ordinary hands, "
      + "standing the way a person stands. It is unsettling only because it is wet and still." },
];

export const PROPS = [
  { name: "ဂိမ်း", en: "The game — the picture every screen shows",
    prompt:
      "⚠️ A SCREENSHOT OF A MOBILE BATTLE-ARENA GAME, 16:9 landscape, filling the whole frame. "
      + "⚠️ A THREE-QUARTER OVERHEAD VIEW OF A SQUARE ARENA CUT IN HALF BY A RIVER, with THREE "
      + "STRAIGHT LANES running corner to corner, blocky stone towers standing along them and dark "
      + "clumped jungle between. ⚠️ FLAT SATURATED STYLISED GAME ART — bright clean colour, hard "
      + "crisp edges, no photographic grain and no camera depth of field. ⚠️ THE GAME'S OWN "
      + "INTERFACE SITS OVER IT: a ROW OF SMALL ROUND PORTRAIT DISCS ALONG THE TOP EDGE, a SQUARE "
      + "MINIMAP IN THE TOP LEFT CORNER, FOUR BIG ROUND SKILL BUTTONS IN THE LOWER RIGHT and a "
      + "ROUND MOVEMENT PAD IN THE LOWER LEFT, all in flat dark blue panels with thin gold "
      + "outlines. ⚠️ THIS IS AN INVENTED FANTASY GAME MADE UP FOR THIS FILM AND CARRIES NO REAL "
      + "BRAND, LOGO, TRADE MARK OR EXISTING CHARACTER. ⚠️ THIS PLATE FIXES THE LOOK OF EVERY "
      + "SCREEN IN THE FILM." },

  { name: "ဖုန်း", en: "Aung Min's phone",
    prompt:
      "⚠️ ONE ORDINARY MID-RANGE ANDROID PHONE lying face up and filling the frame, photographed "
      + "straight down on a dark bedsheet. ⚠️ A BLACK SILICONE CASE WITH THE CORNERS GONE GREY AND "
      + "SLIGHTLY LIFTED, a fine scuff across the lower third of the glass, a smear of fingerprints "
      + "over the middle of it. ⚠️ THE SCREEN IS OFF AND BLACK AND HOLDS A DIM REFLECTION OF A DARK "
      + "ROOM. Plain, cheap, two years old and used hard." },

  { name: "ဆိုင်ကယ်", en: "Ye Htun's motorbike",
    prompt:
      "⚠️ A SMALL DARK BLUE JAPANESE-STYLE UNDERBONE MOTORBIKE of the kind ridden everywhere in "
      + "Myanmar, standing upright on its side stand and filling the frame, photographed from the "
      + "front three-quarter on wet black tarmac. ⚠️ THE PAINT IS SOUND BUT DULL, the plastics "
      + "scuffed pale along the edges from use, a small square number plate at the front, round "
      + "mirrors on short stems, a plastic crate strapped on the back rack. ⚠️ THE MACHINE IS WHOLE "
      + "AND IN ONE PIECE. Rain standing in beads over every surface." },

  { name: "ချက်ပုံ", en: "The old group chat",
    prompt:
      "⚠️ A PHONE SCREENSHOT OF A GROUP MESSAGING THREAD, 16:9 landscape, filling the whole frame. "
      + "A plain pale chat background with ⚠️ STACKED RECTANGULAR MESSAGE BUBBLES ALTERNATING LEFT "
      + "AND GREY, RIGHT AND PALE BLUE, each with a small round avatar disc and a short account "
      + "name in plain Latin letters above it, and a tiny timestamp at the corner of each bubble. "
      + "⚠️ THE ACCOUNT NAMES ARE CRISP AND LEGIBLE; THE MESSAGE TEXT INSIDE THE BUBBLES IS SOFT "
      + "AND PARTLY OCCLUDED AND READS AS WRITING RATHER THAN AS WORDS. Flat screen light, a thumb "
      + "just at the edge of frame." },
];

export const LOCS = [
  { name: "အခန်း", en: "Aung Min's room",
    prompt:
      "A small rented single room in a Yangon apartment block: ⚠️ A THIN MATTRESS MADE UP ON THE "
      + "FLOOR AGAINST ONE WALL, a standing fan, a plastic stool with a charger on it, two shirts "
      + "on a wall hook, a window with a security grille and a thin curtain half across it. Bare "
      + "painted walls gone grey, a bare bulb on a flex. ⚠️ A PLAIN WOODEN DOOR IN THE FACING WALL "
      + "WITH A SMALL BARREL BOLT ON THE INSIDE. ⚠️ THE ROOM IS LIT ONLY BY A PHONE SCREEN LYING ON "
      + "THE MATTRESS — one cold blue-white rectangle, everything beyond a foot of it falling away "
      + "to black. Tidy, sparse and lived in alone." },

  { name: "တံခါး", en: "The room door, from inside",
    prompt:
      "⚠️ A PLAIN WOODEN INTERIOR DOOR SEEN SQUARE ON FROM INSIDE A DARK ROOM, filling the frame, "
      + "shut. Flat painted panels gone chalky, a cheap round handle, ⚠️ A SMALL BRASS BARREL BOLT "
      + "SHOT ACROSS AT CHEST HEIGHT. ⚠️ A THIN HARD LINE OF YELLOW LANDING LIGHT UNDER THE BOTTOM "
      + "EDGE OF IT and nothing else lit in the frame. Concrete floor, a strip of worn skirting, "
      + "the paint of the frame chipped at the latch. ⚠️ THE DOOR IS WHOLE AND SHUT." },

  { name: "မိုးလမ်း", en: "The road in the rain",
    prompt:
      "⚠️ AN EMPTY TWO-LANE TARMAC ROAD AT NIGHT ON THE EDGE OF A MYANMAR TOWN, running away from "
      + "camera, ⚠️ WET THROUGH AND THROWING BACK THE LIGHT OF ONE SODIUM STREET LAMP. Heavy rain "
      + "falling in long bright streaks through the cone of the lamp and nothing lit beyond it. Low "
      + "shuttered shopfronts set back on one side, a concrete drain and tall wet weeds on the "
      + "other, a few leaning power poles. ⚠️ THE ROAD IS EMPTY OF TRAFFIC AND OF PEOPLE. Amber "
      + "light, black water, deep dark at the edges." },

  { name: "လက်ဖက်ရည်ဆိုင်", en: "The tea shop",
    prompt:
      "An ordinary Myanmar street tea shop in the morning: ⚠️ LOW ROUND METAL TABLES AND SMALL RED "
      + "PLASTIC STOOLS under a corrugated awning open to the street, thick glass cups and a "
      + "vacuum flask on the table, a tin ashtray, a roll of tissue in a plastic holder. A steel "
      + "urn and a glass case of fried snacks behind. Concrete floor wet from being hosed down. "
      + "⚠️ FLAT MORNING DAYLIGHT FROM THE STREET SIDE, ordinary and undramatic. Half empty and "
      + "completely unremarkable." },
];

/* ────────────────────────────────────────────────────────────────────────── */

const CAM = {
  room: "IN THE ROOM. Camera at chest height in the one small room, holding most of the space.",
  wide: "WIDE. Camera at chest height in the corner of the room, far enough back to hold the "
    + "mattress, the floor and the door in one frame.",
  bed: "AT MATTRESS HEIGHT. Camera low beside the mattress on the floor, level with it.",
  min: "CLOSE ON AUNG MIN. Camera at his eye height, head-and-shoulders crop.",
  htun: "CLOSE ON YE HTUN. Camera at his eye height, head-and-shoulders crop.",
  friend: "CLOSE ON THE FRIEND. Camera at his eye height, head-and-shoulders crop.",
  hands: "ON THE HANDS AND THE PHONE. Camera just behind and above two hands, looking down at a "
    + "phone held sideways in both of them.",
  over: "OVER THE SHOULDER. Camera just behind and above one shoulder, the phone held sideways in "
    + "the hands small and sharp in the lower half of frame.",
  screen: "STRAIGHT ONTO THE SCREEN. Camera square to the phone, the lit screen filling the frame "
    + "edge to edge, the phone's own body out of frame.",
  chat: "ON THE MESSAGE STRIP. Camera square to the phone and pushed into the lower left of the "
    + "screen, the game's chat lines stacked large across the frame over the arena behind them.",
  lobby: "ON THE MENU PANEL. Camera square to the phone, the game's own flat menu screen filling "
    + "the frame edge to edge.",
  insert: "TIGHT INSERT. One subject filling the frame, shallow focus.",
  game: "INSIDE THE GAME — THE PLAYER'S VIEW. The frame IS the game's own rendered picture, "
    + "filling the image edge to edge: the three-quarter overhead arena with the interface over "
    + "it. No phone, no hands, no room.",
  gamelow: "INSIDE THE GAME — DOWN AT ARENA LEVEL. The frame IS the game's rendered picture with "
    + "the view dropped close to the arena floor, the interface still over it.",
  hero: "INSIDE THE GAME — CLOSE ON ONE FIGURE. The frame IS the game's rendered picture pushed "
    + "in on a single character standing on the arena floor, the interface at the edges.",
  door: "ON THE DOOR FROM INSIDE. Camera at chest height in the dark room, square to the shut "
    + "door across the floor.",
  doorlow: "AT THE FOOT OF THE DOOR. Camera about a foot from the ground, looking along the "
    + "concrete floor at the bottom edge of the shut door and the line of light under it.",
  road: "ON THE ROAD. Camera at chest height at the edge of the wet road, looking along it.",
  roadlow: "LOW ON THE WET ROAD. Camera about a foot from the ground on the tarmac, the water "
    + "standing on it across the bottom of frame.",
  teashop: "IN THE TEA SHOP. Camera at seated height across a low round table.",
};

const TIME = {
  dark: "TIME: LATE NIGHT, THE BULB OFF. ⚠️ THE ONLY LIGHT IN THE ROOM IS THE PHONE SCREEN — one "
    + "cold blue-white rectangle lighting hands and a face from below and falling away to black "
    + "within a foot of it.",
  night: "TIME: LATE NIGHT, ONE BARE BULB. A single bulb on a flex, warm and plain, the corners of "
    + "the room dim.",
  rain: "TIME: NIGHT IN HEAVY RAIN. One sodium street lamp and black wet tarmac throwing it back, "
    + "rain falling in long bright streaks through the cone of it, everything beyond the lamp dark.",
  day: "TIME: FLAT MORNING DAYLIGHT. Even grey-white light, ordinary and undramatic.",
  gameday: "TIME: INSIDE THE GAME, ITS OWN DAYLIGHT. The arena lit evenly by the game's bright "
    + "flat daylight, saturated and soft-shadowed, exactly as a game renders itself.",
  gamedark: "TIME: INSIDE THE GAME, THE LIGHT GONE OUT OF IT. The arena rendered almost black, the "
    + "lanes and towers legible only as dim outlines, the interface still bright over the top.",
};

const CONT =
  "Continuity: present-day Myanmar, one small rented room in a Yangon apartment block, ordinary "
  + "clothes, ordinary cheap objects. Nothing in this film is decorated or styled — the strangeness "
  + "is in what is happening, never in the decor.";

const CONT_GAME =
  " ⚠️ THE GAME LOOKS THE SAME IN EVERY SHOT OF IT: a three-quarter overhead view of a square "
  + "arena cut in half by a river, three straight lanes with blocky stone towers along them and "
  + "dark jungle between, drawn in flat saturated stylised game art with hard clean edges. Over it "
  + "the game's own interface — a row of small round portrait discs along the top, a square minimap "
  + "top left, four big round skill buttons lower right, a round movement pad lower left, all flat "
  + "dark blue panels with thin gold outlines. ⚠️ THIS IS AN INVENTED FANTASY GAME AND CARRIES NO "
  + "REAL BRAND, LOGO, TRADE MARK OR EXISTING CHARACTER.";

const CONT_TEXT =
  " ⚠️ ONLY THE SHORT LATIN STRING THIS SHOT NAMES IS CRISP AND PLAINLY LEGIBLE, set in small "
  + "plain white capitals. Every other character on the screen stays soft and partly occluded and "
  + "reads as interface rather than as words. ⚠️ NO BURMESE SCRIPT IS SET AS ON-SCREEN TYPE "
  + "ANYWHERE IN THE FRAME.";

const CONT_FIGURE =
  " ⚠️ THE FIGURE IS SEEN FROM BEHIND OR IN SILHOUETTE AND ITS FACE IS NEVER IN FRAME — the head "
  + "is dropped and turned away, or the light is behind it. A man-shaped outline of ordinary height "
  + "and ordinary build in a long dark jacket soaked through with rain, standing or walking the way "
  + "a person does. ⚠️ NOTHING ABOUT IT IS EXAGGERATED.";

const CONT_HTUN =
  " ⚠️ YE HTUN IS ALIVE AND COMPLETELY ORDINARY IN THIS SHOT — warm skin, clear bright eyes, good "
  + "colour in his face, the dark blue windbreaker over a grey t-shirt, moving and reacting like "
  + "any well twenty-five-year-old.";

const CONT_FLASH =
  " ⚠️ THIS FRAME IS A REMEMBERED IMAGE AND IS GRADED AS ONE: the exposure a stop too hot at the "
  + "centre, the corners falling away to black, the colour nearly bleached out of it, the grain "
  + "coarse. The staging itself stays completely plain.";

const STYLE =
  "Myanmar, present day. 16:9, level camera, one still instant. ⚠️ ANY PART OF THE IMAGE THAT IS "
  + "THE REAL WORLD — the room, the hands, the road, the phone's body and glass — IS PHOTOREALISM "
  + "WITH 35MM GRAIN AND NATURAL DEPTH OF FIELD, in honest available light: phone-screen blue, "
  + "bare-bulb orange, sodium street amber, flat morning grey. ⚠️ ANY PART OF THE IMAGE THAT IS "
  + "THE GAME'S OWN PICTURE IS FLAT STYLISED GAME ART — bright saturated colour, hard clean edges, "
  + "no photographic grain and no camera depth of field — exactly as a phone game renders itself. "
  + "⚠️ ALL ON-SCREEN AND PRINTED TEXT STAYS SOFT AND PARTLY OCCLUDED, READING AS INTERFACE RATHER "
  + "THAN AS WORDS, except where a shot names a string that is to be legible.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "I · ည ၂:၁၃",
  8: "II · အပေါ်လမ်း မသွားနဲ့",
  13: "III · အပေါ်လမ်းက တစ်ယောက်",
  18: "IV · မိုးရွာနေတဲ့လမ်း",
  25: "V · တစ်ယောက်သွားပြီ",
  31: "VI · မင်း ဒီကို အရင်ရောက်ဖူးတယ်",
  36: "VII · ရဲထွန်း",
  43: "VIII · သူ့နာမည် မခေါ်နဲ့",
  48: "IX · တံခါးအပြင်က အသံ",
  54: "X · လျှပ်တစ်ပြက်",
  59: "XI · Match ပြန်စတယ်",
  66: "XII · သုံးနှစ်အရင်ကည",
  71: "XIII · ငါ့အပြင်မှာ တစ်ယောက်ယောက်ရှိတယ်",
  79: "XIV · တံခါးဖွင့်",
  87: "XV · ဒီတစ်ခါ တံခါးမဖွင့်နဲ့",
  92: "XVI · screenshot အဟောင်းတွေ",
  99: "XVII · ရဲထွန်းအစစ်",
  102: "XVIII · Uninstall",
  107: "XIX · ရဲထွန်းဆီက စာ",
  113: "XX · မင်းရဲ့ player နေရာ",
  120: "XXI · ကျွန်တော့်အသံ",
};

/* ────────────────────────────────────────────────────────────────────────── */

export const SCENES = [
  /* ── I · ည ၂:၁၃ ───────────────────────────────────────────────────────── */
  { t: "I Play at Night", l: "အခန်း", k: "wide", tm: "dark", w: ["အခန်း"],
    g: "ဖွင့်ပုံ — ကျွန်တော် ညဘက် ဆော့တာများတယ်။",
    p: "Wide on a small rented single room in a Yangon apartment block. ⚠️ A THIN MATTRESS MADE UP "
      + "ON THE FLOOR AGAINST ONE WALL AND A PHONE LYING FACE UP ON IT, ITS SCREEN THE ONLY LIGHT "
      + "IN THE PICTURE — one cold blue-white rectangle on the sheet, the folds round it picked out "
      + "and everything a foot beyond it falling into black. A standing fan, a plastic stool, a "
      + "wall hook with two shirts, a grilled window behind the curtain. ⚠️ A PLAIN WOODEN DOOR IN "
      + "THE FACING WALL, SHUT, THE BOLT ACROSS. ⚠️ THE ROOM IS EMPTY OF PEOPLE.",
    u: ["ကျွန်တော် Mobile Legends ကို ညဘက်ဆော့တာများတယ်။"] },

  { t: "After Work I Climb Rank", l: "အခန်း", k: "min", tm: "dark", w: ["အောင်မင်း"],
    g: "အလုပ်ပြီးရင် rank တက်တယ်။ တစ်ခါတလေ မနက် ၂ နာရီ၊ ၃ နာရီအထိ။",
    p: "Close on Aung Min sitting on the mattress in the dark, ⚠️ HIS FACE LIT FROM BELOW BY THE "
      + "PHONE HELD JUST OUT OF FRAME — the light hard under the brows and chin, the top of his "
      + "head almost gone. Black t-shirt, hair pushed back, eyes a little tired and flicking across "
      + "something small. ⚠️ HE IS COMPLETELY RELAXED AND ENJOYING HIMSELF. The wall behind him is "
      + "black.",
    u: ["အလုပ်ပြီးရင် rank တက်တယ်။", "တစ်ခါတလေ မနက် နှစ်နာရီ၊ သုံးနာရီအထိ။"] },

  { t: "Solo", k: "lobby", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "အဲဒီညကတော့ သူငယ်ချင်းတွေ offline ဖြစ်နေတော့ solo rank ဝင်လိုက်တယ်။",
    p: "The game's own menu panel filling the frame — flat dark blue plates with thin gold "
      + "outlines. ⚠️ DOWN THE RIGHT SIDE A FRIENDS LIST: A COLUMN OF SMALL ROUND AVATAR DISCS, "
      + "EVERY ONE OF THEM DESATURATED TO FLAT GREY, each with a short Latin account name beside "
      + "it. ⚠️ A SINGLE LARGE BUTTON ACROSS THE LOWER RIGHT OF THE PANEL. The arena art sits "
      + "behind the plates, dimmed. ⚠️ FLAT GAME ART, NO GRAIN.",
    u: ["အဲဒီညကလည်း—", "သူငယ်ချင်းတွေ offline ဖြစ်နေတော့ solo rank ဝင်လိုက်တယ်။"] },

  { t: "Two Thirteen in the Morning", c: [[1, "stinger"]], l: "အခန်း", k: "insert", tm: "dark",
    text: true, w: ["ဖုန်း"],
    g: "⚠️ အချိန်က — ည ၂ နာရီ ၁၃ မိနစ်။",
    p: "Tight insert on the very top edge of a phone screen held in the dark, ⚠️ THE STATUS BAR "
      + "FILLING THE FRAME ACROSS. ⚠️ THE CLOCK READS 2:13 AM, CRISP AND PLAIN IN SMALL WHITE "
      + "CAPITALS at the left of the bar; the battery and signal marks at the right are soft little "
      + "shapes. Below the bar the top of a dark blue game panel begins. The glass carries a fine "
      + "scuff and a smear of fingerprints lit edge-on.",
    u: ["အချိန်က—", "ည နှစ်နာရီ ဆယ့်သုံးမိနစ်။"] },

  { t: "The Button Under My Thumb", l: "အခန်း", k: "hands", tm: "dark", game: true,
    w: ["ဖုန်း", "ဂိမ်း"],
    g: "Matchmaking နှိပ်လိုက်တာနဲ့ — တစ်စက္ကန့်တောင် မကြာဘူး။",
    p: "Looking down over two hands holding a phone sideways in the dark, ⚠️ ONE THUMB PRESSED "
      + "FLAT ON A LARGE ROUND BUTTON AT THE LOWER RIGHT OF THE MENU PANEL, the skin round the "
      + "nail gone pale where it bears down. The screen throws blue up the insides of the fingers "
      + "and dies in the dark at the wrists. ⚠️ THE ROOM BEHIND THE HANDS IS BLACK.",
    u: ["Matchmaking နှိပ်လိုက်တာနဲ့—", "တစ်စက္ကန့်တောင်မကြာဘူး။"] },

  { t: "Match Found", c: [[1, "bigstinger"]], k: "lobby", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "⚠️ Match Found — Lobby ထဲမှာ teammate လေးယောက်။",
    p: "The game's menu panel filling the frame with ⚠️ THE WORDS MATCH FOUND SET LARGE, CRISP AND "
      + "PLAIN IN WHITE CAPITALS ACROSS THE MIDDLE OF IT over a dimmed arena. ⚠️ BELOW THE WORDS, A "
      + "ROW OF FIVE NARROW VERTICAL PLAYER CARDS SIDE BY SIDE, each with a round avatar disc at "
      + "the top and a short Latin name under it. A countdown ring sits at one corner. ⚠️ FLAT GAME "
      + "ART, HARD EDGES, NO GRAIN.",
    u: ["Match Found.", "Lobby ထဲမှာ teammate လေးယောက်။", "Player1၊ Player2၊ Player3၊ Player4။"] },

  { t: "Blank Circles", c: [[1, "stinger"]], k: "insert", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "Profile ပုံမရှိဘူး။ Rank border မရှိဘူး။ ကျွန်တော် bot တွေလို့ထင်လိုက်တယ်။",
    p: "Tight insert across four of the five player cards. ⚠️ EACH AVATAR DISC IS A FLAT PLAIN "
      + "GREY CIRCLE WITH ONLY THE SIMPLE PALE OUTLINE OF A HEAD AND SHOULDERS DRAWN IN IT. ⚠️ THE "
      + "NARROW RING AROUND EACH DISC, WHERE THE OTHER CARDS IN THIS GAME CARRY A COLOURED RANK "
      + "BAND, IS BARE DARK BLUE. ⚠️ THE NAMES PLAYER1, PLAYER2, PLAYER3 AND PLAYER4 ARE CRISP AND "
      + "PLAINLY LEGIBLE under them. Flat game art.",
    u: ["Profile ပုံမရှိဘူး။", "Rank border မရှိဘူး။", "ကျွန်တော် bot တွေလို့ထင်လိုက်တယ်။"] },

  /* ── II · အပေါ်လမ်း မသွားနဲ့ ──────────────────────────────────────────── */
  { t: "A Message From Player3", k: "chat", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "⚠️ Player3 က စာပို့လာတယ် — “အပေါ်လမ်း မသွားနဲ့”",
    p: "Pushed into the lower left of the screen where the game stacks its messages. ⚠️ ONE SINGLE "
      + "LINE SITS IN A NARROW SEMI-TRANSPARENT DARK STRIP ACROSS THE FRAME, the sender name "
      + "PLAYER3 crisp and plainly legible at the head of it in small white capitals and the "
      + "message after it a soft unresolved band of pale marks. The dimmed arena shows behind the "
      + "strip. ⚠️ NOTHING ELSE IS LIT IN THE FRAME.",
    u: ["ဒါပေမယ့် Player3 က စာပို့လာတယ်။", "“အပေါ်လမ်း မသွားနဲ့”"] },

  { t: "Why", l: "အခန်း", k: "hands", tm: "dark", game: true, w: ["ဖုန်း", "ဂိမ်း"],
    g: "ကျွန်တော် — “ဘာလို့?” လို့ ပြန်မေးတယ်။",
    p: "Looking down over two hands holding the phone sideways in the dark, ⚠️ A FLAT ON-SCREEN "
      + "KEYBOARD OPEN ACROSS THE LOWER HALF OF THE SCREEN AND ONE THUMB RESTING ON IT, the keys a "
      + "grid of soft pale shapes. A short message box sits above the keyboard. The blue light runs "
      + "up the insides of both thumbs and stops at the knuckles. ⚠️ EVERYTHING BEYOND THE HANDS IS "
      + "BLACK.",
    u: ["ကျွန်တော်—", "“ဘာလို့?”", "လို့ ပြန်မေးတယ်။"] },

  { t: "This Time Either", c: [[1, "bigstinger"]], k: "chat", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "⚠️ သူက — “ဒီတစ်ခါလည်း မသွားနဲ့” တဲ့။",
    p: "Pushed into the message strip again. ⚠️ TWO LINES ARE STACKED NOW, the older one above and "
      + "dimmer, the newer one bright at the foot, ⚠️ THE SENDER NAME PLAYER3 CRISP AND PLAINLY "
      + "LEGIBLE AT THE HEAD OF BOTH in small white capitals and the messages after them soft bands "
      + "of pale marks. The dimmed arena behind. The strip is the only bright thing in frame.",
    u: ["သူက—", "“ဒီတစ်ခါလည်း မသွားနဲ့”", "တဲ့။"] },

  { t: "He Said It Again", l: "အခန်း", k: "min", tm: "dark", w: ["အောင်မင်း"],
    g: "ဒီတစ်ခါလည်း? ကျွန်တော် မသိတာကြောင့် မေးလိုက်တယ် — “ငါတို့ အရင်ဆော့ဖူးလို့လား?”",
    p: "Close on Aung Min in the dark, ⚠️ THE PHONE LIGHT HARD UNDER HIS BROWS, his head tipped "
      + "slightly forward and his eyes narrowed on something small. ⚠️ THE EASY LOOK HAS GONE OUT "
      + "OF HIS FACE AND NOTHING HAS REPLACED IT YET — he is simply reading. One eyebrow a little "
      + "higher than the other. Black behind him on every side.",
    u: ["ဒီတစ်ခါလည်း?", "ကျွန်တော် မသိတာကြောင့် မေးလိုက်တယ်။", "“ငါတို့ အရင်ဆော့ဖူးလို့လား?”"] },

  { t: "The Match Began", k: "game", tm: "gameday", game: true, w: ["ဂိမ်း"],
    g: "Player3 က မဖြေဘူး။ Game စသွားတယ်။",
    p: "The game's own picture, the arena from the player's three-quarter overhead view. ⚠️ THE "
      + "MATCH HAS JUST OPENED: five small figures stand clustered in the glowing ring of the base "
      + "at the near corner, the three lanes running away empty and clean, the towers squared along "
      + "them. Bright flat daylight over the whole arena. The interface sits over it — minimap top "
      + "left, portrait discs along the top, skill buttons lower right.",
    u: ["Player3 က မဖြေဘူး။", "Game စသွားတယ်။"] },

  /* ── III · အပေါ်လမ်းက တစ်ယောက် ───────────────────────────────────────── */
  { t: "An Ordinary Start", k: "game", tm: "gameday", game: true, w: ["ဂိမ်း"],
    g: "အစပိုင်း ပုံမှန်ပဲ။ ကျွန်တော် mid lane မှာဆော့နေတယ်။",
    p: "The arena from above in flat daylight. ⚠️ TWO SHORT COLUMNS OF SMALL IDENTICAL MINION "
      + "FIGURES ARE MEETING IN THE MIDDLE LANE, the stone tower behind them on each side, the "
      + "river cutting the arena across. A single player figure stands back from the clash in the "
      + "middle lane. ⚠️ EVERYTHING ABOUT THE PICTURE IS ORDINARY AND CORRECT. Flat saturated game "
      + "art, hard edges.",
    u: ["အစပိုင်း ပုံမှန်ပဲ။", "ကျွန်တော် mid lane မှာဆော့နေတုန်း—"] },

  { t: "One Figure Standing in the Top Lane", c: [[1, "stinger"]], k: "hero", tm: "gameday",
    game: true, w: ["ဂိမ်း"],
    g: "⚠️ အပေါ်လမ်းမှာ enemy hero တစ်ကောင် တစ်ယောက်တည်း ရပ်နေတာ တွေ့တယ်။",
    p: "Pushed in on the top lane. ⚠️ ONE ENEMY PLAYER FIGURE STANDS ALONE IN THE MIDDLE OF THE "
      + "LANE, square on, feet together, arms at its sides, ⚠️ AND THE LANE AROUND IT IS COMPLETELY "
      + "BARE — no minion columns, no tower fire, no other figure anywhere in frame. The grass "
      + "clumps sit either side of it. ⚠️ IT IS SIMPLY STANDING THERE. Bright flat daylight, hard "
      + "clean edges.",
    u: ["အပေါ်လမ်းမှာ enemy hero တစ်ကောင် တစ်ယောက်တည်းရပ်နေတာ တွေ့တယ်။"] },

  { t: "Retreat", c: [[1, "stinger"]], k: "game", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "Player3 က RETREAT! RETREAT! ဆက်တိုက် ping တယ်။",
    p: "The arena from above. ⚠️ THREE IDENTICAL ALERT MARKERS ARE STACKED OVER THE TOP LANE — "
      + "bright red rings with a chevron inside each — and a fourth sits on the minimap in the top "
      + "left corner. ⚠️ THE WORD RETREAT IS SET CRISP AND PLAINLY LEGIBLE IN SMALL WHITE CAPITALS "
      + "BESIDE TWO OF THE MARKERS. Everything else on the screen stays as it was. Flat game art.",
    u: ["Player3 က—", "RETREAT!", "RETREAT!", "ဆက်တိုက် ping တယ်။"] },

  { t: "I Went Up Anyway", k: "gamelow", tm: "gameday", game: true, w: ["ဂိမ်း"],
    g: "ကျွန်တော် နားမထောင်ဘဲ အပေါ်တက်သွားတယ်။",
    p: "Down at arena level behind one player figure walking away from camera up the top lane, ⚠️ "
      + "MID-STRIDE, THE BACK OF IT FILLING THE LOWER MIDDLE OF FRAME. The lane runs ahead of it "
      + "between the grass clumps to a stone tower standing small in the distance. Bright flat "
      + "daylight across the paving. The interface sits at the edges of the frame. Hard clean "
      + "edges, saturated colour.",
    u: ["ကျွန်တော် နားမထောင်ဘဲ အပေါ်တက်သွားတယ်။"] },

  { t: "Into the Grass", c: [[1, "stinger"]], k: "gamelow", tm: "gameday", game: true, w: ["ဂိမ်း"],
    g: "Bush ထဲဝင်လိုက်တဲ့အချိန် — Screen တစ်ချက် မှိတ်သွားတယ်။",
    p: "Down at arena level, ⚠️ THE PLAYER FIGURE STEPPING INTO A THICK CLUMP OF TALL STYLISED "
      + "GRASS AT THE LANE EDGE, the blades of it standing higher than its shoulders and already "
      + "closed across its back so that only the head and one arm are still clear. The lane behind "
      + "is empty. ⚠️ THE WHOLE PICTURE IS A STOP DARKER THAN THE SHOT BEFORE IT, as if the screen "
      + "has dipped. Flat game art.",
    u: ["Bush ထဲဝင်လိုက်တဲ့အချိန်—", "Screen တစ်ချက်မှိတ်သွားတယ်။"] },

  /* ── IV · မိုးရွာနေတဲ့လမ်း ────────────────────────────────────────────── */
  { t: "The Arena Was Gone", c: [[1, "stinger"]], l: "အခန်း", k: "hands", tm: "dark", w: ["ဖုန်း"],
    g: "⚠️ Mobile Legends map ပျောက်သွားတယ်။ အစား—",
    p: "Looking down over two hands holding the phone sideways in the dark. ⚠️ THE SCREEN NO "
      + "LONGER CARRIES ANY GAME INTERFACE AT ALL — no minimap, no portrait discs, no skill "
      + "buttons, no panels — ⚠️ AND IN THEIR PLACE IT HOLDS A PHOTOGRAPH OF A WET ROAD AT NIGHT "
      + "UNDER ONE AMBER STREET LAMP, grainy and real where everything before it was flat colour. "
      + "The light it throws onto the fingers has gone from blue to warm amber. The thumbs are "
      + "still where they were.",
    u: ["Mobile Legends map ပျောက်သွားတယ်။", "အစား—"] },

  { t: "A Road in the Rain", k: "screen", tm: "rain", w: ["မိုးလမ်း"],
    g: "မိုးရွာနေတဲ့ လမ်းမတစ်လမ်း။",
    p: "The phone screen filling the frame edge to edge and holding one photograph: ⚠️ AN EMPTY "
      + "TWO-LANE TARMAC ROAD AT NIGHT, WET THROUGH, running away from camera under a single "
      + "sodium street lamp, the heavy rain falling in long bright streaks through the cone of it "
      + "and the road beyond the lamp going black. Low shuttered shopfronts set back on one side, a "
      + "concrete drain and wet weeds on the other. ⚠️ THERE IS NO INTERFACE OVER THE PICTURE AND "
      + "NOTHING IN THE ROAD.",
    u: ["မိုးရွာနေတဲ့ လမ်းမတစ်လမ်း။"] },

  { t: "A Motorbike on Its Side", k: "screen", tm: "rain", w: ["မိုးလမ်း", "ဆိုင်ကယ်"],
    g: "လမ်းဘေးမှာ ဆိုင်ကယ်တစ်စီး လဲနေတယ်။",
    p: "The phone screen filling the frame and holding the photograph of the wet road. ⚠️ A SMALL "
      + "DARK BLUE UNDERBONE MOTORBIKE LIES OVER ON ITS LEFT SIDE ON THE TARMAC inside the lamp "
      + "light, the front wheel turned in and the handlebars flat to the road, one mirror standing "
      + "up out of the water. ⚠️ THE MACHINE IS WHOLE AND IN ONE PIECE. A plastic crate still "
      + "strapped to the back rack. Rain stippling the standing water all round it.",
    u: ["လမ်းဘေးမှာ ဆိုင်ကယ်တစ်စီး လဲနေတယ်။"] },

  { t: "Someone Beside It", c: [[1, "bigstinger"]], k: "screen", tm: "rain",
    w: ["မိုးလမ်း", "ဆိုင်ကယ်", "ရဲထွန်း"],
    g: "⚠️ ဘေးမှာ — လူတစ်ယောက်။ မလှုပ်ဘူး။",
    p: "The phone screen filling the frame and holding the photograph. ⚠️ A YOUNG MAN IN A DARK "
      + "BLUE WINDBREAKER LIES ON HIS SIDE ON THE WET TARMAC a few feet beyond the fallen "
      + "motorbike, ⚠️ HIS BACK TO CAMERA AND HIS FACE TURNED AWAY INTO THE DARK AND OUT OF THE "
      + "PICTURE, one arm out along the road and the hand open. The jacket is black with water and "
      + "clinging. ⚠️ HE IS COMPLETELY STILL AND THE RAIN IS STANDING IN THE CLOTH. Amber lamp "
      + "light along his shoulder; everything else black.",
    u: ["ဘေးမှာ—", "လူတစ်ယောက်။", "မလှုပ်ဘူး။"] },

  { t: "Then the Game Was Back", k: "game", tm: "gameday", game: true, w: ["ဂိမ်း"],
    g: "ကျွန်တော် ကြည့်နေတုန်း — game ပြန်ပုံမှန် ဖြစ်သွားတယ်။",
    p: "The arena from above in bright flat daylight again, ⚠️ EVERY PART OF THE INTERFACE BACK "
      + "WHERE IT WAS — minimap top left, portrait discs along the top, skill buttons lower right. "
      + "One player figure stands in the grass at the top lane edge, the lane empty ahead of it, "
      + "the tower small in the distance. ⚠️ THE PICTURE IS COMPLETELY ORDINARY AND CORRECT. Flat "
      + "saturated game art, hard clean edges, no grain.",
    u: ["ကျွန်တော် ကြည့်နေတုန်း—", "game ပြန်ပုံမှန်ဖြစ်သွားတယ်။"] },

  { t: "Did You See It This Time Too", c: [[1, "bigstinger"]], k: "chat", tm: "gameday",
    game: true, text: true, w: ["ဂိမ်း"],
    g: "⚠️ Player3 စာပို့လာတယ် — “ဒီတစ်ခါလည်း မြင်ပြန်ပြီလား?”",
    p: "Pushed into the message strip. ⚠️ ONE FRESH LINE SITS BRIGHT AT THE FOOT OF THE STACK WITH "
      + "THE SENDER NAME PLAYER3 CRISP AND PLAINLY LEGIBLE at the head of it in small white "
      + "capitals, the message after it a soft band of pale marks ending in a question mark that is "
      + "sharper than the rest. Two dimmer lines above it. The arena shows soft behind the strip.",
    u: ["Player3 စာပို့လာတယ်။", "“ဒီတစ်ခါလည်း မြင်ပြန်ပြီလား?”"] },

  { t: "My Hands Stopped", l: "အခန်း", k: "hands", tm: "dark", game: true, w: ["ဖုန်း", "ဂိမ်း"],
    g: "ကျွန်တော့်လက် ရပ်သွားတယ်။ “မင်း ဘယ်သူလဲ?” — သူ မဖြေဘူး။",
    p: "Looking down over two hands holding the phone sideways in the dark. ⚠️ BOTH THUMBS ARE "
      + "LIFTED CLEAR OF THE GLASS AND HELD IN THE AIR AN INCH ABOVE IT, the fingers still curled "
      + "round the back of the case. The screen is bright and untouched under them and the "
      + "on-screen keyboard is open across the lower half with nothing typed in the box. ⚠️ THE "
      + "BLUE LIGHT PASSES BETWEEN THE THUMBS AND THE GLASS. Black beyond the wrists.",
    u: ["ကျွန်တော့်လက် ရပ်သွားတယ်။", "“မင်း ဘယ်သူလဲ?”", "သူ မဖြေဘူး။"] },

  /* ── V · တစ်ယောက်သွားပြီ ─────────────────────────────────────────────── */
  { t: "Player2 Has Been Slain", c: [[1, "stinger"]], k: "game", tm: "gameday", game: true,
    text: true, w: ["ဂိမ်း"],
    g: "⚠️ ခဏကြာတော့ — Player2 has been slain.",
    p: "The arena from above. ⚠️ A NARROW DARK BANNER HAS COME DOWN ACROSS THE UPPER MIDDLE OF THE "
      + "SCREEN WITH THE WORDS PLAYER2 HAS BEEN SLAIN SET CRISP AND PLAINLY LEGIBLE IN SMALL WHITE "
      + "CAPITALS ACROSS IT, a small skull mark at one end of the line. The lanes and towers go on "
      + "behind it as before, bright and flat. Everything else on the screen stays soft.",
    u: ["ခဏကြာတော့—", "Player2 has been slain."] },

  { t: "Where the Timer Should Have Been", k: "insert", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "ပုံမှန်ဆို respawn timer တက်ရမယ်။ မတက်ဘူး။ Player2 ရဲ့ပုံက မီးခိုးရောင်ဖြစ်ပြီး ပြန်မလာတော့ဘူး။",
    p: "Tight insert on the row of small round portrait discs along the top edge of the screen. "
      + "⚠️ THREE OF THE DISCS CARRY NORMAL COLOUR AND A BRIGHT RING; ONE IS FLAT DEAD GREY ALL "
      + "THE WAY ACROSS, the head-and-shoulders outline in it barely separable from the ground. ⚠️ "
      + "THE RING AROUND THE GREY DISC IS BARE AND CARRIES NO COUNTDOWN FIGURE WHERE THE OTHERS "
      + "WOULD SHOW ONE. The name PLAYER2 under it is crisp and plainly legible. Flat game art.",
    u: ["ပုံမှန်ဆို respawn timer တက်ရမယ်။", "မတက်ဘူး။", "Player2 ရဲ့ပုံက မီးခိုးရောင်ဖြစ်ပြီး—",
      "ပြန်မလာတော့ဘူး။"] },

  { t: "One Is Gone", c: [[1, "stinger"]], k: "chat", tm: "gameday", game: true, text: true,
    w: ["ဂိမ်း"],
    g: "⚠️ Player1 က စာရေးတယ် — “တစ်ယောက်သွားပြီ” — “ဘာကိုပြောတာလဲ?”",
    p: "Pushed into the message strip. ⚠️ A NEW LINE SITS BRIGHT AT THE FOOT OF THE STACK WITH THE "
      + "SENDER NAME PLAYER1 CRISP AND PLAINLY LEGIBLE at the head of it in small white capitals, "
      + "the short message after it a soft band of pale marks. Three dimmer lines above it, the "
      + "topmost almost gone. The dimmed arena behind.",
    u: ["Player1 က စာရေးတယ်။", "“တစ်ယောက်သွားပြီ”", "ကျွန်တော်—", "“ဘာကိုပြောတာလဲ?”"] },

  { t: "He Meant Somewhere Else", k: "chat", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "⚠️ Player1 — “Game ထဲက မဟုတ်ဘူး”",
    p: "Pushed into the message strip. ⚠️ ONE SHORT LINE FROM PLAYER1 SITS ALONE AND BRIGHT AT THE "
      + "FOOT OF THE STACK, the sender name crisp and plainly legible in small white capitals and "
      + "the message after it a soft band of pale marks with a clear gap in the middle of it. The "
      + "lines above have faded almost out. ⚠️ THE STRIP IS THE ONLY BRIGHT THING IN FRAME.",
    u: ["Player1—", "“Game ထဲက မဟုတ်ဘူး”"] },

  { t: "I Tried to Leave", l: "အခန်း", k: "hands", tm: "dark", game: true, w: ["ဖုန်း", "ဂိမ်း"],
    g: "ကျွန်တော် quit လုပ်ဖို့ကြိုးစားတယ်။ မရဘူး။ ဖုန်းပိတ်လို့လည်း မရဘူး။",
    p: "Looking down over two hands holding the phone sideways in the dark, ⚠️ ONE THUMB PRESSED "
      + "HARD INTO A SMALL CROSS MARK AT THE TOP CORNER OF THE SCREEN, the pad of it spread flat "
      + "and white against the glass. ⚠️ THE OTHER HAND HAS COME ROUND THE EDGE OF THE CASE WITH "
      + "ITS THUMB JAMMED ON THE SIDE BUTTON, the knuckle risen and pale. The screen under both is "
      + "bright and unchanged. Black beyond the wrists.",
    u: ["ဒီတစ်ခါ ကျွန်တော် quit လုပ်ဖို့ကြိုးစားတယ်။", "မရဘူး။", "ဖုန်းပိတ်လို့လည်း မရဘူး။"] },

  { t: "Match Must Be Completed", c: [[1, "bigstinger"]], k: "screen", tm: "gameday", game: true,
    text: true, w: ["ဂိမ်း"],
    g: "⚠️ Screen ပေါ်မှာ — MATCH MUST BE COMPLETED",
    p: "The screen filling the frame edge to edge, ⚠️ THE WHOLE ARENA BEHIND DIMMED ALMOST TO "
      + "BLACK AND THE INTERFACE PANELS GREYED OUT WITH IT. ⚠️ ACROSS THE MIDDLE OF THE FRAME, SET "
      + "LARGE, CRISP AND PLAINLY LEGIBLE IN PLAIN WHITE CAPITALS ON NO PANEL AT ALL: MATCH MUST BE "
      + "COMPLETED. ⚠️ THERE IS NO BUTTON AND NO CLOSE MARK ANYWHERE ON THE SCREEN. Flat game art, "
      + "hard edges, no grain.",
    u: ["Screen ပေါ်မှာ—", "MATCH MUST BE COMPLETED", "ဆိုပြီး ပေါ်လာတယ်။"] },

  /* ── VI · မင်း ဒီကို အရင်ရောက်ဖူးတယ် ─────────────────────────────────── */
  { t: "Go Back to Base", k: "chat", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "Player3 က — “Base ကိုပြန်” လို့ ပြောတယ်။",
    p: "Pushed into the message strip. ⚠️ ONE SHORT LINE FROM PLAYER3 SITS BRIGHT AT THE FOOT OF "
      + "THE STACK, the sender name crisp and plainly legible in small white capitals and three "
      + "soft syllables of pale marks after it. The arena behind the strip is back to normal "
      + "brightness. Four dim lines above it, stacked and fading upward.",
    u: ["Player3 က—", "“Base ကိုပြန်”", "လို့ ပြောတယ်။"] },

  { t: "Three of Them Waiting in the Fountain", c: [[1, "stinger"]], k: "gamelow", tm: "gameday",
    game: true, w: ["ဂိမ်း"],
    g: "⚠️ Base ပြန်ရောက်တော့ — ကျန်တဲ့သုံးယောက်လုံး fountain ထဲမှာ စောင့်နေတယ်။",
    p: "Down at arena level inside the base, ⚠️ THREE PLAYER FIGURES STANDING CLOSE TOGETHER IN "
      + "THE GLOWING RING OF THE FOUNTAIN, shoulder to shoulder in a short row, ⚠️ ALL THREE SQUARE "
      + "ON TO CAMERA WITH THEIR ARMS AT THEIR SIDES AND THEIR FEET TOGETHER, facing exactly the "
      + "same way. The ring throws pale light up their fronts. ⚠️ NOT ONE OF THEM IS IN A COMBAT "
      + "STANCE. Flat saturated game art, hard clean edges.",
    u: ["Base ပြန်ရောက်တော့—", "ကျန်တဲ့သုံးယောက်လုံး fountain ထဲမှာ စောင့်နေတယ်။"] },

  { t: "Player4 Asked a Question", k: "chat", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "⚠️ Player4 က မေးတယ် — “သူ တကယ် မမှတ်မိဘူးလား?” — Player1 — “မမှတ်မိဘူးထင်တယ်”",
    p: "Pushed into the message strip. ⚠️ TWO FRESH LINES SIT BRIGHT AT THE FOOT OF THE STACK, THE "
      + "SENDER NAMES PLAYER4 AND PLAYER1 CRISP AND PLAINLY LEGIBLE at the head of them in small "
      + "white capitals, the messages after them soft bands of pale marks, the upper one ending in "
      + "a question mark sharper than the rest. The arena shows soft behind.",
    u: ["Player4 က မေးတယ်။", "“သူ တကယ်မမှတ်မိဘူးလား?”", "Player1—", "“မမှတ်မိဘူးထင်တယ်”"] },

  { t: "Remember What", k: "chat", tm: "gameday", game: true, text: true, w: ["ဂိမ်း"],
    g: "“ဘာကို မမှတ်မိတာလဲ?” — Player3 က ခဏကြာမှ ပြန်တယ် — “ဒီ match ကို”",
    p: "Pushed into the message strip. ⚠️ THE STACK IS FOUR LINES DEEP NOW, THE BOTTOM TWO BRIGHT "
      + "AND THE TOP TWO FADING, and ⚠️ THE SENDER NAME PLAYER3 IS CRISP AND PLAINLY LEGIBLE at the "
      + "head of the last of them in small white capitals with a short soft message after it. A "
      + "small open text box sits at the foot of the strip with a cursor bar in it. Dimmed arena "
      + "behind.",
    u: ["ကျွန်တော်—", "“ဘာကို မမှတ်မိတာလဲ?”", "Player3 က ခဏကြာမှ ပြန်တယ်။", "“ဒီ match ကို”",
      "“ဘာလဲ?”"] },

  { t: "You Have Been Here Before", c: [[1, "bigstinger"]], k: "screen", tm: "gameday", game: true,
    text: true, w: ["ဂိမ်း"],
    g: "⚠️ “မင်း ဒီကို အရင်ရောက်ဖူးတယ်”",
    p: "The screen filling the frame, ⚠️ THE ARENA DIMMED RIGHT DOWN BEHIND AND ONE SINGLE MESSAGE "
      + "LINE HELD LARGE ACROSS THE LOWER THIRD OF IT in its narrow dark strip. ⚠️ THE SENDER NAME "
      + "PLAYER3 IS CRISP AND PLAINLY LEGIBLE at the head of it in small white capitals; the "
      + "message after it runs the whole width of the frame as a soft unresolved band of pale "
      + "marks. ⚠️ NOTHING ELSE ON THE SCREEN IS LIT.",
    u: ["“မင်း ဒီကို အရင်ရောက်ဖူးတယ်”"] },

  /* ── VII · ရဲထွန်း ───────────────────────────────────────────────────── */
  { t: "The Whole Map Went Dark", c: [[1, "bigstinger"]], k: "game", tm: "gamedark", game: true,
    w: ["ဂိမ်း"],
    g: "⚠️ အဲဒီအချိန် — Map တစ်ခုလုံး အမှောင်ကျသွားတယ်။",
    p: "The arena from above with ⚠️ THE LIGHT GONE COMPLETELY OUT OF IT — the lanes, the towers, "
      + "the river and the jungle all rendered down to dim grey outlines on near black, the colour "
      + "drained out of every surface. ⚠️ THE INTERFACE IS STILL FULLY LIT OVER THE TOP OF IT, the "
      + "blue panels and gold outlines as bright as they ever were. ⚠️ NOTHING IS MOVING IN ANY "
      + "LANE. Flat game art, hard edges.",
    u: ["အဲဒီအချိန်—", "Map တစ်ခုလုံး အမှောင်ကျသွားတယ်။"] },

  { t: "Something Walking Out of the Enemy Base", c: [[1, "stinger"]], k: "gamelow", tm: "gamedark",
    game: true, w: ["ဂိမ်း"],
    g: "Enemy base ဘက်ကနေ hero တစ်ကောင် လျှောက်လာတယ်။",
    p: "Down at arena level in the darkened middle lane, ⚠️ ONE ENEMY PLAYER FIGURE WALKING "
      + "TOWARDS CAMERA FROM THE FAR END OF IT, still small, mid-stride, the only thing moving in "
      + "the picture. Behind it the far base ring glows dull red. The lane paving and the tower "
      + "beside it are dim grey outlines. The interface sits bright at the edges of the frame. Flat "
      + "stylised game art, hard clean edges.",
    u: ["Enemy base ဘက်ကနေ hero တစ်ကောင် လျှောက်လာတယ်။"] },

  { t: "I Knew That Hero", k: "hero", tm: "gamedark", game: true, w: ["ဂိမ်း"],
    g: "သူသုံးထားတဲ့ hero ကို — ကျွန်တော် အရမ်းမှတ်မိတယ်။",
    p: "Pushed in on the walking figure. ⚠️ A TALL CHARACTER IN DARK LACQUERED PLATE ARMOUR WITH A "
      + "HIGH TWO-HORNED HELM, A LONG CURVED BLADE CARRIED LOW IN ONE HAND AND A TATTERED RED CLOAK "
      + "OFF ONE SHOULDER — a distinctive invented fantasy design, drawn flat with hard clean "
      + "outlines. ⚠️ THE FACE UNDER THE HELM IS SOLID SHADOW WITH NOTHING DRAWN IN IT. The dark "
      + "lane behind it, the interface at the frame edge.",
    u: ["သူသုံးထားတဲ့ hero ကို—", "ကျွန်တော် အရမ်းမှတ်မိတယ်။"] },

  { t: "The One Ye Htun Always Used", k: "htun", tm: "day", htun: true, w: ["ရဲထွန်း"],
    g: "တက္ကသိုလ်တုန်းက ကျွန်တော့်သူငယ်ချင်း ⚠️ **ရဲထွန်း** အမြဲသုံးတဲ့ hero။",
    p: "Close on Ye Htun outdoors in flat morning daylight, ⚠️ SITTING ON A LOW PAINTED CONCRETE "
      + "WALL WITH A RANK OF DUSTY GREEN SHUTTERS SOFT AND OUT OF FOCUS BEHIND HIM, ⚠️ A PHONE HELD "
      + "SIDEWAYS IN BOTH HANDS JUST INSIDE THE BOTTOM OF FRAME and its light faint on his chin and "
      + "throat. ⚠️ HIS HEAD IS BACK AND HE IS LAUGHING AT WHATEVER IS ON IT — teeth showing, eyes "
      + "creased almost shut. Dark blue windbreaker, grey t-shirt. Even grey-white light.",
    u: ["တက္ကသိုလ်တုန်းက ကျွန်တော့်သူငယ်ချင်း ရဲထွန်း အမြဲသုံးတဲ့ hero။"] },

  { t: "A Picture Where the Blank Circle Was", c: [[1, "bigstinger"]], k: "insert", tm: "gamedark",
    game: true, text: true, w: ["ဂိမ်း", "ရဲထွန်း"],
    g: "⚠️ ပြီးတော့ — Profile ပုံ ပေါ်လာတယ်။ **ရဲထွန်း။**",
    p: "Tight insert on one enemy portrait disc at the top edge of the screen. ⚠️ WHERE EVERY "
      + "OTHER DISC IN THE ROW IS A FLAT GREY CIRCLE WITH A PALE OUTLINE IN IT, THIS ONE NOW HOLDS "
      + "A SMALL REAL PHOTOGRAPH — a young Burmese man in a dark blue windbreaker, grinning "
      + "straight at the lens, cropped close, grainy and warm against all that flat game colour. "
      + "⚠️ THE NAME YE HTUN UNDER IT IS CRISP AND PLAINLY LEGIBLE in small white capitals.",
    u: ["ပြီးတော့—", "Profile ပုံ ပေါ်လာတယ်။", "ရဲထွန်း။", "ကျွန်တော် တောင့်သွားတယ်။"] },

  { t: "Three Years Ago", c: [[1, "stinger"]], k: "roadlow", tm: "rain",
    w: ["မိုးလမ်း", "ဆိုင်ကယ်"],
    g: "⚠️ ရဲထွန်းက — သုံးနှစ်အရင်က သေပြီးသား။ ဆိုင်ကယ်မတော်တဆမှုနဲ့။",
    p: "Low on the wet tarmac, the standing water running across the bottom of frame and holding "
      + "the lamp as a long broken amber streak. ⚠️ THE SMALL DARK BLUE MOTORBIKE LIES OVER ON ITS "
      + "SIDE IN THE MIDDLE GROUND, the front wheel turned in, one mirror up out of the water. ⚠️ "
      + "THE MACHINE IS WHOLE AND IN ONE PIECE AND THE ROAD IS OTHERWISE EMPTY. Heavy rain through "
      + "the lamp cone, black beyond it. ⚠️ THIS IS THE REAL ROAD, NOT A SCREEN.",
    u: ["ရဲထွန်းက—", "သုံးနှစ်အရင်က သေပြီးသား။", "ဆိုင်ကယ်မတော်တဆမှုနဲ့။"] },

  { t: "The Invite He Sent That Night", l: "အခန်း", k: "insert", tm: "dark", text: true,
    w: ["ဖုန်း"],
    g: "သူသေတဲ့ညမှာ — ကျွန်တော့်ကို invite ပို့ခဲ့တယ်။ ကျွန်တော် ငြင်းခဲ့တယ်။",
    p: "Tight insert straight down on a phone lying face up on a dark bedsheet in an unlit room, "
      + "⚠️ THE LOCK SCREEN SHOWING AND ONE SINGLE NOTIFICATION CARD SITTING IN THE MIDDLE OF IT — "
      + "a small square game icon at the left of the card, ⚠️ THE NAME YE HTUN CRISP AND PLAINLY "
      + "LEGIBLE beside it in small white capitals, and the line under that a soft band of pale "
      + "marks. The clock above the card is a soft shape. Black case, scuffed glass, no hand in "
      + "frame.",
    u: ["သူသေတဲ့ညမှာ—", "ကျွန်တော့်ကို Mobile Legends invite ပို့ခဲ့တယ်။",
      "ကျွန်တော် မဆော့တော့ဘူးလို့ ငြင်းခဲ့တယ်။"] },

  /* ── VIII · သူ့နာမည် မခေါ်နဲ့ ─────────────────────────────────────────── */
  { t: "It Stopped in Front of Me", c: [[1, "stinger"]], k: "hero", tm: "gamedark", game: true,
    w: ["ဂိမ်း"],
    g: "Enemy hero က ကျွန်တော့်ရှေ့မှာ ရပ်ပြီး — စာတစ်ကြောင်းပို့တယ်။",
    p: "Down the darkened lane. ⚠️ THE ARMOURED FIGURE IN THE HORNED HELM STANDS SQUARE ON AND "
      + "CLOSE, filling the upper middle of frame, ⚠️ AND THE BACK OF ONE OTHER PLAYER FIGURE "
      + "STANDS IN THE LOWER FOREGROUND FACING IT, a stride away. Both are completely still, arms "
      + "down, the long curved blade carried low. ⚠️ NEITHER IS IN A COMBAT STANCE. Dim grey "
      + "outlines behind, the interface bright at the frame edge.",
    u: ["Enemy hero က ကျွန်တော့်ရှေ့မှာ ရပ်ပြီး—", "စာတစ်ကြောင်းပို့တယ်။"] },

  { t: "I Have Come Back This Time", c: [[1, "bigstinger"]], k: "screen", tm: "gamedark",
    game: true, text: true, w: ["ဂိမ်း"],
    g: "⚠️ **“ဒီတစ်ခါတော့ ပြန်လာပြီနော်”**",
    p: "The screen filling the frame, the darkened arena behind and ⚠️ ONE SINGLE MESSAGE LINE "
      + "HELD LARGE ACROSS THE LOWER THIRD in its narrow dark strip. ⚠️ THE SENDER NAME YE HTUN IS "
      + "CRISP AND PLAINLY LEGIBLE at the head of it in small white capitals; the message after it "
      + "is a soft unresolved band of pale marks running the width of the frame. ⚠️ NO OTHER LINE "
      + "IS IN THE STACK.",
    u: ["“ဒီတစ်ခါတော့ ပြန်လာပြီနော်”"] },

  { t: "I Said His Name Out Loud", l: "အခန်း", k: "min", tm: "dark", w: ["အောင်မင်း"],
    g: "ကျွန်တော် — “ရဲထွန်း?” လို့ အသံထွက်ခေါ်မိတယ်။",
    p: "Close on Aung Min in the dark, ⚠️ THE PHONE LIGHT HARD UNDER HIS CHIN AND BROWS AND HIS "
      + "MOUTH JUST OPEN ON A WORD, the lips parted and the jaw dropped a little, his eyes still "
      + "down on the screen out of frame. ⚠️ HIS FACE IS NOT FRIGHTENED YET — it is blank and "
      + "unguarded, the way a face is in the half second before it catches up. Black on every side "
      + "of him.",
    u: ["ကျွန်တော်—", "“ရဲထွန်း?”", "လို့ အသံထွက်ခေါ်မိတယ်။"] },

  { t: "Player3 Wrote Immediately", c: [[1, "bigstinger"]], k: "chat", tm: "gamedark", game: true,
    text: true, w: ["ဂိမ်း"],
    g: "⚠️ Player3 ချက်ချင်း — **“သူ့နာမည် မခေါ်နဲ့!”** — နောက်ကျသွားပြီ။",
    p: "Pushed into the message strip. ⚠️ ONE LINE SITS ALONE AND VERY BRIGHT AT THE FOOT OF THE "
      + "STACK WITH THE SENDER NAME PLAYER3 CRISP AND PLAINLY LEGIBLE at the head of it in small "
      + "white capitals, ⚠️ AND THE MESSAGE AFTER IT ENDS IN A SINGLE HARD EXCLAMATION MARK THAT IS "
      + "SHARPER AND BRIGHTER THAN EVERY OTHER MARK IN THE LINE. The rest of it is a soft pale "
      + "band. Darkened arena behind.",
    u: ["Player3 ချက်ချင်း—", "“သူ့နာမည် မခေါ်နဲ့!”", "နောက်ကျသွားပြီ။"] },

  { t: "The Head Turned", c: [[1, "bigstinger"]], k: "hero", tm: "gamedark", game: true,
    w: ["ဂိမ်း"],
    g: "⚠️ Enemy hero ရဲ့ခေါင်းက — ဂိမ်းထဲက character တစ်ကောင် မလှည့်နိုင်တဲ့ပုံစံနဲ့ လှည့်လာတယ်။ **“မှတ်မိသေးတာပဲ”**",
    p: "Close on the armoured figure in the darkened lane. ⚠️ ITS SHOULDERS, CHEST, HIPS AND FEET "
      + "ARE ALL STILL SQUARED AWAY DOWN THE LANE AND HAVE NOT MOVED, ⚠️ BUT THE HELMED HEAD HAS "
      + "COME ROUND PAST THE SHOULDER AND IS POINTED STRAIGHT AT CAMERA — turned further round on "
      + "the neck than the joint allows, the horns swung across the back line of the shoulders. ⚠️ "
      + "THE FACE UNDER THE HELM IS SOLID SHADOW WITH NOTHING DRAWN IN IT. Flat game art, hard "
      + "clean edges throughout.",
    u: ["Enemy hero ရဲ့ ခေါင်းက—", "ဂိမ်းထဲက character တစ်ကောင် မလှည့်နိုင်တဲ့ပုံစံနဲ့—",
      "ကျွန်တော့်ဘက်ကို တဖြည်းဖြည်းလှည့်လာတယ်။", "“မှတ်မိသေးတာပဲ”"] },
];

SCENES.forEach((s) => {
  s.cam = CAM[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "dark"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.game) cont += CONT_GAME;
  if (s.text) cont += CONT_TEXT;
  if (s.figure) cont += CONT_FIGURE;
  if (s.htun) cont += CONT_HTUN;
  if (s.flash) cont += CONT_FLASH;
  s.cont = cont;
  s.style = STYLE;
});

export { CONT, STYLE };
