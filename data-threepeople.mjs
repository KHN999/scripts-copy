/**
 * လယ်တဲထဲမှာ သုံးယောက်ရှိတယ် — THERE ARE THREE IN THE FIELD HUT. 75 shots.
 *
 * Ye Htun, twenty, takes his feverish father's turn watching the family paddy
 * one monsoon. An hour's walk out from a small Ayeyarwady village, field huts
 * standing on stilts a long way apart, and at night not a human voice anywhere.
 * As he leaves, his father says something strange: at night, always keep count
 * of how many people are in the hut.
 *
 * At nine the rain comes down hard and his friend Myo Gyi arrives soaked,
 * looking for a lost cow, and sleeps over. At eleven something walks through
 * the mud under the hut and calls Ye Htun's name in Myo Gyi's voice — while Myo
 * Gyi lies asleep beside him. The one outside hammers on the door shouting that
 * the thing inside is not him. Ye Htun counts two, and does not open.
 *
 * ⚠️ WHAT THE STORY IS ABOUT. In the morning Myo Gyi is found in an irrigation
 * ditch, dead since the night before. Twenty years ago Ye Htun's father and two
 * others watched this same hut; one killed another in a drunken fight and they
 * buried him under it. That night their lamp threw THREE shadows on the wall.
 * The rule since: one man alone is safe, two men become three by midnight. But
 * the thing can only wear the shape of someone who died where its body lies —
 * and Myo Gyi died in a ditch. Digging under the hut turns up the old bones,
 * a second body in Myo Gyi's clothes, and a face nobody in the village knows.
 * Than Lwin was never the third person either. Something was there first, and
 * it has been making two into three for longer than anyone has counted. The
 * thing in Myo Gyi's shape walked back toward the village at dawn, and a child
 * has just taken its hand.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * SIX RULES THIS BOARD IS BUILT ON.
 *
 * 1. ⚠️ THE COUNT IS THE WHOLE FILM. One, two, three — said aloud, shown in
 *    shadows, written in mud. Every shot that can carry the count should: how
 *    many shapes in frame, how many shadows on the planks, how many pairs of
 *    feet. The audience should be counting before the father explains why.
 *
 * 2. ⚠️ THERE ARE TWO MYO GYIS AND NEITHER IS EVER SHOWN TO BE WRONG. The one
 *    asleep inside is built from the same plate as the one at the door — same
 *    face, same clothes, nothing off. The horror is that the film gives you no
 *    way to tell, because Ye Htun had none.
 *
 * 3. ⚠️ NEVER SHOW A COMPLETE GHOST. The thing outside is a voice, mud, two
 *    breaks in the light under a door. The thing inside looks exactly like a
 *    friend. The only face ever revealed is the one under the mud at the end,
 *    and it is an ORDINARY STRANGER — that is what makes it land.
 *
 * 4. ⚠️ BODIES ARE WHOLE AND UNMARKED. A ditch, mud on a face, cold stillness.
 *    Every decay noun is a refusal and buys nothing the stillness does not
 *    already give. The head injury in the flashback is never in frame — the
 *    post is.
 *
 * 5. ⚠️ MONSOON, NOT DRY SEASON. Flooded paddy to the horizon, water the colour
 *    of the sky, rain on a thatch roof, mud that takes a print. This is the
 *    opposite of a dust-and-cracked-earth board and the light is different all
 *    the way through: one oil lamp, and black.
 *
 * 6. ⚠️ ALL WRITING STAYS UNREADABLE. The line in the mud is finger-drawn marks
 *    that read as writing and resolve into nothing. Burmese script is never set
 *    as drawn text anywhere — the generator cannot form it and a mangled line
 *    reads as a mistake instead of as a message.
 */

/** The project title in the lab. */
export const TITLE = "လယ်တဲထဲမှာ သုံးယောက်ရှိတယ်";

export const CAST = [
  { name: "ရဲထွန်း", en: "Ye Htun — the narrator, twenty",
    prompt:
      "A Burmese farm lad of twenty, lean and wiry, ⚠️ IN A PLAIN WHITE COTTON SINGLET AND A DARK "
      + "CHECKED LONGYI HITCHED TO THE KNEE, barefoot, a thin cotton towel over one shoulder, hair "
      + "cut short, a smear of thanaka on each cheek. ⚠️ A YOUNG, OPEN, UNWORRIED FACE — somebody "
      + "doing a grown man's job for the first time and not minding it. ⚠️ HE IS CLEARLY ONE "
      + "PERSON AND ALWAYS THE SAME PERSON: the same face, the same build, the same clothes, in "
      + "every shot he appears in." },

  { name: "မျိုးကြီး", en: "Myo Gyi — the friend, twenty",
    prompt:
      "A Burmese farm lad of twenty, heavier and broader than his friend, ⚠️ IN A FADED GREEN "
      + "CHECKED LONGYI AND A GREY COTTON SHIRT WITH THE SLEEVES ROLLED, barefoot, a plaited "
      + "bamboo hat pushed back on his head. ⚠️ A WIDE CHEERFUL FACE THAT IS USUALLY TALKING — "
      + "warm brown sunburnt skin, clear bright eyes, good colour in his cheeks, strong and "
      + "entirely well. ⚠️ BUILD HIM AS A COMPLETELY ORDINARY LIVING YOUNG MAN. ⚠️ HE IS CLEARLY "
      + "ONE PERSON AND ALWAYS THE SAME PERSON." },

  { name: "အဖေ", en: "The father — about fifty",
    prompt:
      "A Burmese farmer of about fifty, lean and hard-worked, ⚠️ IN AN OPEN FADED SHIRT OVER A "
      + "BARE CHEST AND A WORN LONGYI KNOTTED AT THE WAIST, barefoot, close-cropped grey-black "
      + "hair, deep lines across the forehead. ⚠️ A QUIET, CAREFUL, CLOSED FACE — a man who has "
      + "kept one thing to himself for twenty years and shows it only in how little he says. "
      + "Hands thickened from field work. Ordinary and entirely unmystical." },

  { name: "မသိသူ", en: "The stranger — the face under the mud",
    prompt:
      "A Burmese man of about thirty, ⚠️ IN A PLAIN COLLARLESS COTTON SHIRT AND AN OLD LONGYI OF "
      + "NO PARTICULAR PATTERN, barefoot, hair parted flat, no thanaka. ⚠️ BUILD HIM AS A "
      + "COMPLETELY ORDINARY LIVING MAN — warm skin, clear eyes, an unremarkable open face, "
      + "nothing wrong with him anywhere. ⚠️ THE ONLY THING ABOUT HIM THAT MATTERS IS THAT HE IS "
      + "A STRANGER: a plain face from no village in particular, which nobody looking at it would "
      + "be able to name. Calm, neutral, forgettable." },

  { name: "ကလေး", en: "The child — about seven",
    prompt:
      "A Burmese village child of about seven, ⚠️ IN A PLAIN COTTON SHIRT TOO BIG AT THE "
      + "SHOULDERS AND A SMALL CHECKED LONGYI, barefoot, hair cut straight across the forehead, "
      + "thanaka in two round patches on the cheeks. ⚠️ AN ORDINARY, HEALTHY, UNAFRAID VILLAGE "
      + "CHILD — warm skin, bright eyes, slightly grubby knees. ⚠️ NOTHING ABOUT THE CHILD IS "
      + "STRANGE OR FRIGHTENING IN ANY WAY." },

  { name: "ရွာသားတွေ", en: "The villagers", group: true,
    prompt:
      "⚠️ A GROUP OF ABOUT TEN BURMESE FARMING VILLAGERS OF MIXED AGE STANDING TOGETHER — men and "
      + "women from twenty to seventy, ⚠️ IN COTTON SHIRTS, SINGLETS, BLOUSES AND CHECKED LONGYIS, "
      + "all barefoot, several in plaited bamboo field hats, thanaka on most faces, cotton towels "
      + "over shoulders. ⚠️ EVERY ONE OF THEM IS AN ORDINARY, WARM, LIVING FARMER — sunburnt, "
      + "healthy, unremarkable. ⚠️ THEY ARE ALL LOOKING THE SAME WAY, AT THE CAMERA, AND NONE OF "
      + "THEM IS SMILING." },
];

export const PROPS = [
  { name: "ဆီမီးခွက်", en: "The oil lamp",
    prompt:
      "⚠️ ONE SMALL EARTHENWARE OIL LAMP — a shallow clay saucer of oil with a twisted cotton wick "
      + "laid over the lip — standing on bare wooden floorboards, photographed square on and "
      + "filling the frame. ⚠️ THE FLAME IS A SINGLE SMALL ORANGE TONGUE, upright and steady, no "
      + "glass and no chimney. It throws a close warm pool across the planks round its foot and "
      + "⚠️ EVERYTHING MORE THAN A FOOT FROM IT IS BLACK. The clay is rough, oil-darkened and "
      + "chipped at the rim." },

  { name: "ရွှံ့စာ", en: "The writing in the mud",
    prompt:
      "⚠️ A SMEAR OF WET BROWN MUD SPREAD ACROSS BARE WOODEN FLOORBOARDS, photographed straight "
      + "down from above and filling the frame. ⚠️ A SINGLE LINE OF MARKS HAS BEEN DRAWN THROUGH "
      + "IT WITH A FINGERTIP, left to right, the furrows clean and the mud ridged up along both "
      + "sides of every stroke. ⚠️ THE MARKS READ UNMISTAKABLY AS HANDWRITING AND RESOLVE INTO NO "
      + "LETTERS AT ALL — soft, partly broken, legible as writing and not as words. The mud is "
      + "still wet and catching the light." },

  { name: "အရိုးစု", en: "The old bones",
    prompt:
      "⚠️ A SHALLOW HOLE DUG INTO DARK WET EARTH, photographed from above at the edge of it. ⚠️ "
      + "PALE OLD BONES LIE HALF OUT OF THE SOIL IN THE BOTTOM OF IT, dry and clay-coloured and "
      + "partly still buried, arranged as nothing in particular — a long bone, the curve of a rib, "
      + "earth packed into the hollows. ⚠️ THEY ARE PLAINLY VERY OLD AND COMPLETELY BARE. A spade "
      + "blade and a heap of turned earth at the frame edge. Flat grey daylight, no shadow in the "
      + "hole." },
];

export const LOCS = [
  { name: "လယ်တဲ", en: "The field hut",
    prompt:
      "⚠️ A SMALL MYANMAR FIELD HUT STANDING ALONE IN FLOODED PADDY, seen from the bund: a "
      + "one-room shelter of split bamboo and plank walls under a thick thatch roof, ⚠️ RAISED "
      + "ABOUT FIVE FEET ON ROUND TIMBER POSTS WITH AN OPEN DARK SPACE UNDERNEATH, a short notched "
      + "log serving as steps up to one plank door. A narrow open platform along the front. ⚠️ THE "
      + "WATER COMES UP AROUND THE POSTS AND THE HUT IS THE ONLY BUILDING IN SIGHT. Green rice to "
      + "the horizon, a low grey monsoon sky." },

  { name: "တဲထဲ", en: "Inside the hut",
    prompt:
      "⚠️ THE SINGLE ROOM INSIDE A MYANMAR FIELD HUT, seen from one corner: bare wooden "
      + "floorboards with thin gaps between them, split-bamboo walls, the underside of a thatch "
      + "roof overhead with the rafters showing. ⚠️ ONE PLANK DOOR WITH A SIMPLE WOODEN BAR ACROSS "
      + "IT, and a low square window opening with a bamboo shutter propped out. A rolled sleeping "
      + "mat, a cotton blanket, a cooking pot, a water jar, a bundle of bamboo in one corner. ⚠️ "
      + "THERE IS NOTHING IN THE ROOM THAT IS NOT USED FOR WORK." },

  { name: "တဲအောက်", en: "Under the hut",
    prompt:
      "⚠️ THE SPACE BENEATH A RAISED FIELD HUT, photographed from ground level among the round "
      + "timber posts and looking out between them. ⚠️ THE UNDERSIDE OF THE FLOORBOARDS RUNS "
      + "ACROSS THE TOP OF FRAME WITH THIN LINES OF LIGHT COMING DOWN THROUGH THE GAPS. Bare wet "
      + "earth below, trodden and soft, a few lengths of bamboo stacked against a post, old straw. "
      + "⚠️ THE SPACE IS EMPTY AND THE GROUND IS SMOOTH. It falls away to black between the posts." },

  { name: "လယ်ကွင်း", en: "The paddy fields",
    prompt:
      "⚠️ FLOODED MONSOON PADDY RUNNING AWAY FROM CAMERA TO A LOW FLAT HORIZON, young green rice "
      + "standing in sheets of still water that hold the whole sky. ⚠️ LOW STRAIGHT EARTH BUNDS "
      + "DIVIDE IT INTO PANELS and a narrow walking bund runs away into the distance. A toddy palm "
      + "or two far off, a line of dark trees at the limit of sight, one small field hut on stilts "
      + "a long way away. ⚠️ THERE IS NO PERSON AND NO ROAD ANYWHERE IN FRAME. Heavy grey monsoon "
      + "sky, enormous and low." },

  { name: "ရေမြောင်း", en: "The irrigation ditch",
    prompt:
      "⚠️ A WIDE EARTH IRRIGATION DITCH CUTTING THROUGH FLOODED PADDY, running away from camera, "
      + "⚠️ BROWN WATER STANDING IN THE BOTTOM OF IT AND THE BANKS SLUMPED AND SLICK WITH MUD. "
      + "Coarse grass and weed grown thick along both lips, a broken sluice board half sunk at one "
      + "end, reeds leaning into the channel. ⚠️ THE DITCH IS EMPTY AND THE WATER IS FLAT AND "
      + "STILL. Flat grey morning light, no shadow anywhere." },

  { name: "အဖေ့အိမ်", en: "The father's house",
    prompt:
      "⚠️ THE MAIN ROOM OF A SMALL MYANMAR VILLAGE HOUSE ON STILTS, seen from the middle: plank "
      + "and bamboo walls, a bare wooden floor worn smooth, the underside of a thatch roof "
      + "overhead. A low wooden stool, a rolled mat against one wall, a bamboo shelf with enamel "
      + "bowls, a cloth bag on a nail, a framed photograph high on the wall. ⚠️ ONE OPEN DOORWAY "
      + "AND A LOW WINDOW GIVING FLAT GREY DAYLIGHT. Poor, swept and entirely ordinary." },
];

/* ────────────────────────────────────────────────────────────────────────── */

const CAM = {
  wide: "WIDE. Camera at chest height, far enough back to hold the whole space.",
  hut: "ON THE HUT FROM THE BUND. Camera at chest height out on the earth bund, holding the hut, "
    + "its posts and the water around them in one frame.",
  room: "INSIDE THE HUT. Camera at chest height in the one room, holding most of the space.",
  floor: "AT FLOOR HEIGHT INSIDE. Camera a foot above the floorboards, level along them.",
  door: "ON THE DOOR FROM INSIDE. Camera at chest height in the room, square to the barred plank "
    + "door across the floor.",
  doorlow: "AT THE FOOT OF THE DOOR. Camera a few inches off the floorboards, looking along them "
    + "at the bottom edge of the door and the gap under it.",
  under: "UNDER THE HUT. Camera about two feet from the ground among the timber posts, looking "
    + "out between them.",
  htun: "CLOSE ON YE HTUN. Camera at his eye height, head-and-shoulders crop.",
  gyi: "CLOSE ON MYO GYI. Camera at his eye height, head-and-shoulders crop.",
  dad: "CLOSE ON THE FATHER. Camera at his eye height, head-and-shoulders crop.",
  villager: "CLOSE ON ONE VILLAGER. Camera at eye height, head-and-shoulders crop on a single "
    + "person.",
  field: "OUT IN THE PADDY. Camera at chest height on a bund, the flooded fields running away.",
  bund: "ALONG THE WALKING BUND. Camera at chest height on the narrow earth path, looking along "
    + "it.",
  ditch: "AT THE DITCH. Camera at chest height on the slumped bank, looking down into the "
    + "channel.",
  house: "IN THE FATHER'S HOUSE. Camera at chest height in the one room.",
  dig: "AT THE DIGGING. Camera at chest height beside the open hole under the hut.",
  insert: "TIGHT INSERT. One subject filling the frame, shallow focus.",
  far: "VERY LONG LENS, VERY FAR OFF. Camera a long way back across the fields, the subject small "
    + "and soft in a compressed, hazy distance.",
};

const TIME = {
  day: "TIME: FLAT GREY MONSOON DAYLIGHT. Even soft light under a heavy low sky, no shadow "
    + "anywhere, everything slightly damp.",
  dusk: "TIME: LAST LIGHT, RAIN COMING. The sky bruised and dropping, the water gone pewter, "
    + "colour draining out of the green, no lamp lit yet.",
  lamp: "TIME: NIGHT INSIDE, ONE OIL LAMP. A single small clay flame throwing a close warm pool "
    + "over the floorboards, ⚠️ SOLID BLACK MORE THAN A FOOT FROM IT.",
  rain: "TIME: NIGHT IN HEAVY MONSOON RAIN. Rain falling in solid sheets off the thatch, the "
    + "water below pocked all over, ⚠️ NO LIGHT ANYWHERE EXCEPT WHAT SPILLS FROM THE HUT.",
  dark: "TIME: THE LAMP IS OUT. Almost total darkness, only a thin grey wash through the shutter "
    + "gaps and the floorboards — shapes just legible in outline, colour gone.",
  dawn: "TIME: FIRST LIGHT AFTER RAIN. Thin colourless grey-blue light, mist lying on the water, "
    + "everything soaked and still, no sun.",
};

const CONT =
  "Continuity: a small Ayeyarwady farming village and its paddy, monsoon season, about twenty "
  + "years ago in the flashbacks and the present day otherwise. Cotton singlets, checked longyis, "
  + "bare feet, thanaka, plaited bamboo hats. ⚠️ NOTHING IN THIS FILM IS DECORATED OR STYLED — no "
  + "shrines, no charms, no symbols, no mist beyond what the morning actually has.";

const CONT_DARK =
  " ⚠️ THERE IS NO ELECTRIC LIGHT ANYWHERE IN THIS FILM. The only light at night is one clay oil "
  + "lamp; more than a foot from that flame everything is solid black, and the fields outside read "
  + "as a flatter blacker shape against the sky rather than as detail.";

const CONT_THEN =
  " ⚠️ THIS SHOT IS TWENTY YEARS EARLIER AND IS GRADED AS ONE: the same hut but the thatch newer "
  + "and the posts straighter, the colour a touch warmer and the grain coarser than the "
  + "present-day shots. ⚠️ THE MEN IN IT ARE SEEN AS BACKS, HANDS AND SHADOWS — no face in this "
  + "shot is identifiable, and none is needed.";

const CONT_GYI =
  " ⚠️ MYO GYI IS AN ORDINARY LIVING TWENTY-YEAR-OLD HERE — warm sunburnt skin, clear bright "
  + "eyes, good colour in his face, the grey shirt and green checked longyi, moving and breathing "
  + "like anyone. ⚠️ THERE IS NOTHING WHATEVER WRONG WITH HIM IN FRAME, and the film never gives "
  + "the audience a way to tell which one this is.";

const CONT_STILL =
  " ⚠️ THE BODY IS A WHOLE, UNMARKED PERSON LYING STILL — the skin even and intact, the limbs "
  + "ordinary, the clothes soaked through and smeared with mud. ⚠️ WHAT IS WRONG IS THE STILLNESS "
  + "AND THE MUD AND NOTHING ELSE. The face is calm and the eyes are closed.";

const CONT_COUNT =
  " ⚠️ THE COUNT IS THE SUBJECT OF THIS SHOT. Exactly as many shapes, shadows or pairs of feet as "
  + "the shot states — no more and no fewer — and they are placed so they can be counted at a "
  + "glance without the frame pointing at them.";

const STYLE =
  "Ayeyarwady Delta, Myanmar. Photorealism, 16:9, 35mm grain, level camera, natural depth of "
  + "field. Flooded paddy, bamboo and thatch, wet timber, mud. Honest available light — flat grey "
  + "monsoon daylight, orange clay-lamp flame, and solid black where there is no light at all. One "
  + "still instant. ⚠️ ALL WRITING AND PRINTED TEXT STAYS SOFT AND PARTLY OCCLUDED, READING AS "
  + "MARKS RATHER THAN AS WORDS, and no Burmese script is ever set as drawn text.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "I · မှတ်ထား",
  6: "II · လယ်တဲ",
  10: "III · မျိုးကြီး",
  13: "IV · ဖတ်… ဖတ်…",
  18: "V · အထဲကဟာ ငါမဟုတ်ဘူး",
  25: "VI · မဖွင့်တော့ဘူး",
  31: "VII · ရေမြောင်းထဲမှာ",
  37: "VIII · နှစ်ယောက်လို့ ဘယ်သူပြောလဲ",
  40: "IX · သုံးယောက် လယ်စောင့်ဖူးတယ်",
  44: "X · အရိပ်သုံးခု",
  49: "XI · ညလယ်ရောက်ရင် သုံးယောက်",
  55: "XII · သေတဲ့လူပုံစံပဲ",
  60: "XIII · ခြေဖဝါးက ရွှံ့",
  61: "XIV · အလောင်းနှစ်လောင်း",
  65: "XV · ဘယ်သူလဲ",
  69: "XVI · သန်းလွင်လည်း မဟုတ်ခဲ့ဘူး",
  72: "XVII · နှစ်ယောက်ဖြစ်သွားပြီ",
};

/* ────────────────────────────────────────────────────────────────────────── */

export const SCENES = [
  /* ── I · မှတ်ထား ──────────────────────────────────────────────────────── */
  { t: "My Name Is Ye Htun", l: "လယ်ကွင်း", k: "htun", tm: "day", w: ["ရဲထွန်း"],
    g: "ဖွင့်ပုံ — ကျွန်တော့်နာမည် ရဲထွန်း။ အဖျားတက်နေတဲ့ အဖေ့အစား လယ်စောင့်ဆင်းခဲ့ရတာ။",
    p: "Close on Ye Htun out on an earth bund in flat grey monsoon light, ⚠️ SQUARE ON TO CAMERA "
      + "AND LOOKING STRAIGHT PAST IT, a thin cotton towel over one shoulder and the strap of a "
      + "cloth bag across his chest. White singlet, thanaka on each cheek, hair cut short. ⚠️ A "
      + "YOUNG, OPEN, COMPLETELY UNWORRIED FACE. Behind him the flooded paddy and the low grey sky "
      + "soft and out of focus.",
    u: ["ကျွန်တော့်နာမည် ရဲထွန်း။", "အဲဒီနှစ် မိုးရာသီမှာ အဖျားတက်နေတဲ့ အဖေ့အစား ကျွန်တော် လယ်စောင့်ဆင်းခဲ့ရတယ်။",
      "ကျွန်တော်တို့ရွာက ဧရာဝတီတိုင်းဘက်က ရွာသေးသေးလေးတစ်ရွာ။"] },

  { t: "An Hour Out From the Village", l: "လယ်ကွင်း", k: "bund", tm: "day", w: ["လယ်ကွင်း"],
    g: "ရွာကနေ လယ်ထဲကို ခြေလျင် တစ်နာရီလောက် လျှောက်ရတယ်။ လယ်ကွင်းတွေက မျက်စိဆုံးတဲ့အထိ။",
    p: "Along a narrow earth bund in flat grey monsoon light. ⚠️ THE PATH RUNS AWAY FROM CAMERA "
      + "THE WHOLE DEPTH OF FRAME BETWEEN SHEETS OF STILL WATER, young green rice standing in them "
      + "and the whole low sky lying on the surface. A toddy palm far off, a line of dark trees at "
      + "the limit of sight. ⚠️ THERE IS NO BUILDING AND NO PERSON ANYWHERE IN THE PICTURE. "
      + "Enormous grey sky over a flat horizon.",
    u: ["ရွာကနေ လယ်ထဲကို ခြေလျင်တစ်နာရီလောက် လျှောက်ရတယ်။", "လယ်ကွင်းတွေက မျက်စိဆုံးတဲ့အထိ။",
      "လယ်တဲတွေကလည်း ဟိုတစ်လုံး ဒီတစ်လုံး။"] },

  { t: "At Night You Hear Nobody", c: [[1, "stinger"]], l: "လယ်ကွင်း", k: "field", tm: "dusk",
    w: ["လယ်ကွင်း", "လယ်တဲ"],
    g: "ညရောက်ရင် လူသံတောင် မကြားရဘူး။ ကျွန်တော် ထွက်ခါနီးမှာ အဖေက ထူးဆန်းတဲ့စကားတစ်ခု ပြောတယ်။",
    p: "Out on the paddy at last light, the water gone pewter and the green draining out of the "
      + "rice. ⚠️ ONE SMALL FIELD HUT STANDS ON ITS STILTS A LONG WAY OFF, black against a bruised "
      + "sky, and ⚠️ THERE IS NOT A SECOND BUILDING ANYWHERE IN THE FRAME. The bunds run away as "
      + "thin dark lines. ⚠️ NO LAMP IS LIT IN THE HUT AND NOTHING IS MOVING ON THE WATER.",
    u: ["ညရောက်ရင် လူသံတောင် မကြားရဘူး။", "ကျွန်တော် ထွက်ခါနီးမှာ အဖေက ထူးဆန်းတဲ့စကားတစ်ခုပြောတယ်။",
      "“ရဲထွန်း…”", "“ဗျာ?”"] },

  { t: "Always Keep Count", c: [[1, "bigstinger"]], l: "အဖေ့အိမ်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ **“ညဘက် တဲထဲမှာ လူဘယ်နှယောက်ရှိလဲ အမြဲမှတ်ထား”** — ကျွန်တော် ရယ်လိုက်တယ်။",
    p: "Close on the father in his own house in flat grey daylight, ⚠️ HIS EYES STRAIGHT INTO THE "
      + "LENS AND HIS MOUTH MOVING ON A PLAIN SENTENCE. ⚠️ HE IS LYING DOWN PROPPED ON ONE ELBOW "
      + "WITH A FEVER — the skin damp at the hairline, a folded cloth beside him — but the face is "
      + "level and completely serious. Deep forehead lines, close-cropped grey-black hair. Flat "
      + "window light from one side.",
    u: ["“ညဘက် တဲထဲမှာ လူဘယ်နှယောက်ရှိလဲ အမြဲမှတ်ထား”", "ကျွန်တော် ရယ်လိုက်တယ်။",
      "“ကျွန်တော်တစ်ယောက်တည်းပဲလေ”"] },

  { t: "That Is Why I Am Telling You", l: "အဖေ့အိမ်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "အဖေက မရယ်ဘူး။ **“အဲဒါကြောင့် မှတ်ထားခိုင်းတာ”** — ကျွန်တော် ဘာမှထပ်မမေးတော့ဘူး။",
    p: "Close on the father, pushed in tighter, ⚠️ HIS FACE COMPLETELY UNMOVED BY WHATEVER WAS "
      + "JUST SAID TO HIM — the mouth flat, the brows level, no answering smile anywhere in it. "
      + "⚠️ HE IS HOLDING THE LOOK RATHER THAN RETURNING IT. One hand has come up off the mat and "
      + "is resting on his own chest. Flat grey light, the plank wall soft behind him.",
    u: ["အဖေက မရယ်ဘူး။", "“အဲဒါကြောင့် မှတ်ထားခိုင်းတာ”", "ကျွန်တော် ဘာမှထပ်မမေးတော့ဘဲ ထွက်လာခဲ့တယ်။"] },

  /* ── II · လယ်တဲ ───────────────────────────────────────────────────────── */
  { t: "Six in the Evening", l: "လယ်တဲ", k: "hut", tm: "dusk", w: ["လယ်တဲ"],
    g: "ညနေ ၆ နာရီလောက် လယ်တဲရောက်တယ်။ မိုးက တဖွဲဖွဲ။ ဆီမီးခွက် ထွန်းတယ်။",
    p: "From the bund at last light. ⚠️ THE FIELD HUT STANDS ALONE ON ITS ROUND TIMBER POSTS WITH "
      + "THE WATER COMING UP AROUND THEM, thatch heavy and dark with wet, the notched log leaning "
      + "up to one plank door. ⚠️ A SINGLE SMALL ORANGE FLAME HAS JUST BEEN LIT INSIDE and shows "
      + "as one warm square at the window opening. Fine rain stippling the whole surface of the "
      + "water. Everything else going blue.",
    u: ["ညနေ ခြောက်နာရီလောက် လယ်တဲရောက်တယ်။", "မိုးကလည်း တဖွဲဖွဲရွာနေပြီ။", "ဆီမီးခွက်ထွန်းတယ်။"] },

  { t: "Nine, and the Rain Came Down", l: "တဲထဲ", k: "room", tm: "lamp", lamp: true,
    w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "ထမင်းစားတယ်။ ည ၉ နာရီလောက်ရောက်တော့ မိုးက သည်းလာတယ်။ အဲဒီအချိန်—",
    p: "Inside the hut at chest height. ⚠️ THE CLAY OIL LAMP STANDS ALONE ON THE BARE "
      + "FLOORBOARDS IN THE MIDDLE OF FRAME, its single flame upright, an empty enamel plate and a "
      + "water jar beside it. ⚠️ THE POOL OF LIGHT REACHES ABOUT A FOOT AND THE REST OF THE ROOM "
      + "IS SOLID BLACK — the split-bamboo wall and the barred door only just legible at its edge. "
      + "Rain hammering on thatch, implied by nothing visible.",
    u: ["ထမင်းစားတယ်။", "ည ကိုးနာရီလောက်ရောက်တော့ မိုးက သည်းလာတယ်။", "အဲဒီအချိန်—"] },

  { t: "Somebody Called From Outside", c: [[1, "stinger"]], l: "လယ်တဲ", k: "door", tm: "lamp",
    lamp: true, w: ["တဲထဲ"],
    g: "⚠️ “ရဲထွန်း!” — အပြင်က ခေါ်သံကြားတယ်။ ကြည့်လိုက်တော့ သူငယ်ချင်း **မျိုးကြီး**။",
    p: "Square on the barred plank door from inside the room. ⚠️ THE DOOR FILLS MOST OF THE FRAME "
      + "— rough grey planks with black gaps between them, a simple wooden bar dropped across two "
      + "brackets at chest height. ⚠️ RAIN IS COMING THROUGH THE GAPS AS A FINE SPRAY lit by the "
      + "lamp behind camera. ⚠️ NOTHING IS TOUCHING THE DOOR. Warm orange raking light on the "
      + "near edge of every plank; black beyond.",
    u: ["“ရဲထွန်း!”", "အပြင်က ခေါ်သံကြားတယ်။", "ကြည့်လိုက်တော့ ကျွန်တော့်သူငယ်ချင်း မျိုးကြီး။"] },

  { t: "Soaked Through", l: "လယ်တဲ", k: "gyi", tm: "rain", gyi: true, lamp: true, w: ["မျိုးကြီး"],
    g: "တစ်ကိုယ်လုံး မိုးရေစိုနေတယ်။ “မင်းဘာလုပ်နေတာလဲ?” — “ငါ့နွားတစ်ကောင် ပျောက်သွားလို့”",
    p: "Close on Myo Gyi standing at the foot of the steps in heavy rain, ⚠️ SOAKED TO THE SKIN — "
      + "the grey shirt black with water and stuck to his shoulders, hair flat to his skull, water "
      + "running off his chin and the brim of the bamboo hat pushed back on his head. ⚠️ HE IS "
      + "GRINNING AND SLIGHTLY OUT OF BREATH and his mouth is open on an explanation. Warm lamp "
      + "light spilling down onto him from the doorway above; black behind.",
    u: ["တစ်ကိုယ်လုံး မိုးရေစိုနေတယ်။", "“ဟာ… မင်းဘာလုပ်နေတာလဲ?”",
      "“ငါ့နွားတစ်ကောင် ပျောက်သွားလို့ လိုက်ရှာနေတာကွ။ မိုးက အရမ်းသည်းလာလို့ ဒီမှာပဲ အိပ်မယ်”"] },

  /* ── III · မျိုးကြီး ─────────────────────────────────────────────────── */
  { t: "He Was Strangely Quiet", l: "တဲထဲ", k: "gyi", tm: "lamp", gyi: true, lamp: true,
    w: ["မျိုးကြီး"],
    g: "တဲပေါ်တက်ခိုင်းလိုက်တယ်။ မျိုးကြီးက ထူးထူးဆန်းဆန်း တိတ်နေတယ်။ ပုံမှန်ဆို စကားအရမ်းများတဲ့ကောင်။",
    p: "Close on Myo Gyi sitting cross-legged on the floorboards inside, ⚠️ LOOKING DOWN AT "
      + "NOTHING IN PARTICULAR WITH HIS MOUTH CLOSED, the wet shirt still dark across the "
      + "shoulders. ⚠️ THE FACE IS AT COMPLETE REST — the brows unmoved, the eyes "
      + "unfocused on anything in the room, the mouth closed and still. Low warm lamp light coming up at him from floor level; the top of his head and "
      + "everything behind him black.",
    u: ["ကျွန်တော် သူ့ကို တဲပေါ်တက်ခိုင်းလိုက်တယ်။", "မျိုးကြီးက ထူးထူးဆန်းဆန်း တိတ်နေတယ်။",
      "ပုံမှန်ဆို စကားအရမ်းများတဲ့ကောင်။"] },

  { t: "I Was Tired and Did Not Think About It", l: "တဲထဲ", k: "room", tm: "lamp", lamp: true,
    count: true, w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "အဲဒီညကျတော့ စကားသိပ်မပြောဘူး။ ကျွန်တော်လည်း ပင်ပန်းနေလို့ သိပ်ဂရုမစိုက်မိဘူး။ အခု—",
    p: "Inside the hut at chest height, the lamp low on the boards. ⚠️ TWO SHADOWS ARE THROWN "
      + "ACROSS THE SPLIT-BAMBOO WALL BY THE SINGLE FLAME — two seated shapes, side by side, "
      + "sharp-edged and enormous where the small bodies that cast them are not in frame. ⚠️ THERE "
      + "ARE EXACTLY TWO AND THEY CAN BE COUNTED AT A GLANCE. The lit floorboards below, solid "
      + "black above the shadows.",
    u: ["အဲဒီညကျတော့ စကားသိပ်မပြောဘူး။", "ကျွန်တော်လည်း ပင်ပန်းနေလို့ သိပ်ဂရုမစိုက်မိဘူး။", "အခု—"] },

  { t: "Two in the Hut", c: [[1, "stinger"]], l: "တဲထဲ", k: "floor", tm: "lamp", lamp: true,
    count: true, w: ["တဲထဲ"],
    g: "⚠️ **တဲထဲမှာ နှစ်ယောက်။** ကျွန်တော်။ မျိုးကြီး။",
    p: "A foot above the floorboards, level along them. ⚠️ TWO PAIRS OF BARE FEET LIE SIDE BY "
      + "SIDE ON A THIN SLEEPING MAT, soles towards camera, a cotton blanket pulled up over the "
      + "ankles of one pair. ⚠️ THERE ARE EXACTLY TWO PAIRS AND NOTHING ELSE ON THE MAT. The lamp "
      + "burns at the edge of frame and the light dies before it reaches the far wall. Mud dried "
      + "between the toes of the nearer pair.",
    u: ["တဲထဲမှာ နှစ်ယောက်။", "ကျွန်တော်။", "မျိုးကြီး။"] },

  /* ── IV · ဖတ်… ဖတ်… ──────────────────────────────────────────────────── */
  { t: "Past Eleven", l: "တဲထဲ", k: "room", tm: "lamp", lamp: true, w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "ည ၁၁ နာရီကျော်လောက်။ မျိုးကြီးက ဘေးမှာ အိပ်ပျော်နေပြီ။ ကျွန်တော် ဆီမီးခွက်ဘေးမှာ ထိုင်နေတုန်း—",
    p: "Inside the hut. ⚠️ ONE SHAPE LIES ASLEEP UNDER A BLANKET ON THE MAT AND ONE SITS UPRIGHT "
      + "BESIDE THE LAMP, knees drawn up, a hand resting on one ankle. ⚠️ THE SEATED ONE IS LIT "
      + "FROM BELOW BY THE FLAME AND THE SLEEPING ONE IS ONLY A RIDGE IN THE DARK. The rain is "
      + "heavy enough that the thatch is sagging in one place. Solid black in every corner.",
    u: ["ည ဆယ့်တစ်နာရီကျော်လောက်။", "မျိုးကြီးက ကျွန်တော့်ဘေးမှာ အိပ်ပျော်နေပြီ။",
      "ကျွန်တော် ဆီမီးခွက်ဘေးမှာ ထိုင်နေတုန်း—"] },

  { t: "Footsteps in the Mud", c: [[1, "bigstinger"]], l: "တဲအောက်", k: "under", tm: "rain",
    lamp: true, w: ["တဲအောက်"],
    g: "⚠️ **ဖတ်… ဖတ်… ဖတ်…** ရွှံ့ထဲ လမ်းလျှောက်လာတဲ့ ခြေသံ။ တဲအောက်ကို ရောက်လာတယ်။",
    p: "Two feet from the ground among the timber posts under the hut, looking out between them. "
      + "⚠️ THE UNDERSIDE OF THE FLOORBOARDS RUNS ACROSS THE TOP OF FRAME WITH THIN LINES OF WARM "
      + "LAMP LIGHT COMING DOWN THROUGH THE GAPS and striping the wet earth below. ⚠️ THE GROUND "
      + "IS SOFT, TRODDEN AND COMPLETELY UNMARKED, and the space between the posts is empty all "
      + "the way out to the rain. Black beyond the last post.",
    u: ["ဖတ်… ဖတ်… ဖတ်…", "ရွှံ့ထဲ လမ်းလျှောက်လာတဲ့ ခြေသံကြားတယ်။", "တဲအောက်ကို ရောက်လာတယ်။"] },

  { t: "A Voice Came Up Through the Floor", l: "တဲထဲ", k: "floor", tm: "lamp", lamp: true,
    w: ["တဲထဲ"],
    g: "ကျွန်တော် ငုံ့ကြည့်ဖို့လုပ်တုန်း — “ရဲထွန်း…” — အသံတစ်ခု ထွက်လာတယ်။",
    p: "A foot above the floorboards, close on the gaps between two planks. ⚠️ THE BLACK SLOT "
      + "BETWEEN THEM RUNS THE WIDTH OF THE FRAME, the grain of the wood raking up to it in warm "
      + "lamp light, ⚠️ AND THE DARK IN THE GAP IS ABSOLUTE — nothing in it catches any light at "
      + "all. One bare hand is flat on the boards at the edge of frame with the fingers spread. "
      + "⚠️ THE HAND HAS STOPPED.",
    u: ["ကျွန်တော် ငုံ့ကြည့်ဖို့လုပ်တုန်း—", "“ရဲထွန်း…”", "အသံတစ်ခု ထွက်လာတယ်။"] },

  { t: "Myo Gyi's Voice", c: [[1, "stinger"]], l: "တဲထဲ", k: "htun", tm: "lamp", lamp: true,
    w: ["ရဲထွန်း"],
    g: "⚠️ ကျွန်တော် တောင့်သွားတယ်။ **မျိုးကြီးအသံ။** “ရဲထွန်း… ငါပါကွ…”",
    p: "Close on Ye Htun sitting by the lamp, ⚠️ HIS FACE GONE COMPLETELY RIGID AND HIS EYES WIDE "
      + "AND FIXED ON THE FLOOR BESIDE HIM, not blinking. ⚠️ HIS MOUTH IS SLIGHTLY OPEN AND HIS "
      + "BREATH IS HELD — the throat tight, the chest locked. The flame lights him hard from below "
      + "and throws the shadow of his brow bones straight up his forehead. Black above and behind.",
    u: ["ကျွန်တော် တောင့်သွားတယ်။", "မျိုးကြီးအသံ။", "“ရဲထွန်း… ငါပါကွ…”"] },

  { t: "He Was Still Asleep Beside Me", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "gyi", tm: "lamp",
    gyi: true, lamp: true, w: ["မျိုးကြီး"],
    g: "⚠️ ဘေးကို ဖြည်းဖြည်း လှည့်ကြည့်လိုက်တယ်။ မျိုးကြီးက — **ကျွန်တော့်ဘေးမှာ အိပ်နေတုန်း။**",
    p: "Close on Myo Gyi lying on his side on the mat, ⚠️ FAST ASLEEP — eyes closed, mouth "
      + "slightly open, one arm folded under his cheek, the blanket to his shoulder. ⚠️ HIS CHEST "
      + "IS RISING AND HIS FACE IS COMPLETELY ORDINARY AND COMPLETELY AT PEACE. The wet grey shirt "
      + "still dark at the collar. Low warm lamp light across his face from floor level; the wall "
      + "behind him black.",
    u: ["ကျွန်တော် ဘေးကို ဖြည်းဖြည်း လှည့်ကြည့်လိုက်တယ်။", "မျိုးကြီးက—", "ကျွန်တော့်ဘေးမှာ အိပ်နေတုန်း။"] },

  /* ── V · အထဲကဟာ ငါမဟုတ်ဘူး ──────────────────────────────────────────── */
  { t: "The One Beside Me Opened His Eyes", l: "တဲထဲ", k: "gyi",
    tm: "lamp", gyi: true, lamp: true, w: ["မျိုးကြီး"],
    g: "အပြင်က ထပ်ပြောတယ် — “တံခါးဖွင့်ဦး…” — ဘေးမှာအိပ်နေတဲ့ မျိုးကြီး ရုတ်တရက် မျက်လုံးပွင့်လာတယ်။",
    p: "Close on Myo Gyi on the mat, ⚠️ HIS EYES NOW WIDE OPEN AND LOOKING STRAIGHT PAST CAMERA "
      + "AT THE DOOR, the rest of his face unchanged from sleep — mouth still slack, head still on "
      + "his arm, the blanket where it was. ⚠️ NOTHING HAS MOVED EXCEPT THE EYELIDS. Low warm lamp "
      + "light, the whites of his eyes catching it. ⚠️ HE IS NOT LOOKING AT CAMERA.",
    u: ["အပြင်က ထပ်ပြောတယ်။", "“တံခါးဖွင့်ဦး…”", "ဘေးမှာအိပ်နေတဲ့ မျိုးကြီး ရုတ်တရက် မျက်လုံးပွင့်လာတယ်။"] },

  { t: "Do Not Open It", l: "တဲထဲ", k: "gyi", tm: "lamp", gyi: true, lamp: true, w: ["မျိုးကြီး"],
    g: "⚠️ **“မဖွင့်နဲ့”** — သူက တိုးတိုးပြောတယ်။",
    p: "Close on Myo Gyi, pushed in tight, ⚠️ HIS LIPS BARELY PARTED ON TWO QUIET SYLLABLES and "
      + "his eyes still fixed past camera. ⚠️ HE HAS NOT RAISED HIS HEAD OR TURNED IT. One hand "
      + "has come out from under the blanket and is flat on the mat in front of his chest. Low "
      + "lamp light along the line of his jaw; everything above his brow in shadow.",
    u: ["“မဖွင့်နဲ့”", "သူက တိုးတိုးပြောတယ်။"] },

  { t: "The Voice Outside Started Shouting", l: "တဲထဲ", k: "door", tm: "lamp", lamp: true,
    w: ["တဲထဲ"],
    g: "အပြင်က အသံက ချက်ချင်း အော်လာတယ် — “ရဲထွန်း!” “တံခါးဖွင့်!”",
    p: "Square on the barred plank door from inside. ⚠️ THE WOODEN BAR IS STRAINED HARD AGAINST "
      + "ITS TWO BRACKETS, the timber bowed very slightly and the pegs standing a little proud of "
      + "the wood. ⚠️ A FINE HAZE OF DUST AND THATCH DEBRIS HANGS IN THE AIR IN FRONT OF THE "
      + "PLANKS. Rainwater is coming through the gaps and running down the inside face. ⚠️ THE "
      + "DOOR IS WHOLE AND SHUT. Warm raking lamp light.",
    u: ["အပြင်က အသံက ချက်ချင်း အော်လာတယ်။", "“ရဲထွန်း!”", "“တံခါးဖွင့်!”"] },

  { t: "Doon", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "doorlow", tm: "lamp", lamp: true,
    w: ["တဲထဲ"],
    g: "⚠️ **ဒုန်း! ဒုန်း! ဒုန်း!** — တဲတံခါးကို အားနဲ့ထုတယ်။",
    p: "A few inches off the floorboards, looking along them at the bottom edge of the door. ⚠️ A "
      + "THIN BAND OF NIGHT SHOWS IN THE GAP UNDER IT ACROSS THE WHOLE WIDTH, ⚠️ AND THE BAND IS "
      + "BROKEN IN TWO PLACES, CLOSE TOGETHER AND SIDE BY SIDE, BY TWO SOLID BLOCKS OF BLACK "
      + "STANDING IN IT. Rainwater is spreading in under the door towards camera in a bright thin "
      + "sheet. Warm lamp light rakes the wet boards from behind camera.",
    u: ["ဒုန်း! ဒုန်း! ဒုန်း!", "တဲတံခါးကို အားနဲ့ထုတယ်။"] },

  { t: "The Thing Inside Is Not Me", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "door", tm: "lamp",
    lamp: true, w: ["တဲထဲ"],
    g: "⚠️ “ငါပါကွ!” “မျိုးကြီး!” — **“အထဲကဟာ ငါမဟုတ်ဘူး!”**",
    p: "Square on the shut plank door from inside, pushed in close on the middle of it. ⚠️ THE "
      + "GAPS BETWEEN THREE PLANKS RUN VERTICALLY THROUGH THE FRAME AND EVERY ONE OF THEM IS "
      + "SOLID BLACK — nothing beyond them catches the lamp at all. Rain is driving through them "
      + "as a fine spray into the warm light. ⚠️ THE WOOD IS SHUDDERING AND THE DUST ON THE "
      + "BRACKETS IS LIFTING. ⚠️ NOTHING IS VISIBLE THROUGH ANY GAP.",
    u: ["“ငါပါကွ!”", "“မျိုးကြီး!”", "“အထဲကဟာ ငါမဟုတ်ဘူး!”"] },

  { t: "He Would Not Look at Me", l: "တဲထဲ", k: "htun", tm: "lamp", lamp: true, w: ["ရဲထွန်း"],
    g: "ကျွန်တော့်တစ်ကိုယ်လုံး အေးခဲသွားတယ်။ ဘေးကမျိုးကြီးကို ကြည့်လိုက်တယ်။ သူက ကျွန်တော့်ကို မကြည့်ဘူး။",
    p: "Close on Ye Htun, ⚠️ HIS HEAD TURNED TOWARDS THE MAT BESIDE HIM AND HIS EYES WIDE, the "
      + "skin at his temple wet. ⚠️ HIS MOUTH HAS COME OPEN AND STAYED OPEN. One hand is braced "
      + "flat on the floorboards behind him as though he has pushed himself back without standing "
      + "up. Low warm lamp light from floor level; black above him and on every side.",
    u: ["ကျွန်တော့်တစ်ကိုယ်လုံး အေးခဲသွားတယ်။", "ဘေးကမျိုးကြီးကို ကြည့်လိုက်တယ်။",
      "သူက ကျွန်တော့်ကို မကြည့်ဘူး။"] },

  { t: "Do Not Believe What He Says", c: [[1, "stinger"]], l: "တဲထဲ", k: "gyi", tm: "lamp",
    gyi: true, lamp: true, w: ["မျိုးကြီး"],
    g: "⚠️ တံခါးကိုပဲ စိုက်ကြည့်နေတယ်။ “ရဲထွန်း…” **“သူပြောတာ မယုံနဲ့”**",
    p: "Close on Myo Gyi, ⚠️ SITTING UP NOW WITH THE BLANKET FALLEN TO HIS WAIST AND HIS EYES "
      + "FIXED PAST CAMERA ON THE DOOR, unblinking. ⚠️ HIS MOUTH IS MOVING ON SOMETHING QUIET AND "
      + "HIS FACE IS COMPLETELY CALM — no fear in it anywhere, which is the only thing about it "
      + "that is wrong. Low warm lamp light up his chest and throat; the wall behind him black.",
    u: ["တံခါးကိုပဲ စိုက်ကြည့်နေတယ်။", "“ရဲထွန်း…”", "သူက တိုးတိုးပြောတယ်။", "“သူပြောတာ မယုံနဲ့”"] },

  /* ── VI · မဖွင့်တော့ဘူး ─────────────────────────────────────────────── */
  { t: "Then It Began to Cry", l: "တဲထဲ", k: "doorlow", tm: "lamp", lamp: true, w: ["တဲထဲ"],
    g: "အပြင်ကတော့ ငိုသံပါလာတယ် — “ရဲထွန်း…” “တံခါးဖွင့်ပါကွာ…”",
    p: "A few inches off the floorboards at the bottom edge of the door. ⚠️ THE TWO BLOCKS OF "
      + "BLACK IN THE BAND OF LIGHT HAVE SETTLED LOWER AND CLOSER TOGETHER, as though whatever "
      + "stands there has gone down onto its knees. Rainwater still spreading in across the boards "
      + "towards camera, the lamp catching it. ⚠️ NOTHING IS MOVING IN THE GAP.",
    u: ["အပြင်ကတော့ ငိုသံပါလာတယ်။", "“ရဲထွန်း…”", "“တံခါးဖွင့်ပါကွာ…”"] },

  { t: "I Am So Cold", l: "တဲထဲ", k: "room", tm: "lamp", lamp: true, w: ["တဲထဲ", "ရဲထွန်း"],
    g: "“ငါ အေးလွန်းလို့…” “ငါ့ကို ကယ်ပါ…” — ကျွန်တော် တံခါးဆီ လျှောက်သွားမိတယ်။",
    p: "Inside the hut at chest height. ⚠️ YE HTUN IS ON HIS FEET AND HALFWAY ACROSS THE FLOOR "
      + "TOWARDS THE DOOR, caught mid-step with one bare foot lifted, his body leaning after it. "
      + "⚠️ HE IS BETWEEN THE LAMP AND THE DOOR, so the flame throws his shadow enormous up the "
      + "planks in front of him. The seated shape on the mat is behind him at the frame edge. "
      + "Everything above head height is black.",
    u: ["“ငါ အေးလွန်းလို့…”", "“ငါ့ကို ကယ်ပါ…”", "ကျွန်တော် တံခါးဆီ လျှောက်သွားမိတယ်။"] },

  { t: "My Hand Nearly Touched It", c: [[1, "stinger"]], l: "တဲထဲ", k: "insert", tm: "lamp",
    lamp: true, w: ["တဲထဲ"],
    g: "⚠️ လက် တံခါးကို ထိခါနီးမှာ အဖေပြောခဲ့တာ သတိရလာတယ် — **“တဲထဲမှာ လူဘယ်နှယောက်ရှိလဲ အမြဲမှတ်ထား”**",
    p: "Tight insert on one bare hand held open in the air a few inches from the wooden bar, ⚠️ "
      + "THE FINGERS SPREAD AND STOPPED, not touching it. The grain of the bar and the rough "
      + "plank behind are sharp; the hand is sharp; the gap between them is the subject. ⚠️ THE "
      + "HAND IS NOT TREMBLING, IT HAS SIMPLY HALTED. Warm lamp light rakes across both from one "
      + "side. Black beyond.",
    u: ["ဒါပေမဲ့—", "ကျွန်တော့်လက် တံခါးကို ထိခါနီးမှာ အဖေပြောခဲ့တာ သတိရလာတယ်။",
      "“တဲထဲမှာ လူဘယ်နှယောက်ရှိလဲ အမြဲမှတ်ထား”"] },

  { t: "Two", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "room", tm: "lamp", lamp: true, count: true,
    w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "⚠️ ကျွန်တော် ပြန်ရပ်လိုက်တယ်။ တဲထဲမှာ — ကျွန်တော်။ မျိုးကြီး။ **နှစ်ယောက်။**",
    p: "Inside the hut at chest height, holding the whole room. ⚠️ TWO SHADOWS ARE THROWN ACROSS "
      + "THE SPLIT-BAMBOO WALL BY THE SINGLE FLAME — one standing, one seated — ⚠️ AND THERE ARE "
      + "EXACTLY TWO, SHARP-EDGED AND EASY TO COUNT AT A GLANCE. The lamp low on the boards, the "
      + "barred door at the frame edge, the mat. ⚠️ NOTHING ELSE IN THE ROOM CASTS ANYTHING.",
    u: ["ကျွန်တော် ပြန်ရပ်လိုက်တယ်။", "တဲထဲမှာ—", "ကျွန်တော်။", "မျိုးကြီး။", "နှစ်ယောက်။"] },

  { t: "I Am Not Opening It", l: "တဲထဲ", k: "htun", tm: "lamp", lamp: true, w: ["ရဲထွန်း"],
    g: "“မဖွင့်တော့ဘူး” လို့ ပြောလိုက်တယ်။ အပြင်က တိတ်သွားတယ်။",
    p: "Close on Ye Htun standing in front of the door, ⚠️ HIS MOUTH CLOSING ON THE END OF A "
      + "SHORT SENTENCE AND HIS EYES STEADY ON THE PLANKS past camera. ⚠️ THE FEAR HAS NOT LEFT "
      + "HIS FACE BUT SOMETHING HAS SETTLED UNDER IT — the jaw set, the shoulders dropped. "
      + "Warm lamp light from below and behind him, rimming one side of his head and leaving the "
      + "other black.",
    u: ["“မဖွင့်တော့ဘူး”", "ကျွန်တော်ပြောလိုက်တယ်။", "အပြင်က တိတ်သွားတယ်။"] },

  { t: "You Are Wrong", c: [[1, "stinger"]], l: "တဲအောက်", k: "under", tm: "rain", lamp: true,
    w: ["တဲအောက်"],
    g: "⚠️ တဲအောက်ကနေ တိုးတိုးလေး — “ရဲထွန်း…” **“မင်းမှားပြီ…”** ပြီးတော့ ဘာအသံမှ မကြားရတော့ဘူး။",
    p: "Two feet from the ground among the posts under the hut. ⚠️ THE WET EARTH BELOW THE "
      + "FLOORBOARDS IS NOW TRODDEN ALL OVER WITH BARE FOOTPRINTS, overlapping and filling with "
      + "water, where it was smooth before. ⚠️ THE PRINTS GO NOWHERE — they are all beneath the "
      + "hut and none of them leads out between the posts. Thin lines of lamp light come down "
      + "through the gaps and stripe them. Rain falling beyond the last post.",
    u: ["ခဏကြာတော့—", "တဲအောက်ကနေ တိုးတိုးလေး ကြားရတယ်။", "“ရဲထွန်း…”", "“မင်းမှားပြီ…”",
      "ပြီးတော့ ဘာအသံမှ မကြားရတော့ဘူး။"] },

  /* ── VII · ရေမြောင်းထဲမှာ ────────────────────────────────────────────── */
  { t: "He Left First", l: "လယ်တဲ", k: "hut", tm: "dawn", w: ["လယ်တဲ", "မျိုးကြီး"],
    g: "မနက်လင်းတော့ ရွာပြန်ဖို့ပြင်ကြတယ်။ မျိုးကြီးက အရင်ထွက်သွားတယ်။",
    p: "From the bund in thin grey first light, mist lying flat on the water. ⚠️ MYO GYI IS ALREADY "
      + "WELL OUT ALONG THE EARTH BUND WITH HIS BACK TO CAMERA, small in the middle distance, "
      + "walking away towards the village with the bamboo hat on his head. ⚠️ HIS FACE IS NOT IN "
      + "THE PICTURE. The hut stands behind him on its posts with the door open and nobody on the "
      + "steps. Everything soaked, still and colourless.",
    u: ["မနက်လင်းတော့ ကျွန်တော်နဲ့ မျိုးကြီး ရွာပြန်ဖို့ပြင်ကြတယ်။", "မျိုးကြီးက အရင်ထွက်သွားတယ်။",
      "ကျွန်တော် ပစ္စည်းသိမ်းနေတုန်း—"] },

  { t: "Shouting Across the Fields", c: [[1, "stinger"]], l: "လယ်ကွင်း", k: "field", tm: "dawn",
    w: ["လယ်ကွင်း", "ရွာသားတွေ"],
    g: "လယ်ကွင်းတစ်ဖက်က လူတွေအော်သံ — “ဒီမှာဟေ့!” “တွေ့ပြီ!”",
    p: "Out on the paddy in thin grey dawn light. ⚠️ SIX OR SEVEN VILLAGERS ARE GATHERED IN A "
      + "TIGHT KNOT ON A BUND A LONG WAY OFF, bent in towards something below the line of the "
      + "path, one of them straightened up with an arm raised. ⚠️ THEY ARE SMALL AND THEIR FACES "
      + "ARE NOT READ. Mist on the water between camera and them, the rice standing dead still. "
      + "No colour anywhere.",
    u: ["လယ်ကွင်းတစ်ဖက်က လူတွေအော်သံကြားတယ်။", "“ဒီမှာဟေ့!”", "“တွေ့ပြီ!”", "ကျွန်တော် ပြေးသွားတယ်။"] },

  { t: "They Were Standing Round the Ditch", l: "ရေမြောင်း", k: "ditch", tm: "dawn",
    w: ["ရေမြောင်း", "ရွာသားတွေ"],
    g: "ရွာသားတွေ လယ်ရေမြောင်းတစ်ခုကို ဝိုင်းကြည့်နေကြတယ်။",
    p: "On the slumped bank of the irrigation ditch in flat grey morning light. ⚠️ SEVEN "
      + "VILLAGERS STAND ROUND THE LIP OF IT WITH THEIR BACKS TO CAMERA, pressed close together, "
      + "every one of them bent forward and looking down into the channel. ⚠️ WHAT THEY ARE "
      + "LOOKING AT IS HIDDEN BY THE MEN THEMSELVES AND IS NOT IN FRAME. Mud on their feet to the "
      + "ankle. Brown water, leaning reeds, no shadow.",
    u: ["ရွာသားတွေ လယ်ရေမြောင်းတစ်ခုကို ဝိုင်းကြည့်နေကြတယ်။",
      "ကျွန်တော် လူတွေကြားထဲ တိုးဝင်ကြည့်လိုက်တော့—", "ဒူးတွေ ပျော့ကျသွားတယ်။"] },

  { t: "Myo Gyi", c: [[1, "bigstinger"]], l: "ရေမြောင်း", k: "ditch", tm: "dawn", still: true,
    w: ["ရေမြောင်း", "မျိုးကြီး"],
    g: "⚠️ ရေမြောင်းထဲမှာ… **မျိုးကြီး။** မျက်နှာမှာ ရွှံ့တွေကပ်လို့။ တစ်ကိုယ်လုံး အေးစက်နေပြီ။",
    p: "Looking down into the ditch from the bank. ⚠️ MYO GYI LIES ON HIS SIDE IN THE SHALLOW "
      + "BROWN WATER AT THE BOTTOM, one arm folded under him and the other out along the mud, the "
      + "grey shirt and green checked longyi soaked black. ⚠️ MUD IS SMEARED ACROSS ONE SIDE OF "
      + "HIS FACE AND INTO HIS HAIR, his eyes are closed and his expression is calm. ⚠️ HE IS "
      + "WHOLE AND UNMARKED AND COMPLETELY STILL. Flat grey light, the water dead flat around him.",
    u: ["ရေမြောင်းထဲမှာ…", "မျိုးကြီး။", "မျက်နှာမှာ ရွှံ့တွေကပ်လို့။", "တစ်ကိုယ်လုံး အေးစက်နေပြီ။",
      "သေပြီ။"] },

  { t: "When Did He Die", l: "ရေမြောင်း", k: "villager", tm: "dawn", w: ["ရွာသားတွေ"],
    g: "“ဘယ်… ဘယ်တုန်းက သေတာလဲ?” — ရွာလူကြီးက “မနေ့ညကတည်းက ဖြစ်မယ်”",
    p: "Close on an older village man standing at the edge of the ditch, ⚠️ HIS EYES DOWN AT "
      + "SOMETHING BELOW FRAME AND HIS MOUTH MOVING ON A SHORT FLAT ANSWER. ⚠️ THERE IS NO DRAMA "
      + "IN THE FACE — this is a man stating a time, the way somebody does who has seen it before. "
      + "White stubble, a plaited bamboo hat pushed back, thanaka worn thin. Flat grey light, the "
      + "reeds soft behind his shoulder.",
    u: ["ကျွန်တော် စကားတောင် မထွက်တော့ဘူး။", "“ဘယ်… ဘယ်တုန်းက သေတာလဲ?”", "ရွာလူကြီးက ပြောတယ်။",
      "“မနေ့ညကတည်းက ဖြစ်မယ်”"] },

  { t: "That Cannot Be", c: [[1, "stinger"]], l: "ရေမြောင်း", k: "htun", tm: "dawn",
    w: ["ရဲထွန်း"],
    g: "“မဖြစ်နိုင်ဘူး…” “မနေ့ညက သူ ကျွန်တော်နဲ့ တစ်ညလုံး—” — စကားဆုံးအောင် မပြောနိုင်တော့ဘူး။",
    p: "Close on Ye Htun on the bank, ⚠️ HIS MOUTH OPEN ON A SENTENCE THAT HAS STOPPED PART WAY "
      + "THROUGH, the shape of the next word still on his lips and no sound behind it. ⚠️ HIS EYES "
      + "ARE NOT ON THE MAN HE WAS ANSWERING — they have gone wide and off to one side at nothing. "
      + "Mud to his knees, the towel gone from his shoulder. Flat grey light, no shadow on him "
      + "anywhere.",
    u: ["“မဖြစ်နိုင်ဘူး…”", "ကျွန်တော် ပြန်ပြောမိတယ်။", "“မနေ့ညက သူ ကျွန်တော်နဲ့ တစ်ညလုံး—”",
      "စကားဆုံးအောင် မပြောနိုင်တော့ဘူး။"] },

  /* ── VIII · နှစ်ယောက်လို့ ဘယ်သူပြောလဲ ───────────────────────────────── */
  { t: "The One Who Walked Out Ahead of Me", l: "လယ်ကွင်း", k: "bund",
    tm: "dawn", w: ["လယ်ကွင်း"],
    g: "မနက်အစောပိုင်း ကျွန်တော့်ရှေ့ကနေ ထွက်သွားတဲ့ မျိုးကြီးကို သတိရလာတယ်။ ချက်ချင်း တဲဘက် ပြန်ပြေးတယ်။",
    p: "Along the walking bund in grey morning light, looking back the way it came. ⚠️ THE NARROW "
      + "EARTH PATH RUNS AWAY FROM CAMERA BETWEEN THE FLOODED PANELS AND IT IS COMPLETELY EMPTY. "
      + "⚠️ THERE IS NOT ONE FOOTPRINT IN THE SOFT MUD OF IT ANYWHERE ALONG ITS LENGTH, though a "
      + "man walked it an hour ago. The hut stands small and far off at the end. Mist burning off "
      + "the water, no sun.",
    u: ["မနက်အစောပိုင်း ကျွန်တော့်ရှေ့ကနေ ထွက်သွားတဲ့ မျိုးကြီးကို သတိရလာတယ်။",
      "ချက်ချင်း လယ်တဲဘက် ပြန်ပြေးတယ်။", "“မျိုးကြီး!”", "“မျိုးကြီး!”"] },

  { t: "Nobody There", l: "တဲထဲ", k: "room", tm: "dawn", w: ["တဲထဲ"],
    g: "ဘယ်သူမှမရှိတော့ဘူး။ ဒါပေမဲ့ တဲထဲမှာ — မျိုးကြီးအိပ်ခဲ့တဲ့နေရာက စိုနေတယ်။",
    p: "Inside the hut at chest height in thin grey dawn light coming through the open door. ⚠️ "
      + "THE ROOM IS EMPTY — the mat rolled back, the blanket thrown aside, the clay lamp burnt "
      + "out and cold on the boards. ⚠️ ONE PATCH OF THE FLOORBOARDS IS DARK WITH WET where "
      + "somebody lay, roughly the length of a man, the grain of the wood swollen along it. "
      + "Everything else is dry. No shadow, no colour.",
    u: ["ဘယ်သူမှမရှိတော့ဘူး။", "ဒါပေမဲ့ တဲထဲမှာ—", "မျိုးကြီးအိပ်ခဲ့တဲ့နေရာက စိုနေတယ်။",
      "ရွှံ့တွေပေနေတယ်။"] },

  { t: "Who Said Two", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "insert", tm: "dawn", w: ["ရွှံ့စာ"],
    g: "⚠️ အဲဒီရွှံ့ပေါ်မှာ — လက်နဲ့ရေးထားတဲ့ စာတစ်ကြောင်း — **“နှစ်ယောက်လို့ ဘယ်သူပြောလဲ”**",
    p: "Tight insert straight down on the wet mud smeared across the floorboards. ⚠️ A SINGLE "
      + "LINE OF MARKS HAS BEEN DRAWN THROUGH IT WITH A FINGERTIP, left to right, the furrows "
      + "clean and the mud ridged up along both sides of every stroke. ⚠️ THE MARKS READ "
      + "UNMISTAKABLY AS HANDWRITING AND RESOLVE INTO NO LETTERS AT ALL. The mud is still wet and "
      + "catching the grey light. The plank grain shows at the edges.",
    u: ["အဲဒီရွှံ့ပေါ်မှာ—", "လက်နဲ့ရေးထားတဲ့ စာတစ်ကြောင်းရှိတယ်။", "“နှစ်ယောက်လို့ ဘယ်သူပြောလဲ”"] },

  /* ── IX · သုံးယောက် လယ်စောင့်ဖူးတယ် ─────────────────────────────────── */
  { t: "I Told My Father Everything", l: "အဖေ့အိမ်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "အိမ်ကို တန်းပြန်တယ်။ အဖေ့ရှေ့ရောက်တာနဲ့ အကုန်ပြောပြလိုက်တယ်။ အဖေက တိတ်သွားတယ်။",
    p: "Close on the father sitting up on the mat in his house, ⚠️ LISTENING WITH HIS EYES DOWN "
      + "AND HIS MOUTH SHUT, both hands flat on his knees and completely still. ⚠️ THE FEVER "
      + "SWEAT IS STILL ON HIM BUT THE ILLNESS HAS GONE OUT OF HIS ATTENTION. Deep forehead lines, "
      + "grey-black hair cropped close. Flat grey window light from one side, the plank wall "
      + "behind him.",
    u: ["ကျွန်တော် အိမ်ကို တန်းပြန်တယ်။", "အဖေ့ရှေ့ရောက်တာနဲ့ အကုန်ပြောပြလိုက်တယ်။",
      "အဖေက တိတ်သွားတယ်။"] },

  { t: "A Fear I Had Never Seen on Him", l: "အဖေ့အိမ်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "သူ့မျက်နှာမှာ ကျွန်တော် တစ်ခါမှမမြင်ဖူးတဲ့ အကြောက်တရားရှိနေတယ်။ “အဖေ… အဲဒီတဲမှာ ဘာရှိတာလဲ?”",
    p: "Close on the father, pushed in tight. ⚠️ HIS EYES HAVE COME UP AND ARE FIXED ON NOTHING "
      + "PAST CAMERA, very wide, and the colour has gone out of his face under the weathering. ⚠️ "
      + "HIS MOUTH IS SLIGHTLY OPEN AND HIS JAW HAS LOOSENED. One hand has closed on the edge of "
      + "the mat. ⚠️ THE SKIN IS SMOOTH AND WHOLE AND UNMARKED — only the pallor and the stare "
      + "have changed. Flat grey light.",
    u: ["သူ့မျက်နှာမှာ ကျွန်တော် တစ်ခါမှမမြင်ဖူးတဲ့ အကြောက်တရားရှိနေတယ်။", "“အဖေ…”",
      "“အဲဒီတဲမှာ ဘာရှိတာလဲ?”"] },

  { t: "Three of Us Watched That Hut", c: [[1, "stinger"]], l: "အဖေ့အိမ်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ “လွန်ခဲ့တဲ့ နှစ်နှစ်ဆယ်ကျော်က အဲဒီတဲမှာ **အဖေတို့ သုံးယောက်** လယ်စောင့်ဖူးတယ်”",
    p: "Close on the father, ⚠️ HIS EYES DOWN ON HIS OWN HANDS AND HIS MOUTH MOVING STEADILY ON A "
      + "LONG SENTENCE. ⚠️ HE IS NOT LOOKING UP AND HE IS NOT GOING TO. The deep lines round his "
      + "mouth, the grey in the stubble, the thickened knuckles all sharp. Flat grey window light "
      + "across the top of his head; the room behind him falling away soft.",
    u: ["အဖေက အကြာကြီးမဖြေဘူး။", "နောက်ဆုံးမှ—",
      "“လွန်ခဲ့တဲ့ နှစ်နှစ်ဆယ်ကျော်က အဲဒီတဲမှာ အဖေတို့ သုံးယောက် လယ်စောင့်ဖူးတယ်”"] },

  { t: "Three Men and a Lamp", l: "တဲထဲ", k: "room", tm: "lamp", past: true, lamp: true,
    count: true, w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "အဖေ။ ဦးစံမောင်။ နောက်တစ်ယောက်က — **သန်းလွင်။**",
    p: "Inside the hut twenty years earlier, the thatch newer and the posts straighter. ⚠️ THREE "
      + "MEN SIT CROSS-LEGGED ROUND THE CLAY LAMP ON THE FLOORBOARDS, seen from behind and above "
      + "so that ⚠️ ONLY THEIR BACKS, SHOULDERS AND HANDS ARE IN FRAME AND NOT ONE FACE IS "
      + "IDENTIFIABLE. A clay bottle and three small cups between them. ⚠️ THERE ARE EXACTLY "
      + "THREE. Warm lamp light up their fronts, black above them. Coarse grain, warmer colour.",
    u: ["အဖေ။", "ဦးစံမောင်။", "နောက်တစ်ယောက်က—", "သန်းလွင်။"] },

  /* ── X · အရိပ်သုံးခု ─────────────────────────────────────────────────── */
  { t: "They Quarrelled", l: "တဲထဲ", k: "insert", tm: "lamp", past: true,
    lamp: true, w: ["တဲထဲ"],
    g: "တစ်ညမှာ အရက်သောက်ရင်း ရန်ဖြစ်ကြတယ်။ သန်းလွင်က ဦးစံမောင်ကို ထိုးတယ်။ ဦးစံမောင်က ပြန်တွန်းတယ်။",
    p: "Tight insert low across the floorboards twenty years earlier. ⚠️ A CLAY BOTTLE HAS GONE "
      + "OVER AND IS ROLLING, its contents running out across the planks towards camera in a dark "
      + "spreading tongue, one small cup on its side beyond it. ⚠️ TWO BARE FEET ARE BRACED HARD "
      + "AGAINST THE BOARDS AT THE TOP OF FRAME with the toes spread and gripping. Warm lamp light "
      + "raking low; everything above knee height black.",
    u: ["တစ်ညမှာ သူတို့ အရက်သောက်ရင်း ရန်ဖြစ်ကြတယ်။", "သန်းလွင်က ဦးစံမောင်ကို ထိုးတယ်။",
      "ဦးစံမောင်က ပြန်တွန်းတယ်။"] },

  { t: "The Post", c: [[1, "stinger"]], l: "တဲထဲ", k: "insert", tm: "lamp", past: true,
    lamp: true, w: ["တဲထဲ"],
    g: "⚠️ သန်းလွင် နောက်ကိုလဲပြီး သစ်သားတိုင်နဲ့ ခေါင်းရိုက်မိတယ်။ အဲဒီနေရာမှာပဲ သေသွားတယ်။",
    p: "Tight insert on the foot of a squared timber post inside the hut, twenty years earlier. "
      + "⚠️ THE POST FILLS THE FRAME VERTICALLY — rough adzed wood, the grain raised, a wooden peg "
      + "driven through it at knee height. ⚠️ THE FLOORBOARDS AT ITS BASE ARE BARE AND THE FRAME "
      + "HOLDS NOTHING BUT THE POST AND THE BOARDS. Warm lamp light rakes it hard from one side "
      + "and throws its edge as a black line. ⚠️ NOTHING ELSE IS IN SHOT.",
    u: ["သန်းလွင် နောက်ကိုလဲပြီး သစ်သားတိုင်နဲ့ ခေါင်းရိုက်မိတယ်။", "အဲဒီနေရာမှာပဲ သေသွားတယ်။"] },

  { t: "They Buried Him Under the Hut", l: "တဲအောက်", k: "under",
    tm: "dark", past: true, lamp: true, w: ["တဲအောက်"],
    g: "⚠️ ရဲတိုင်ရင် ထောင်ကျမှာကြောက်လို့ — သန်းလွင်အလောင်းကို **လယ်တဲအောက်မှာ မြှုပ်လိုက်ကြတယ်။**",
    p: "Under the hut twenty years earlier, almost no light. ⚠️ A SHALLOW OBLONG OF TURNED EARTH "
      + "LIES BETWEEN THE TIMBER POSTS, the soil darker and looser than the trodden ground round "
      + "it, patted flat along the top. ⚠️ A SPADE IS STANDING UPRIGHT IN THE HEAP BESIDE IT. "
      + "Thin lines of lamp light come down through the floorboard gaps and stripe the fresh "
      + "earth. ⚠️ THERE IS NOBODY IN THE FRAME.",
    u: ["အဖေနဲ့ ဦးစံမောင် ကြောက်သွားကြတယ်။", "ရဲတိုင်ရင် ထောင်ကျမှာကြောက်လို့—",
      "သန်းလွင်အလောင်းကို လယ်တဲအောက်မှာ မြှုပ်လိုက်ကြတယ်။"] },

  { t: "They Told the Village a Lie", l: "အဖေ့အိမ်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "ရွာကိုတော့ “သန်းလွင် မြို့တက်သွားပြီ” လို့ လိမ်ပြောခဲ့ကြတယ်။ ကျွန်တော် ဒေါသထွက်သွားတယ်။",
    p: "Close on the father in the present day, ⚠️ HIS HEAD DROPPED SO FAR THAT THE TOP OF IT IS "
      + "TOWARDS CAMERA AND HIS FACE IS BARELY IN FRAME, both hands hanging between his knees. ⚠️ "
      + "HE IS NOT LOOKING UP AND HIS MOUTH IS SHUT. The grey in his cropped hair, the burnt back "
      + "of his neck. Flat grey window light falling on his shoulders; his face in his own shadow.",
    u: ["ရွာကိုတော့—", "“သန်းလွင် မြို့တက်သွားပြီ”", "လို့ လိမ်ပြောခဲ့ကြတယ်။", "ကျွန်တော် ဒေါသထွက်သွားတယ်။",
      "“ဒါကို အဖေ ဘာလို့မပြောတာလဲ?”"] },

  { t: "Three Shadows on the Wall", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "room", tm: "lamp",
    past: true, lamp: true, count: true, w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "⚠️ “တဲထဲမှာ အဖေနဲ့ စံမောင် နှစ်ယောက်ပဲရှိရမှာ” “ဒါပေမဲ့…” — **“နံရံပေါ်မှာ အရိပ်သုံးခုရှိနေတယ်”**",
    p: "Inside the hut twenty years earlier, the clay lamp low on the boards. ⚠️ THE SPLIT-BAMBOO "
      + "WALL FILLS THE FRAME AND THREE SHADOWS ARE THROWN ACROSS IT BY THE SINGLE FLAME — three "
      + "standing shapes, side by side, hard-edged and enormous. ⚠️ THERE ARE EXACTLY THREE AND "
      + "THEY CAN BE COUNTED AT A GLANCE. ⚠️ THE SHAPES THAT CAST THEM ARE NOT IN FRAME. The lit "
      + "floorboards below; solid black above. Coarse grain.",
    u: ["အဖေက ခေါင်းငုံ့ထားတယ်။", "“အဖေတို့ အလောင်းမြှုပ်ပြီး တဲပေါ်ပြန်တက်တဲ့အချိန်…”",
      "အဖေ့အသံ တုန်လာတယ်။", "“တဲထဲမှာ အဖေနဲ့ စံမောင် နှစ်ယောက်ပဲရှိရမှာ”", "“ဒါပေမဲ့…”",
      "“နံရံပေါ်မှာ အရိပ်သုံးခုရှိနေတယ်”"] },

  /* ── XI · ညလယ်ရောက်ရင် သုံးယောက် ────────────────────────────────────── */
  { t: "He Never Left That Hut", l: "အဖေ့အိမ်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "“အဲဒီညကစပြီး သန်းလွင်က အဲဒီတဲကို မထွက်တော့ဘူး” “တစ်ယောက်တည်းသွားရင် ဘာမှမဖြစ်ဘူး”",
    p: "Close on the father, ⚠️ HIS EYES UP AND INTO THE LENS NOW AND HIS MOUTH MOVING EVENLY ON "
      + "A PLAIN STATEMENT. ⚠️ THE FACE HAS SETTLED — this is the part he has said to himself for "
      + "twenty years and it comes out flat. The forehead lines, the grey stubble, the thickened "
      + "hands at the bottom of frame. Flat grey window light from one side.",
    u: ["ကျွန်တော် တိတ်သွားတယ်။", "“အဲဒီညကစပြီး သန်းလွင်က အဲဒီတဲကို မထွက်တော့ဘူး”",
      "“တစ်ယောက်တည်းသွားရင် ဘာမှမဖြစ်ဘူး”", "“နှစ်ယောက်အိပ်ရင်…”"] },

  { t: "At Midnight It Becomes Three", c: [[1, "bigstinger"]], l: "အဖေ့အိမ်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ အဖေက ကျွန်တော့်ကို မော့ကြည့်တယ် — **“ညလယ်ရောက်ရင် သုံးယောက်ဖြစ်သွားတယ်”**",
    p: "Close on the father, pushed in tight, ⚠️ HIS HEAD COME UP AND HIS EYES HELD HARD ON THE "
      + "LENS WITHOUT BLINKING. ⚠️ HIS MOUTH CLOSES ON THE LAST SYLLABLE AND STAYS CLOSED. "
      + "Nothing else in the face moves at all. The pores, the grey stubble, the wet at the inner "
      + "corners of both eyes all sharp. Flat grey light; the background burnt out behind him.",
    u: ["အဖေက ကျွန်တော့်ကို မော့ကြည့်တယ်။", "“ညလယ်ရောက်ရင် သုံးယောက်ဖြစ်သွားတယ်”"] },

  { t: "Then the One Sleeping Beside Me", l: "အဖေ့အိမ်", k: "htun",
    tm: "day", w: ["ရဲထွန်း"],
    g: "“ဒါဆို မနေ့ညက ကျွန်တော်နဲ့ အိပ်နေတာ…” — အဖေ ခေါင်းညိတ်တယ် — **“မျိုးကြီး မဟုတ်ဘူး”**",
    p: "Close on Ye Htun sitting on the floor of his father's house, ⚠️ HIS FACE COMPLETELY BLANK "
      + "AND HIS EYES FIXED PAST CAMERA AT NOTHING, the mouth a little open. ⚠️ THERE IS NO "
      + "EXPRESSION ON HIM AT ALL — not fear, not shock, the look of somebody still arriving at "
      + "it. Mud dried on his forearms, the singlet still damp. Flat grey window light, no shadow "
      + "anywhere on his face.",
    u: ["ကျွန်တော့်ရင်ထဲ တစ်ခုခု ပြိုကျသွားသလိုပဲ။", "“ဒါဆို မနေ့ညက ကျွန်တော်နဲ့ အိပ်နေတာ…”",
      "အဖေ ခေါင်းညိတ်တယ်။", "“မျိုးကြီး မဟုတ်ဘူး”", "“သန်းလွင်က မင်းကို လာခေါ်တာ”"] },

  { t: "He Came to Warn Me", c: [[1, "stinger"]], l: "တဲအောက်", k: "under", tm: "rain",
    lamp: true, w: ["တဲအောက်"],
    g: "မနေ့ညက — **မျိုးကြီးအစစ်က လယ်ထဲမှာ သေသွားခဲ့ပြီ။** သူ့ဝိညာဉ်က တဲဆီရောက်လာပြီး သတိပေးခဲ့တာ။",
    p: "Under the hut in the rain, two feet from the ground among the posts. ⚠️ THE WET EARTH IS "
      + "TRODDEN ALL OVER WITH BARE FOOTPRINTS filling with water, thin lines of lamp light coming "
      + "down through the boards above and striping them. ⚠️ ONE SET OF PRINTS COMES IN FROM THE "
      + "OPEN FIELD BETWEEN TWO POSTS AND STOPS DEAD BENEATH THE DOOR, and none of them goes back "
      + "out. Rain falling hard beyond the last post, black past it.",
    u: ["အခုမှ အားလုံး နားလည်သွားတယ်။", "မနေ့ညက—", "မျိုးကြီးအစစ်က လယ်ထဲမှာ သေသွားခဲ့ပြီ။",
      "သူ့ဝိညာဉ်က တဲဆီရောက်လာပြီး ကျွန်တော့်ကို သတိပေးခဲ့တာ။"] },

  { t: "And I Did Not Believe Him", l: "တဲထဲ", k: "door", tm: "lamp",
    lamp: true, w: ["တဲထဲ"],
    g: "⚠️ “အထဲကဟာ ငါမဟုတ်ဘူး” — ဒါပေမဲ့ ကျွန်တော် သူ့ကို မယုံခဲ့ဘူး။ **တံခါးမဖွင့်ခဲ့ဘူး။**",
    p: "Square on the barred plank door from inside, the lamp low behind camera. ⚠️ THE DOOR IS "
      + "SHUT AND THE WOODEN BAR IS DOWN ACROSS IT, perfectly still, the planks dry on this side. "
      + "⚠️ NOTHING IS TOUCHING IT AND NOTHING IS BEHIND IT IN THE GAPS. The warm light rakes the "
      + "grain and dies before it reaches the ceiling. ⚠️ THE ROOM IS COMPLETELY SILENT AND THE "
      + "DOOR IS WHOLE.",
    u: ["“အထဲကဟာ ငါမဟုတ်ဘူး”", "ဒါပေမဲ့ ကျွန်တော် သူ့ကို မယုံခဲ့ဘူး။", "တံခါးမဖွင့်ခဲ့ဘူး။"] },

  { t: "I Slept All Night in the Same Hut as Than Lwin", l: "တဲထဲ",
    k: "floor", tm: "lamp", lamp: true, count: true, w: ["တဲထဲ"],
    g: "⚠️ ကျွန်တော် တစ်ညလုံး — **သန်းလွင်နဲ့ တစ်တဲတည်း အိပ်ခဲ့တာ။**",
    p: "A foot above the floorboards, level along them. ⚠️ TWO PAIRS OF BARE FEET LIE SIDE BY "
      + "SIDE ON THE THIN MAT exactly as before, soles towards camera, the blanket over the ankles "
      + "of one pair. ⚠️ THERE ARE EXACTLY TWO PAIRS AND NOTHING ABOUT THE PICTURE HAS CHANGED "
      + "FROM THE FIRST TIME IT WAS SHOWN. The lamp burns at the frame edge, the light dying "
      + "before the far wall. ⚠️ THE SECOND PAIR OF FEET IS CLEAN.",
    u: ["ကျွန်တော် တစ်ညလုံး—", "သန်းလွင်နဲ့ တစ်တဲတည်း အိပ်ခဲ့တာ။"] },

  /* ── XII · သေတဲ့လူပုံစံပဲ ───────────────────────────────────────────── */
  { t: "So Is It Over", l: "အဖေ့အိမ်", k: "htun", tm: "day", w: ["ရဲထွန်း"],
    g: "“ဒါဆို ပြီးပြီမလား?” — အဖေ မဖြေဘူး။ “ကျွန်တော် တဲကနေ ပြန်လာပြီလေ”",
    p: "Close on Ye Htun in his father's house, ⚠️ HIS EYES UP AND ON HIS FATHER PAST CAMERA AND "
      + "HIS BROWS RAISED, the mouth open on a short question. ⚠️ THERE IS SOMETHING ALMOST "
      + "HOPEFUL IN THE FACE — he is asking to be told it is finished. Mud dried on his forearms, "
      + "the damp singlet, thanaka worn off one cheek. Flat grey window light, the plank wall soft "
      + "behind him.",
    u: ["ကျွန်တော် အဖေ့ကိုကြည့်ပြီး—", "“ဒါဆို ပြီးပြီမလား?”", "လို့မေးလိုက်တယ်။", "အဖေ မဖြေဘူး။",
      "“ကျွန်တော် တဲကနေ ပြန်လာပြီလေ”"] },

  { t: "He Shook His Head", l: "အဖေ့အိမ်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "အဖေက ဖြည်းဖြည်း ခေါင်းခါတယ်။ “သန်းလွင်က လူတစ်ယောက်ပုံစံ ယူလို့ရတာတော့ မှန်တယ်”",
    p: "Close on the father, ⚠️ HIS HEAD TURNED A FEW DEGREES OFF CENTRE IN THE MIDDLE OF A SLOW "
      + "REFUSAL, the eyes staying on the lens through the movement. ⚠️ HIS MOUTH IS SHUT AND "
      + "PRESSED FLAT. One hand has come up and is held open at chest height, palm down, the "
      + "gesture people make for wait. Flat grey light, no shadow in the frame.",
    u: ["အဖေက ဖြည်းဖြည်း ခေါင်းခါတယ်။", "“ရဲထွန်း…”",
      "“သန်းလွင်က လူတစ်ယောက်ပုံစံ ယူလို့ရတာတော့ မှန်တယ်”"] },

  { t: "Only Of Someone Who Died There", c: [[1, "bigstinger"]], l: "အဖေ့အိမ်", k: "dad",
    tm: "day", w: ["အဖေ"],
    g: "⚠️ **“သူ့အလောင်းမြှုပ်ထားတဲ့နေရာမှာ သေတဲ့လူပုံစံပဲ ယူလို့ရတာ”**",
    p: "Close on the father, pushed in very tight, ⚠️ HIS EYES LOCKED STRAIGHT INTO THE LENS "
      + "WITHOUT BLINKING AND HIS MOUTH MOVING EVENLY AND DELIBERATELY ON A LONG SENTENCE. ⚠️ "
      + "NOTHING ELSE IN THE FACE IS MOVING AT ALL. The texture of the skin, the grey stubble, the "
      + "deep bracket lines round the mouth all sharp. Flat grey light with no modelling in it; "
      + "the background entirely out of focus.",
    u: ["“ဒါပေမဲ့ သူကြိုက်တဲ့လူပုံစံ ယူလို့မရဘူး”", "“ဘာကိုပြောတာလဲ?”",
      "အဖေက ကျွန်တော့်မျက်လုံးကို တည့်တည့်ကြည့်တယ်။",
      "“သူ့အလောင်းမြှုပ်ထားတဲ့နေရာမှာ သေတဲ့လူပုံစံပဲ ယူလို့ရတာ”"] },

  { t: "But Myo Gyi Died in the Ditch", l: "အဖေ့အိမ်", k: "htun",
    tm: "day", w: ["ရဲထွန်း"],
    g: "⚠️ ကျွန်တော် အသက်ရှူရပ်သွားတယ်။ မျိုးကြီးက **လယ်တဲအောက်မှာ သေတာမဟုတ်ဘူး။**",
    p: "Close on Ye Htun, ⚠️ HIS CHEST STOPPED MID-BREATH AND HIS EYES WIDENING AS THE THING "
      + "ARRIVES, the pupils large. ⚠️ HIS LIPS HAVE PARTED AND NO AIR IS GOING THROUGH THEM. The "
      + "tendons showing in his neck. Flat grey window light flat on the whole face with nothing "
      + "to hide behind. The room behind him soft and empty.",
    u: ["ကျွန်တော် အသက်ရှူရပ်သွားတယ်။", "မျိုးကြီးက—", "လယ်တဲအောက်မှာ သေတာမဟုတ်ဘူး။",
      "သူ့အလောင်းကို မနက်က ရေမြောင်းထဲမှာ တွေ့တာ။"] },

  { t: "We Have to Look at the Body Again", l: "အဖေ့အိမ်", k: "house", tm: "day",
    w: ["အဖေ့အိမ်", "အဖေ"],
    g: "ဒါဆို… သန်းလွင်က ဘာလို့ မျိုးကြီးပုံစံယူနိုင်တာလဲ? — “မျိုးကြီးအလောင်းကို ပြန်သွားကြည့်ရမယ်”",
    p: "Inside the father's house at chest height. ⚠️ THE FATHER IS ON HIS FEET FOR THE FIRST "
      + "TIME, standing square in the middle of the bare floor with the mat thrown back behind "
      + "him, already turned towards the open doorway. ⚠️ HE IS STILL ILL AND HE IS GOING ANYWAY "
      + "— one hand braced on the wall, the other reaching for the longyi knot at his waist. Flat "
      + "grey daylight through the doorway, the room dim behind him.",
    u: ["ဒါဆို…", "သန်းလွင်က ဘာလို့ မျိုးကြီးပုံစံယူနိုင်တာလဲ?", "အဖေလည်း အဲဒါကို တွေးမိသွားတယ်။",
      "သူ မတ်တပ်ထရပ်တယ်။", "“မျိုးကြီးအလောင်းကို ပြန်သွားကြည့်ရမယ်”"] },

  /* ── XIII · ခြေဖဝါးက ရွှံ့ ──────────────────────────────────────────── */
  { t: "Black Mud on His Soles", c: [[1, "stinger"]], l: "ရေမြောင်း", k: "insert", tm: "day",
    still: true, w: ["မျိုးကြီး"],
    g: "⚠️ မျိုးကြီးရဲ့ ခြေဖဝါးမှာ ရွှံ့အနက်တွေ ကပ်နေတယ်။ ရေမြောင်းထဲက ရွှံ့မဟုတ်ဘူး။ **လယ်တဲအောက်က ရွှံ့။**",
    p: "Tight insert on the soles of two bare feet lying still, filling the frame. ⚠️ THE SKIN IS "
      + "WHOLE, UNMARKED AND ORDINARY, and ⚠️ PACKED INTO THE CREASES AND BETWEEN THE TOES IS A "
      + "DARK, ALMOST BLACK, FINE-GRAINED MUD, quite different from the pale brown silt smeared up "
      + "the ankles above it. ⚠️ THE TWO MUDS ARE PLAINLY NOT THE SAME. Flat grey daylight, the "
      + "ditch bank soft behind.",
    u: ["ကျွန်တော်တို့ ရွာသားတွေနဲ့ ပြန်သွားကြတယ်။", "အလောင်းကို ပြန်စစ်ကြည့်တော့—",
      "မျိုးကြီးရဲ့ ခြေဖဝါးမှာ ရွှံ့အနက်တွေ ကပ်နေတယ်။", "ရေမြောင်းထဲက ရွှံ့မဟုတ်ဘူး။",
      "လယ်တဲအောက်က ရွှံ့။"] },

  /* ── XIV · အလောင်းနှစ်လောင်း ────────────────────────────────────────── */
  { t: "They Decided to Dig", l: "တဲအောက်", k: "dig", tm: "day", w: ["တဲအောက်", "ရွာသားတွေ"],
    g: "နောက်ဆုံး ရွာလူကြီးတွေ တဲအောက်ကို တူးကြည့်ဖို့ ဆုံးဖြတ်လိုက်ကြတယ်။",
    p: "Beside the digging under the hut in flat grey daylight. ⚠️ FOUR VILLAGERS ARE AT WORK "
      + "BETWEEN THE TIMBER POSTS, two with spades sunk in the wet earth and two crouched at the "
      + "lip of a shallow opening hole, a growing heap of dark turned soil beside them. ⚠️ EVERY "
      + "ONE OF THEM IS LOOKING DOWN INTO IT. The underside of the floorboards low overhead. Mud "
      + "to their knees, no shadow anywhere.",
    u: ["နောက်ဆုံး ရွာလူကြီးတွေ တဲအောက်ကို တူးကြည့်ဖို့ ဆုံးဖြတ်လိုက်ကြတယ်။"] },

  { t: "Bones", l: "တဲအောက်", k: "insert", tm: "day", w: ["အရိုးစု"],
    g: "⚠️ တူးရင်းနဲ့ — အရိုးစုတစ်စု တွေ့တယ်။ **သန်းလွင်။**",
    p: "Tight insert straight down into the shallow hole under the hut. ⚠️ PALE OLD BONES LIE "
      + "HALF OUT OF THE DARK WET SOIL IN THE BOTTOM OF IT, dry and clay-coloured and partly still "
      + "buried — a long bone, the curve of a rib, earth packed into the hollows. ⚠️ THEY ARE "
      + "PLAINLY VERY OLD AND COMPLETELY BARE. A spade blade and a heap of turned earth at the "
      + "frame edge. Flat grey light, no shadow in the hole.",
    u: ["တူးရင်းနဲ့—", "အရိုးစုတစ်စု တွေ့တယ်။", "သန်းလွင်။"] },

  { t: "And Something Newer Beside Them", c: [[1, "bigstinger"]], l: "တဲအောက်", k: "dig",
    tm: "day", still: true, w: ["တဲအောက်"],
    g: "⚠️ ဒါပေမဲ့ သူ့ဘေးမှာ — **အလောင်းအသစ်တစ်လောင်း ထပ်ရှိနေတယ်။** မျိုးကြီးရဲ့ အဝတ်အစားနဲ့။",
    p: "At the edge of the open hole under the hut. ⚠️ BESIDE THE OLD BONES, IN THE SAME SHALLOW "
      + "TRENCH, A SECOND SHAPE LIES HALF UNCOVERED AND IT IS WHOLE — a person on their side under "
      + "the soil, ⚠️ IN A GREY COTTON SHIRT AND A GREEN CHECKED LONGYI, the cloth packed with "
      + "earth but unmistakable. ⚠️ THE FACE IS COMPLETELY COVERED IN DARK MUD AND IS NOT READ. "
      + "Spades stopped mid-stroke at the frame edge. Flat grey light.",
    u: ["ဒါပေမဲ့ သူ့ဘေးမှာ—", "အလောင်းအသစ်တစ်လောင်း ထပ်ရှိနေတယ်။", "မျိုးကြီးရဲ့ အဝတ်အစားနဲ့။",
      "အားလုံး တိတ်သွားကြတယ်။"] },

  { t: "Two Bodies", c: [[1, "stinger"]], l: "တဲအောက်", k: "dig", tm: "day",
    count: true, w: ["တဲအောက်", "ရွာသားတွေ", "မျိုးကြီး"],
    g: "⚠️ မျိုးကြီးရဲ့အလောင်းက ရေမြောင်းဘေးမှာလည်း ရှိနေတုန်း။ **အလောင်းနှစ်လောင်း။**",
    p: "Beside the open hole under the hut, the camera low and the lens long so the distance "
      + "compresses and both ends of it read. ⚠️ IN THE FOREGROUND, HALF OUT OF THE TURNED EARTH, "
      + "A BODY IN A GREY COTTON SHIRT AND A GREEN CHECKED LONGYI, the face still under dark mud, "
      + "the pale old bones lying along one side of it. ⚠️ ALIGNED BEYOND IT THROUGH THE GAP "
      + "BETWEEN TWO TIMBER POSTS, OUT ALONG THE BUND, A SECOND BODY LIES ON THE GRASS AT THE "
      + "DITCH LIP IN THE SAME GREY SHIRT AND THE SAME GREEN CHECKED LONGYI, two villagers "
      + "standing over it with their backs to camera. ⚠️ THE TWO ARE DRESSED IDENTICALLY AND BOTH "
      + "ARE PLAINLY LEGIBLE, ONE NEAR AND ONE FAR, ON ONE STRAIGHT LINE THROUGH THE PICTURE. "
      + "⚠️ THE FRAME HOLDS EXACTLY TWO BODIES. BOTH ARE WHOLE AND UNMARKED AND WHAT IS WRONG "
      + "WITH THEM IS THE STILLNESS AND THE MUD. ⚠️ EVERY VILLAGER ROUND THE HOLE HAS TURNED "
      + "AWAY FROM IT TO LOOK OUT AT THE FAR ONE. Flat grey monsoon light, no shadow anywhere, "
      + "standing water between the two of them.",
    u: ["ဘာလို့လဲဆိုတော့—", "မျိုးကြီးရဲ့အလောင်းက ရေမြောင်းဘေးမှာလည်း ရှိနေတုန်း။", "အလောင်းနှစ်လောင်း။",
      "တစ်လောင်းက ရေမြောင်းထဲမှာ။", "တစ်လောင်းက သန်းလွင်ဘေးမှာ။"] },

  /* ── XV · ဘယ်သူလဲ ───────────────────────────────────────────────────── */
  { t: "That Is Not Myo Gyi", l: "တဲအောက်", k: "dad", tm: "day", w: ["အဖေ"],
    g: "အဖေက တဲအောက်က အလောင်းကိုကြည့်ပြီး တိုးတိုးလေး ပြောတယ် — “ဒါ… မျိုးကြီးမဟုတ်ဘူး”",
    p: "Close on the father crouched at the lip of the hole, ⚠️ HIS EYES DOWN AT SOMETHING BELOW "
      + "FRAME AND HIS MOUTH MOVING ON THREE QUIET WORDS. ⚠️ THE FEAR HAS GONE OUT OF HIS FACE AND "
      + "BEEN REPLACED BY SOMETHING FLATTER AND WORSE — recognition. One hand is braced in the mud "
      + "at the edge. Flat grey light, the turned earth soft in the foreground.",
    u: ["အဖေက တဲအောက်က အလောင်းကိုကြည့်ပြီး တိုးတိုးလေး ပြောတယ်။", "“ဒါ… မျိုးကြီးမဟုတ်ဘူး”"] },

  { t: "They Wiped the Mud Off the Face", c: [[1, "bigstinger"]], l: "တဲအောက်", k: "insert",
    tm: "day", still: true, w: ["မသိသူ"],
    g: "⚠️ မျက်နှာပေါ်က ရွှံ့ကို သုတ်လိုက်ကြတယ်။ အလောင်းရဲ့မျက်နှာက **မျိုးကြီးမဟုတ်ဘူး။ သန်းလွင်လည်း မဟုတ်ဘူး။**",
    p: "Tight insert on a face lying in the turned earth, the dark mud wiped back off it in two "
      + "broad strokes. ⚠️ IT IS THE FACE OF AN ORDINARY BURMESE MAN OF ABOUT THIRTY — whole, "
      + "unmarked, the skin even, the eyes closed, the expression completely calm. ⚠️ THERE IS "
      + "NOTHING WRONG WITH HIM ANYWHERE. ⚠️ HE IS SIMPLY NOBODY — a plain face that resembles no "
      + "other face in this film. Mud still in the hairline and the ears. Flat grey daylight.",
    u: ["အလောင်းရဲ့မျက်နှာပေါ်က ရွှံ့ကို သုတ်လိုက်ကြတယ်။", "အဲဒီအချိန်—", "ကျွန်တော် နောက်ဆုတ်မိတယ်။",
      "အလောင်းရဲ့မျက်နှာက မျိုးကြီးမဟုတ်ဘူး။", "သန်းလွင်လည်း မဟုတ်ဘူး။"] },

  { t: "Nobody From Our Village", l: "တဲအောက်", k: "dig", tm: "day",
    w: ["တဲအောက်", "ရွာသားတွေ"],
    g: "ကျွန်တော်တို့ရွာက ဘယ်သူနဲ့မှ မတူဘူး။ အဖေကတော့ အဲဒီမျက်နှာကို မြင်တာနဲ့ ဒူးထောက်ကျသွားတယ်။",
    p: "Beside the hole under the hut. ⚠️ SIX VILLAGERS ARE RANGED ROUND IT LOOKING DOWN AND NOT "
      + "ONE OF THEM SHOWS ANY RECOGNITION — the faces blank, a few mouths open, two of them "
      + "glancing at each other instead of at the hole. ⚠️ THE FATHER HAS GONE DOWN ONTO BOTH "
      + "KNEES IN THE MUD at the lip of it with his hands loose at his sides. Flat grey light, the "
      + "floorboards low overhead.",
    u: ["ကျွန်တော်တို့ရွာက ဘယ်သူနဲ့မှ မတူဘူး။",
      "အဖေကတော့ အဲဒီမျက်နှာကို မြင်တာနဲ့ ဒူးထောက်ကျသွားတယ်။", "“အဖေ… ဘယ်သူလဲ?”"] },

  { t: "Before Than Lwin Died", c: [[1, "stinger"]], l: "တဲအောက်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ အဖေ့နှုတ်ခမ်းတွေ တုန်နေတယ် — “သန်းလွင် မသေခင်က…” **“ဒီတဲမှာ လူတစ်ယောက် ပျောက်ဖူးတယ်”**",
    p: "Close on the father on his knees in the mud, ⚠️ HIS LIPS MOVING AND VISIBLY TREMBLING, "
      + "the words coming out in pieces. ⚠️ HIS EYES ARE STILL DOWN ON THE HOLE AND HAVE NOT COME "
      + "UP. The colour is gone from his face under the weathering and his jaw is slack. Mud to "
      + "mid-thigh, both hands open on his knees. Flat grey light, the turned earth soft in front "
      + "of him.",
    u: ["အဖေ့နှုတ်ခမ်းတွေ တုန်နေတယ်။", "“သန်းလွင် မသေခင်က…”", "“ဒီတဲမှာ လူတစ်ယောက် ပျောက်ဖူးတယ်”"] },

  /* ── XVI · သန်းလွင်လည်း မဟုတ်ခဲ့ဘူး ─────────────────────────────────── */
  { t: "We Thought He Was the First", l: "တဲအောက်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ “အဖေတို့က သန်းလွင်က ပထမဆုံးလို့ ထင်ခဲ့တာ…” “မဟုတ်ဘူး…” **“သန်းလွင်ကိုယ်တိုင်လည်း တတိယလူ မဟုတ်ခဲ့ဘူး…”**",
    p: "Close on the father, pushed in tight, ⚠️ HIS EYES STILL DOWN AND HIS HEAD SHAKING IN "
      + "VERY SMALL MOVEMENTS while his mouth keeps going. ⚠️ HE IS NOT SPEAKING TO ANYBODY IN THE "
      + "FRAME. The wet at the inner corners of both eyes, the grey stubble, the mud dried pale on "
      + "one cheek where he has touched his own face. Flat grey light with no modelling; "
      + "everything behind him out of focus.",
    u: ["ကျွန်တော် တိတ်သွားတယ်။", "“အဖေတို့က သန်းလွင်က ပထမဆုံးလို့ ထင်ခဲ့တာ…”",
      "အဖေက အလောင်းကို ကြည့်နေတယ်။", "“မဟုတ်ဘူး…”", "“သန်းလွင်ကိုယ်တိုင်လည်း တတိယလူ မဟုတ်ခဲ့ဘူး…”"] },

  { t: "Something Was Already There", l: "တဲအောက်", k: "under", tm: "day",
    w: ["တဲအောက်"],
    g: "⚠️ သန်းလွင်ကြောင့် သရဲရှိနေတာမဟုတ်ဘူး။ **သန်းလွင်မသေခင်ကတည်းက တစ်ခုခု ရှိပြီးသား။**",
    p: "Under the hut from ground level among the posts, the digging out of frame. ⚠️ THE BARE "
      + "EARTH RUNS AWAY BETWEEN THE TIMBER POSTS INTO DARKNESS, the underside of the floorboards "
      + "low across the top of frame with grey daylight coming down through the gaps. ⚠️ THE "
      + "GROUND IS EMPTY AND SMOOTH AND THERE IS NOTHING IN THE FRAME AT ALL. The space is older "
      + "and deeper than it has looked before. Flat colourless light, black at the back.",
    u: ["အဲဒီတော့မှ ကျွန်တော် နားလည်သွားတယ်။", "ဒီတဲအောက်မှာ သန်းလွင်ကြောင့် သရဲရှိနေတာမဟုတ်ဘူး။",
      "သန်းလွင်မသေခင်ကတည်းက တစ်ခုခု ရှိပြီးသား။"] },

  { t: "It Comes to Make Three", c: [[1, "bigstinger"]], l: "တဲထဲ", k: "room", tm: "lamp",
    lamp: true, count: true, w: ["တဲထဲ", "ဆီမီးခွက်"],
    g: "⚠️ လူနှစ်ယောက်လာရင် — **အဲဒါက သုံးယောက်ဖြစ်အောင် လာဖြည့်တယ်။** ပြီးရင် တစ်ယောက်ကို သတ်တယ်။ သူ့ပုံစံယူတယ်။",
    p: "Inside the empty hut, the clay lamp alone and lit on the bare floorboards. ⚠️ THE "
      + "SPLIT-BAMBOO WALL FILLS THE FRAME AND THREE SHADOWS ARE THROWN ACROSS IT BY THE SINGLE "
      + "FLAME — three standing shapes, side by side, hard-edged and enormous. ⚠️ THERE ARE "
      + "EXACTLY THREE. ⚠️ THE ROOM ITSELF IS EMPTY AND NOTHING STANDS ANYWHERE THAT COULD CAST "
      + "THEM. The lit boards below, solid black above.",
    u: ["လူနှစ်ယောက်လာရင်—", "အဲဒါက သုံးယောက်ဖြစ်အောင် လာဖြည့်တယ်။", "ပြီးရင် တစ်ယောက်ကို သတ်တယ်။",
      "သူ့ပုံစံယူတယ်။", "နောက်လူတစ်ယောက်ကို စောင့်တယ်။"] },

  /* ── XVII · နှစ်ယောက်ဖြစ်သွားပြီ ────────────────────────────────────── */
  { t: "Where Did It Go This Morning", l: "တဲအောက်", k: "dad", tm: "day",
    w: ["အဖေ"],
    g: "⚠️ အဖေ ရုတ်တရက် လှည့်ကြည့်တယ် — “ရဲထွန်း…” **“မနေ့ညက မင်းနဲ့အတူရှိတဲ့ဟာ မနက်ကျတော့ ဘယ်သွားလဲ?”**",
    p: "Close on the father, ⚠️ HIS HEAD COME ROUND FAST AND HIS EYES STRAIGHT INTO THE LENS, "
      + "very wide, the mouth open on a question. ⚠️ HE IS NO LONGER ON HIS KNEES — he has come up "
      + "onto one of them and is half risen. The mud on his hands, the wet at his eyes, the grey "
      + "stubble all sharp. Flat grey light, the posts and turned earth soft behind him.",
    u: ["အဖေ ကျွန်တော့်ဘက် ရုတ်တရက် လှည့်ကြည့်တယ်။", "“ရဲထွန်း…”",
      "“မနေ့ညက မင်းနဲ့အတူရှိတဲ့ဟာ မနက်ကျတော့ ဘယ်သွားလဲ?”"] },

  { t: "It Walked Out Ahead of Me", l: "လယ်တဲ", k: "hut", tm: "dawn", w: ["လယ်တဲ"],
    g: "မနက်က — မျိုးကြီးပုံစံနဲ့ အဲဒီဟာက တဲထဲကနေ **ကျွန်တော့်ထက်အရင် ထွက်သွားခဲ့တယ်။**",
    p: "From the bund in thin grey dawn light, mist on the water. ⚠️ THE HUT STANDS ON ITS POSTS "
      + "WITH THE PLANK DOOR WIDE OPEN AND THE DARK INSIDE IT ABSOLUTE. The notched log leans up "
      + "to the empty opening. ⚠️ THERE IS NOBODY ON THE STEPS, NOBODY ON THE BUND AND NOTHING "
      + "MOVING ANYWHERE IN THE PICTURE. The water around the posts dead flat. Colourless, soaked, "
      + "completely still.",
    u: ["ကျွန်တော် ပြန်စဉ်းစားလိုက်တယ်။", "မနက်က—",
      "မျိုးကြီးပုံစံနဲ့ အဲဒီဟာက တဲထဲကနေ ကျွန်တော့်ထက်အရင် ထွက်သွားခဲ့တယ်။",
      "ဘယ်ကိုသွားတယ်ဆိုတာ ကျွန်တော် မမြင်လိုက်ဘူး။"] },

  { t: "Somebody Walking Back Toward the Village", l: "လယ်ကွင်း",
    k: "far", tm: "day", w: ["လယ်ကွင်း"],
    g: "⚠️ လယ်ကွင်းအဝေးက ရွာဘက်ကို ပြန်သွားနေတဲ့ လူတစ်ယောက်ကို မြင်လိုက်ရတယ်။ အရပ်အမောင်းက မျိုးကြီးနဲ့ တူတယ်။",
    p: "Very long lens across the flooded paddy, the distance compressed and hazy. ⚠️ ONE FIGURE "
      + "IS WALKING AWAY ALONG A FAR BUND TOWARDS A LINE OF TREES, small and soft and seen from "
      + "behind, the height and build of a young man and a bamboo hat on its head. ⚠️ THE FACE IS "
      + "NOT IN THE PICTURE AND COULD NOT BE READ AT THIS DISTANCE. ⚠️ THERE IS NOBODY ELSE "
      + "ANYWHERE IN THE FRAME. Flat grey light, water and sky the same colour.",
    u: ["အဲဒီအချိန်—", "လယ်ကွင်းအဝေးက ရွာဘက်ကို ပြန်သွားနေတဲ့ လူတစ်ယောက်ကို မြင်လိုက်ရတယ်။",
      "အရပ်အမောင်းက မျိုးကြီးနဲ့ တူတယ်။"] },

  { t: "It Stopped and Looked Back", l: "လယ်ကွင်း", k: "far", tm: "day",
    w: ["လယ်ကွင်း"],
    g: "⚠️ ကြည့်နေတုန်း — သူက ရပ်သွားတယ်။ ဖြည်းဖြည်းချင်း နောက်လှည့်ကြည့်တယ်။ အဝေးကြီးမို့ မျက်နှာကို မမြင်ရဘူး။",
    p: "Very long lens across the paddy, the same far bund. ⚠️ THE FIGURE HAS STOPPED AND TURNED "
      + "AND IS NOW FACING CAMERA DOWN THE WHOLE LENGTH OF THE FIELDS, standing perfectly still "
      + "with its arms at its sides. ⚠️ IT IS FAR TOO DISTANT FOR THE FACE TO RESOLVE — the head "
      + "is a pale shape under the hat and no feature in it can be made out at all. Heat and "
      + "moisture softening everything. ⚠️ NOTHING ELSE IN THE FRAME HAS MOVED.",
    u: ["ကျွန်တော်တို့အားလုံး ကြည့်နေတုန်း—", "သူက ရပ်သွားတယ်။", "ဖြည်းဖြည်းချင်း နောက်လှည့်ကြည့်တယ်။",
      "အဝေးကြီးမို့ မျက်နှာကို မမြင်ရဘူး။"] },

  { t: "A Child Took Its Hand", c: [[1, "stinger"]], l: "လယ်ကွင်း", k: "far", tm: "day",
    count: true, w: ["လယ်ကွင်း", "ကလေး"],
    g: "⚠️ ဒါပေမဲ့ — သူ့ဘေးမှာ နောက်လူတစ်ယောက်။ **ရွာက ကလေးတစ်ယောက်။** ကလေးက သူ့လက်ကို ကိုင်လိုက်တယ်။",
    p: "Very long lens across the paddy. ⚠️ A SECOND, MUCH SMALLER FIGURE HAS COME UP THE BUND "
      + "AND IS STANDING BESIDE THE FIRST — a child, soft and small in the distance, one arm "
      + "raised to the taller one's hand. ⚠️ THERE ARE NOW EXACTLY TWO SHAPES ON THE BUND AND THEY "
      + "CAN BE COUNTED AT A GLANCE. ⚠️ NEITHER FACE IS READABLE. Flat grey light, the fields "
      + "empty on every side of them.",
    u: ["ဒါပေမဲ့—", "သူ့ဘေးမှာ နောက်လူတစ်ယောက် လမ်းလျှောက်လာတယ်။", "ရွာက ကလေးတစ်ယောက်။",
      "ကလေးက သူ့လက်ကို ကိုင်လိုက်တယ်။", "သူတို့နှစ်ယောက် ရွာဘက်ကို ဆက်လျှောက်သွားကြတယ်။"] },

  { t: "Do Not Follow", l: "လယ်ကွင်း", k: "dad", tm: "day", w: ["အဖေ"],
    g: "အဖေက ကျွန်တော့်လက်ကို အားနဲ့ဆွဲတယ် — **“မလိုက်နဲ့!”** — အဖေက တုန်နေတယ်။",
    p: "Close on the father out on the bund, ⚠️ HIS EYES OFF CAMERA AND FIXED ON SOMETHING A LONG "
      + "WAY AWAY, his mouth open on two hard words. ⚠️ ONE ARM IS OUT OF FRAME AT FULL STRETCH "
      + "AND THE WHOLE SHOULDER IS LOCKED WITH THE EFFORT OF HOLDING SOMETHING BACK. His jaw is "
      + "shaking. Mud dried pale on his cheek. Flat grey daylight, the open paddy soft behind him.",
    u: ["အဖေက ကျွန်တော့်လက်ကို အားနဲ့ဆွဲတယ်။", "“မလိုက်နဲ့!”", "ကျွန်တော် အဖေ့ကိုကြည့်တယ်။",
      "အဖေက တုန်နေတယ်။", "“ဘာလို့လဲ?”"] },

  { t: "Now They Have Become Two", c: [[1, "bigstinger"]], l: "လယ်ကွင်း", k: "far", tm: "day",
    count: true, w: ["လယ်ကွင်း"],
    g: "⚠️ နိဂုံး — အဖေက အဝေးက လူနှစ်ယောက်ကို ကြည့်ပြီး — **“အခု သူတို့ နှစ်ယောက်ဖြစ်သွားပြီ…”**",
    p: "Very long lens across the flooded paddy, the last shot. ⚠️ THE TWO SHAPES ARE WALKING "
      + "AWAY TOGETHER ALONG THE FAR BUND TOWARDS THE TREE LINE, the tall one and the small one "
      + "side by side and hand in hand, both seen from behind and both very small. ⚠️ THERE ARE "
      + "EXACTLY TWO. The fields run away empty on every side and the grey sky lies flat on the "
      + "water. ⚠️ NOTHING ELSE IS MOVING ANYWHERE IN THE PICTURE.",
    u: ["အဖေက အဝေးက လူနှစ်ယောက်ကို ကြည့်ပြီး ပြောလိုက်တယ်။", "“အခု သူတို့ နှစ်ယောက်ဖြစ်သွားပြီ…”"] },
];

/**
 * This script is written in one-line beats and many of them are a single
 * connective. Under about fourteen characters the voice comes back
 * mispronounced or as nothing at all, so a fragment is folded into the line it
 * introduces; the pause comes from the beat between units instead.
 */
const MIN_UNIT = 14;
SCENES.forEach((s) => {
  const out = [];
  for (const u of s.u) {
    if (out.length && out[out.length - 1].length < MIN_UNIT) out[out.length - 1] += " " + u;
    else out.push(u);
  }
  while (out.length > 1 && out[out.length - 1].length < MIN_UNIT) out[out.length - 2] += " " + out.pop();
  s.u = out;
});

SCENES.forEach((s) => {
  s.cam = CAM[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "day"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.lamp) cont += CONT_DARK;
  if (s.past) cont += CONT_THEN;
  if (s.gyi) cont += CONT_GYI;
  if (s.still) cont += CONT_STILL;
  if (s.count) cont += CONT_COUNT;
  s.cont = cont;
  s.style = STYLE;
});

export { CONT, STYLE };
