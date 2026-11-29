/**
 * မိုးမလင်းခင် — BEFORE DAWN. SEASON 1, EPISODE 5: လက်ဖက်တစ်ခွက်.
 *
 * Six people left of twelve walk into a teashop that is lit, open and empty,
 * with six glasses of tea already poured and still steaming on a table. The
 * door shuts itself, the black puppet comes down out of the ceiling, and the
 * fifth game is one cup each — one of the six is poisoned, choose for
 * yourself, and everybody must have drunk before the second bell.
 *
 * ⚠️ NOBODY IS POISONED AND NOBODY DIES. All six drink and all six live,
 * because there was never any poison in any of them. The game was never the
 * tea. It was a hundred shots of watching which of the six was afraid.
 *
 * ⚠️ AND ONE OF THEM WAS NOT. Nanda drank first, and her hand did not shake,
 * and that is the whole evidence — laid down fifty shots before anybody uses
 * it, in a frame that is about somebody else's courage.
 *
 * ⚠️ THE SEASON'S SECRET IS SPENT IN THIS EPISODE. The eleventh human is
 * Nanda. The old photograph from episode 4 has a woman standing behind the
 * procession in 2008 with her hair taken back and a watch on her left wrist,
 * and she is already the age Nanda is now. Eighteen years. Then the laugh
 * comes out of her in two voices and three, and then in May Zin's, and then in
 * a dead rider's, and then in the voice of Thiha's sister.
 *
 * ⚠️ SHE IS NOT THE EPISODE'S MONSTER AND THE BOARD MUST NOT DRAW HER AS ONE.
 * She has saved his life twice and she says so, and what she wants is to be
 * let out of a village she has been shut inside since 2008 — which is what the
 * puppet has been holding the gate against, and why there were ever any games.
 * The last shot of the episode is her asking him not to forget her.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * ⚠️ IT IMPORTS THE SERIES REFS AND DEFINES NOTHING, and it is the first
 * episode that adds nothing to them either — every face, prop and place it
 * needs was built for episodes 1 to 4, the teashop and the teacup included.
 * See refs-beforedawn.mjs.
 *
 * SIX RULES THIS EPISODE IS BUILT ON.
 *
 * 1. ⚠️ THE TABLE IS THE ARITHMETIC AND IT IS NOT A FLAG ANYBODY REMEMBERS.
 *    Six glasses stand in a row for the whole game and they never move. What
 *    changes is how many still hold tea: six, five, four, three, two, one,
 *    none. A drained glass stays exactly where it was, so the audience can
 *    count the game down without a word of narration. ⚠️ `cups: n` IS THE
 *    NUMBER STILL FULL, and every frame that holds the table states it.
 *
 * 2. ⚠️ NOTHING TELLS THE SIX GLASSES APART. Same size, same scratched glass,
 *    same milky orange-brown tea, same thread of steam, same wet ring. The
 *    moment one of them is chipped, darker, or set a little apart, the episode
 *    has answered its own question in the picture forty shots early.
 *
 * 3. ⚠️ NANDA IS AN ORDINARY WARM LIVING WOMAN IN A HUNDRED AND FIFTY SHOTS
 *    AND HER PLATE SAYS NOTHING ELSE. The series rule, spent at last. What is
 *    wrong with her is stated per shot, from shot 157 onwards, and it is one
 *    thing: ⚠️ SHE IS COMPLETELY STILL. No breath in the chest, no movement in
 *    the eyes, and the same warm skin and the same teal-green blouse and the
 *    same lamplight as everybody else in the room. ⚠️ PALLOR, TRANSPARENCY AND
 *    GLOW ARE ALL HOW THIS STOPS BEING FRIGHTENING — see CONT_HER. She goes to
 *    smoke in three shots at the very end and in no frame before them.
 *
 * 4. ⚠️ THE PHOTOGRAPH GIVES UP THE WOMAN AND NOTHING ELSE. It is the same
 *    print as episode 4 and the plate holds only the procession. The woman
 *    behind the crowd is stated per shot by CONT_WOMAN, in words that carry
 *    the three things Nanda's own plate carries — hair taken back, a level
 *    face, a plain metal watch on the left wrist — and she stays small, soft
 *    and grainy. ⚠️ NANDA'S PLATE IS NEVER ATTACHED TO A SHOT OF THE PRINT.
 *    A sharp modern portrait pasted into an old snapshot is how this reveal
 *    reads as a mistake instead of as a discovery.
 *
 * 5. ⚠️ THE DEAD STAY DEAD AND STAY OFF THE BOARD. Nanda speaks in May Zin's
 *    voice, then Thet Mon's, then Min Khant's, then May Kha's. ⚠️ NOT ONE OF
 *    THEM APPEARS. သက်မွန်, မင်းခန့်, ရဲအောင် and မေခ have no plate here and
 *    are named in the narration only. The frames are Nanda's mouth and the
 *    living faces hearing it.
 *
 * 6. ⚠️ THE ROOM IS ONE ROOM FOR TWO HUNDRED SHOTS, AND EPISODE 3 ALREADY PAID
 *    FOR THIS LESSON. The teashop dressing hangs off the location and the
 *    camera key together: any framing that can see the room gets CONT_ROOM; a
 *    close, a pair of hands or an insert shows its subject and lets the room
 *    behind it go black. Claiming a crowd in a head-and-shoulders crop is what
 *    filled episode 3's refectory with invented faces.
 *
 *    ⚠️ AND THE ROOM CLAUSE NEVER CLAIMS A PERSON. Episode 5 paid for the
 *    other half of the same lesson: a room clause that said the rest of the
 *    group was in the frame put villagers behind the leads in fifty-eight
 *    shots. A shot that wants the group names it and counts it itself; the
 *    room says who is NOT there, in furniture. See CONT_ROOM.
 */
import { CAST as ALL_CAST, PROPS as ALL_PROPS, LOCS as ALL_LOCS, CAM, TIME as T,
  CONT as C, CONT_PUPPET, STYLE } from "./refs-beforedawn.mjs";

/** ⚠️ SUBSET, NEVER REDESCRIBE. See the same note in episodes 3 and 4. */
const pick = (all, names) => names.map((n) => {
  const r = all.find((x) => x.name === n);
  if (!r) throw new Error(`refs-beforedawn.mjs has no "${n}"`);
  return r;
});

/**
 * Five living, the narrator, and the puppet.
 *
 * ⚠️ ကိုဟန်ဇော် AND ရဲအောင် DIED IN EPISODE 4 AND ARE NOT ON THIS BOARD, and
 * neither are သက်မွန်, မင်းခန့်, ဖြိုးဝေ, ထွန်းမြတ် or မေခ. Six of them are
 * named out loud in this episode and one of them speaks. A plate would
 * eventually put one of them back in a frame; see rule 5.
 */
export const CAST = pick(ALL_CAST,
  ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ", "ရုပ်သေး"]);
export const PROPS = pick(ALL_PROPS, ["လက်ဖက်ရည်ခွက်", "ဓာတ်ပုံဟောင်း"]);
export const LOCS = pick(ALL_LOCS,
  ["လက်ဖက်ရည်ဆိုင်", "ရွာလယ်လမ်းမ", "ရွာတံခါးကြီး", "ဝါးတော"]);

/**
 * ⚠️ THE CLAY POT IS NOT ATTACHED ANYWHERE, AND THAT IS DELIBERATE.
 *
 * Thiha remembers the writing he found inside Min Khant's broken pot in the
 * first game. The series plate for မြေအိုး is one whole unbroken pot with
 * nothing written on it — made for the shots before it was dropped. Attaching
 * it to a frame of shards with marks on the inner curve fights itself the same
 * way the closed umbrella fought episode 4, so the broken pot lives in that
 * shot's own words.
 */

/** The project title in the lab. */
export const TITLE = "မိုးမလင်းခင် — အပိုင်း ၅ · လက်ဖက်တစ်ခွက်";

/** Episode-local camera keys the series grammar does not carry. */
const CAM5 = {
  ...CAM,
  tea: "ON THE TEA TABLE. Camera at table height square to the low wooden table, holding the "
    + "length of the table top and what stands on it.",
  cup: "ON ONE CUP. Camera close in at table height on a single glass cup, the rest of the table "
    + "soft behind it.",
  seat: "AT THE TABLE. Camera at table height a little way back from one person at the low table, "
    + "holding them from the waist up with the table in front of them.",
  door: "ON THE SHOP DOOR. Camera at chest height inside the teashop, square to its wide timber "
    + "doorway.",
  window: "AT THE SHOP WINDOW. Camera at chest height inside the teashop, square to the open "
    + "window, holding the opening and what can be seen through it.",
  clock: "ON THE CLOCK. Camera level with it, square to the round pendulum wall clock in its dark "
    + "wooden case on the back wall.",
  cal: "ON THE CALENDAR. Camera square to one paper calendar hanging flat on a plank wall, close "
    + "enough that it fills most of the frame.",
  print: "ON THE PHOTOGRAPH. Camera straight down on an old print held open in two hands, the "
    + "print filling the frame and the fingertips at its edges.",
  floor: "ON THE FLOOR. Camera a hand's width above the packed earth floor, holding the ground "
    + "and what lies on it.",
  up: "FROM BELOW. Camera low and tilted up towards the rafters and the dark ceiling above the "
    + "room.",
  road: "ALONG THE VILLAGE ROAD. Camera at chest height in the middle of the earth road, looking "
    + "down its length.",
  sky: "ON THE SKY. Camera tilted up past the roofline to the open sky, the black shapes of the "
    + "roofs across the bottom of the frame.",
  grove: "ALONG THE GROVE PATH. Camera at chest height on the narrow earth path running into the "
    + "bamboo, the stems closing it in on both sides.",
};

/** Episode-local lighting the series grammar does not carry. */
const TIME = {
  ...T,
  onelamp: "TIME: NIGHT, ONE OIL LAMP LEFT. A single small steady orange flame at one end of the "
    + "room, a narrow warm pool round it, and heavy black over everything past it.",
  going: "TIME: NIGHT, THE LANTERNS GOING OUT. Strings of paper lanterns overhead with most of "
    + "them already dark, two or three still lit far down the road, and the earth beneath them "
    + "falling away into black.",
};

const CONT = C;

/**
 * ⚠️ ONE ROOM, TWO HUNDRED SHOTS, AND IT HAS TO BE THE SAME ROOM EVERY TIME.
 *
 * The plate holds the empty shop. This holds it while six people are standing
 * round one table in it. It rides on the location AND on the shot's own
 * framing — see rule 6 and the whitelist below.
 *
 * ⚠️ THIS CLAUSE USED TO CLAIM THE REST OF THE GROUP, AND THAT FILLED THE
 * SHOP WITH VILLAGERS. The sentence read: "EVERY OTHER MEMBER OF THE GROUP IN
 * THIS FRAME IS AT THE SAME ONE TABLE AS WHOEVER THE SHOT IS ON, standing or
 * sitting round it in their own modern everyday Burmese clothes, their faces
 * dim and soft-focused at the edge of the lamplight." It was written to stop
 * the group scattering to other tables. Read as a picture it asserts that
 * other people ARE in the frame, with no count and no identity — so Flow drew
 * a teashop's worth, and drew them exactly as asked: dim, soft-focused faces
 * at the edge of the lamplight. Twenty-six of the twenty-eight shots Kaung
 * flagged carried it. The two that did not are a different fault each.
 *
 * Three things made it worse than clutter.
 *
 * ⚠️ THE EXTRAS CAME BACK AS THE VILLAGE. Old white shirts, longyi, hair
 * buns, a child at a table in shot 155, somebody working behind the counter in
 * shot 36 — in a shop that has been shut for eighteen years and a village CONT
 * says is long empty.
 *
 * ⚠️ THE CLAUSE IS A CONSTANT AND THE GROUP IS A COUNTDOWN. It said the
 * same thing in shot 200, where the room should be nearly empty and nearly
 * dark, and in shot 213, whose own text says "Nanda complete and alone" under
 * ONE OIL LAMP LEFT. Four people sat lit behind her.
 *
 * ⚠️ AND IT WAS NEVER NEEDED. Every shot that actually wants the group
 * already says so in its own line, with a number — "SIX PEOPLE STANDING
 * TOGETHER" (7), "SIX PEOPLE STAND ROUND IT" (16), "six pairs of hands" (17),
 * "three women standing in a row" (39), "FIVE PEOPLE STAND APART" (193). The
 * board authors its own crowds and counts them. So the room clause now says
 * the opposite, and says it as furniture rather than as absence.
 */
const CONT_ROOM =
  " ⚠️ IT IS THE SAME SMALL OLD MYANMAR TEASHOP IN EVERY SHOT: four or five low dark wooden "
  + "tables with short plastic stools round them, the wood ringed with old cup marks, a wooden "
  + "rack of upturned glass cups behind a plain counter, a blackened kettle standing on a cold "
  + "charcoal stove, and one round pendulum wall clock in a dark wooden case on the back wall. "
  + "⚠️ THE ONLY PEOPLE IN THIS FRAME ARE THE ONES THIS SHOT NAMES AND COUNTS, AND THEY ARE "
  + "ALL INSIDE THE ONE LIT PART OF THE ROOM. ⚠️ EVERY OTHER TABLE IN THE ROOM STANDS WITH "
  + "ITS STOOLS PUSHED "
  + "IN AND ITS TOP BARE AND WIPED, and the counter and the cold stove behind it stand just as "
  + "they were left, with the kettle cold on the ring. ⚠️ THE CORNERS OF THE ROOM AND THE AIR "
  + "UP AMONG THE RAFTERS ARE BLACK, AND THE TABLE STAYS LIT.";

/**
 * ⚠️ THE PLATE IS SHOT FROM THE DOORWAY AND THE SHOTS INHERITED THE DOORWAY.
 *
 * The teashop plate reads "seen from inside the doorway", and that composition
 * copied itself into the frames: a jamb down each edge of 33, 36, 66, 82, 107,
 * 155, 200 and 213, a fifth of the width gone to door frame. On a board whose
 * STYLE also demands the subject sit inside the central vertical third for the
 * 9:16 crop, that squeeze is being paid for twice. Not for `door`, whose three
 * shots are about the door.
 */
const CONT_INSIDE =
  " ⚠️ THE CAMERA STANDS INSIDE THE ROOM AMONG THE TABLES and the walls of the shop run out "
  + "past both edges of the frame, so the whole width of the picture is room.";

/**
 * The camera keys that can hold the room. Rule 6.
 *
 * ⚠️ `behind` IS ON THIS LIST AND USED NOT TO BE. Its own definition is
 * "the back of a head and shoulders filling the lower frame AND THE SPACE
 * BEYOND" — it shows the whole room. Left off, shot 171 got no teashop
 * description at all and Flow invented a village general store: shelves of
 * goods, dirt floor, bamboo wall, no tables, no cup rack, no clock. 189 and
 * 195 are the same key. The whitelist is still right to keep out `face`,
 * `hands`, `cup`, `insert` and `print`, which show their subject and let the
 * room go black — shot 75 is the proof.
 */
const SHOP = "လက်ဖက်ရည်ဆိုင်";
const ROOM_K = new Set(
  ["wide", "group", "two", "high", "tea", "seat", "door", "window", "up", "behind"]);

/**
 * ⚠️ THE GAME IS A ROW OF GLASSES AND THE AUDIENCE COUNTS IT DOWN.
 *
 * `cups: n` is how many of the six still hold tea. The drained ones stay on
 * the table in their own places, so the row reads as a tally and the shot
 * never has to say which person has drunk. ⚠️ AND NOTHING SEPARATES THE FULL
 * ONES FROM EACH OTHER — rule 2, restated in every frame that holds the table,
 * because one chipped rim is the whole mystery given away.
 */
const cupsClause = (n) => {
  const full = n === 0 ? "" :
    ` ⚠️ ${["", "ONE", "TWO", "THREE", "FOUR", "FIVE", "ALL SIX"][n]} OF THEM HOLD MILKY `
    + "ORANGE-BROWN TEA TWO THIRDS OF THE WAY UP, each with a thin pale ring where the condensed "
    + "milk has not fully mixed and a faint thread of steam standing above it.";
  const empty = n === 6 ? "" :
    ` ⚠️ THE OTHER ${["SIX", "FIVE", "FOUR", "THREE", "TWO", "ONE"][n]} STAND DRAINED AND EMPTY IN `
    + "THEIR OWN PLACES, with a thin brown film down the inside of the glass and a dry ring under "
    + "the foot.";
  return " ⚠️ SIX SMALL MYANMAR TEASHOP CUPS STAND IN ONE ROW ALONG THE LOW WOODEN TABLE, "
    + "six of them and no more, evenly spaced about a hand apart. ⚠️ EVERY ONE OF THEM IS THE "
    + "SAME PLAIN STRAIGHT-SIDED CLEAR-GLASS TUMBLER WITH A THICK BASE AND NO HANDLE ON IT, the "
    + "same size and the same scratched, slightly clouded glass as the next." + full + empty
    + " ⚠️ NOTHING WHATEVER TELLS THE FULL ONES APART FROM ONE ANOTHER: same glass, same level, "
    + "same colour, same steam, same wet ring under the foot.";
};

/** ⚠️ A GLASS ON THE FLOOR, AND EVERY PERSON IN THE FRAME WHOLE AND STANDING. */
const CONT_SMASH =
  " ⚠️ ONE GLASS CUP IS DOWN ON THE PACKED EARTH FLOOR IN FOUR OR FIVE CLEAN CURVED PIECES lying "
  + "flat and well apart, with a small wet patch soaking into the ground round them. ⚠️ EVERY "
  + "PERSON IN THIS FRAME IS STANDING COMPLETE AND UNHARMED AND EVERY SURFACE ON THEM IS CLEAN, "
  + "DRY AND WHOLE.";

/**
 * ⚠️ ONE PRINT, THIRTY SHOTS. The same clause episode 4 used, unchanged,
 * because it is the same photograph and a second description is how a serial
 * drifts. What the shot is pointing at in it is stated by the shot.
 */
const CONT_PHOTO =
  " ⚠️ IT IS THE SAME PRINT IN EVERY SHOT: an old colour photograph about the size of a hand, "
  + "curled up at two corners, soft and furred along one old fold, rubbed pale round the edges, a "
  + "narrow white border round the picture, the colours gone warm yellow-orange and low in "
  + "contrast. ⚠️ THE SCENE ON IT IS A VILLAGE SHINPYU PROCESSION IN FLAT OVERCAST DAYLIGHT with "
  + "gold ceremonial umbrellas along a dirt street and villagers standing about watching. ⚠️ EVERY "
  + "FACE IN IT STAYS SMALL, SOFT AND GRAINY the way a face is in an old snapshot.";

/**
 * ⚠️ THE REVEAL IS INSIDE A BAD PHOTOGRAPH AND HAS TO STAY INSIDE ONE.
 *
 * Three things identify her and they are the three things on her own plate:
 * the hair taken straight back, the level face, the plain metal watch on the
 * left wrist. ⚠️ AND SHE STAYS GRAINY. The moment this woman is sharper than
 * the villagers round her she stops being something found in an old print.
 */
const CONT_WOMAN =
  " ⚠️ WELL BEHIND THE PROCESSION AND THE WATCHING VILLAGERS, ONE WOMAN STANDS ALONE AND FACES "
  + "THE CAMERA: a Burmese woman of a little under thirty, slim, HER BLACK HAIR TAKEN STRAIGHT "
  + "BACK OFF HER FACE INTO A LOW TIDY KNOT, her expression level and quite calm, her arms down "
  + "at her sides, AND A PLAIN METAL WRISTWATCH ON HER LEFT WRIST. ⚠️ SHE IS IN THE ORDINARY "
  + "EVERYDAY BURMESE CLOTHES OF THAT TIME like everybody else in the print. ⚠️ SHE IS LIT BY THE "
  + "SAME FLAT OVERCAST DAYLIGHT AS THE REST OF THE PICTURE AND STAYS SMALL, SOFT AND GRAINY, and "
  + "she is the only person in it looking straight out of it.";

/**
 * ⚠️ WHAT IS WRONG WITH HER IS STILLNESS, AND THAT IS THE WHOLE OF IT.
 *
 * Rule 3. She has been photographed as an ordinary warm living woman for a
 * hundred and fifty shots and the reveal does not get to undo that — it is
 * only frightening because it does not. ⚠️ EVERY FRAME STILL SAYS WARM SKIN,
 * GOOD COLOUR, SAME CLOTHES, SAME LIGHT, exactly as it did at shot 1.
 */
const CONT_HER =
  " ⚠️ SHE IS COMPLETELY STILL, AND THAT IS THE ONLY THING OUT OF THE ORDINARY ABOUT HER. Her "
  + "face, her warm skin, her good colour, her deep teal-green blouse and her low tidy ponytail "
  + "are exactly as they have been all night, and the lamplight falls on her exactly as it falls "
  + "on everybody else in the room. ⚠️ HER CHEST DOES NOT RISE AND NOTHING ABOUT HER "
  + "STIRS — whatever her face is doing in this shot it is held exactly where the shot puts it. ⚠️ SHE IS SOLID, OPAQUE AND EVENLY LIT AND STANDS SQUARELY "
  + "ON THE FLOOR ON BOTH FEET, PHOTOGRAPHED EXACTLY AS ANY LIVING WOMAN IN THE SHOT WOULD BE.";

/** ⚠️ THREE SHOTS, AT THE VERY END, AND NO FRAME BEFORE THEM. Rule 3. */
const CONT_SMOKE =
  " ⚠️ FINE BLACK SMOKE IS COMING OFF HER SHOULDERS, ARMS AND BACK IN SLOW UPRIGHT THREADS and "
  + "gathering in the air above her. ⚠️ HER OUTLINE IS BREAKING UP FROM THE EDGES INWARDS so that "
  + "the lamplit room behind her shows faintly through her arms and her skirt while her face and "
  + "the front of her body are still clear. ⚠️ THE SMOKE IS DRY, BLACK AND WEIGHTLESS AND RISES "
  + "STRAIGHT UP. ⚠️ EVERYTHING ELSE IN THE FRAME IS ORDINARY, SOLID AND SHARP.";

/** ⚠️ THE ROOM PUTS ITSELF OUT WHILE THEY ARE STILL STANDING IN IT. */
const CONT_DIM =
  " ⚠️ THE OIL LAMPS IN THIS ROOM ARE GOING OUT ONE AT A TIME AND ONLY ONE SMALL FLAME IS STILL "
  + "BURNING, so the lit part of the frame is a narrow warm pool round that one lamp and "
  + "everything past it falls away into heavy black. ⚠️ THE LAMPS THAT HAVE GONE OUT STAND WHERE "
  + "THEY WERE, each with a dark wick and a thin grey thread standing above it.";

/** ⚠️ SIX, THEN FIVE. The arithmetic is the season. */
const CONT_COUNT =
  " ⚠️ THIS SHOT IS A HEAD COUNT AND THE NUMBER IS THE WHOLE POINT OF IT. Every person in frame "
  + "is complete, separated from the others by clear space, unoccluded, and lit exactly the same "
  + "as everybody else. ⚠️ THE NUMBER OF PEOPLE DESCRIBED ABOVE IS THE NUMBER OF PEOPLE IN THE "
  + "PICTURE.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "အဖွင့် · ငါ့ကိုလည်း မယုံနဲ့",
  7: "အခန်း ၁ · ခြောက်ယောက်",
  11: "အခန်း ၂ · ပြက္ခဒိန်ဟောင်း",
  14: "အခန်း ၃ · ပဉ္စမပွဲ",
  20: "အခန်း ၄ · ကိုယ်တိုင် ရွေးချယ်ပါ",
  26: "အခန်း ၅ · ခွက်ခြောက်ခွက်",
  30: "အခန်း ၆ · ငါ သောက်လိုက်မယ်",
  35: "အခန်း ၇ · မဲနှိုက်ကြတယ်",
  41: "အခန်း ၈ · တုန်နေတဲ့လက်",
  44: "အခန်း ၉ · ကျွန်မ အရင်သောက်မယ်",
  51: "အခန်း ၁၀ · နောက်တစ်ယောက်",
  55: "အခန်း ၁၁ · ငါ မသောက်ရဲဘူး",
  61: "အခန်း ၁၂ · ခွက်နှစ်ခွက်",
  66: "အခန်း ၁၃ · ခွက်လဲကြမလား",
  71: "အခန်း ၁၄ · တစ်ငုံ၊ နှစ်ငုံ",
  75: "အခန်း ၁၅ · နောက်ဆုံးတစ်ခွက်",
  81: "အခန်း ၁၆ · မသေသေးဘူးလား",
  85: "အခန်း ၁၇ · ရယ်သံ",
  93: "အခန်း ၁၈ · တစ်ယောက်က သိနေတယ်",
  101: "အခန်း ၁၉ · ဘယ်သူက ကြောက်မနေခဲ့တာလဲ",
  107: "အခန်း ၂၀ · ဘာလို့ အရင်သောက်ခဲ့တာလဲ",
  114: "အခန်း ၂၁ · ဓာတ်ပုံထဲက မိန်းမ",
  126: "အခန်း ၂၂ · ဆယ့်ရှစ်နှစ်",
  131: "အခန်း ၂၃ · ဒီပုံထဲက မိန်းမကို မင်းသိလား",
  140: "အခန်း ၂၄ · တကယ် တူနေတာပဲ",
  145: "အခန်း ၂၅ · ဝါးတောထဲက အသံ",
  155: "အခန်း ၂၆ · မင်း ဘယ်သူလဲ",
  164: "အခန်း ၂၇ · အသံတွေ",
  173: "အခန်း ၂၈ · ငါ့အသံတွေပဲ",
  180: "အခန်း ၂၉ · အဖြေမှန်ကန်ပါသည်",
  187: "အခန်း ၃၀ · ရုပ်သေးရဲ့ အလုပ်",
  195: "အခန်း ၃၁ · မင်းကို ငါ လိုအပ်လို့",
  208: "အခန်း ၃၂ · မိုးလင်းတော့မယ်",
  217: "အခန်း ၃၃ · နောက်ဆုံးတံခါး",
  226: "နောက်ဆုံးအခန်း · အစ်ကိုသီဟ",
};

/* ──────────────────────────────────────────────────────────────────────── */

export const SCENES = [

  { t: "Me Least of All", l: "ရွာလယ်လမ်းမ", k: "face", tm: "lantern",
    w: ["ဦးဘဦး"],
    g: "“ငါ့ကိုလည်း မယုံနဲ့…” — ဦးဘဦးရဲ့စကားကို ကြားလိုက်တဲ့အချိန် ကျွန်တော် သူ့မျက်နှာကို စိုက်ကြည့်နေမိတယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, turned a little away from the camera. ⚠️ HE "
      + "IS THE OLD MAN IN THE OFF-WHITE COLLARLESS TAIKPON JACKET, his white hair combed back and the "
      + "deep vertical lines standing down his cheeks. ⚠️ HIS MOUTH IS OPEN AND HIS EYES ARE OPEN, LEVEL "
      + "AND FIXED ON SOMETHING FAR PAST THE CAMERA. ⚠️ HIS SKIN IS WARM AND COMPLETELY ORDINARY. ⚠️ "
      + "BEHIND HIM AND WELL OUT OF FOCUS, A LINE OF LIT COLOURED PAPER LANTERNS RUNS AWAY DOWN A DARK "
      + "VILLAGE ROAD. Warm lantern colour across one side of his face, deep shadow on the other.",
    u: ["“ငါ့ကိုလည်း မယုံနဲ့…”",
      "ဦးဘဦးရဲ့စကားကို ကြားလိုက်တဲ့အချိန် ကျွန်တော် သူ့မျက်နှာကို စိုက်ကြည့်နေမိတယ်။"] },

  { t: "What Do You Mean, Uncle", l: "ရွာလယ်လမ်းမ", k: "two", tm: "lantern",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဘာကို ဆိုလိုတာလဲ ဦးလေး?” — သူက ပြန်မဖြေဘူး။ — အရှေ့ဘက်က လက်ဖက်ရည်ဆိုင်ဟောင်းကိုပဲ စိုက်ကြည့်နေတယ်။",
    p: "At chest height holding two men standing in the middle of the earth road, both complete in frame "
      + "and a pace apart: Thiha in the slate-grey shirt on the left, square to the old man and watching "
      + "his face; U Ba Oo in the off-white taikpon on the right, in profile, HIS FACE TURNED AWAY FROM "
      + "THIHA AND LEVEL, LOOKING STRAIGHT DOWN THE ROAD PAST THE CAMERA. ⚠️ HIS MOUTH IS CLOSED. ⚠️ "
      + "STRINGS OF LIT COLOURED PAPER LANTERNS RUN OVERHEAD AND THE ROAD BEHIND THEM GOES AWAY INTO "
      + "BLACK. Warm uneven lantern light from above.",
    u: ["“ဘာကို ဆိုလိုတာလဲ ဦးလေး?”",
      "သူက ပြန်မဖြေဘူး။",
      "အရှေ့ဘက်က လက်ဖက်ရည်ဆိုင်ဟောင်းကိုပဲ စိုက်ကြည့်နေတယ်။"] },

  { t: "The Shop Is Lit and the Door Stands Open", l: "လက်ဖက်ရည်ဆိုင်", k: "door", tm: "lamp",
    w: [],
    g: "ဆိုင်ထဲမှာ မီးရောင်တွေ လင်းနေတယ်။ တံခါးကလည်း ပွင့်နေတယ်။",
    p: "At chest height facing the teashop's wide timber doorway from a few paces outside it in the "
      + "dark. ⚠️ BOTH LEAVES OF THE DOOR STAND WIDE OPEN AND THE ROOM INSIDE IS LIT A STEADY WARM ORANGE "
      + "BY TWO OIL LAMPS, so the doorway reads as a plain bright rectangle cut out of a black shop "
      + "front. ⚠️ LOW DARK WOODEN TABLES AND SHORT PLASTIC STOOLS ARE VISIBLE INSIDE, and a wooden rack "
      + "of upturned glass cups stands behind the counter at the back. ⚠️ THE STEP AND THE PACKED EARTH "
      + "IN FRONT OF THE DOORWAY ARE EMPTY. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဆိုင်ထဲမှာ မီးရောင်တွေ လင်းနေတယ်။ တံခါးကလည်း ပွင့်နေတယ်။"] },

  { t: "Six Glasses, Already Poured", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    cups: 6,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "စားပွဲတစ်လုံးပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက် အဆင်သင့် ပြင်ထားတယ်။ — အငွေ့တွေတောင် ထွက်နေသေးတယ်။",
    p: "At table height square to one low dark wooden table in the lit room, the table top filling the "
      + "frame from side to side and the wood ringed with old cup marks. ⚠️ SIX GLASS CUPS STAND IN ONE "
      + "EVEN ROW ALONG IT. ⚠️ A THIN THREAD OF STEAM STANDS ABOVE EVERY ONE OF THEM, straight and "
      + "unbroken in the still warm air. ⚠️ THE REST OF THE TABLE TOP IS BARE. ⚠️ THE ROOM BEHIND THE "
      + "TABLE IS SOFT, DARK AND OUT OF FOCUS. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm oil lamp light low "
      + "across the glass.",
    u: ["စားပွဲတစ်လုံးပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက် အဆင်သင့် ပြင်ထားတယ်။",
      "အငွေ့တွေတောင် ထွက်နေသေးတယ်။"] },

  { t: "An Open Shop With Everybody Gone From It", l: "လက်ဖက်ရည်ဆိုင်", k: "wide", tm: "lamp",
    w: [],
    g: "ဆိုင်ထဲမှာတော့ လူတစ်ယောက်မှ မရှိဘူး။",
    p: "At chest height from just inside the doorway, far enough back to hold the whole small room. ⚠️ "
      + "FOUR OR FIVE LOW DARK WOODEN TABLES STAND ABOUT WITH SHORT PLASTIC STOOLS PUSHED IN AT THEM, "
      + "every stool empty. ⚠️ A WOODEN RACK OF UPTURNED GLASS CUPS STANDS BEHIND THE COUNTER WITH A "
      + "BLACKENED KETTLE ON A COLD CHARCOAL STOVE BESIDE IT, and a round pendulum wall clock in a dark "
      + "wooden case hangs on the back wall. ⚠️ TWO OIL LAMPS BURN ON TWO OF THE TABLES AND THE CORNERS "
      + "OF THE ROOM ARE BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဆိုင်ထဲမှာတော့ လူတစ်ယောက်မှ မရှိဘူး။"] },

  { t: "Let Us Go In, Thiha", l: "ရွာလယ်လမ်းမ", k: "two", tm: "lantern",
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်အနားကို ကပ်လာတယ်။ — “သီဟ… သွားကြရအောင်။ ဒီမှာရပ်နေလည်း ထူးမှာမဟုတ်ဘူး…”",
    p: "At chest height holding two people close together in the middle of the earth road, both complete "
      + "in frame: Nanda in the deep teal-green long-sleeved blouse and black htamein on the left, HER "
      + "FACE TURNED UP TO THIHA AND HER LIPS PARTED, one hand half raised towards his arm; Thiha in the "
      + "slate-grey shirt on the right, his head turned down towards her. ⚠️ BOTH FACES ARE WARM, CLEAR "
      + "AND COMPLETELY ORDINARY. ⚠️ LIT COLOURED PAPER LANTERNS RUN OVERHEAD AND A LIT DOORWAY STANDS "
      + "SMALL AND BRIGHT FAR BEHIND THEM. Warm lantern light from above, deep shadow at their feet.",
    u: ["နန္ဒာက ကျွန်တော့်အနားကို ကပ်လာတယ်။",
      "“သီဟ… သွားကြရအောင်။ ဒီမှာရပ်နေလည်း ထူးမှာမဟုတ်ဘူး…”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "Six Walk In", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့ ခြောက်ယောက် လက်ဖက်ရည်ဆိုင်ထဲ ဝင်လာခဲ့ကြတယ်။ — ကျွန်တော်၊ နန္ဒာ၊ ဦးဘဦး၊ သဇင်၊ မေဇင်နဲ့ ဒေါ်ခင်မာ။",
    p: "⚠️ SIX PEOPLE STANDING TOGETHER IN A LOOSE CLUSTER JUST INSIDE THE TEASHOP DOORWAY, held at "
      + "chest height from in front, all six complete and clear of one another: Thiha in slate-grey, "
      + "Nanda in deep teal-green, U Ba Oo in the off-white taikpon, Thazin in powder-blue with her hair "
      + "loose, May Zin in the white blouse and round spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY "
      + "ONE OF THEM HAS STOPPED JUST INSIDE THE DOOR AND IS LOOKING INTO THE ROOM. ⚠️ TWO OIL LAMPS BURN "
      + "ON THE TABLES BEYOND THEM.",
    u: ["ကျွန်တော်တို့ ခြောက်ယောက် လက်ဖက်ရည်ဆိုင်ထဲ ဝင်လာခဲ့ကြတယ်။",
      "ကျွန်တော်၊ နန္ဒာ၊ ဦးဘဦး၊ သဇင်၊ မေဇင်နဲ့ ဒေါ်ခင်မာ။"] },

  { t: "Twelve Came, Six Are Standing", l: "လက်ဖက်ရည်ဆိုင်", k: "high", tm: "lamp",
    count: true,
    w: ["သီဟ", "ဦးဘဦး", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ပထမဆုံး ဒီရွာကို ရောက်လာတုန်းက လူဆယ့်နှစ်ယောက် ရှိခဲ့တယ်။ — အခုတော့ ခြောက်ယောက်ပဲ ကျန်တော့တယ်။",
    p: "From above head height looking down across the small lit room. ⚠️ SIX PEOPLE STAND ABOUT ON THE "
      + "PACKED EARTH FLOOR BETWEEN THE TABLES, well apart from one another, each one complete and "
      + "separate and seen from above: the slate-grey shirt, the deep teal-green blouse, the off-white "
      + "taikpon, the powder-blue blouse, the white blouse, the mustard-yellow blouse. ⚠️ THE LOW TABLES "
      + "AND THE EMPTY STOOLS AROUND THEM FILL THE REST OF THE FLOOR. ⚠️ TWO OIL LAMPS MAKE TWO WARM "
      + "POOLS ON THE BOARDS AND THE REST OF THE FLOOR IS DARK.",
    u: ["ပထမဆုံး ဒီရွာကို ရောက်လာတုန်းက လူဆယ့်နှစ်ယောက် ရှိခဲ့တယ်။",
      "အခုတော့ ခြောက်ယောက်ပဲ ကျန်တော့တယ်။"] },

  { t: "One More Game After This One", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒီပွဲကိုသာ ကျော်ဖြတ်နိုင်ရင် နောက်ဆုံးပွဲတစ်ပွဲပဲ ကျန်တော့မယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND LEVEL AND HIS MOUTH IS CLOSED. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP "
      + "IN THE LAMPLIGHT. ⚠️ HIS SKIN IS WARM AND HIS FACE IS STEADY AND COMPLETELY ORDINARY. ⚠️ BEHIND "
      + "HIM THE TEASHOP IS SOFT, DARK AND OUT OF FOCUS WITH ONE SMALL ORANGE FLAME IN IT. Warm oil lamp "
      + "light low from one side, half his face in shadow.",
    u: ["ဒီပွဲကိုသာ ကျော်ဖြတ်နိုင်ရင် နောက်ဆုံးပွဲတစ်ပွဲပဲ ကျန်တော့မယ်။",
      "ကျွန်တော်တို့အားလုံး အိမ်ပြန်ဖို့ နီးလာပြီလို့ ထင်နေခဲ့ကြတယ်။"] },

  { t: "One of Us Had Somewhere Else to Be", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    w: ["နန္ဒာ", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ဒါပေမယ့် အဲဒီအချိန်မှာ ကျွန်တော်တို့ မသိသေးတဲ့ အရာတစ်ခုရှိတယ်။",
    p: "At chest height holding four people standing loosely round one low table in the lit room, all "
      + "four complete and clear of one another and none of them looking at the camera: Nanda in deep "
      + "teal-green, Thazin in powder-blue with her long hair loose, May Zin in the white blouse and "
      + "round spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY FACE IS TURNED DOWN TOWARDS THE TABLE "
      + "AND EVERY MOUTH IS CLOSED. ⚠️ THEIR SKIN IS WARM AND THEIR COLOUR IS GOOD AND ALL FOUR ARE LIT "
      + "EXACTLY THE SAME. Warm oil lamp light low across the table.",
    u: ["ဒါပေမယ့် အဲဒီအချိန်မှာ ကျွန်တော်တို့ မသိသေးတဲ့ အရာတစ်ခုရှိတယ်။",
      "ကျွန်တော်တို့ခြောက်ယောက်ထဲမှာ အိမ်ပြန်ဖို့ မလိုတဲ့သူတစ်ယောက် ပါနေတယ်ဆိုတာပဲ။"] },

  { t: "An Old Teashop", l: "လက်ဖက်ရည်ဆိုင်", k: "wide", tm: "lamp",
    w: [],
    g: "လက်ဖက်ရည်ဆိုင်ဟာ မြန်မာ့ရှေးဟောင်းလက်ဖက်ရည်ဆိုင်လေးတစ်ဆိုင်။",
    p: "At chest height from one corner of the room, far enough back to hold the counter and three of "
      + "the tables. ⚠️ THE TABLES ARE LOW, DARK AND WORN, RINGED ALL OVER WITH OLD CUP MARKS, AND SHORT "
      + "PLASTIC STOOLS STAND ROUND THEM. ⚠️ ON THE COUNTER STANDS AN OLD TEA URN OF DULL BEATEN METAL, "
      + "GREY WITH DUST, with a cloth strainer bag hanging beside it and a blackened kettle on a cold "
      + "charcoal stove. ⚠️ A WOODEN RACK OF UPTURNED GLASS CUPS FILLS THE WALL BEHIND IT. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE. Warm oil lamp light close in, black in the corners.",
    u: ["လက်ဖက်ရည်ဆိုင်ဟာ မြန်မာ့ရှေးဟောင်းလက်ဖက်ရည်ဆိုင်လေးတစ်ဆိုင်။",
      "သစ်သားစားပွဲတွေ၊ ခွေးခြေခုံတွေ၊ ဖုန်တက်နေတဲ့ လက်ဖက်ရည်ဖျော်စက်ဟောင်းတစ်လုံး။"] },

  { t: "A Paper Calendar on the Plank Wall", l: "လက်ဖက်ရည်ဆိုင်", k: "cal", tm: "lamp",
    w: [],
    g: "နံရံပေါ်မှာ ပြက္ခဒိန်ဟောင်းတစ်ခု ချိတ်ထားတယ်။ — **၂၀၀၈ ခုနှစ်၊ မေလ။**",
    p: "Square to one old paper calendar hanging flat on a plank wall from a single nail, close enough "
      + "that it fills most of the frame. ⚠️ THE PAPER IS DRY, FOXED AND CURLED AT THE BOTTOM CORNERS AND "
      + "HAS GONE YELLOW-BROWN WITH AGE. ⚠️ A GRID OF SMALL FADED DARK MARKS FILLS THE LOWER TWO THIRDS "
      + "OF IT IN EVEN ROWS AND COLUMNS, AND ONE SHORT HEAVY BLOCK OF LARGER MARKS SITS ALONE ACROSS THE "
      + "TOP. ⚠️ THE PRINTING STAYS SOFT, RUBBED AND SLIGHTLY OUT OF FOCUS AND READS AS MARKS RATHER THAN "
      + "AS WORDS. ⚠️ DUST LIES ALONG THE TOP EDGE. Warm oil lamp light raking across the paper.",
    u: ["နံရံပေါ်မှာ ပြက္ခဒိန်ဟောင်းတစ်ခု ချိတ်ထားတယ်။",
      { text: "၂၀၀၈ ခုနှစ်၊ မေလ။",
        say: "နှစ်ထောင့်ရှစ် ခုနှစ်၊ မေလ။" }] },

  { t: "The Door Swings Shut by Itself", l: "လက်ဖက်ရည်ဆိုင်", k: "door", tm: "lamp",
    w: [],
    g: "ကျွန်တော် ပြက္ခဒိန်ကို ကြည့်နေတုန်း— — **ဒုန်း!** — ဆိုင်တံခါးကြီး အလိုလို ပိတ်သွားတယ်။",
    p: "At chest height inside the room, square to the wide timber doorway. ⚠️ BOTH LEAVES OF THE DOOR "
      + "ARE SHUT FAST AND FLUSH IN THEIR FRAME, the old grey timber filling the frame and the long iron "
      + "strap hinges black against it. ⚠️ A HEAVY TIMBER BAR LIES ACROSS BOTH LEAVES IN TWO IRON "
      + "BRACKETS. ⚠️ THE PACKED EARTH FLOOR IN FRONT OF THE DOOR IS BARE AND EMPTY AND NOBODY IS "
      + "STANDING AT IT. ⚠️ THE ROOM ON THIS SIDE IS LIT WARM ORANGE AND THE EDGES OF THE DOOR ARE BLACK. "
      + "⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ကျွန်တော် ပြက္ခဒိန်ကို ကြည့်နေတုန်း—",
      "ဒုန်း!",
      "ဆိုင်တံခါးကြီး အလိုလို ပိတ်သွားတယ်။"] },

  { t: "On Strings From the Ceiling", l: "လက်ဖက်ရည်ဆိုင်", k: "up", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ပြီးတော့ မျက်နှာကြက်ကနေ ကြိုးတွဲလောင်းကျနေတဲ့ အနက်ရောင်ရုပ်သေးရုပ်တစ်ရုပ် ပေါ်လာတယ်။",
    p: "Low in the room and tilted up towards the dark rafters. ⚠️ ONE SMALL BLACK WOODEN MARIONETTE "
      + "HANGS DOWN OUT OF THE BLACK CEILING ON FINE DARK CORDS, held level at about the height of a "
      + "standing person's head, the cords running up out of the top of the frame. ⚠️ ITS CARVED LIMBS "
      + "HANG STRAIGHT DOWN AND ITS WOODEN JOINTS ARE PLAINLY VISIBLE AT THE SHOULDERS, ELBOWS, HIPS AND "
      + "KNEES. ⚠️ ITS FACE IS TURNED DOWN TOWARDS THE ROOM. ⚠️ THE RAFTERS AND THE THATCH ABOVE IT ARE "
      + "BLACK. Warm oil lamp light coming up from below onto the front of it.",
    u: ["ပြီးတော့ မျက်နှာကြက်ကနေ ကြိုးတွဲလောင်းကျနေတဲ့ အနက်ရောင်ရုပ်သေးရုပ်တစ်ရုပ် ပေါ်လာတယ်။"] },

  { t: "The Fifth Game", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ပဉ္စမပွဲ…” — **“လက်ဖက်တစ်ခွက်…”**",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "IT IS SQUARE TO THE CAMERA WITH ITS CARVED ARMS HANGING STRAIGHT DOWN AT ITS SIDES AND ITS FEET "
      + "CLEAR OF ANYTHING BELOW. ⚠️ THE SMOOTH BLACK CARVED FACE IS TURNED STRAIGHT FORWARD AND ITS CALM "
      + "CLOSED MOUTH AND TWO SHALLOW CARVED EYES ARE PAINTED OVER IN THE SAME DEAD BLACK. ⚠️ THE "
      + "TARNISHED SILVER THREAD AT THE HEMS OF ITS BLACKENED SILK CATCHES THE LAMPLIGHT. ⚠️ BEHIND IT "
      + "THERE IS NOTHING BUT BLACK.",
    u: ["“ပဉ္စမပွဲ…”",
      "“လက်ဖက်တစ်ခွက်…”"] },

  { t: "All Six Round the Table", l: "လက်ဖက်ရည်ဆိုင်", k: "high", tm: "lamp",
    cups: 6, count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး စားပွဲပတ်လည်မှာ ရပ်နေကြတယ်။ — ရုပ်သေးက ဆက်ပြောတယ်။",
    p: "From above head height looking straight down across one low wooden table. ⚠️ SIX PEOPLE STAND "
      + "ROUND IT, EVENLY SPACED AND WELL CLEAR OF ONE ANOTHER, every one complete and seen from above: "
      + "slate-grey, deep teal-green, off-white taikpon, powder-blue, white blouse, mustard-yellow. ⚠️ "
      + "EVERY FACE IS TURNED DOWN TOWARDS THE TABLE TOP. ⚠️ THE ROW OF GLASS CUPS LIES ALONG THE MIDDLE "
      + "OF THE TABLE BETWEEN THEM. ⚠️ THE FLOOR ROUND THE TABLE IS DARK PACKED EARTH. Warm oil lamp "
      + "light pooled on the table top.",
    u: ["ကျွန်တော်တို့အားလုံး စားပွဲပတ်လည်မှာ ရပ်နေကြတယ်။",
      "ရုပ်သေးက ဆက်ပြောတယ်။"] },

  { t: "One Each", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    cups: 6,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "“စားပွဲပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက် ရှိတယ်…” — “မင်းတို့အားလုံး တစ်ယောက်တစ်ခွက်စီ သောက်ရမယ်…”",
    p: "At table height square to the low wooden table with the table top filling the frame side to "
      + "side. ⚠️ SIX GLASS CUPS STAND IN ONE EVEN ROW ALONG IT, and six pairs of hands rest on the wood "
      + "behind them at the far edge of the frame, out of focus and cut off at the wrist. ⚠️ THE STEAM "
      + "STANDS STRAIGHT UP ABOVE THE GLASSES IN THE STILL AIR. ⚠️ THE REST OF THE TABLE TOP IS BARE. "
      + "Warm oil lamp light low and raking across the wood.",
    u: ["“စားပွဲပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက် ရှိတယ်…”",
      "“မင်းတို့အားလုံး တစ်ယောက်တစ်ခွက်စီ သောက်ရမယ်…”"] },

  { t: "Is That All of It", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "ဒေါ်ခင်မာက မေးတယ်။ — “ဒါပဲလား?” — ရုပ်သေးက ခေါင်းကို ဖြည်းဖြည်း စောင်းလိုက်တယ်။",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, turned a little up and away from the "
      + "camera. ⚠️ SHE IS THE SHORT SOLIDLY BUILT WOMAN OF FIFTY-FOUR IN THE MUSTARD-YELLOW LONG-SLEEVED "
      + "BLOUSE, her greying hair in a small tight knot and thanaka laid thickly in two broad rounds on "
      + "her cheeks. ⚠️ HER EYES ARE OPEN AND RAISED AND HER LIPS ARE PARTED. ⚠️ HER SKIN IS WARM AND HER "
      + "COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light from "
      + "below one side of her face.",
    u: ["ဒေါ်ခင်မာက မေးတယ်။",
      "“ဒါပဲလား?”",
      "ရုပ်သေးက ခေါင်းကို ဖြည်းဖြည်း စောင်းလိုက်တယ်။"] },

  { t: "One of the Six Carries Something Else", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“ခြောက်ခွက်ထဲက တစ်ခွက်မှာ အဆိပ်ပါတယ်…”**",
    p: "Level with the puppet, close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "ITS HEAD IS TILTED OVER TOWARDS ONE SHOULDER AND HELD THERE, the rest of it square and still "
      + "with its carved arms straight down at its sides. ⚠️ THE SMOOTH BLACK FACE IS TURNED TOWARDS THE "
      + "CAMERA AT THAT ANGLE AND ITS CARVED MOUTH IS CLOSED. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE "
      + "TOP OF THE FRAME. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. Warm oil lamp light low on one side "
      + "of the carved face, the other side in shadow.",
    u: ["“ခြောက်ခွက်ထဲက တစ်ခွက်မှာ အဆိပ်ပါတယ်…”"] },

  { t: "Which One Is It", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["မေဇင်"],
    g: "ဒေါ်ခင်မာက နောက်ဆုတ်သွားတယ်။ — မေဇင်က လက်ဖက်ရည်ခွက်တွေကို ကြည့်ပြီး မေးတယ်။ — “ဘယ်ခွက်မှာပါလဲ?”",
    p: "Close on May Zin at eye height, head and shoulders, her face angled down towards something below "
      + "the frame. ⚠️ SHE IS THE NEAT WOMAN OF TWENTY-SEVEN IN THE CRISP WHITE COLLARED BLOUSE WITH "
      + "ROUND THIN-RIMMED SPECTACLES, her shoulder-length hair held back behind one ear with a small "
      + "dark clip. ⚠️ THE LAMPLIGHT CATCHES BOTH LENSES AND HER EYES ARE OPEN AND CLEAR BEHIND THEM. ⚠️ "
      + "HER LIPS ARE PARTED. ⚠️ BEHIND HER THE ROOM FALLS AWAY INTO BLACK. Warm oil lamp light low from "
      + "one side.",
    u: ["ဒေါ်ခင်မာက နောက်ဆုတ်သွားတယ်။",
      "မေဇင်က လက်ဖက်ရည်ခွက်တွေကို ကြည့်ပြီး မေးတယ်။",
      "“ဘယ်ခွက်မှာပါလဲ?”"] },

  { t: "Choose for Yourselves", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ကိုယ်တိုင် ရွေးချယ်ပါ…” — “တစ်ယောက်က တစ်ခွက်ပဲ သောက်ရမယ်…”",
    p: "Level with the puppet and a little further back, holding all of it against black air with the "
      + "fine dark cords running up out of the frame. ⚠️ IT HANGS SQUARE AND STILL WITH ITS CARVED ARMS "
      + "STRAIGHT DOWN AND ITS WOODEN FEET CLEAR OF ANYTHING. ⚠️ ONE CORNER OF THE SHORT CAPE OVER ITS "
      + "SHOULDERS IS LIFTED A LITTLE AND HELD THERE. ⚠️ ITS SMOOTH BLACK FACE IS TURNED STRAIGHT "
      + "FORWARD. ⚠️ FAR BELOW IT AND WELL OUT OF FOCUS, THE WARM ORANGE OF A LAMPLIT TABLE TOP SHOWS AT "
      + "THE BOTTOM EDGE OF THE FRAME.",
    u: ["“ကိုယ်တိုင် ရွေးချယ်ပါ…”",
      "“တစ်ယောက်က တစ်ခွက်ပဲ သောက်ရမယ်…”"] },

  { t: "Everybody Drinks Before the Second Bell", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး"],
    g: "“မသောက်ဘဲ ကျန်နေသူရှိရင် ပွဲမပြီးဘူး…” — “ဒုတိယခေါင်းလောင်း မမြည်ခင် အားလုံးသောက်ပြီးရမယ်…”",
    p: "At chest height holding three people standing in a row behind one low table, all three complete "
      + "and a clear space between each: Thiha in the slate-grey shirt, Nanda in the deep teal-green "
      + "blouse, U Ba Oo in the off-white taikpon. ⚠️ ALL THREE FACES ARE RAISED AND TURNED UP TOWARDS "
      + "SOMETHING HIGH AND OUT OF FRAME AND ALL THREE MOUTHS ARE CLOSED. ⚠️ THEIR SKIN IS WARM, THEIR "
      + "COLOUR IS GOOD AND ALL THREE ARE LIT EXACTLY THE SAME. Warm oil lamp light from below, the "
      + "ceiling above them black.",
    u: ["“မသောက်ဘဲ ကျန်နေသူရှိရင် ပွဲမပြီးဘူး…”",
      "“ဒုတိယခေါင်းလောင်း မမြည်ခင် အားလုံးသောက်ပြီးရမယ်…”"] },

  { t: "Then One of Us Has to Go", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "နန္ဒာက မေးလိုက်တယ်။ — “တစ်ခွက်မှာ အဆိပ်ပါတယ်ဆိုတော့ တစ်ယောက်တော့ သေရမှာပေါ့?”",
    p: "Close on Nanda at eye height, head and shoulders, her face raised and turned up towards "
      + "something out of frame. ⚠️ SHE IS THE SLIM COMPOSED WOMAN OF TWENTY-NINE IN THE DEEP TEAL-GREEN "
      + "LONG-SLEEVED BLOUSE, her black hair pulled back into a low tidy ponytail with nothing loose at "
      + "the front. ⚠️ HER EYES ARE OPEN AND LEVEL AND HER LIPS ARE PARTED. ⚠️ HER SKIN IS WARM AND HER "
      + "COLOUR IS GOOD AND HER FACE IS CALM, CAPABLE AND COMPLETELY ORDINARY. ⚠️ BEHIND HER THE ROOM IS "
      + "SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light low from one side.",
    u: ["နန္ဒာက မေးလိုက်တယ်။",
      "“တစ်ခွက်မှာ အဆိပ်ပါတယ်ဆိုတော့ တစ်ယောက်တော့ သေရမှာပေါ့?”"] },

  { t: "It Lowers Its Head", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ရုပ်သေးက ဘာမှပြန်မဖြေဘူး။ — သူ့ခေါင်းကို အောက်ငုံ့လိုက်တယ်။ — ပြီးတော့—",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "ITS CARVED HEAD IS TIPPED FORWARD AND DOWN SO THAT THE STIFF POINTED HEADDRESS IS TOWARDS THE "
      + "CAMERA AND THE SMOOTH BLACK FACE IS ANGLED AT THE FLOOR. ⚠️ THE REST OF IT HANGS SQUARE AND "
      + "STILL WITH ITS ARMS STRAIGHT DOWN. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME AND "
      + "ONE OF THEM IS SLACK. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. Warm oil lamp light low on the "
      + "top of the headdress.",
    u: ["ရုပ်သေးက ဘာမှပြန်မဖြေဘူး။",
      "သူ့ခေါင်းကို အောက်ငုံ့လိုက်တယ်။",
      "ပြီးတော့—"] },

  { t: "The First Bell", l: "ရွာတံခါးကြီး", k: "gate", tm: "dark",
    w: [],
    g: "**ဒုန်း!** — ပထမခေါင်းလောင်း မြည်သွားတယ်။",
    p: "At chest height square to the huge old timber gate from well back inside the village, the two "
      + "massive teak leaves filling most of the frame and shut fast with a single heavy timber bar "
      + "across them in iron brackets. ⚠️ THE WOOD IS GREY, SPLIT AND VERY OLD AND THE IRON STRAPS AND "
      + "STUDS ARE ORANGE WITH RUST. ⚠️ THE GROUND IN FRONT OF IT IS BARE PACKED EARTH. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE. Thin cold moonlight from high up, the carved posts and the small tiered "
      + "roof above the gate almost black.",
    u: ["ဒုန်း!",
      "ပထမခေါင်းလောင်း မြည်သွားတယ်။"] },

  { t: "Six People Looking at Six Glasses", l: "လက်ဖက်ရည်ဆိုင်", k: "high", tm: "lamp",
    cups: 6, count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့ ခြောက်ယောက်လုံး လက်ဖက်ရည်ခွက်တွေကို စိုက်ကြည့်နေကြတယ်။ — အပြင်ပန်းကတော့ ခွက်အားလုံး အတူတူပဲ။",
    p: "From above head height looking straight down on one low wooden table. ⚠️ SIX PEOPLE STAND ROUND "
      + "IT, EVENLY SPACED AND WELL CLEAR OF ONE ANOTHER, every one complete and seen from above: "
      + "slate-grey, deep teal-green, off-white taikpon, powder-blue, white blouse, mustard-yellow. ⚠️ "
      + "EVERY SINGLE FACE IS TURNED DOWN TOWARDS THE ROW OF GLASS CUPS ALONG THE MIDDLE OF THE TABLE. ⚠️ "
      + "NOBODY IS TOUCHING THE TABLE OR ANYTHING ON IT. Warm oil lamp light pooled on the table top, the "
      + "floor round it dark.",
    u: ["ကျွန်တော်တို့ ခြောက်ယောက်လုံး လက်ဖက်ရည်ခွက်တွေကို စိုက်ကြည့်နေကြတယ်။",
      "အပြင်ပန်းကတော့ ခွက်အားလုံး အတူတူပဲ။"] },

  { t: "The Same Colour, the Same Steam", l: "လက်ဖက်ရည်ဆိုင်", k: "cup", tm: "lamp",
    cups: 6,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "အရောင်တူတယ်။ — အနံ့တူတယ်။ — အငွေ့ထွက်နေတာလည်း တူတယ်။",
    p: "Close in at table height on two glass cups standing side by side at the near end of the row, "
      + "filling most of the frame, with the rest of the row falling away soft and out of focus behind "
      + "them. ⚠️ BOTH GLASSES HOLD THE SAME MILKY ORANGE-BROWN TEA TO EXACTLY THE SAME LEVEL, with the "
      + "same thin pale ring where the condensed milk has not fully mixed and the same faint film on the "
      + "surface. ⚠️ A THIN THREAD OF STEAM STANDS ABOVE EACH OF THEM. ⚠️ EACH STANDS ON ITS OWN SMALL "
      + "WET RING ON THE DARK WOOD. Warm oil lamp light raking low across the glass.",
    u: ["အရောင်တူတယ်။",
      "အနံ့တူတယ်။",
      "အငွေ့ထွက်နေတာလည်း တူတယ်။"] },

  { t: "Could We Leave One Standing", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["သဇင်"],
    g: "ဒါပေမယ့် တစ်ခွက်မှာ အဆိပ်ရှိနေတယ်တဲ့။ — သဇင်က ပြောတယ်။ — “ဒါဆို ခွက်တစ်ခွက်ကို ဘယ်သူမှ မသောက်ဘဲထားလို့ မရဘူးလား?”",
    p: "Close on Thazin at eye height, head and shoulders, turned a little towards the camera. ⚠️ SHE IS "
      + "THE SLIGHT QUIET WOMAN OF TWENTY-SIX IN THE PALE POWDER-BLUE LONG-SLEEVED BLOUSE, HER LONG BLACK "
      + "HAIR COMPLETELY LOOSE PAST HER SHOULDERS WITH A CENTRE PARTING, and one small plain wooden "
      + "pendant on a dark cord at her throat. ⚠️ HER EYES ARE OPEN AND LOWERED AND HER LIPS ARE PARTED. "
      + "⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light "
      + "low from one side.",
    u: ["ဒါပေမယ့် တစ်ခွက်မှာ အဆိပ်ရှိနေတယ်တဲ့။",
      "သဇင်က ပြောတယ်။",
      "“ဒါဆို ခွက်တစ်ခွက်ကို ဘယ်သူမှ မသောက်ဘဲထားလို့ မရဘူးလား?”"] },

  { t: "All Six of Us Have to Drink", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["မေဇင်", "သဇင်"],
    g: "မေဇင်က ခေါင်းခါတယ်။ — “မရဘူး။ ခြောက်ယောက်လုံး သောက်ရမယ်လို့ ပြောထားတယ်…”",
    p: "At chest height holding two women facing each other in profile across one end of the low table, "
      + "a pace apart and both complete in frame: May Zin in the crisp white blouse and round spectacles "
      + "on the left, Thazin in the pale powder-blue blouse with her long hair loose on the right. ⚠️ MAY "
      + "ZIN'S HEAD IS TURNING FROM SIDE TO SIDE AND HER CHIN IS LIFTED; THAZIN IS SQUARE TO HER AND "
      + "WATCHING HER FACE. ⚠️ BOTH ARE WARM SKINNED, CLEAR EYED AND LIT EXACTLY THE SAME. Warm oil lamp "
      + "light low between them, the room behind them black.",
    u: ["မေဇင်က ခေါင်းခါတယ်။",
      "“မရဘူး။ ခြောက်ယောက်လုံး သောက်ရမယ်လို့ ပြောထားတယ်…”"] },

  { t: "He Sits Down on a Stool", l: "လက်ဖက်ရည်ဆိုင်", k: "seat", tm: "lamp",
    cups: 6,
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက ခွေးခြေခုံပေါ်ကို ဖြည်းဖြည်းထိုင်ချလိုက်တယ်။ — သူ့မျက်နှာက အရမ်းပင်ပန်းနေပြီ။",
    p: "At table height a little way back from one person at the low table, holding U Ba Oo from the "
      + "waist up. ⚠️ HE IS SITTING DOWN ON A SHORT PLASTIC STOOL WITH HIS BACK A LITTLE ROUNDED AND BOTH "
      + "HANDS FLAT ON HIS KNEES, THE OFF-WHITE COLLARLESS TAIKPON LOOSE ON HIM. ⚠️ HIS WHITE HAIR IS "
      + "COMBED BACK AND HIS FACE IS TURNED DOWN AND AWAY FROM THE TABLE. ⚠️ HIS EYES ARE HALF CLOSED AND "
      + "THE DEEP LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ THE EDGE OF THE TABLE AND THE ROW OF GLASS "
      + "CUPS ARE IN FRONT OF HIM. Warm oil lamp light low from one side.",
    u: ["ဦးဘဦးက ခွေးခြေခုံပေါ်ကို ဖြည်းဖြည်းထိုင်ချလိုက်တယ်။",
      "သူ့မျက်နှာက အရမ်းပင်ပန်းနေပြီ။"] },

  { t: "Ye Aung Gave His Life for Him", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "စတုတ္ထပွဲမှာ ရဲအောင်က သူ့ကိုကယ်ရင်း အသက်ဆုံးရှုံးခဲ့ရတာ။",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND FIXED ON NOTHING AND HIS MOUTH IS CLOSED. ⚠️ HIS FACE IS COMPLETELY STILL AND THE DEEP "
      + "VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS WHITE HAIR IS COMBED BACK AND HIS SKIN "
      + "IS WARM, SMOOTH BETWEEN THE LINES AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS SOFT, DARK "
      + "AND OUT OF FOCUS WITH ONE SMALL ORANGE FLAME FAR OFF IN IT. Warm oil lamp light low from one "
      + "side, half his face in shadow.",
    u: ["စတုတ္ထပွဲမှာ ရဲအောင်က သူ့ကိုကယ်ရင်း အသက်ဆုံးရှုံးခဲ့ရတာ။"] },

  { t: "I Will Take Mine First", l: "လက်ဖက်ရည်ဆိုင်", k: "seat", tm: "lamp",
    cups: 6,
    w: ["ဦးဘဦး", "လက်ဖက်ရည်ခွက်"],
    g: "ဦးဘဦးက လက်ဖက်ရည်ခွက်တွေကို ကြည့်ပြီး ပြောတယ်။ — “ငါ သောက်လိုက်မယ်…”",
    p: "At table height a little way back from U Ba Oo sitting at the low table, holding him from the "
      + "waist up with the table and the row of glass cups across the front of the frame. ⚠️ HIS FACE IS "
      + "TURNED DOWN TOWARDS THE CUPS AND HIS EYES ARE ON THEM. ⚠️ BOTH HIS HANDS ARE STILL FLAT ON HIS "
      + "KNEES AND HE IS TOUCHING NOTHING ON THE TABLE. ⚠️ HIS MOUTH IS OPEN. ⚠️ THE OTHERS IN THE ROOM "
      + "BEHIND HIM ARE DIM AND SOFT-FOCUSED AT THE EDGE OF THE LAMPLIGHT. Warm oil lamp light pooled on "
      + "the table top.",
    u: ["ဦးဘဦးက လက်ဖက်ရည်ခွက်တွေကို ကြည့်ပြီး ပြောတယ်။",
      "“ငါ သောက်လိုက်မယ်…”"] },

  { t: "My Life Is Already Long", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။ — “ဘာပြောတာလဲ ဦးလေး?”",
    p: "At chest height holding two men facing each other in profile beside the low table, a pace apart "
      + "and both complete in frame: Thiha in the slate-grey shirt standing on the left and leaning in a "
      + "little, U Ba Oo in the off-white taikpon seated on the stool on the right with his face raised "
      + "to him. ⚠️ THE OLD MAN'S MOUTH IS OPEN AND HIS EYES ARE LEVEL ON THIHA'S FACE; THIHA'S BROW IS "
      + "DRAWN TOGETHER. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light between "
      + "them, the room behind them black.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဘာပြောတာလဲ ဦးလေး?”",
      "“ငါ့အသက်ကလည်း ကြီးပြီ။ မင်းတို့ လူငယ်တွေထက် ငါသေတာက ပိုကောင်းပါတယ်…”"] },

  { t: "Which Glass It Is Stays Hidden", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် ခေါင်းခါလိုက်တယ်။ — “အဲဒီလိုမဟုတ်ဘူး ဦးလေး။ ဘယ်ခွက်မှာ အဆိပ်ပါလဲဆိုတာ မသိဘူးလေ…”",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and to one side "
      + "towards somebody seated out of frame. ⚠️ HIS EYES ARE OPEN AND LOWERED AND HIS LIPS ARE PARTED. "
      + "⚠️ HIS BROW IS DRAWN TOGETHER AND HIS JAW IS SET. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT "
      + "EYEBROW IS SHARP. ⚠️ ONE SHOULDER OF AN OFF-WHITE COLLARLESS JACKET SITS SOFT AND OUT OF FOCUS "
      + "AT THE BOTTOM EDGE OF THE FRAME. Warm oil lamp light low from one side.",
    u: ["ကျွန်တော် ခေါင်းခါလိုက်တယ်။",
      "“အဲဒီလိုမဟုတ်ဘူး ဦးလေး။ ဘယ်ခွက်မှာ အဆိပ်ပါလဲဆိုတာ မသိဘူးလေ…”",
      "“မသိလည်း ကံစမ်းရမှာပဲကွာ…”"] },

  { t: "Shall We Draw for Them", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "အဲဒီအချိန် နန္ဒာက ဝင်ပြောတယ်။ — “ကျွန်မတို့ ခွက်ရွေးဖို့ မဲနှိုက်ကြမလား?”",
    p: "Close on Nanda at eye height, head and shoulders, turned a little towards the camera with her "
      + "chin lifted. ⚠️ HER EYES ARE OPEN AND LEVEL AND HER LIPS ARE PARTED. ⚠️ HER BLACK HAIR IS PULLED "
      + "BACK INTO THE LOW TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ HER SKIN IS WARM AND HER "
      + "COLOUR IS GOOD AND HER FACE IS CALM AND COMPLETELY ORDINARY. ⚠️ BEHIND HER THE ROOM IS SOFT, "
      + "DARK AND OUT OF FOCUS. Warm oil lamp light low from one side, half her face in soft shadow.",
    u: ["အဲဒီအချိန် နန္ဒာက ဝင်ပြောတယ်။",
      "“ကျွန်မတို့ ခွက်ရွေးဖို့ မဲနှိုက်ကြမလား?”"] },

  { t: "That Would Be Fair", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["မေဇင်", "နန္ဒာ"],
    g: "မေဇင်က ခေါင်းညိတ်တယ်။ — “အဲဒီလိုဆို တရားမျှတမယ်ထင်တယ်…” — ကျွန်တော်လည်း သဘောတူလိုက်တယ်။",
    p: "At chest height holding two women standing beside the low table, both complete in frame and a "
      + "pace apart: May Zin in the crisp white blouse and round spectacles on the left with her chin "
      + "going down in a nod, Nanda in the deep teal-green blouse on the right and square to her. ⚠️ BOTH "
      + "FACES ARE CLEAR AND LEVEL AND BOTH MOUTHS ARE CLOSED. ⚠️ BOTH ARE WARM SKINNED, GOOD IN COLOUR "
      + "AND LIT EXACTLY THE SAME. ⚠️ THE EDGE OF THE LAMPLIT TABLE RUNS ACROSS THE BOTTOM OF THE FRAME. "
      + "Warm oil lamp light low between them.",
    u: ["မေဇင်က ခေါင်းညိတ်တယ်။",
      "“အဲဒီလိုဆို တရားမျှတမယ်ထင်တယ်…”",
      "ကျွန်တော်လည်း သဘောတူလိုက်တယ်။"] },

  { t: "An Old Sheet Torn Into Six", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "စားပွဲပေါ်က စက္ကူဟောင်းတစ်ရွက်ကို ခြောက်ပိုင်းဆုတ်ပြီး နံပါတ်တွေ ရေးလိုက်ကြတယ်။ — တစ်ကနေ ခြောက်အထိ။",
    p: "Close in on two bare hands over the lamplit table top, the rest of the body out of frame. ⚠️ THE "
      + "HANDS ARE TEARING A DRY YELLOWED SHEET OF OLD PAPER AND SIX SMALL RAGGED SCRAPS OF IT ALREADY "
      + "LIE ON THE DARK WOOD, each one about the size of a thumb and each with ONE SHORT SOFT DARK MARK "
      + "ON IT that stays blurred and reads as a mark rather than as a figure. ⚠️ THE SCRAPS ARE FACE UP "
      + "AND WELL APART. ⚠️ A STUB OF SOFT PENCIL LIES BESIDE THEM. Warm oil lamp light raking low across "
      + "the paper, the room behind black.",
    u: ["စားပွဲပေါ်က စက္ကူဟောင်းတစ်ရွက်ကို ခြောက်ပိုင်းဆုတ်ပြီး နံပါတ်တွေ ရေးလိုက်ကြတယ်။",
      "တစ်ကနေ ခြောက်အထိ။",
      "ပြီးတော့ မဲနှိုက်ကြတယ်။"] },

  { t: "Six, Two, Four", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "ကျွန်တော်က နံပါတ်ခြောက် ရတယ်။ — နန္ဒာက နံပါတ်နှစ်။ — ဦးဘဦးက နံပါတ်လေး။",
    p: "Close in at table height on one open upturned palm held over the dark lamplit wood, the rest of "
      + "the body out of frame. ⚠️ ONE SMALL RAGGED SCRAP OF YELLOWED PAPER LIES FLAT ON THE PALM WITH "
      + "ONE SHORT SOFT DARK MARK ON IT, the mark blurred and reading as a mark rather than as a figure. "
      + "⚠️ THE FINGERS ARE OPEN AND RELAXED AND THE SKIN IS WARM. ⚠️ TWO MORE HANDS ARE SOFT AND OUT OF "
      + "FOCUS BEHIND IT, each closed round something small. Warm oil lamp light low across the palm, the "
      + "room behind it black.",
    u: ["ကျွန်တော်က နံပါတ်ခြောက် ရတယ်။",
      "နန္ဒာက နံပါတ်နှစ်။",
      "ဦးဘဦးက နံပါတ်လေး။"] },

  { t: "One, Three, Five", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    w: ["သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "သဇင်က နံပါတ်တစ်။ — မေဇင်က နံပါတ်သုံး။ — ဒေါ်ခင်မာက နံပါတ်ငါး။",
    p: "At chest height holding three women standing in a row behind the low table, all three complete "
      + "and a clear space between each: Thazin in pale powder-blue with her long hair loose, May Zin in "
      + "the crisp white blouse and round spectacles, Daw Khin Ma in mustard-yellow with thanaka on her "
      + "cheeks. ⚠️ EACH OF THEM IS LOOKING DOWN AT A SMALL RAGGED SCRAP OF YELLOWED PAPER HELD IN HER "
      + "OWN FINGERS. ⚠️ ALL THREE ARE WARM SKINNED, GOOD IN COLOUR AND LIT EXACTLY THE SAME. Warm oil "
      + "lamp light low from the table, the room behind them black.",
    u: ["သဇင်က နံပါတ်တစ်။",
      "မေဇင်က နံပါတ်သုံး။",
      "ဒေါ်ခင်မာက နံပါတ်ငါး။"] },

  { t: "Each to the Glass That Fell to Them", l: "လက်ဖက်ရည်ဆိုင်", k: "high", tm: "lamp",
    cups: 6, count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့ တစ်ယောက်စီ ကိုယ်ကျတဲ့ခွက်ရှေ့ကို သွားထိုင်ကြတယ်။",
    p: "From above head height looking straight down on one low wooden table. ⚠️ SIX PEOPLE ARE NOW "
      + "SEATED ON SHORT STOOLS ROUND IT, ONE BEHIND EACH GLASS, evenly spaced and well clear of one "
      + "another, every one complete and seen from above: slate-grey, deep teal-green, off-white taikpon, "
      + "powder-blue, white blouse, mustard-yellow. ⚠️ THE ROW OF GLASS CUPS LIES ALONG THE MIDDLE OF THE "
      + "TABLE WITH ONE CUP IN FRONT OF EACH PERSON. ⚠️ EVERY FACE IS TURNED DOWN TOWARDS THE TABLE. Warm "
      + "oil lamp light pooled on the table top.",
    u: ["ကျွန်တော်တို့ တစ်ယောက်စီ ကိုယ်ကျတဲ့ခွက်ရှေ့ကို သွားထိုင်ကြတယ်။"] },

  { t: "Her Hand Closes Round the Glass", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    cups: 6,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ဒေါ်ခင်မာက သူ့ခွက်ကို လက်နဲ့ကိုင်လိုက်တယ်။ — သူ့လက်တွေ တုန်နေတယ်။",
    p: "Close in at table height on one woman's hand on the dark lamplit table top, the rest of her out "
      + "of frame. ⚠️ THE HAND IS CLOSED ROUND ONE GLASS CUP OF MILKY ORANGE-BROWN TEA, the fingers short "
      + "and work-worn and the knuckles standing out white where they press the glass. ⚠️ THE WRIST AND "
      + "THE CUFF OF A MUSTARD-YELLOW SLEEVE SHOW AT THE EDGE OF THE FRAME. ⚠️ THE SKIN IS WARM AND "
      + "ORDINARY. ⚠️ THE OTHER GLASSES STAND SOFT AND OUT OF FOCUS ALONG THE TABLE BEHIND IT. Warm oil "
      + "lamp light raking low across the hand and the glass.",
    u: ["ဒေါ်ခင်မာက သူ့ခွက်ကို လက်နဲ့ကိုင်လိုက်တယ်။",
      "သူ့လက်တွေ တုန်နေတယ်။"] },

  { t: "Min Khant Tried to Reach Me", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "“မင်းခန့်က ငါ့ကို ကယ်ဖို့ ကြိုးစားခဲ့တာ…” — သူ့အသံက တုန်နေတယ်။",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, turned a little towards the camera. ⚠️ "
      + "HER EYES ARE OPEN AND WET AND LOWERED AND HER MOUTH IS OPEN. ⚠️ HER GREYING HAIR IS IN THE SMALL "
      + "TIGHT KNOT AND THE THANAKA LIES THICKLY IN TWO BROAD ROUNDS ON HER CHEEKS. ⚠️ HER SKIN IS WARM "
      + "AND HER COLOUR IS GOOD. ⚠️ HER CHIN IS TREMBLING AND THE REST OF HER FACE IS STILL. ⚠️ BEHIND "
      + "HER THE ROOM IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light low from one side.",
    u: ["“မင်းခန့်က ငါ့ကို ကယ်ဖို့ ကြိုးစားခဲ့တာ…”",
      "သူ့အသံက တုန်နေတယ်။",
      "“သူ့ကြောင့် ငါအသက်ရှင်ခဲ့တာ။ အခု ငါသေရရင် သူ့ကို ဘယ်လိုမျက်နှာပြရမလဲ…”"] },

  { t: "I Had Nothing to Give Her", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် ဘာမှပြန်မပြောနိုင်ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned towards somebody out of "
      + "frame. ⚠️ HIS EYES ARE OPEN AND LEVEL AND HIS MOUTH IS CLOSED AND SET. ⚠️ HIS JAW IS TIGHT AND "
      + "HIS BROW IS DRAWN SLIGHTLY TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS "
      + "SHARP. ⚠️ HIS SKIN IS WARM AND HIS FACE IS COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE TEASHOP FALLS "
      + "AWAY INTO BLACK. Warm oil lamp light low from one side, half his face in shadow.",
    u: ["ကျွန်တော် ဘာမှပြန်မပြောနိုင်ဘူး။"] },

  { t: "I Will Go First", l: "လက်ဖက်ရည်ဆိုင်", k: "seat", tm: "lamp",
    cups: 6,
    w: ["နန္ဒာ", "လက်ဖက်ရည်ခွက်"],
    g: "အဲဒီအချိန် နန္ဒာက သူ့ခွက်ကို မြှောက်လိုက်တယ်။ — “ကျွန်မ အရင်သောက်မယ်…”",
    p: "At table height a little way back from Nanda seated at the low table, holding her from the waist "
      + "up with the table across the front of the frame. ⚠️ SHE HAS LIFTED ONE GLASS CUP CLEAR OF THE "
      + "TABLE IN HER RIGHT HAND AND IS HOLDING IT AT CHEST HEIGHT, her arm steady and her wrist level. "
      + "⚠️ THE PLAIN METAL WRISTWATCH IS ON HER LEFT WRIST WITH THE FACE TURNED TO THE INSIDE OF THE "
      + "ARM. ⚠️ HER FACE IS RAISED AND TURNED TOWARDS THE OTHERS AND HER LIPS ARE PARTED. ⚠️ HER SKIN IS "
      + "WARM AND HER COLOUR IS GOOD. Warm oil lamp light pooled on the table.",
    u: ["အဲဒီအချိန် နန္ဒာက သူ့ခွက်ကို မြှောက်လိုက်တယ်။",
      "“ကျွန်မ အရင်သောက်မယ်…”"] },

  { t: "Think About It First", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။ — “နန္ဒာ… သေချာစဉ်းစားဦး…”",
    p: "At chest height holding two people facing each other in profile across the corner of the low "
      + "table, both complete in frame and a pace apart: Thiha in the slate-grey shirt on the left with "
      + "his head turned to her and his brow drawn together, Nanda in the deep teal-green blouse on the "
      + "right with a glass cup raised in one hand. ⚠️ HER FACE IS TURNED TO HIM AND HER EYES ARE LEVEL. "
      + "⚠️ BOTH ARE WARM SKINNED, GOOD IN COLOUR AND LIT EXACTLY THE SAME. Warm oil lamp light low "
      + "between them, the room behind black.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“နန္ဒာ… သေချာစဉ်းစားဦး…”"] },

  { t: "All of Us Have to Drink It Anyway", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "သူက ကျွန်တော့်ကို ပြုံးပြတယ်။ — “အားလုံးသောက်ရမှာပဲ သီဟ…”",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera. ⚠️ SHE IS SMILING — "
      + "a small, easy, completely ordinary smile with her lips closed and the corners of her eyes "
      + "creased. ⚠️ HER EYES ARE OPEN, WARM AND STEADY. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW "
      + "TIDY PONYTAIL. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ THE TOP OF A RAISED GLASS CUP SITS "
      + "SOFT AND OUT OF FOCUS AT THE BOTTOM EDGE OF THE FRAME. Warm oil lamp light low from one side.",
    u: ["သူက ကျွန်တော့်ကို ပြုံးပြတယ်။",
      "“အားလုံးသောက်ရမှာပဲ သီဟ…”"] },

  { t: "She Drinks It Straight Down", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ပြီးတော့ လက်ဖက်ရည်ကို တစ်ခါတည်း မော့သောက်လိုက်တယ်။ — ကျွန်တော် သူ့ကို စိုက်ကြည့်နေမိတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her head tipped back. ⚠️ ONE GLASS CUP IS AT "
      + "HER MOUTH, TILTED UP, HER FINGERS ROUND IT AND HER THROAT EXTENDED. ⚠️ HER EYES ARE CLOSED AND "
      + "HER BROW IS SMOOTH. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD AND THE LAMPLIGHT FALLS ON HER "
      + "EXACTLY AS IT FALLS ON THE TABLE BESIDE HER. ⚠️ BEHIND HER THE ROOM IS SOFT, DARK AND OUT OF "
      + "FOCUS. Warm oil lamp light low from one side.",
    u: ["ပြီးတော့ လက်ဖက်ရည်ကို တစ်ခါတည်း မော့သောက်လိုက်တယ်။",
      "ကျွန်တော် သူ့ကို စိုက်ကြည့်နေမိတယ်။"] },

  { t: "One Second, Two, Three", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "တစ်စက္ကန့်။ — နှစ်စက္ကန့်။ — သုံးစက္ကန့်။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera with her head level "
      + "again. ⚠️ HER EYES ARE OPEN AND LOOKING STRAIGHT AT THE CAMERA AND HER MOUTH IS CLOSED. ⚠️ HER "
      + "FACE IS ENTIRELY CALM AND HER COLOUR IS GOOD AND EVEN. ⚠️ ONE EMPTY GLASS CUP IS HELD LOW IN "
      + "FRONT OF HER CHEST AT THE BOTTOM EDGE OF THE FRAME, A THIN BROWN FILM DOWN THE INSIDE OF IT. ⚠️ "
      + "BEHIND HER THE TEASHOP IS BLACK. Warm oil lamp light low from one side, the other half of her "
      + "face in shadow.",
    u: ["တစ်စက္ကန့်။",
      "နှစ်စက္ကန့်။",
      "သုံးစက္ကန့်။"] },

  { t: "She Sets the Glass Back Down", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    cups: 5,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ဘာမှမဖြစ်ဘူး။ — နန္ဒာက ခွက်ကို ပြန်ချလိုက်တယ်။ — “ကျွန်မ ဘာမှမဖြစ်ဘူး…”",
    p: "Close in at table height on one woman's hand setting a drained glass cup down on the dark "
      + "lamplit wood, the rest of her out of frame. ⚠️ THE GLASS IS EMPTY WITH A THIN BROWN FILM DOWN "
      + "THE INSIDE OF IT and the fingers are opening off it. ⚠️ THE HAND IS STEADY AND LEVEL AND THE "
      + "SKIN IS WARM. ⚠️ A PLAIN METAL WRISTWATCH SITS ON THE LEFT WRIST BEHIND IT WITH ITS FACE TURNED "
      + "TO THE INSIDE OF THE ARM. ⚠️ THE OTHER GLASSES STAND ALONG THE TABLE BEHIND IT, soft and out of "
      + "focus. Warm oil lamp light raking low across the wood.",
    u: ["ဘာမှမဖြစ်ဘူး။",
      "နန္ဒာက ခွက်ကို ပြန်ချလိုက်တယ်။",
      "“ကျွန်မ ဘာမှမဖြစ်ဘူး…”"] },

  { t: "Five Still Standing", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    cups: 5,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "မေဇင်က အသက်ရှူချောင်သွားတယ်။ — “ဒါဆို အဲဒီခွက်မှာ အဆိပ်မပါဘူးပေါ့…”",
    p: "At table height square to the low wooden table with the table top filling the frame side to "
      + "side. ⚠️ THE ROW OF SIX GLASS CUPS RUNS ALONG IT AND THE ONE AT THE NEAR END STANDS DRAINED AND "
      + "EMPTY WHILE THE FIVE BEYOND IT ARE STILL FULL AND STILL STEAMING. ⚠️ THE REST OF THE TABLE TOP "
      + "IS BARE. ⚠️ A WHITE BLOUSE AND A PAIR OF ROUND SPECTACLES SIT SOFT AND WELL OUT OF FOCUS BEHIND "
      + "THE ROW AT THE TOP EDGE OF THE FRAME. Warm oil lamp light low and raking across the glass.",
    u: ["မေဇင်က အသက်ရှူချောင်သွားတယ်။",
      "“ဒါဆို အဲဒီခွက်မှာ အဆိပ်မပါဘူးပေါ့…”",
      "ဒါပေမယ့် ကျန်တဲ့ငါးခွက်ထဲက တစ်ခွက်မှာတော့ ပါနေနိုင်သေးတယ်။"] },

  { t: "Thazin Takes Hers", l: "လက်ဖက်ရည်ဆိုင်", k: "seat", tm: "lamp",
    w: ["သဇင်"],
    g: "နောက်တစ်ယောက် သောက်ဖို့ အချိန်ရောက်လာပြီ။ — သဇင်က သူ့ခွက်ကို ယူလိုက်တယ်။ — သူလည်း သောက်လိုက်တယ်။",
    p: "At table height a little way back from Thazin seated at the low table, holding her from the "
      + "waist up. ⚠️ SHE HAS LIFTED ONE GLASS CUP FROM THE TABLE IN BOTH HANDS AND IS HOLDING IT IN "
      + "FRONT OF HER CHEST, her shoulders drawn up and her elbows close to her sides. ⚠️ HER LONG BLACK "
      + "HAIR HANGS COMPLETELY LOOSE PAST HER SHOULDERS AND THE SMALL WOODEN PENDANT SHOWS AT HER THROAT. "
      + "⚠️ HER EYES ARE DOWN ON THE GLASS AND HER MOUTH IS CLOSED. ⚠️ HER SKIN IS WARM AND HER COLOUR IS "
      + "GOOD. Warm oil lamp light pooled on the table in front of her.",
    u: ["နောက်တစ်ယောက် သောက်ဖို့ အချိန်ရောက်လာပြီ။",
      "သဇင်က သူ့ခွက်ကို ယူလိုက်တယ်။",
      "သူလည်း သောက်လိုက်တယ်။"] },

  { t: "May Zin Holds Her Breath and Drinks", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["မေဇင်"],
    g: "ဘာမှမဖြစ်ဘူး။ — နောက်တစ်ယောက် မေဇင်။ — သူလည်း အသက်အောင့်ပြီး သောက်လိုက်တယ်။",
    p: "Close on May Zin at eye height, head and shoulders, her head tipped back a little. ⚠️ ONE GLASS "
      + "CUP IS AT HER MOUTH, TILTED UP, HELD IN BOTH HANDS. ⚠️ HER EYES ARE SQUEEZED SHUT BEHIND THE "
      + "ROUND THIN-RIMMED SPECTACLES AND HER BROW IS DRAWN HARD TOGETHER. ⚠️ HER SHOULDER-LENGTH HAIR IS "
      + "HELD BACK BEHIND ONE EAR WITH THE SMALL DARK CLIP. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. "
      + "⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["ဘာမှမဖြစ်ဘူး။",
      "နောက်တစ်ယောက် မေဇင်။",
      "သူလည်း အသက်အောင့်ပြီး သောက်လိုက်တယ်။"] },

  { t: "Three Left on the Table", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    cups: 3,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ဘာမှမဖြစ်ဘူး။ — အခုတော့ ခွက်သုံးခွက်ပဲ ကျန်တော့တယ်။",
    p: "At table height square to the low wooden table with the table top filling the frame side to "
      + "side. ⚠️ THE ROW OF SIX GLASS CUPS RUNS ALONG IT: THE THREE AT THE NEAR END STAND DRAINED AND "
      + "EMPTY AND THE THREE BEYOND THEM ARE STILL FULL AND STILL STEAMING. ⚠️ THE BREAK BETWEEN THE "
      + "EMPTY ONES AND THE FULL ONES IS PLAIN. ⚠️ THE REST OF THE TABLE TOP IS BARE AND THE ROOM BEHIND "
      + "IT IS BLACK. Warm oil lamp light low and raking across the glass.",
    u: ["ဘာမှမဖြစ်ဘူး။",
      "အခုတော့ ခွက်သုံးခွက်ပဲ ကျန်တော့တယ်။"] },

  { t: "Me. U Ba Oo. Daw Khin Ma.", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    cups: 3, count: true,
    w: ["သီဟ", "ဦးဘဦး", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်။ — ဦးဘဦး။ — ဒေါ်ခင်မာ။",
    p: "At chest height holding three people seated at the low table, all three complete and a clear "
      + "space between each: Thiha in the slate-grey shirt, U Ba Oo in the off-white taikpon, Daw Khin Ma "
      + "in mustard-yellow. ⚠️ EACH OF THEM HAS ONE FULL GLASS CUP ON THE TABLE IN FRONT OF THEM AND "
      + "NOBODY IS TOUCHING IT. ⚠️ EVERY FACE IS TURNED DOWN TOWARDS THE TABLE AND EVERY MOUTH IS CLOSED. "
      + "⚠️ ALL THREE ARE WARM SKINNED, GOOD IN COLOUR AND LIT EXACTLY THE SAME. Warm oil lamp light "
      + "pooled on the table top.",
    u: ["ကျွန်တော်။",
      "ဦးဘဦး။",
      "ဒေါ်ခင်မာ။"] },

  { t: "I Have Not the Courage", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "ဒေါ်ခင်မာက ရုတ်တရက် ငိုလာတယ်။ — “ငါ မသောက်ရဲဘူး…” — သူ့အသံက တုန်နေတယ်။",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, turned down and away from the camera. ⚠️ "
      + "HER EYES ARE SHUT AND WET AND THE TEARS HAVE RUN DOWN THROUGH THE THANAKA ON BOTH CHEEKS AND "
      + "LEFT TWO CLEAN TRACKS IN IT. ⚠️ HER MOUTH IS OPEN AND HER CHIN IS TREMBLING. ⚠️ HER GREYING HAIR "
      + "IS IN THE SMALL TIGHT KNOT. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM "
      + "FALLS AWAY INTO BLACK. Warm oil lamp light low from one side.",
    u: ["ဒေါ်ခင်မာက ရုတ်တရက် ငိုလာတယ်။",
      "“ငါ မသောက်ရဲဘူး…”",
      "သူ့အသံက တုန်နေတယ်။"] },

  { t: "Then Let Me Go First", l: "လက်ဖက်ရည်ဆိုင်", k: "seat", tm: "lamp",
    cups: 3,
    w: ["ဦးဘဦး", "လက်ဖက်ရည်ခွက်"],
    g: "“ငါ သေမှာကြောက်တယ်…” — ဦးဘဦးက သူ့ခွက်ကို ယူလိုက်တယ်။ — “ဒါဆို ငါအရင်သောက်မယ်…”",
    p: "At table height a little way back from U Ba Oo seated at the low table, holding him from the "
      + "waist up with the table across the front of the frame. ⚠️ HE HAS CLOSED ONE HAND ROUND THE GLASS "
      + "CUP IN FRONT OF HIM AND IS LIFTING IT CLEAR OF THE WOOD, his arm steady. ⚠️ HIS FACE IS RAISED "
      + "AND TURNED TOWARDS SOMEBODY OUT OF FRAME AND HIS MOUTH IS OPEN. ⚠️ HIS WHITE HAIR IS COMBED BACK "
      + "AND THE OFF-WHITE TAIKPON IS BUTTONED TO THE THROAT. ⚠️ HIS SKIN IS WARM AND COMPLETELY "
      + "ORDINARY. Warm oil lamp light pooled on the table.",
    u: ["“ငါ သေမှာကြောက်တယ်…”",
      "ဦးဘဦးက သူ့ခွက်ကို ယူလိုက်တယ်။",
      "“ဒါဆို ငါအရင်သောက်မယ်…”"] },

  { t: "Uncle", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် သူ့ကို တားလိုက်တယ်။ — “ဦးလေး…” — သူက ကျွန်တော့်ကို ကြည့်တယ်။",
    p: "At chest height holding two men beside the low table, both complete in frame and a pace apart: "
      + "Thiha in the slate-grey shirt standing on the left with ONE ARM HALF RAISED AND HIS HAND OPEN "
      + "TOWARDS THE OLD MAN, U Ba Oo in the off-white taikpon seated on the right with a glass cup "
      + "lifted in one hand and his face turned up to Thiha. ⚠️ THE OLD MAN'S EYES ARE LEVEL AND STEADY "
      + "ON THIHA'S FACE. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low "
      + "between them, black behind.",
    u: ["ကျွန်တော် သူ့ကို တားလိုက်တယ်။",
      "“ဦးလေး…”",
      "သူက ကျွန်တော့်ကို ကြည့်တယ်။"] },

  { t: "Let His Death Count for Something", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "“သီဟ… ရဲအောင်က ငါ့ကို ကယ်ဖို့ သူ့အသက်ကို ပေးခဲ့ရတယ်…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN, "
      + "LEVEL AND ON THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ HIS CHIN IS LIFTED AND HIS FACE IS SET. ⚠️ THE "
      + "DEEP VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW AND HIS WHITE HAIR IS COMBED BACK. ⚠️ HIS "
      + "SKIN IS WARM, SMOOTH BETWEEN THE LINES AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS SOFT, "
      + "DARK AND OUT OF FOCUS. Warm oil lamp light low from one side, half his face in shadow.",
    u: ["“သီဟ… ရဲအောင်က ငါ့ကို ကယ်ဖို့ သူ့အသက်ကို ပေးခဲ့ရတယ်…”",
      "“ငါ ဒီနေရာမှာပဲ ကြောက်ပြီး နောက်ဆုတ်နေမယ်ဆိုရင် သူ့ရဲ့သေဆုံးမှုက အလကားဖြစ်သွားမှာပေါ့…”"] },

  { t: "He Drinks It Down", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "သူ လက်ဖက်ရည်ကို မော့သောက်လိုက်တယ်။ — ကျွန်တော် အသက်အောင့်ထားတယ်။ — ဒါပေမယ့်—",
    p: "Close on U Ba Oo at eye height, head and shoulders, his head tipped well back. ⚠️ ONE GLASS CUP "
      + "IS AT HIS MOUTH, TILTED UP, HELD IN ONE HAND. ⚠️ HIS EYES ARE CLOSED AND THE CORDS OF HIS THROAT "
      + "STAND OUT. ⚠️ HIS WHITE HAIR FALLS BACK FROM HIS FOREHEAD AND THE COLLAR OF THE OFF-WHITE "
      + "TAIKPON IS TIGHT AT HIS NECK. ⚠️ HIS SKIN IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE "
      + "ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["သူ လက်ဖက်ရည်ကို မော့သောက်လိုက်တယ်။",
      "ကျွန်တော် အသက်အောင့်ထားတယ်။",
      "ဒါပေမယ့်—"] },

  { t: "He Puts It Back on the Wood", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    cups: 2,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ဦးဘဦး ဘာမှမဖြစ်ဘူး။ — သူ့ခွက်ကို ပြန်ချလိုက်တယ်။",
    p: "Close in at table height on one old man's hand setting a drained glass cup down on the dark "
      + "lamplit wood, the rest of him out of frame. ⚠️ THE GLASS IS EMPTY WITH A THIN BROWN FILM DOWN "
      + "THE INSIDE OF IT and the fingers are opening off it. ⚠️ THE HAND IS THIN, VEINED AND STEADY AND "
      + "THE SKIN IS WARM. ⚠️ THE CUFF OF AN OFF-WHITE COLLARLESS JACKET SHOWS AT THE EDGE OF THE FRAME. "
      + "⚠️ TWO FULL GLASSES STAND SOFT AND OUT OF FOCUS ALONG THE TABLE BEHIND IT. Warm oil lamp light "
      + "raking low across the wood.",
    u: ["ဦးဘဦး ဘာမှမဖြစ်ဘူး။",
      "သူ့ခွက်ကို ပြန်ချလိုက်တယ်။"] },

  { t: "Two of Us and Two Glasses", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    cups: 2,
    w: ["သီဟ", "ဒေါ်ခင်မာ"],
    g: "အခုတော့ ကျွန်တော်နဲ့ ဒေါ်ခင်မာပဲ ကျန်တော့တယ်။ — ခွက်နှစ်ခွက်။ — တစ်ခွက်မှာ အဆိပ်ပါတယ်လို့ ရုပ်သေးက ပြောထားတယ်။",
    p: "At chest height holding two people seated at the low table facing each other across its corner, "
      + "both complete in frame: Thiha in the slate-grey shirt on the left, Daw Khin Ma in mustard-yellow "
      + "on the right. ⚠️ ONE FULL GLASS CUP STANDS ON THE TABLE IN FRONT OF EACH OF THEM AND FOUR "
      + "DRAINED ONES STAND IN A LINE BEYOND. ⚠️ NEITHER OF THEM IS TOUCHING ANYTHING. ⚠️ BOTH FACES ARE "
      + "TURNED DOWN TOWARDS THE TABLE. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp "
      + "light pooled on the table top.",
    u: ["အခုတော့ ကျွန်တော်နဲ့ ဒေါ်ခင်မာပဲ ကျန်တော့တယ်။",
      "ခွက်နှစ်ခွက်။",
      "တစ်ခွက်မှာ အဆိပ်ပါတယ်လို့ ရုပ်သေးက ပြောထားတယ်။"] },

  { t: "One of Us Two", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒါဆို— — **ကျွန်တော်တို့နှစ်ယောက်ထဲက တစ်ယောက်တော့ သေရတော့မှာလား?**",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND LEVEL AND ON THE CAMERA AND HIS LIPS ARE PARTED. ⚠️ HIS FACE IS COMPLETELY STILL AND HIS "
      + "SKIN IS WARM. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ BEHIND HIM AND "
      + "WELL OUT OF FOCUS, ONE SMALL ORANGE FLAME STANDS ALONE IN A BLACK ROOM. Warm oil lamp light low "
      + "from one side, deep shadow on the other half of his face.",
    u: ["ဒါဆို—",
      "ကျွန်တော်တို့နှစ်ယောက်ထဲက တစ်ယောက်တော့ သေရတော့မှာလား?"] },

  { t: "I Dare Not, Thiha", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "ဒေါ်ခင်မာက ခေါင်းခါနေတယ်။ — “သီဟ… ငါ မသောက်ရဲဘူး…”",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, turned towards the camera with her head "
      + "going from side to side. ⚠️ HER EYES ARE OPEN AND WET AND HER MOUTH IS OPEN. ⚠️ THE TWO CLEAN "
      + "TRACKS RUN DOWN THROUGH THE THANAKA ON HER CHEEKS. ⚠️ HER GREYING HAIR IS IN THE SMALL TIGHT "
      + "KNOT AND SMALL GOLD EAR STUDS CATCH THE LAMPLIGHT. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. "
      + "⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["ဒေါ်ခင်မာက ခေါင်းခါနေတယ်။",
      "“သီဟ… ငါ မသောက်ရဲဘူး…”"] },

  { t: "About My Mother's Age", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။ — သူက ကျွန်တော့်အမေအရွယ်လောက်ပဲ ရှိတယ်။",
    p: "At chest height holding two people seated across the corner of the low table, both complete in "
      + "frame: Thiha in the slate-grey shirt on the left with his head turned towards her and his face "
      + "level, Daw Khin Ma in mustard-yellow on the right with her face down and her hands in her lap. "
      + "⚠️ HE IS WATCHING HER AND SHE IS NOT LOOKING AT HIM. ⚠️ BOTH ARE WARM SKINNED, GOOD IN COLOUR "
      + "AND LIT EXACTLY THE SAME. ⚠️ THE TWO FULL GLASSES STAND ON THE TABLE BETWEEN THEM. Warm oil lamp "
      + "light pooled low on the table.",
    u: ["ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။",
      "သူက ကျွန်တော့်အမေအရွယ်လောက်ပဲ ရှိတယ်။",
      "ပထမပွဲမှာ မင်းခန့်က သူ့ကို ကယ်ဖို့ကြိုးစားခဲ့တယ်။"] },

  { t: "I Looked Down at My Own Glass", l: "လက်ဖက်ရည်ဆိုင်", k: "cup", tm: "lamp",
    cups: 2,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ကျွန်တော် ကိုယ့်ခွက်ကို ကြည့်လိုက်တယ်။ — ပြီးတော့—",
    p: "Close in at table height on one full glass cup standing alone on the dark lamplit wood, filling "
      + "most of the frame. ⚠️ IT HOLDS MILKY ORANGE-BROWN TEA TWO THIRDS OF THE WAY UP with a thin pale "
      + "ring where the condensed milk has not fully mixed and a faint film on the surface. ⚠️ A THIN "
      + "THREAD OF STEAM STANDS ABOVE IT. ⚠️ THE GLASS IS SCRATCHED AND SLIGHTLY CLOUDED AND STANDS ON "
      + "ITS OWN SMALL WET RING. ⚠️ ONE MORE FULL GLASS SITS SOFT AND OUT OF FOCUS BEHIND IT. Warm oil "
      + "lamp light raking low across the glass.",
    u: ["ကျွန်တော် ကိုယ့်ခွက်ကို ကြည့်လိုက်တယ်။",
      "ပြီးတော့—"] },

  { t: "Shall We Change Glasses", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    cups: 2,
    w: ["သီဟ", "ဒေါ်ခင်မာ"],
    g: "“ဒေါ်ခင်မာ…” — “ဟင် သား?” — “ကျွန်တော်တို့ ခွက်လဲကြမလား?”",
    p: "At chest height holding two people seated across the corner of the low table, both complete in "
      + "frame and both faces raised to each other: Thiha in the slate-grey shirt on the left with his "
      + "mouth open, Daw Khin Ma in mustard-yellow on the right with her eyes on him. ⚠️ THE TWO FULL "
      + "GLASS CUPS STAND ON THE TABLE BETWEEN THEM AND NEITHER HAND IS NEAR EITHER OF THEM. ⚠️ BOTH ARE "
      + "WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light pooled on the table top, the room "
      + "behind them black.",
    u: ["“ဒေါ်ခင်မာ…”",
      "“ဟင် သား?”",
      "“ကျွန်တော်တို့ ခွက်လဲကြမလား?”"] },

  { t: "You Take Mine", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "သူက မျက်လုံးပြူးသွားတယ်။ — “ဘာလို့လဲ?” — “ကျွန်တော် ဒီခွက်ကို သောက်မယ်။ အမေကြီးက ကျွန်တော့်ခွက်ကို သောက်ပါ…”",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, square to the camera. ⚠️ HER EYES ARE "
      + "WIDE OPEN AND ROUND AND HER EYEBROWS ARE RAISED HIGH, and her mouth is open. ⚠️ THE THANAKA ON "
      + "HER CHEEKS IS STILL BROKEN BY THE TWO CLEAN TRACKS. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. "
      + "⚠️ BEHIND HER THE ROOM IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light low from one side, "
      + "the other half of her face in shadow.",
    u: ["သူက မျက်လုံးပြူးသွားတယ်။",
      "“ဘာလို့လဲ?”",
      "“ကျွန်တော် ဒီခွက်ကို သောက်မယ်။ အမေကြီးက ကျွန်တော့်ခွက်ကို သောက်ပါ…”"] },

  { t: "I Knew as Little as She Did", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "တကယ်တော့ ဘယ်ခွက်မှာ အဆိပ်ပါလဲဆိုတာ ကျွန်တော် မသိဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned a little down and away "
      + "from the camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND HIS MOUTH IS CLOSED. ⚠️ HIS FACE IS CALM "
      + "AND HIS SKIN IS WARM. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP IN THE "
      + "LAMPLIGHT. ⚠️ A MUSTARD-YELLOW SLEEVE SITS SOFT AND WELL OUT OF FOCUS AT THE EDGE OF THE FRAME. "
      + "Warm oil lamp light low from one side, deep shadow behind him.",
    u: ["တကယ်တော့ ဘယ်ခွက်မှာ အဆိပ်ပါလဲဆိုတာ ကျွန်တော် မသိဘူး။",
      "ဒါပေမယ့် ဒေါ်ခင်မာက သူ့ခွက်ကို သေချာပေါက် အဆိပ်ပါနေပြီလို့ ယုံနေတယ်။",
      "ကျွန်တော်လည်း သူ့ကို တစ်ယောက်တည်း ကြောက်ရွံ့နေတာ မကြည့်ရက်တော့ဘူး။"] },

  { t: "I Take the Glass in Front of Her", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    cups: 2,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ကျွန်တော် သူ့ရှေ့ကခွက်ကို ယူလိုက်တယ်။ — နန္ဒာက ကျွန်တော့်ကို ကြည့်နေတယ်။ — “သီဟ… မင်း သေချာလား?”",
    p: "Close in at table height on one man's hand reaching across the dark lamplit wood and closing "
      + "round a full glass cup, the rest of him out of frame. ⚠️ THE GLASS IS FULL OF MILKY ORANGE-BROWN "
      + "TEA AND A THIN THREAD OF STEAM STANDS ABOVE IT. ⚠️ THE HAND IS STEADY AND THE SKIN IS WARM AND "
      + "THE CUFF OF A SLATE-GREY SHORT SLEEVE IS WELL BACK UP THE ARM. ⚠️ A SECOND FULL GLASS STANDS A "
      + "LITTLE FURTHER ALONG THE TABLE, untouched. Warm oil lamp light raking low across the wood and "
      + "the glass.",
    u: ["ကျွန်တော် သူ့ရှေ့ကခွက်ကို ယူလိုက်တယ်။",
      "နန္ဒာက ကျွန်တော့်ကို ကြည့်နေတယ်။",
      "“သီဟ… မင်း သေချာလား?”"] },

  { t: "I Am Sure", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။ — “သေချာတယ်…” — ပြီးတော့ လက်ဖက်ရည်ကို မော့သောက်လိုက်တယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, his head tipped back and one glass cup at "
      + "his mouth, tilted up and held in one hand. ⚠️ HIS EYES ARE OPEN AND LEVEL OVER THE RIM OF THE "
      + "GLASS. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND "
      + "COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS SOFT, DARK AND OUT OF FOCUS WITH ONE ORANGE FLAME "
      + "IN IT. Warm oil lamp light low from one side.",
    u: ["ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။",
      "“သေချာတယ်…”",
      "ပြီးတော့ လက်ဖက်ရည်ကို မော့သောက်လိုက်တယ်။"] },

  { t: "One Swallow, Two, the Last", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["သီဟ"],
    g: "တစ်ငုံ။ — နှစ်ငုံ။ — နောက်ဆုံးတစ်ငုံ။",
    p: "Close on Thiha at his eye height, head and shoulders, his head well back and the glass cup "
      + "tipped high at his mouth. ⚠️ HIS EYES ARE CLOSED AND THE CORDS OF HIS THROAT STAND OUT. ⚠️ THE "
      + "LAST OF THE MILKY ORANGE-BROWN TEA IS RUNNING DOWN THE INSIDE OF THE TILTED GLASS. ⚠️ HIS SKIN "
      + "IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS BLACK. Warm oil lamp light low from "
      + "one side, the rim of the glass catching it.",
    u: ["တစ်ငုံ။",
      "နှစ်ငုံ။",
      "နောက်ဆုံးတစ်ငုံ။"] },

  { t: "The Glass Comes Away Empty", l: "လက်ဖက်ရည်ဆိုင်", k: "cup", tm: "lamp",
    cups: 1,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ခွက်ထဲက လက်ဖက်ရည် ကုန်သွားပြီ။ — ကျွန်တော် မျက်လုံးမှိတ်ပြီး စောင့်နေလိုက်တယ်။ — တစ်ခုခုဖြစ်လာတော့မယ်လို့ ထင်ထားတာ။",
    p: "Close in at table height on one drained glass cup standing alone on the dark lamplit wood, "
      + "filling most of the frame. ⚠️ IT IS COMPLETELY EMPTY WITH A THIN BROWN FILM DOWN THE INSIDE OF "
      + "IT AND A LAST BEAD OF TEA IN THE BOTTOM. ⚠️ THE GLASS IS SCRATCHED AND SLIGHTLY CLOUDED AND "
      + "STANDS ON ITS OWN DRYING RING. ⚠️ ONE LAST FULL GLASS STANDS SOFT AND OUT OF FOCUS FURTHER ALONG "
      + "THE TABLE, still steaming. Warm oil lamp light raking low across the glass.",
    u: ["ခွက်ထဲက လက်ဖက်ရည် ကုန်သွားပြီ။",
      "ကျွန်တော် မျက်လုံးမှိတ်ပြီး စောင့်နေလိုက်တယ်။",
      "တစ်ခုခုဖြစ်လာတော့မယ်လို့ ထင်ထားတာ။"] },

  { t: "I Kept My Eyes Shut and Waited", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒါပေမယ့်— — ဘာမှမဖြစ်ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera with his head level. "
      + "⚠️ HIS EYES ARE SHUT AND HIS FACE IS COMPLETELY STILL. ⚠️ HIS MOUTH IS CLOSED AND HIS JAW IS "
      + "SET. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND HIS "
      + "COLOUR IS GOOD AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE TEASHOP IS BLACK. Warm oil lamp light "
      + "low from one side, the other half of his face in deep shadow.",
    u: ["ဒါပေမယ့်—",
      "ဘာမှမဖြစ်ဘူး။"] },

  { t: "I Opened My Eyes Again", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော် မျက်လုံးဖွင့်လိုက်တယ်။ — ကျွန်တော် အသက်ရှင်နေသေးတယ်။ — ဒေါ်ခင်မာက ကျွန်တော့်ကို ကြည့်ပြီး ငိုနေတယ်။",
    p: "At chest height holding two people seated across the corner of the low table, both complete in "
      + "frame: Thiha in the slate-grey shirt on the left with his eyes open and level, Daw Khin Ma in "
      + "mustard-yellow on the right with her face raised to him and wet. ⚠️ SHE IS LOOKING STRAIGHT AT "
      + "HIM AND HIS FACE IS TURNED TOWARDS HER. ⚠️ ONE DRAINED GLASS STANDS IN FRONT OF HIM. ⚠️ BOTH ARE "
      + "WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light pooled on the table top.",
    u: ["ကျွန်တော် မျက်လုံးဖွင့်လိုက်တယ်။",
      "ကျွန်တော် အသက်ရှင်နေသေးတယ်။",
      "ဒေါ်ခင်မာက ကျွန်တော့်ကို ကြည့်ပြီး ငိုနေတယ်။"] },

  { t: "The Last Glass", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    cups: 1,
    w: ["ဒေါ်ခင်မာ", "လက်ဖက်ရည်ခွက်"],
    g: "အခုတော့ နောက်ဆုံးတစ်ခွက်ပဲ ကျန်တော့တယ်။ — ဒေါ်ခင်မာက လက်ဖက်ရည်ခွက်ကို ကိုင်ထားတယ်။ — သူ့လက်တွေ တုန်နေတယ်။",
    p: "Close in at table height on two women's hands holding one full glass cup up off the dark lamplit "
      + "wood, the rest of her out of frame. ⚠️ BOTH HANDS ARE CLOSED ROUND THE GLASS AND BOTH ARE "
      + "SHAKING, the surface of the tea inside tipping and running up one side of the glass. ⚠️ THE "
      + "FINGERS ARE SHORT AND WORK-WORN AND THE CUFFS OF A MUSTARD-YELLOW SLEEVE SHOW AT THE EDGE OF THE "
      + "FRAME. ⚠️ THE SKIN IS WARM AND ORDINARY. ⚠️ FIVE DRAINED GLASSES STAND IN A LINE SOFT AND OUT OF "
      + "FOCUS BEHIND. Warm oil lamp light raking across the glass.",
    u: ["အခုတော့ နောက်ဆုံးတစ်ခွက်ပဲ ကျန်တော့တယ်။",
      "ဒေါ်ခင်မာက လက်ဖက်ရည်ခွက်ကို ကိုင်ထားတယ်။",
      "သူ့လက်တွေ တုန်နေတယ်။"] },

  { t: "Then It Is This One", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "“ဒါဆို… ဒီခွက်မှာပဲ အဆိပ်ပါတော့တာပေါ့…” — သူ မသောက်ရဲဘူး။ — ကျွန်တော်လည်း ဘာမှမပြောနိုင်ဘူး။",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, her face down towards something below "
      + "the frame. ⚠️ HER EYES ARE OPEN AND WET AND FIXED AND HER MOUTH IS OPEN. ⚠️ THE TOP OF A FULL "
      + "GLASS CUP IS HELD UP AT HER CHEST AT THE BOTTOM EDGE OF THE FRAME. ⚠️ THE THANAKA ON HER CHEEKS "
      + "IS BROKEN BY THE TWO CLEAN TRACKS. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE "
      + "ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["“ဒါဆို… ဒီခွက်မှာပဲ အဆိပ်ပါတော့တာပေါ့…”",
      "သူ မသောက်ရဲဘူး။",
      "ကျွန်တော်လည်း ဘာမှမပြောနိုင်ဘူး။"] },

  { t: "A Bell a Long Way Off", l: "ရွာတံခါးကြီး", k: "gate", tm: "dark",
    w: [],
    g: "အဲဒီအချိန်— — **ဒုန်း…** — အဝေးက ခေါင်းလောင်းသံ စတင်ထွက်လာတယ်။",
    p: "At chest height square to the huge old timber gate from well back inside the village, the two "
      + "massive teak leaves filling most of the frame and shut fast with the heavy timber bar across "
      + "them in its iron brackets. ⚠️ THE WOOD IS GREY, SPLIT AND VERY OLD AND THE IRON IS ORANGE WITH "
      + "RUST. ⚠️ THE CARVED POSTS AND THE SMALL TIERED ROOF ABOVE IT ARE BLACK AGAINST THE SKY. ⚠️ THE "
      + "BARE PACKED EARTH IN FRONT OF IT IS EMPTY. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin cold "
      + "moonlight from high up, colour drained almost to monochrome.",
    u: ["အဲဒီအချိန်—",
      "ဒုန်း…",
      "အဝေးက ခေါင်းလောင်းသံ စတင်ထွက်လာတယ်။"] },

  { t: "Think Kindly of Me", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "နောက်ဆုံးအချိန် ရောက်နေပြီ။ — ဒေါ်ခင်မာက မျက်လုံးမှိတ်လိုက်တယ်။ — “ငါ့ကို ခွင့်လွှတ်ကြပါကွယ်…”",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, square to the camera. ⚠️ HER EYES ARE "
      + "SHUT AND HER FACE IS RAISED AND HER MOUTH IS OPEN. ⚠️ HER WHOLE FACE IS STILL AND HER BROW IS "
      + "SMOOTH. ⚠️ THE THANAKA ON HER CHEEKS IS BROKEN BY THE TWO CLEAN TRACKS AND HER GREYING HAIR IS "
      + "IN THE SMALL TIGHT KNOT. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS "
      + "BLACK. Warm oil lamp light low from below one side of her face.",
    u: ["နောက်ဆုံးအချိန် ရောက်နေပြီ။",
      "ဒေါ်ခင်မာက မျက်လုံးမှိတ်လိုက်တယ်။",
      "“ငါ့ကို ခွင့်လွှတ်ကြပါကွယ်…”"] },

  { t: "All of Us Watching Her", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "မေဇင်", "သဇင်"],
    g: "ပြီးတော့ သူ့လက်ထဲက လက်ဖက်ရည်ကို တစ်ခါတည်း မော့သောက်လိုက်တယ်။ — ကျွန်တော်တို့အားလုံး သူ့ကို စိုက်ကြည့်နေကြတယ်။",
    p: "At chest height holding five people standing in a loose half circle round one end of the low "
      + "table, all five complete and a clear space between each: Thiha in slate-grey, Nanda in deep "
      + "teal-green, U Ba Oo in the off-white taikpon, May Zin in the white blouse and round spectacles, "
      + "Thazin in powder-blue with her hair loose. ⚠️ EVERY ONE OF THEM IS TURNED THE SAME WAY AND EVERY "
      + "FACE IS FIXED ON SOMETHING JUST OUT OF FRAME. ⚠️ ALL FIVE ARE WARM SKINNED AND LIT EXACTLY THE "
      + "SAME. Warm oil lamp light low from the table.",
    u: ["ပြီးတော့ သူ့လက်ထဲက လက်ဖက်ရည်ကို တစ်ခါတည်း မော့သောက်လိုက်တယ်။",
      "ကျွန်တော်တို့အားလုံး သူ့ကို စိုက်ကြည့်နေကြတယ်။"] },

  { t: "The Glass Goes Down on the Floor", l: "လက်ဖက်ရည်ဆိုင်", k: "floor", tm: "lamp",
    smash: true,
    w: [],
    g: "ခွက်က သူ့လက်ထဲကနေ မြေပြင်ပေါ်ကို ပြုတ်ကျသွားတယ်။ — **ခွမ်း!**",
    p: "A hand's width above the packed earth floor of the teashop, holding the ground and what lies on "
      + "it. ⚠️ THE BROKEN PIECES OF ONE GLASS CUP LIE FLAT AND WELL APART ON THE DARK EARTH, four or "
      + "five clean curved pieces with plain broken edges. ⚠️ A SMALL WET PATCH IS SOAKING INTO THE "
      + "GROUND ROUND THEM AND HAS GONE DARK. ⚠️ THE LEGS OF A LOW WOODEN TABLE AND ONE SHORT PLASTIC "
      + "STOOL STAND SOFT AND OUT OF FOCUS BEHIND. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm oil lamp light "
      + "coming down from above, the floor past it black.",
    u: ["ခွက်က သူ့လက်ထဲကနေ မြေပြင်ပေါ်ကို ပြုတ်ကျသွားတယ်။",
      "ခွမ်း!"] },

  { t: "Her Eyes Are Still Shut", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "ဒေါ်ခင်မာက မျက်လုံးမှိတ်ထားဆဲပဲ။ — ကျွန်တော် သူ့ဆီ ပြေးသွားတယ်။ — “ဒေါ်ခင်မာ!”",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, square to the camera. ⚠️ HER EYES ARE "
      + "SHUT AND HER FACE IS STILL RAISED AND HER MOUTH IS CLOSED. ⚠️ HER WHOLE FACE IS COMPLETELY STILL "
      + "AND SMOOTH. ⚠️ HER HANDS ARE EMPTY AND OPEN AND HELD A LITTLE AWAY FROM HER BODY AT THE BOTTOM "
      + "EDGE OF THE FRAME. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. "
      + "Warm oil lamp light low from one side.",
    u: ["ဒေါ်ခင်မာက မျက်လုံးမှိတ်ထားဆဲပဲ။",
      "ကျွန်တော် သူ့ဆီ ပြေးသွားတယ်။",
      "“ဒေါ်ခင်မာ!”"] },

  { t: "She Opens Them Slowly", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဒေါ်ခင်မာ"],
    g: "သူက မျက်လုံးဖြည်းဖြည်း ဖွင့်လာတယ်။ — “ငါ… ငါ မသေသေးဘူးလား?” — ကျွန်တော် သူ့လက်ကို ကိုင်ကြည့်လိုက်တယ်။",
    p: "At chest height holding two people close together beside the low table, both complete in frame: "
      + "Thiha in the slate-grey shirt crouched on the left with his face up to hers, Daw Khin Ma in "
      + "mustard-yellow seated on the right with her eyes open and lowered towards him. ⚠️ ONE OF HIS "
      + "HANDS IS CLOSED ROUND HER WRIST AND HERS IS OPEN. ⚠️ HER MOUTH IS OPEN. ⚠️ BOTH ARE WARM "
      + "SKINNED, GOOD IN COLOUR AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, the room "
      + "behind them black.",
    u: ["သူက မျက်လုံးဖြည်းဖြည်း ဖွင့်လာတယ်။",
      "“ငါ… ငါ မသေသေးဘူးလား?”",
      "ကျွန်တော် သူ့လက်ကို ကိုင်ကြည့်လိုက်တယ်။"] },

  { t: "Her Breathing Is Ordinary", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "အသက်ရှူနေတာ ပုံမှန်ပဲ။ — သူ့ကိုယ်မှာ ဘာမှမဖြစ်ဘူး။ — ကျွန်တော် အံ့ဩသွားတယ်။",
    p: "Close in on two hands over the dark lamplit floor, the rest of both bodies out of frame. ⚠️ ONE "
      + "YOUNGER HAND IS HOLDING AN OLDER WOMAN'S HAND PALM UP, three fingers laid across the inside of "
      + "the wrist. ⚠️ THE OLDER HAND IS LOOSE AND OPEN AND THE SKIN ON BOTH IS WARM AND ORDINARY IN "
      + "COLOUR. ⚠️ A MUSTARD-YELLOW CUFF SHOWS AT ONE EDGE OF THE FRAME AND A SLATE-GREY SLEEVE AT THE "
      + "OTHER. Warm oil lamp light raking low across both hands, black past them.",
    u: ["အသက်ရှူနေတာ ပုံမှန်ပဲ။",
      "သူ့ကိုယ်မှာ ဘာမှမဖြစ်ဘူး။",
      "ကျွန်တော် အံ့ဩသွားတယ်။"] },

  { t: "Six Glasses and All of Us Standing", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    smash: true,
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "ဒါဆို… — ခြောက်ခွက်လုံး သောက်ပြီးပြီ။ — ဘယ်သူမှ မသေဘူး။",
    p: "At table height square to the low wooden table with the table top filling the frame side to "
      + "side. ⚠️ FIVE DRAINED GLASS CUPS STAND ALONG IT IN AN EVEN ROW, every one of them empty with a "
      + "thin brown film down the inside and a dry ring under the foot, AND THE PLACE AT THE END OF THE "
      + "ROW WHERE A SIXTH STOOD IS BARE WOOD. ⚠️ NO STEAM IS ANYWHERE ABOVE THEM. ⚠️ THE ROOM BEHIND THE "
      + "TABLE IS BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm oil lamp light low and raking across the "
      + "empty glass.",
    u: ["ဒါဆို…",
      "ခြောက်ခွက်လုံး သောက်ပြီးပြီ။",
      "ဘယ်သူမှ မသေဘူး။"] },

  { t: "It Raises Its Head", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "အဲဒီအချိန် မျက်နှာကြက်ပေါ်က ရုပ်သေးရုပ်ဟာ ဖြည်းဖြည်းချင်း ခေါင်းမော့လာတယ်။ — ပြီးတော့—",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "ITS CARVED HEAD IS NOW TIPPED BACK AND UP so that the smooth black face is angled towards the "
      + "ceiling and the stiff pointed headdress lies back from it. ⚠️ THE REST OF IT HANGS SQUARE AND "
      + "STILL WITH ITS ARMS STRAIGHT DOWN AT ITS SIDES. ⚠️ ITS CARVED MOUTH IS CLOSED AND ITS FACE HAS "
      + "NOT CHANGED. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. Warm oil lamp light "
      + "coming up from below onto the underside of the carved jaw.",
    u: ["အဲဒီအချိန် မျက်နှာကြက်ပေါ်က ရုပ်သေးရုပ်ဟာ ဖြည်းဖြည်းချင်း ခေါင်းမော့လာတယ်။",
      "ပြီးတော့—",
      "ရယ်သံကြီးတစ်ခု ထွက်လာတယ်။"] },

  { t: "All of Us Turned to It", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး သူ့ကို လှည့်ကြည့်လိုက်ကြတယ်။ — “လက်ဖက်ရည်ခြောက်ခွက်…” — “ခြောက်ယောက်လုံး သောက်ပြီးပြီ…”",
    p: "At chest height holding five people standing in a loose cluster on the floor of the lit room, "
      + "all five complete and a clear space between each: Thiha in slate-grey, Nanda in deep teal-green, "
      + "U Ba Oo in the off-white taikpon, May Zin in the white blouse and round spectacles, Daw Khin Ma "
      + "in mustard-yellow. ⚠️ EVERY ONE OF THEM HAS THEIR FACE RAISED AND TURNED UP TOWARDS SOMETHING "
      + "HIGH AND OUT OF FRAME. ⚠️ ALL FIVE ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp "
      + "light from below, the ceiling above them black.",
    u: ["ကျွန်တော်တို့အားလုံး သူ့ကို လှည့်ကြည့်လိုက်ကြတယ်။",
      "“လက်ဖက်ရည်ခြောက်ခွက်…”",
      "“ခြောက်ယောက်လုံး သောက်ပြီးပြီ…”"] },

  { t: "Where Was It Then", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["မေဇင်"],
    g: "မေဇင်က မေးလိုက်တယ်။ — “ဒါဆို အဆိပ်က ဘယ်မှာလဲ?” — ရုပ်သေးက ပြန်ဖြေတယ်။",
    p: "Close on May Zin at eye height, head and shoulders, her face raised and turned up towards "
      + "something out of frame. ⚠️ HER EYES ARE OPEN AND WIDE BEHIND THE ROUND THIN-RIMMED SPECTACLES "
      + "AND HER MOUTH IS OPEN. ⚠️ THE LAMPLIGHT CATCHES BOTH LENSES FROM BELOW. ⚠️ HER SHOULDER-LENGTH "
      + "HAIR IS HELD BACK BEHIND ONE EAR WITH THE SMALL DARK CLIP. ⚠️ HER SKIN IS WARM AND HER COLOUR IS "
      + "GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light coming up from below one side of her "
      + "face.",
    u: ["မေဇင်က မေးလိုက်တယ်။",
      "“ဒါဆို အဆိပ်က ဘယ်မှာလဲ?”",
      "ရုပ်သေးက ပြန်ဖြေတယ်။"] },

  { t: "Every Glass Held Only Tea", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“ဘယ်ခွက်ထဲမှာမှ အဆိပ်မပါဘူး…”** — အားလုံး ကြက်သေသေသွားကြတယ်။",
    p: "Level with the puppet, close enough that it fills most of the frame, hanging in black air. ⚠️ IT "
      + "IS SQUARE TO THE CAMERA WITH ITS HEAD LEVEL AND ITS CARVED ARMS STRAIGHT DOWN AT ITS SIDES. ⚠️ "
      + "THE SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD AND THE TWO SHALLOW CARVED EYES AND THE CALM "
      + "CLOSED MOUTH ARE PAINTED OVER IN THE SAME DEAD BLACK. ⚠️ ONE WOODEN HAND IS A LITTLE HIGHER THAN "
      + "THE OTHER. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. Warm oil lamp light low across the front of "
      + "the carved body.",
    u: ["“ဘယ်ခွက်ထဲမှာမှ အဆိပ်မပါဘူး…”",
      "အားလုံး ကြက်သေသေသွားကြတယ်။"] },

  { t: "You Played Us", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["သဇင်"],
    g: "“ဘာ!” — သဇင်က အော်လိုက်တယ်။ — “နင်က ငါတို့ကို လိမ်ခဲ့တာလား!”",
    p: "Close on Thazin at eye height, head and shoulders, her face raised and turned up towards "
      + "something out of frame. ⚠️ HER MOUTH IS WIDE OPEN AND HER EYES ARE OPEN AND HARD. ⚠️ HER LONG "
      + "BLACK HAIR HANGS LOOSE PAST HER SHOULDERS AND THE SMALL WOODEN PENDANT SWINGS AT HER THROAT. ⚠️ "
      + "THE CORDS OF HER NECK ARE STANDING OUT. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND "
      + "HER THE ROOM IS BLACK. Warm oil lamp light coming up from below one side of her face.",
    u: ["“ဘာ!”",
      "သဇင်က အော်လိုက်တယ်။",
      "“နင်က ငါတို့ကို လိမ်ခဲ့တာလား!”"] },

  { t: "It Was a Test of How You Would Choose", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ရုပ်သေးက ပြန်မဖြေဘူး။ — ခဏကြာတော့ သူ့အသံ ထပ်ထွက်လာတယ်။",
    p: "Level with the puppet and a little further back, holding all of it against black air with the "
      + "fine dark cords running up out of the frame. ⚠️ IT HANGS SQUARE AND STILL WITH ITS WOODEN FEET "
      + "WELL CLEAR OF ANYTHING BELOW AND ITS ARMS STRAIGHT DOWN. ⚠️ THE SHORT CAPE OVER ITS SHOULDERS "
      + "HANGS EVENLY. ⚠️ ITS SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD AND HAS NOT CHANGED. ⚠️ FAR "
      + "BELOW AND WELL OUT OF FOCUS, THE WARM ORANGE OF A LAMPLIT TABLE SHOWS AT THE BOTTOM EDGE OF THE "
      + "FRAME.",
    u: ["ရုပ်သေးက ပြန်မဖြေဘူး။",
      "ခဏကြာတော့ သူ့အသံ ထပ်ထွက်လာတယ်။",
      "“အဆိပ်ရှိတယ်လို့ ပြောရင် မင်းတို့ ဘယ်လိုရွေးချယ်ကြမလဲဆိုတာ စမ်းသပ်ခဲ့တာ…”"] },

  { t: "The Head Comes Round Slowly", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ဒါပေမယ့်…” — ရုပ်သေးက ခေါင်းကို ဖြည်းဖြည်း လှည့်လာတယ်။",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "ITS CARVED HEAD IS TURNED FAR ROUND OVER ONE SHOULDER SO THAT THE SMOOTH BLACK FACE IS IN "
      + "THREE-QUARTER PROFILE and the stiff pointed headdress cuts across the frame. ⚠️ THE BODY BELOW "
      + "IT IS STILL SQUARE TO THE CAMERA AND HAS NOT TURNED WITH IT. ⚠️ ITS ARMS HANG STRAIGHT DOWN. ⚠️ "
      + "THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. Warm oil lamp light low along the turned "
      + "jaw, black behind.",
    u: ["“ဒါပေမယ့်…”",
      "ရုပ်သေးက ခေါင်းကို ဖြည်းဖြည်း လှည့်လာတယ်။"] },

  { t: "One of You Knew From the Start", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“မင်းတို့ထဲက တစ်ယောက်က လက်ဖက်ရည်ထဲမှာ အဆိပ်မပါတာကို အစကတည်းက သိနေတယ်…”**",
    p: "Level with the puppet and very close, the smooth black carved head and shoulders filling the "
      + "frame. ⚠️ THE FACE IS TURNED STRAIGHT AT THE CAMERA AND IS SMOOTH, MATT BLACK AND COMPLETELY "
      + "FEATURELESS APART FROM A CALM CLOSED CARVED MOUTH AND TWO SHALLOW CARVED EYES PAINTED OVER IN "
      + "THE SAME BLACK. ⚠️ THE GRAIN OF THE WOOD AND THE FINE CRACKS IN THE OLD PAINT ARE VISIBLE ACROSS "
      + "THE CHEEK. ⚠️ THE TARNISHED SILVER THREAD ON THE CAPE SITS AT THE BOTTOM OF THE FRAME. ⚠️ BEHIND "
      + "IT THERE IS NOTHING BUT BLACK.",
    u: ["“မင်းတို့ထဲက တစ်ယောက်က လက်ဖက်ရည်ထဲမှာ အဆိပ်မပါတာကို အစကတည်းက သိနေတယ်…”"] },

  { t: "Something Dropped Inside My Chest", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။ — ဘာ?",
    p: "Close on Thiha at his eye height, head and shoulders, his face raised and turned up towards "
      + "something out of frame. ⚠️ HIS EYES ARE WIDE OPEN AND HIS LIPS ARE PARTED. ⚠️ HIS BROW IS DRAWN "
      + "HARD TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS "
      + "WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS BLACK. Warm oil lamp light coming up "
      + "from below, deep shadow across the top of his face.",
    u: ["ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "ဘာ?"] },

  { t: "That One Stood There Easily", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ရုပ်သေးက ဆက်ပြောတယ်။ — “အဲဒီတစ်ယောက်က မင်းတို့လို အသက်ဆုံးရှုံးမှာ မကြောက်ခဲ့ဘူး…” — “ဘာကြောင့်လဲဆိုတော့…”",
    p: "Level with the puppet, close enough that it fills most of the frame, hanging in black air with "
      + "its head still turned over one shoulder. ⚠️ ITS CARVED ARMS HANG STRAIGHT DOWN AND ONE WOODEN "
      + "KNEE JOINT IS A LITTLE BENT so that the lower leg hangs slightly askew. ⚠️ THE SMOOTH BLACK FACE "
      + "HAS NOT CHANGED. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME AND TWO OF THEM ARE "
      + "SLACK. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. Warm oil lamp light low on one side of the "
      + "carved body.",
    u: ["ရုပ်သေးက ဆက်ပြောတယ်။",
      "“အဲဒီတစ်ယောက်က မင်းတို့လို အသက်ဆုံးရှုံးမှာ မကြောက်ခဲ့ဘူး…”",
      "“ဘာကြောင့်လဲဆိုတော့…”"] },

  { t: "Because That One Is of Another Kind", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "**“သူက မင်းတို့နဲ့ မတူလို့ပဲ…”** — ကျွန်တော်တို့အားလုံး တစ်ယောက်မျက်နှာတစ်ယောက် ကြည့်နေကြတယ်။",
    p: "At chest height holding five people standing in a loose ring on the floor of the lit room, all "
      + "five complete and a clear space between each: Thiha in slate-grey, Nanda in deep teal-green, "
      + "Thazin in powder-blue with her hair loose, May Zin in the white blouse and round spectacles, Daw "
      + "Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM HAS THEIR HEAD TURNED TOWARDS SOMEBODY ELSE IN "
      + "THE GROUP AND NOT ONE OF THEM IS LOOKING THE SAME WAY. ⚠️ ALL FIVE ARE WARM SKINNED AND LIT "
      + "EXACTLY THE SAME. Warm oil lamp light low from the table between them.",
    u: ["“သူက မင်းတို့နဲ့ မတူလို့ပဲ…”",
      "ကျွန်တော်တို့အားလုံး တစ်ယောက်မျက်နှာတစ်ယောက် ကြည့်နေကြတယ်။"] },

  { t: "Name That One", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ရုပ်သေးက နောက်ဆုံးစည်းကမ်းကို ကြေညာတယ်။ — “အဲဒီတစ်ယောက်ကို ဖော်ထုတ်ပါ…” — “အဖြေတစ်ကြိမ်ပဲ ပေးခွင့်ရှိမယ်…”",
    p: "Level with the puppet and a little further back, holding all of it against black air. ⚠️ IT "
      + "HANGS SQUARE TO THE CAMERA AGAIN WITH ITS HEAD LEVEL AND ONE CARVED WOODEN ARM RAISED STRAIGHT "
      + "OUT IN FRONT OF IT AT SHOULDER HEIGHT, the elbow joint plainly visible and the hand open. ⚠️ THE "
      + "REST OF IT IS COMPLETELY STILL AND ITS FEET ARE CLEAR OF ANYTHING. ⚠️ THE SMOOTH BLACK FACE IS "
      + "TURNED STRAIGHT FORWARD. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. Warm oil "
      + "lamp light along the raised arm.",
    u: ["ရုပ်သေးက နောက်ဆုံးစည်းကမ်းကို ကြေညာတယ်။",
      "“အဲဒီတစ်ယောက်ကို ဖော်ထုတ်ပါ…”",
      "“အဖြေတစ်ကြိမ်ပဲ ပေးခွင့်ရှိမယ်…”"] },

  { t: "One Answer Is All You Have", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“အဖြေမှားရင် နှစ်ယောက် အသက်ပေးရမယ်…” — “မှန်ရင်တော့…” — ရုပ်သေးက ခဏရပ်လိုက်တယ်။",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air "
      + "with one carved arm still raised in front of it. ⚠️ TWO WOODEN FINGERS ON THE RAISED HAND ARE "
      + "CARVED STRAIGHT OUT AND THE REST ARE CLOSED. ⚠️ THE SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD "
      + "AND ITS CARVED MOUTH IS CLOSED. ⚠️ THE REST OF IT IS COMPLETELY STILL. ⚠️ BEHIND IT THERE IS "
      + "NOTHING BUT BLACK. Warm oil lamp light low across the raised wooden hand, the carved joints "
      + "sharp in it.",
    u: ["“အဖြေမှားရင် နှစ်ယောက် အသက်ပေးရမယ်…”",
      "“မှန်ရင်တော့…”",
      "ရုပ်သေးက ခဏရပ်လိုက်တယ်။"] },

  { t: "You Will Be Told Which of You Is of Another Kind", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“မင်းတို့ကြားက လူမဟုတ်တဲ့သူကို သိခွင့်ရမယ်…”** — ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
    p: "Level with the puppet and very close, the smooth black carved head and the top of the cape "
      + "filling the frame. ⚠️ THE FACE IS SQUARE TO THE CAMERA AND HAS NOT CHANGED: matt black, "
      + "featureless, a calm closed carved mouth and two shallow carved eyes painted over in the same "
      + "black. ⚠️ THE STIFF POINTED HEADDRESS RISES OUT OF THE TOP OF THE FRAME AND ONE FINE DARK CORD "
      + "RUNS DOWN PAST THE CHEEK TO THE SHOULDER JOINT. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. Warm "
      + "oil lamp light raking across the old cracked paint.",
    u: ["“မင်းတို့ကြားက လူမဟုတ်တဲ့သူကို သိခွင့်ရမယ်…”",
      "ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။"] },

  { t: "The Writing Inside the Broken Pot", l: "လက်ဖက်ရည်ဆိုင်", k: "insert", tm: "lamp",
    w: [],
    g: "လူမဟုတ်တဲ့သူ။ — ပထမပွဲမှာ မင်းခန့်ရဲ့အိုးကွဲအတွင်းက တွေ့ခဲ့ရတဲ့စာကို ကျွန်တော် ပြန်သတိရလိုက်တယ်။",
    p: "Tight on one large curved piece of broken unglazed red-brown earthenware lying on dark ground, "
      + "filling the frame, shallow focus. ⚠️ IT IS THE INNER CURVE OF A BROKEN WATER POT, the clay dry, "
      + "matt and pale with dust. ⚠️ TWO SHORT LINES OF FINE SCRATCHED BURMESE MARKS RUN ACROSS THE "
      + "INSIDE OF IT, cut thin and shallow into the clay and half filled with dust — ⚠️ THE MARKS STAY "
      + "SOFT, WORN AND SLIGHTLY OUT OF FOCUS AND READ AS SCRATCHES RATHER THAN AS LEGIBLE WORDS. ⚠️ THE "
      + "BROKEN EDGES ARE PLAIN AND CLEAN. Warm low light raking across the clay.",
    u: ["လူမဟုတ်တဲ့သူ။",
      "ပထမပွဲမှာ မင်းခန့်ရဲ့အိုးကွဲအတွင်းက တွေ့ခဲ့ရတဲ့စာကို ကျွန်တော် ပြန်သတိရလိုက်တယ်။",
      "“ဧည့်သည်ဆယ့်နှစ်ယောက်… လူသားဆယ့်တစ်ယောက်…”"] },

  { t: "We Knew the Count and Not the Name", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "အဲဒီတုန်းက ကျွန်တော်တို့ထဲမှာ လူမဟုတ်တဲ့သူတစ်ယောက် ပါနေတယ်ဆိုတာ သိခဲ့ရတယ်။ — ဒါပေမယ့် ဘယ်သူလဲဆိုတာ မသိခဲ့ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND FIXED ON NOTHING AND HIS MOUTH IS CLOSED. ⚠️ HIS "
      + "FACE IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE TEASHOP IS SOFT, DARK AND OUT OF FOCUS "
      + "WITH ONE ORANGE FLAME FAR OFF IN IT. Warm oil lamp light low from one side.",
    u: ["အဲဒီတုန်းက ကျွန်တော်တို့ထဲမှာ လူမဟုတ်တဲ့သူတစ်ယောက် ပါနေတယ်ဆိုတာ သိခဲ့ရတယ်။",
      "ဒါပေမယ့် ဘယ်သူလဲဆိုတာ မသိခဲ့ဘူး။",
      "အခုတော့—",
      "အဲဒီလူကို ဖော်ထုတ်ဖို့ အချိန်ရောက်နေပြီ။"] },

  { t: "What Do We Do Now", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["မေဇင်", "သဇင်"],
    g: "မေဇင်က စကားစပြောတယ်။ — “အခု ဘယ်လိုလုပ်ကြမလဲ?” — သဇင်က ပြန်ပြောတယ်။",
    p: "At chest height holding two women facing each other in profile on the floor of the lit room, a "
      + "pace apart and both complete in frame: May Zin in the crisp white blouse and round spectacles on "
      + "the left with her mouth open, Thazin in pale powder-blue with her long hair loose on the right "
      + "and square to her. ⚠️ BOTH FACES ARE LEVEL AND BOTH ARE WATCHING EACH OTHER. ⚠️ BOTH ARE WARM "
      + "SKINNED, GOOD IN COLOUR AND LIT EXACTLY THE SAME. ⚠️ THE ROOM BEHIND THEM FALLS AWAY INTO BLACK. "
      + "Warm oil lamp light low between them.",
    u: ["မေဇင်က စကားစပြောတယ်။",
      "“အခု ဘယ်လိုလုပ်ကြမလဲ?”",
      "သဇင်က ပြန်ပြောတယ်။"] },

  { t: "I Went Back Over All of It", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဒေါ်ခင်မာ"],
    g: "“ဘယ်သူက ကြောက်မနေခဲ့တာလဲဆိုတာ စဉ်းစားရမှာပေါ့…”",
    p: "Close on Daw Khin Ma at eye height, head and shoulders, turned away from the camera and down. ⚠️ "
      + "HER EYES ARE SHUT AND HER FACE IS WET AND HER MOUTH IS CLOSED. ⚠️ THE TWO CLEAN TRACKS STILL RUN "
      + "DOWN THROUGH THE THANAKA ON HER CHEEKS. ⚠️ HER SHOULDERS ARE ROUNDED AND HER GREYING HAIR IS IN "
      + "THE SMALL TIGHT KNOT. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS "
      + "BLACK. Warm oil lamp light low from one side.",
    u: ["“ဘယ်သူက ကြောက်မနေခဲ့တာလဲဆိုတာ စဉ်းစားရမှာပေါ့…”",
      "သူ့စကားကြားတော့ ကျွန်တော် ခုနကအဖြစ်အပျက်တွေကို ပြန်စဉ်းစားလိုက်တယ်။",
      "ဒေါ်ခင်မာက ကြောက်လို့ ငိုခဲ့တယ်။"] },

  { t: "Each of Them Had Been Afraid", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["ဦးဘဦး", "မေဇင်", "သဇင်"],
    g: "ဦးဘဦးက သူ့အသက်ကို စွန့်လွှတ်ဖို့ ပြင်ဆင်ခဲ့တယ်။ — မေဇင်က ခွက်ကိုင်ထားရင်း လက်တွေတုန်နေခဲ့တယ်။",
    p: "At chest height holding three people standing in a row on the floor of the lit room, all three "
      + "complete and a clear space between each: U Ba Oo in the off-white taikpon, May Zin in the crisp "
      + "white blouse and round spectacles, Thazin in pale powder-blue with her hair loose. ⚠️ ALL THREE "
      + "FACES ARE TURNED DOWN AND AWAY FROM THE CAMERA AND ALL THREE MOUTHS ARE CLOSED. ⚠️ MAY ZIN'S "
      + "HANDS ARE CLASPED TOGETHER IN FRONT OF HER AND THAZIN'S ARMS ARE FOLDED ACROSS HER CHEST. ⚠️ ALL "
      + "THREE ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low from one side.",
    u: ["ဦးဘဦးက သူ့အသက်ကို စွန့်လွှတ်ဖို့ ပြင်ဆင်ခဲ့တယ်။",
      "မေဇင်က ခွက်ကိုင်ထားရင်း လက်တွေတုန်နေခဲ့တယ်။",
      "သဇင်လည်း မျက်နှာဖြူဖပ်ဖြူရော် ဖြစ်နေခဲ့တယ်။"] },

  { t: "But There Was One", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော်ကိုယ်တိုင်လည်း သေမှာကြောက်ခဲ့တယ်။ — ဒါပေမယ့်— — လူတစ်ယောက်တော့ ရှိတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera with his head level. "
      + "⚠️ HIS EYES ARE OPEN AND LEVEL AND HOLDING STILL ON ONE THING OUT OF FRAME. ⚠️ HIS MOUTH IS "
      + "CLOSED AND HIS JAW IS SET. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE TEASHOP IS BLACK. Warm oil lamp light "
      + "low from one side, deep shadow across the other half of his face.",
    u: ["ကျွန်တော်ကိုယ်တိုင်လည်း သေမှာကြောက်ခဲ့တယ်။",
      "ဒါပေမယ့်—",
      "လူတစ်ယောက်တော့ ရှိတယ်။"] },

  { t: "Her Hand Had Been Steady", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "သူက လက်ဖက်ရည်ကို ပထမဆုံး သောက်ခဲ့တယ်။ — လက်တစ်ချက်တောင် မတုန်ခဲ့ဘူး။",
    p: "Close in at table height on one woman's hand resting loose and open on the dark lamplit wood, "
      + "the rest of her out of frame. ⚠️ THE FINGERS ARE RELAXED AND STILL AND LIE FLAT AND APART ON THE "
      + "WOOD. ⚠️ A PLAIN METAL WRISTWATCH SITS ON THE LEFT WRIST WITH ITS FACE TURNED TO THE INSIDE OF "
      + "THE ARM, and a deep teal-green cuff lies back along the forearm. ⚠️ THE SKIN IS WARM AND SMOOTH "
      + "AND ORDINARY. ⚠️ ONE DRAINED GLASS STANDS SOFT AND OUT OF FOCUS BEHIND IT. Warm oil lamp light "
      + "raking low across the hand.",
    u: ["သူက လက်ဖက်ရည်ကို ပထမဆုံး သောက်ခဲ့တယ်။",
      "လက်တစ်ချက်တောင် မတုန်ခဲ့ဘူး။"] },

  { t: "Nanda", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ကျွန်တော် ဖြည်းဖြည်းချင်း ခေါင်းမော့လိုက်တယ်။ — **နန္ဒာ။** — သူက ကျွန်တော့်ဘေးမှာ ငြိမ်ငြိမ်လေး ထိုင်နေတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, seated and square to the camera with her head "
      + "level. ⚠️ HER EYES ARE OPEN, LEVEL AND QUITE CALM AND HER MOUTH IS CLOSED. ⚠️ HER BLACK HAIR IS "
      + "PULLED BACK INTO THE LOW TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ HER SKIN IS WARM, "
      + "HER COLOUR IS GOOD AND HER FACE IS CALM, CAPABLE AND COMPLETELY ORDINARY. ⚠️ BEHIND HER THE ROOM "
      + "IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light low from one side, the other half of her "
      + "face in soft shadow.",
    u: ["ကျွန်တော် ဖြည်းဖြည်းချင်း ခေါင်းမော့လိုက်တယ်။",
      "နန္ဒာ။",
      "သူက ကျွန်တော့်ဘေးမှာ ငြိမ်ငြိမ်လေး ထိုင်နေတယ်။"] },

  { t: "She Raised Her Head", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။ — “နန္ဒာ…” — သူ ခေါင်းမော့လာတယ်။",
    p: "At chest height holding two people seated side by side at the low table, both complete in frame "
      + "and a little apart: Thiha in the slate-grey shirt on the left with his head turned towards her, "
      + "Nanda in the deep teal-green blouse on the right with her face coming up towards him. ⚠️ HER "
      + "EYES ARE OPEN AND LEVEL ON HIS FACE AND HER MOUTH IS CLOSED. ⚠️ BOTH ARE WARM SKINNED, GOOD IN "
      + "COLOUR AND LIT EXACTLY THE SAME. ⚠️ FIVE DRAINED GLASSES STAND ALONG THE TABLE IN FRONT OF THEM. "
      + "Warm oil lamp light pooled on the table top.",
    u: ["ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။",
      "“နန္ဒာ…”",
      "သူ ခေါင်းမော့လာတယ်။"] },

  { t: "Why Did You Take Yours First", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ဟင်?” — “ခုနက မင်း ဘာလို့ အရင်ဆုံး သောက်ခဲ့တာလဲ?” — နန္ဒာက ခဏတိတ်သွားတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, turned a little towards the camera. ⚠️ HER "
      + "EYES ARE OPEN AND HOLDING STILL AND HER MOUTH IS CLOSED. ⚠️ HER FACE IS QUITE SMOOTH AND GIVES "
      + "NOTHING AWAY. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ HER SKIN IS WARM "
      + "AND HER COLOUR IS GOOD AND SHE IS LIT EXACTLY AS THE TABLE BESIDE HER IS LIT. ⚠️ BEHIND HER THE "
      + "ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["“ဟင်?”",
      "“ခုနက မင်း ဘာလို့ အရင်ဆုံး သောက်ခဲ့တာလဲ?”",
      "နန္ဒာက ခဏတိတ်သွားတယ်။"] },

  { t: "Somebody Had to Begin", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ပြီးတော့ ပြုံးလိုက်တယ်။ — “အားလုံး ကြောက်နေလို့လေ။ တစ်ယောက်ယောက်က အရင်စရမှာပေါ့…” — သူ့အဖြေက သဘာဝကျတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera and smiling — a "
      + "small, easy, completely ordinary smile with her lips closed and the corners of her eyes creased. "
      + "⚠️ HER EYES ARE OPEN, WARM AND STEADY. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ HER BLACK "
      + "HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS SOFT, DARK AND OUT OF "
      + "FOCUS WITH ONE ORANGE FLAME IN IT. Warm oil lamp light low from one side.",
    u: ["ပြီးတော့ ပြုံးလိုက်တယ်။",
      "“အားလုံး ကြောက်နေလို့လေ။ တစ်ယောက်ယောက်က အရင်စရမှာပေါ့…”",
      "သူ့အဖြေက သဘာဝကျတယ်။"] },

  { t: "Are You Easy About Dying", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ဒါပေမယ့် ကျွန်တော့်စိတ်ထဲမှာ တစ်ခုခု မမှန်သလို ခံစားနေရတယ်။ — “မင်း သေမှာ မကြောက်ဘူးလား?” — “ကြောက်တာပေါ့ သီဟ…”",
    p: "At chest height holding two people seated side by side at the low table and turned to each "
      + "other, both complete in frame: Thiha in the slate-grey shirt on the left with his brow drawn "
      + "together and his mouth open, Nanda in the deep teal-green blouse on the right with her face "
      + "level and her eyes on him. ⚠️ HE IS LEANING A LITTLE TOWARDS HER AND SHE HAS NOT MOVED. ⚠️ BOTH "
      + "ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, black behind.",
    u: ["ဒါပေမယ့် ကျွန်တော့်စိတ်ထဲမှာ တစ်ခုခု မမှန်သလို ခံစားနေရတယ်။",
      "“မင်း သေမှာ မကြောက်ဘူးလား?”",
      "“ကြောက်တာပေါ့ သီဟ…”"] },

  { t: "The First One Gives the Rest Their Courage", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "သူက ကျွန်တော့်ကို ကြည့်တယ်။ — “ဒါပေမယ့် တစ်ယောက်ယောက်က အရင်သောက်မှ ကျန်တဲ့သူတွေ သတ္တိရှိလာမှာလေ…”",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera with her chin a "
      + "little lifted. ⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HER MOUTH IS OPEN. ⚠️ HER "
      + "FACE IS WARM, STEADY AND COMPLETELY ORDINARY AND HER COLOUR IS GOOD. ⚠️ HER BLACK HAIR IS PULLED "
      + "BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM FALLS AWAY INTO BLACK. Warm oil lamp "
      + "light low from one side, soft shadow on the other half of her face.",
    u: ["သူက ကျွန်တော့်ကို ကြည့်တယ်။",
      "“ဒါပေမယ့် တစ်ယောက်ယောက်က အရင်သောက်မှ ကျန်တဲ့သူတွေ သတ္တိရှိလာမှာလေ…”",
      "ကျွန်တော် ဘာမှဆက်မပြောတော့ဘူး။"] },

  { t: "People Do Spend Themselves for Others", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "သူ့စကားက မှန်တယ်။ — ကြောက်နေပေမယ့် သူများကိုကယ်ဖို့ စွန့်စားနိုင်တဲ့သူတွေ ရှိတာပဲ။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND HIS MOUTH IS CLOSED. ⚠️ HIS BROW IS SMOOTH AND HIS "
      + "JAW IS LOOSE. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM "
      + "AND COMPLETELY ORDINARY. ⚠️ A DEEP TEAL-GREEN SHOULDER SITS SOFT AND WELL OUT OF FOCUS AT THE "
      + "EDGE OF THE FRAME. Warm oil lamp light low from one side.",
    u: ["သူ့စကားက မှန်တယ်။",
      "ကြောက်နေပေမယ့် သူများကိုကယ်ဖို့ စွန့်စားနိုင်တဲ့သူတွေ ရှိတာပဲ။",
      "ရဲအောင်တောင် နောက်ဆုံးမှာ ဦးဘဦးကို ကယ်ရင်း အသက်ပေးခဲ့ရတာ။"] },

  { t: "The Doubt Stayed Where It Was", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "နန္ဒာလည်း အဲဒီလိုလူမျိုး ဖြစ်နိုင်တာပဲ။ — ဒါပေမယ့်— — ကျွန်တော့်စိတ်ထဲက သံသယက ပျောက်မသွားဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera with his head level. "
      + "⚠️ HIS EYES ARE OPEN AND FIXED AND HIS MOUTH IS CLOSED AND SET. ⚠️ HIS BROW IS DRAWN TOGETHER "
      + "AND HIS FACE IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. "
      + "⚠️ HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROOM IS BLACK. Warm oil lamp light "
      + "low from one side, half his face in deep shadow.",
    u: ["နန္ဒာလည်း အဲဒီလိုလူမျိုး ဖြစ်နိုင်တာပဲ။",
      "ဒါပေမယ့်—",
      "ကျွန်တော့်စိတ်ထဲက သံသယက ပျောက်မသွားဘူး။"] },

  { t: "He Came Close to My Ear", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "အဲဒီအချိန် ဦးဘဦးက ကျွန်တော့်နားကို ကပ်လာတယ်။ — “သီဟ… ငါ့မှာ မင်းကို ပြစရာတစ်ခု ရှိတယ်…” — သူ့အသံက အရမ်းတိုးနေတယ်။",
    p: "At chest height holding two men very close together beside the low table, both complete in "
      + "frame: U Ba Oo in the off-white taikpon on the left with HIS FACE CLOSE TO THIHA'S EAR AND HIS "
      + "LIPS PARTED, Thiha in the slate-grey shirt on the right with his head turned towards him and his "
      + "eyes down. ⚠️ ONE OF THE OLD MAN'S HANDS IS RAISED TO HIS OWN CHEST. ⚠️ BEHIND THEM AND WELL OUT "
      + "OF FOCUS, LOW TABLES AND A WOODEN CUP RACK. Warm oil lamp light close in on both faces, black "
      + "past them.",
    u: ["အဲဒီအချိန် ဦးဘဦးက ကျွန်တော့်နားကို ကပ်လာတယ်။",
      "“သီဟ… ငါ့မှာ မင်းကို ပြစရာတစ်ခု ရှိတယ်…”",
      "သူ့အသံက အရမ်းတိုးနေတယ်။"] },

  { t: "An Old Print Out of His Jacket", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။ — “ဘာလဲ ဦးလေး?” — သူက သူ့အင်္ကျီအိတ်ထဲက ဓာတ်ပုံဟောင်းတစ်ပုံကို ထုတ်လာတယ်။",
    p: "Close in on two old hands at chest height, the rest of the body out of frame. ⚠️ THE HANDS ARE "
      + "DRAWING A SMALL OLD COLOUR PHOTOGRAPHIC PRINT OUT OF THE INSIDE POCKET OF AN OFF-WHITE "
      + "COLLARLESS TAIKPON JACKET, holding it by two edges. ⚠️ THE PRINT IS ABOUT THE SIZE OF A HAND, "
      + "CURLED AT TWO CORNERS AND RUBBED PALE ROUND THE EDGES, and its face is turned away from the "
      + "camera so that only the plain back of it shows. ⚠️ THE HANDS ARE THIN AND VEINED AND THE SKIN IS "
      + "WARM. Warm oil lamp light raking low across the paper.",
    u: ["ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။",
      "“ဘာလဲ ဦးလေး?”",
      "သူက သူ့အင်္ကျီအိတ်ထဲက ဓာတ်ပုံဟောင်းတစ်ပုံကို ထုတ်လာတယ်။"] },

  { t: "The One From the Fourth Game", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "စတုတ္ထပွဲမှာ ကျွန်တော်တို့ တွေ့ခဲ့တဲ့ဓာတ်ပုံ။ — ၂၀၀၈ ခုနှစ်က ရှင်ပြုပွဲ။ — အဲဒီပုံထဲမှာ ကျွန်တော်နဲ့ မေခ ပါနေခဲ့တာ။",
    p: "Straight down on the old print held open in two hands, the print filling the frame and the "
      + "fingertips at its edges. ⚠️ THE WHOLE PICTURE IS IN FRAME AND IN FOCUS: a village shinpyu "
      + "procession along a dirt street under flat overcast daylight, tall gold ceremonial umbrellas "
      + "standing above it, villagers in the ordinary everyday Burmese clothes of the time standing about "
      + "watching, timber houses and a fence behind them. ⚠️ THE FINGERTIPS HOLDING IT ARE WARM SKINNED "
      + "AND ORDINARY. Warm oil lamp light raking low across the paper from one side.",
    u: ["စတုတ္ထပွဲမှာ ကျွန်တော်တို့ တွေ့ခဲ့တဲ့ဓာတ်ပုံ။",
      { text: "၂၀၀၈ ခုနှစ်က ရှင်ပြုပွဲ။",
        say: "နှစ်ထောင့်ရှစ် ခုနှစ်က ရှင်ပြုပွဲ။" },
      "အဲဒီပုံထဲမှာ ကျွန်တော်နဲ့ မေခ ပါနေခဲ့တာ။"] },

  { t: "Yesterday I Showed You the Two Children", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ဦးဘဦးက ဓာတ်ပုံကို ဖြန့်လိုက်တယ်။ — “မနေ့က ငါ မင်းကို ကလေးနှစ်ယောက်ပဲ ပြခဲ့တာ…”",
    p: "At chest height holding two men standing close together beside the low table, both complete in "
      + "frame and turned a little towards each other: U Ba Oo in the off-white taikpon on the left "
      + "HOLDING AN OPEN OLD PHOTOGRAPHIC PRINT FLAT IN BOTH HANDS AT CHEST HEIGHT, Thiha in the "
      + "slate-grey shirt on the right with his head bent down towards it. ⚠️ THE OLD MAN'S FACE IS "
      + "TURNED TO THIHA AND HIS MOUTH IS OPEN. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm "
      + "oil lamp light low on the print between them, black behind.",
    u: ["ဦးဘဦးက ဓာတ်ပုံကို ဖြန့်လိုက်တယ်။",
      "“မနေ့က ငါ မင်းကို ကလေးနှစ်ယောက်ပဲ ပြခဲ့တာ…”"] },

  { t: "There Is Somebody Else in It", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။ — “ဟုတ်တယ်…” — “ဒါပေမယ့် ဒီပုံရဲ့နောက်ဘက်မှာ တခြားလူတစ်ယောက်လည်း ပါနေတယ်…”",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down towards something "
      + "held below the frame. ⚠️ HIS BROW IS DRAWN HARD TOGETHER AND HIS EYES ARE NARROWED AND LOWERED. "
      + "⚠️ HIS MOUTH IS CLOSED. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ A WARM "
      + "REFLECTED LIGHT COMES UP ONTO HIS FACE FROM BELOW, off something pale just out of frame. ⚠️ "
      + "BEHIND HIM THE ROOM IS BLACK. Warm oil lamp light from low down.",
    u: ["ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။",
      "“ဟုတ်တယ်…”",
      "“ဒါပေမယ့် ဒီပုံရဲ့နောက်ဘက်မှာ တခြားလူတစ်ယောက်လည်း ပါနေတယ်…”"] },

  { t: "He Points Behind the Procession", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "သူက ဓာတ်ပုံထဲက ရှင်ပြုပွဲနောက်ဘက်ကို လက်ညှိုးထိုးပြတယ်။ — ကျွန်တော် သေချာကြည့်လိုက်တယ်။",
    p: "Straight down on the old print held open in two hands, the print filling the frame and the "
      + "fingertips at its edges. ⚠️ ONE OLD FOREFINGER HAS COME IN FROM THE EDGE OF THE FRAME AND IS "
      + "RESTING ON THE PRINT WELL BEHIND THE GOLD UMBRELLAS, in the crowd at the back of the picture. ⚠️ "
      + "THE NAIL IS SHORT AND RIDGED AND THE SKIN IS WARM AND ORDINARY. ⚠️ THE PART OF THE PICTURE UNDER "
      + "THE FINGERTIP IS SMALL, SOFT AND GRAINY. Warm oil lamp light raking low across the paper.",
    u: ["သူက ဓာတ်ပုံထဲက ရှင်ပြုပွဲနောက်ဘက်ကို လက်ညှိုးထိုးပြတယ်။",
      "ကျွန်တော် သေချာကြည့်လိုက်တယ်။"] },

  { t: "Villagers, Gold Umbrellas, Drums", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ရွာသားတွေ။ — ရွှေထီးတွေ။ — အိုးစည်တီးနေတဲ့သူတွေ။",
    p: "Straight down on the old print held open in two hands and close in on the middle of the picture, "
      + "the grain of the paper visible. ⚠️ TALL GOLD CEREMONIAL UMBRELLAS STAND ALONG THE DIRT STREET, "
      + "open and held upright on long shafts, their foil flat and dull in the overcast daylight. ⚠️ TWO "
      + "MEN WITH SLUNG DRUMS STAND AMONG THEM AND VILLAGERS IN THE ORDINARY EVERYDAY BURMESE CLOTHES OF "
      + "THE TIME LINE BOTH SIDES OF THE STREET. ⚠️ EVERY FACE IN IT IS SMALL, SOFT AND GRAINY. Warm oil "
      + "lamp light raking low across the paper.",
    u: ["ရွာသားတွေ။",
      "ရွှေထီးတွေ။",
      "အိုးစည်တီးနေတဲ့သူတွေ။"] },

  { t: "A Woman Standing Behind Them All", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true, woman: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ပြီးတော့— — လူအုပ်နောက်မှာ ရပ်နေတဲ့ မိန်းမတစ်ယောက်။ — သူ့မျက်နှာကို မြင်ရတယ်။",
    p: "Straight down on the old print held open in two hands and close in on the back of the crowd, the "
      + "grain of the paper visible and the umbrellas soft at the top of the frame. ⚠️ THE WATCHING "
      + "VILLAGERS ARE TURNED AWAY TOWARDS THE PROCESSION AND THEIR BACKS AND SHOULDERS FILL THE MIDDLE "
      + "OF THE FRAME. ⚠️ THE GROUND BEHIND THEM RUNS BACK TO A LOW BAMBOO FENCE AND A TIMBER HOUSE. Warm "
      + "oil lamp light raking low across the paper from one side.",
    u: ["ပြီးတော့—",
      "လူအုပ်နောက်မှာ ရပ်နေတဲ့ မိန်းမတစ်ယောက်။",
      "သူ့မျက်နှာကို မြင်ရတယ်။"] },

  { t: "It Cannot Be", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "အဲဒီမျက်နှာကို ကြည့်လိုက်တဲ့အချိန်— — ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။ — မဖြစ်နိုင်ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down towards something "
      + "held below the frame. ⚠️ HIS EYES ARE WIDE OPEN AND FIXED AND HIS LIPS ARE PARTED. ⚠️ ALL THE "
      + "EXPRESSION HAS GONE OUT OF HIS FACE AND IT IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR "
      + "ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ A WARM REFLECTED "
      + "LIGHT COMES UP ONTO HIS FACE FROM BELOW. Warm oil lamp light from low down, black behind him.",
    u: ["အဲဒီမျက်နှာကို ကြည့်လိုက်တဲ့အချိန်—",
      "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "မဖြစ်နိုင်ဘူး။"] },

  { t: "I Held It Up to My Eyes", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true, woman: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ကျွန်တော် ဓာတ်ပုံကို မျက်နှာနားကပ်ကြည့်လိုက်တယ်။ — မိန်းမက အသက်သုံးဆယ်နီးပါးလောက်ပဲ ရှိပုံရတယ်။",
    p: "Straight down on the old print held open in two hands and very close in on one small part of the "
      + "back of the crowd, the paper grain and the fine surface scratches sharp. ⚠️ THE FIGURES IN FRONT "
      + "OF HER ARE SOFT AND TURNED AWAY. ⚠️ THE PART OF THE PRINT ROUND HER IS RUBBED AND LOW IN "
      + "CONTRAST AND THE COLOURS HAVE GONE WARM YELLOW-ORANGE. ⚠️ TWO FINGERTIPS HOLD THE EDGE OF THE "
      + "PAPER AT THE SIDE OF THE FRAME. Warm oil lamp light raking low across the print.",
    u: ["ကျွန်တော် ဓာတ်ပုံကို မျက်နှာနားကပ်ကြည့်လိုက်တယ်။",
      "မိန်းမက အသက်သုံးဆယ်နီးပါးလောက်ပဲ ရှိပုံရတယ်။",
      "ဆံပင်ကို နောက်မှာစည်းထားတယ်။"] },

  { t: "A Watch on Her Left Wrist", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true, woman: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "မျက်နှာက တည်ငြိမ်နေတယ်။ — သူ့ဘယ်ဘက်လက်ကောက်ဝတ်မှာ နာရီတစ်လုံး ဝတ်ထားတယ်။ — ပြီးတော့—",
    p: "Straight down on the old print held open in two hands and very close in on the woman at the back "
      + "of the crowd, her head and shoulders and both arms filling the middle of the frame as far as the "
      + "grain of the paper allows. ⚠️ HER LEFT ARM HANGS STRAIGHT DOWN AT HER SIDE AND THE SMALL DARK "
      + "SHAPE OF A PLAIN METAL WRISTWATCH SITS ON THAT WRIST. ⚠️ THE WHOLE OF HER STAYS SOFT, SMALL AND "
      + "GRAINY the way a figure is in an old snapshot. Warm oil lamp light raking low across the paper.",
    u: ["မျက်နှာက တည်ငြိမ်နေတယ်။",
      "သူ့ဘယ်ဘက်လက်ကောက်ဝတ်မှာ နာရီတစ်လုံး ဝတ်ထားတယ်။",
      "ပြီးတော့—"] },

  { t: "That Woman Has Nanda's Face", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true, woman: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "**အဲဒီမိန်းမဟာ နန္ဒာနဲ့ တစ်ပုံစံတည်းပဲ။**",
    p: "Straight down on the old print held open in two hands, very close in on the woman's face alone "
      + "at the back of the crowd, so that it fills as much of the frame as the grain of the old paper "
      + "will carry. ⚠️ IT IS A CALM, LEVEL, COMPLETELY ORDINARY FACE LOOKING STRAIGHT OUT OF THE "
      + "PICTURE, with the hair taken straight back off it. ⚠️ THE GRAIN, THE SOFTNESS AND THE WARM "
      + "YELLOW-ORANGE CAST OF THE OLD PRINT ARE ALL STILL ON IT and the paper's own surface scratches "
      + "run across it. Warm oil lamp light raking low across the print.",
    u: ["အဲဒီမိန်းမဟာ နန္ဒာနဲ့ တစ်ပုံစံတည်းပဲ။"] },

  { t: "Uncle, This Is—", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် ဦးဘဦးကို လှည့်ကြည့်လိုက်တယ်။ — “ဦးလေး… ဒါ…” — ဦးဘဦးက ခေါင်းညိတ်တယ်။",
    p: "At chest height holding two men standing close together beside the low table, both complete in "
      + "frame and turned to each other: Thiha in the slate-grey shirt on the left with his mouth open "
      + "and an open old print held flat in one hand, U Ba Oo in the off-white taikpon on the right with "
      + "his chin going down in a slow nod. ⚠️ THE OLD MAN'S EYES ARE LEVEL AND STEADY ON THIHA'S FACE. "
      + "⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, the "
      + "room behind black.",
    u: ["ကျွန်တော် ဦးဘဦးကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဦးလေး… ဒါ…”",
      "ဦးဘဦးက ခေါင်းညိတ်တယ်။"] },

  { t: "Game After Game I Began to Think", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "“ငါလည်း အစက သေချာမသိခဲ့ဘူး…” — “ဒါပေမယ့် ပွဲတွေ တစ်ပွဲပြီးတစ်ပွဲ ကစားလာရင်း… ငါ စဉ်းစားမိလာတယ်…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, turned a little away from the camera. ⚠️ HIS "
      + "EYES ARE OPEN AND LOWERED AND HIS MOUTH IS OPEN. ⚠️ HIS WHITE HAIR IS COMBED BACK AND THE DEEP "
      + "VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS SKIN IS WARM, SMOOTH BETWEEN THE LINES "
      + "AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp "
      + "light low from one side, half his face in shadow.",
    u: ["“ငါလည်း အစက သေချာမသိခဲ့ဘူး…”",
      "“ဒါပေမယ့် ပွဲတွေ တစ်ပွဲပြီးတစ်ပွဲ ကစားလာရင်း… ငါ စဉ်းစားမိလာတယ်…”",
      "ကျွန်တော် ဓာတ်ပုံကို ပြန်ကြည့်လိုက်တယ်။"] },

  { t: "Eighteen Years Between Them", l: "လက်ဖက်ရည်ဆိုင်", k: "print", tm: "lamp",
    photo: true, woman: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ဒီပုံကို ၂၀၀၈ ခုနှစ်က ရိုက်ခဲ့တာ။ — အခု ၂၀၂၆ ခုနှစ်။ — ဆယ့်ရှစ်နှစ်ကြာသွားပြီ။",
    p: "Straight down on the old print held open in two hands, the whole picture in frame with the "
      + "fingertips at its edges. ⚠️ THE CURL AT TWO CORNERS, THE SOFT FURRED OLD FOLD ACROSS IT AND THE "
      + "PALE RUBBED EDGES ARE ALL PLAIN, and the narrow white border runs round the picture. ⚠️ THE "
      + "PAPER IS DRY AND ITS SURFACE CARRIES FINE SCRATCHES AND A DULL SHEEN. ⚠️ THE FINGERTIPS HOLDING "
      + "IT ARE WARM SKINNED AND ORDINARY. Warm oil lamp light raking low across the paper from one side.",
    u: [{ text: "ဒီပုံကို ၂၀၀၈ ခုနှစ်က ရိုက်ခဲ့တာ။",
        say: "ဒီပုံကို နှစ်ထောင့်ရှစ် ခုနှစ်က ရိုက်ခဲ့တာ။" },
      { text: "အခု ၂၀၂၆ ခုနှစ်။",
        say: "အခု နှစ်ထောင့်နှစ်ဆယ့်ခြောက် ခုနှစ်။" },
      "ဆယ့်ရှစ်နှစ်ကြာသွားပြီ။"] },

  { t: "The Same Age in Both", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒါပေမယ့် ဓာတ်ပုံထဲက မိန်းမက အခုနန္ဒာနဲ့ အသက်အရွယ်တောင် တူနေတယ်။ — ပြီးတော့—",
    p: "Close on Thiha at his eye height, head and shoulders, his face coming up and round towards "
      + "something out of frame to one side. ⚠️ HIS EYES ARE OPEN AND WIDE AND MOVING AHEAD OF HIS HEAD. "
      + "⚠️ HIS MOUTH IS CLOSED. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ THE EDGE OF A PALE PRINT IS HELD UP SOFT AND OUT OF "
      + "FOCUS AT THE BOTTOM OF THE FRAME. Warm oil lamp light low from one side.",
    u: ["ဒါပေမယ့် ဓာတ်ပုံထဲက မိန်းမက အခုနန္ဒာနဲ့ အသက်အရွယ်တောင် တူနေတယ်။",
      "ပြီးတော့—",
      "ကျွန်တော် နန္ဒာ့ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "The Smile Has Gone From Her Face", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "သူက ကျွန်တော်တို့ကို စိုက်ကြည့်နေတယ်။ — သူ့မျက်နှာမှာ အပြုံးမရှိတော့ဘူး။",
    p: "Close on Nanda at eye height, head and shoulders, seated and square to the camera. ⚠️ HER EYES "
      + "ARE OPEN, LEVEL AND ON THE CAMERA AND HER MOUTH IS CLOSED AND FLAT. ⚠️ HER FACE IS QUITE STILL "
      + "AND CARRIES NO EXPRESSION AT ALL. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. "
      + "⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD AND THE LAMPLIGHT FALLS ON HER AS IT FALLS ON THE "
      + "TABLE BESIDE HER. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["သူက ကျွန်တော်တို့ကို စိုက်ကြည့်နေတယ်။",
      "သူ့မျက်နှာမှာ အပြုံးမရှိတော့ဘူး။"] },

  { t: "She Lifted Her Head", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“နန္ဒာ…” — ကျွန်တော် သူ့ကို ခေါ်လိုက်တယ်။ — သူ ခေါင်းမော့လာတယ်။",
    p: "At chest height holding two people at the low table and turned to each other, both complete in "
      + "frame: Thiha in the slate-grey shirt standing on the left with his mouth open, Nanda in the deep "
      + "teal-green blouse seated on the right with her face coming up to him. ⚠️ HER EYES ARE LEVEL AND "
      + "ON HIS AND HER HANDS ARE LOOSE IN HER LAP. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. ⚠️ "
      + "FIVE DRAINED GLASSES STAND ALONG THE TABLE BETWEEN THEM. Warm oil lamp light pooled low on the "
      + "table.",
    u: ["“နန္ဒာ…”",
      "ကျွန်တော် သူ့ကို ခေါ်လိုက်တယ်။",
      "သူ ခေါင်းမော့လာတယ်။"] },

  { t: "Do You Know This Woman", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "“ဟင် သီဟ?” — ကျွန်တော် ဓာတ်ပုံကို သူ့ရှေ့မှာ ချပြလိုက်တယ်။ — “ဒီပုံထဲက မိန်းမကို မင်းသိလား?”",
    p: "Close in at table height on one man's hands laying an open old colour photographic print down "
      + "flat on the dark lamplit wood, the rest of both bodies out of frame. ⚠️ THE PRINT IS FACE UP AND "
      + "ITS WHOLE PICTURE IS VISIBLE AT AN ANGLE — a village procession under gold umbrellas, small, "
      + "soft and grainy. ⚠️ THE FINGERS ARE SPREAD AT TWO CORNERS OF IT AND THE SKIN IS WARM. ⚠️ A DEEP "
      + "TEAL-GREEN SLEEVE AND A WOMAN'S FOLDED HANDS SIT SOFT AND OUT OF FOCUS ON THE FAR SIDE OF THE "
      + "TABLE. Warm oil lamp light raking across the print.",
    u: ["“ဟင် သီဟ?”",
      "ကျွန်တော် ဓာတ်ပုံကို သူ့ရှေ့မှာ ချပြလိုက်တယ်။",
      "“ဒီပုံထဲက မိန်းမကို မင်းသိလား?”"] },

  { t: "I Have Never Seen Her", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ဓာတ်ပုံကို ကြည့်တယ်။ — ပြီးတော့ ခဏတိတ်သွားတယ်။ — “မသိဘူး…”",
    p: "Close on Nanda at eye height, head and shoulders, her face angled down towards something on the "
      + "table below the frame. ⚠️ HER EYES ARE OPEN AND LOWERED AND COMPLETELY STEADY AND HER MOUTH IS "
      + "CLOSED. ⚠️ HER FACE IS CALM AND GIVES NOTHING AWAY. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE "
      + "LOW TIDY PONYTAIL. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ A WARM REFLECTED LIGHT COMES "
      + "UP ONTO HER FACE FROM THE PALE PRINT BELOW. Warm oil lamp light from low down.",
    u: ["နန္ဒာက ဓာတ်ပုံကို ကြည့်တယ်။",
      "ပြီးတော့ ခဏတိတ်သွားတယ်။",
      "“မသိဘူး…”"] },

  { t: "She Has Your Face", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် သူ့ကို စိုက်ကြည့်လိုက်တယ်။ — “မင်းနဲ့ တူနေတယ်နော်…” — နန္ဒာက ပြုံးဖို့ ကြိုးစားတယ်။",
    p: "At chest height holding two people across the corner of the low table and turned to each other, "
      + "both complete in frame: Thiha in the slate-grey shirt on the left, leaning in with his eyes hard "
      + "on her face; Nanda in the deep teal-green blouse on the right, HER MOUTH DRAWN INTO A SMALL "
      + "SMILE THAT DOES NOT REACH HER EYES. ⚠️ AN OPEN OLD PRINT LIES FACE UP ON THE TABLE BETWEEN THEM. "
      + "⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light pooled on the print "
      + "between them.",
    u: ["ကျွန်တော် သူ့ကို စိုက်ကြည့်လိုက်တယ်။",
      "“မင်းနဲ့ တူနေတယ်နော်…”",
      "နန္ဒာက ပြုံးဖို့ ကြိုးစားတယ်။"] },

  { t: "People Do Resemble One Another", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“လူတူတာတွေ ရှိတတ်ပါတယ် သီဟ…” — “ဒါပေမယ့် ဒီပုံက ၂၀၀၈ ခုနှစ်က ရိုက်ထားတာ…”",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera. ⚠️ HER MOUTH IS "
      + "DRAWN INTO A SMALL SMILE AND HER EYES ARE OPEN, LEVEL AND QUITE UNCHANGED BY IT. ⚠️ HER FACE IS "
      + "SMOOTH AND WARM AND HER COLOUR IS GOOD. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY "
      + "PONYTAIL. ⚠️ BEHIND HER THE ROOM FALLS AWAY INTO BLACK. Warm oil lamp light low from one side, "
      + "the other half of her face in soft shadow.",
    u: ["“လူတူတာတွေ ရှိတတ်ပါတယ် သီဟ…”",
      { text: "“ဒါပေမယ့် ဒီပုံက ၂၀၀၈ ခုနှစ်က ရိုက်ထားတာ…”",
        say: "“ဒါပေမယ့် ဒီပုံက နှစ်ထောင့်ရှစ် ခုနှစ်က ရိုက်ထားတာ…”" }] },

  { t: "You Are Twenty-Nine", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာ တိတ်သွားတယ်။ — ကျွန်တော် ဆက်မေးလိုက်တယ်။ — “မင်းအခု အသက်နှစ်ဆယ့်ကိုးနှစ် မဟုတ်လား?”",
    p: "At chest height holding two people across the corner of the low table, both complete in frame: "
      + "Thiha in the slate-grey shirt on the left with his mouth open and one hand flat on the print, "
      + "Nanda in the deep teal-green blouse on the right with her face level and her mouth closed. ⚠️ "
      + "SHE IS LOOKING STRAIGHT AT HIM AND HER HANDS ARE STILL IN HER LAP. ⚠️ BOTH ARE WARM SKINNED AND "
      + "LIT EXACTLY THE SAME. Warm oil lamp light pooled on the table between them, black behind.",
    u: ["နန္ဒာ တိတ်သွားတယ်။",
      "ကျွန်တော် ဆက်မေးလိုက်တယ်။",
      "“မင်းအခု အသက်နှစ်ဆယ့်ကိုးနှစ် မဟုတ်လား?”"] },

  { t: "Yes, I Am Twenty-Nine", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "သူ ခေါင်းညိတ်တယ်။ — “ဟုတ်တယ်…”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera with her chin going down "
      + "in a small nod. ⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HER MOUTH IS OPEN. ⚠️ HER "
      + "FACE IS SMOOTH AND CALM AND GIVES NOTHING AWAY. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW "
      + "TIDY PONYTAIL. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm "
      + "oil lamp light low from one side, the other half of her face in soft shadow.",
    u: ["သူ ခေါင်းညိတ်တယ်။",
      "“ဟုတ်တယ်…”"] },

  { t: "Then You Were Eleven", l: "လက်ဖက်ရည်ဆိုင်", k: "hands", tm: "lamp",
    w: [],
    g: "“ဒါဆို ၂၀၀၈ ခုနှစ်တုန်းက မင်း အသက်ဆယ့်တစ်နှစ်ပဲ ရှိရမှာပေါ့…” — ကျွန်တော် ဓာတ်ပုံကို ပြန်ထောင်ပြလိုက်တယ်။",
    p: "Close in on one man's hand holding an open old colour photographic print up on edge at chest "
      + "height, the rest of both bodies out of frame. ⚠️ THE PRINT IS TURNED AWAY FROM THE CAMERA SO "
      + "THAT ITS PLAIN PALE BACK FILLS MOST OF THE FRAME, curled at two corners and rubbed pale along "
      + "the edges. ⚠️ THE FINGERS AND THUMB HOLD IT AT ONE EDGE AND THE SKIN IS WARM. ⚠️ A DEEP "
      + "TEAL-GREEN SHOULDER STANDS SOFT AND WELL OUT OF FOCUS BEYOND IT. Warm oil lamp light raking low "
      + "across the back of the paper.",
    u: [{ text: "“ဒါဆို ၂၀၀၈ ခုနှစ်တုန်းက မင်း အသက်ဆယ့်တစ်နှစ်ပဲ ရှိရမှာပေါ့…”",
        say: "“ဒါဆို နှစ်ထောင့်ရှစ် ခုနှစ်တုန်းက မင်း အသက်ဆယ့်တစ်နှစ်ပဲ ရှိရမှာပေါ့…”" },
      "ကျွန်တော် ဓာတ်ပုံကို ပြန်ထောင်ပြလိုက်တယ်။",
      "“ဒါပေမယ့် ဒီပုံထဲက မိန်းမက အသက်သုံးဆယ်နီးပါး ရှိနေပြီ…”"] },

  { t: "She Gave Me Nothing Back", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ပြန်မဖြေဘူး။ — သူ့မျက်နှာပေါ်က အပြုံး တဖြည်းဖြည်း ပျောက်သွားတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS CLOSED "
      + "AND FLAT AND THERE IS NO SMILE ANYWHERE ON HER FACE. ⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE "
      + "CAMERA. ⚠️ HER FACE IS QUITE SMOOTH AND CARRIES NOTHING AT ALL. ⚠️ HER SKIN IS WARM, HER COLOUR "
      + "IS GOOD AND HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS "
      + "BLACK. Warm oil lamp light low from one side.",
    u: ["နန္ဒာက ပြန်မဖြေဘူး။",
      "သူ့မျက်နှာပေါ်က အပြုံး တဖြည်းဖြည်း ပျောက်သွားတယ်။"] },

  { t: "May Zin Comes Over to Look", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["မေဇင်", "နန္ဒာ"],
    g: "အဲဒီအချိန် မေဇင်က ကျွန်တော့်နားကို လာတယ်။ — သူက ဓာတ်ပုံကို ကြည့်တယ်။ — ပြီးတော့ နန္ဒာကို ကြည့်တယ်။",
    p: "At chest height holding two women beside the low table, both complete in frame and a pace apart: "
      + "May Zin in the crisp white blouse and round spectacles on the left, BENT FORWARD FROM THE WAIST "
      + "WITH HER FACE DOWN TOWARDS THE TABLE AND ONE HAND ON THE EDGE OF IT; Nanda in the deep "
      + "teal-green blouse seated on the right, square to the camera and still. ⚠️ MAY ZIN'S HEAD IS "
      + "COMING ROUND TOWARDS HER. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light "
      + "pooled on the table below them.",
    u: ["အဲဒီအချိန် မေဇင်က ကျွန်တော့်နားကို လာတယ်။",
      "သူက ဓာတ်ပုံကို ကြည့်တယ်။",
      "ပြီးတော့ နန္ဒာကို ကြည့်တယ်။"] },

  { t: "She Really Does Have Her Face", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["သဇင်"],
    g: "“ဒီပုံထဲက မိန်းမက တကယ် နန္ဒာနဲ့ တူနေတာပဲ…” — သဇင်က နောက်ဆုတ်သွားတယ်။ — “ဒါဆို… နန္ဒာက…”",
    p: "Close on Thazin at eye height, head and shoulders, leaning back and away from the camera. ⚠️ HER "
      + "EYES ARE WIDE OPEN AND FIXED AND HER LIPS ARE PARTED. ⚠️ ONE HAND HAS COME UP TO THE BASE OF HER "
      + "OWN THROAT AT THE BOTTOM EDGE OF THE FRAME. ⚠️ HER LONG BLACK HAIR HANGS LOOSE PAST HER "
      + "SHOULDERS. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM FALLS AWAY INTO "
      + "BLACK. Warm oil lamp light low from one side.",
    u: ["“ဒီပုံထဲက မိန်းမက တကယ် နန္ဒာနဲ့ တူနေတာပဲ…”",
      "သဇင်က နောက်ဆုတ်သွားတယ်။",
      "“ဒါဆို… နန္ဒာက…”"] },

  { t: "Have You Been to This Village", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "သူ စကားကို ဆက်မပြောနိုင်တော့ဘူး။ — ကျွန်တော် နန္ဒာ့ကို ထပ်မေးလိုက်တယ်။ — “နန္ဒာ… မင်း ဒီရွာကို အရင်က ရောက်ဖူးလား?”",
    p: "At chest height holding two people across the corner of the low table, both complete in frame "
      + "and square to each other: Thiha in the slate-grey shirt on the left with his face level and his "
      + "mouth open, Nanda in the deep teal-green blouse on the right with her face level and her eyes on "
      + "him. ⚠️ NEITHER OF THEM IS TOUCHING THE TABLE. ⚠️ BOTH ARE WARM SKINNED, GOOD IN COLOUR AND LIT "
      + "EXACTLY THE SAME. ⚠️ THE ROOM BEHIND THEM IS BLACK. Warm oil lamp light low between them.",
    u: ["သူ စကားကို ဆက်မပြောနိုင်တော့ဘူး။",
      "ကျွန်တော် နန္ဒာ့ကို ထပ်မေးလိုက်တယ်။",
      "“နန္ဒာ… မင်း ဒီရွာကို အရင်က ရောက်ဖူးလား?”"] },

  { t: "I Have Never Been Here", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "သူ ခေါင်းခါတယ်။ — “မရောက်ဖူးဘူး…” — “တကယ်လား?”",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera with her head going "
      + "slowly from side to side. ⚠️ HER EYES ARE OPEN AND LEVEL AND HOLDING THE CAMERA AND HER MOUTH IS "
      + "CLOSED. ⚠️ HER FACE IS CALM, SMOOTH AND COMPLETELY ORDINARY. ⚠️ HER BLACK HAIR IS PULLED BACK "
      + "INTO THE LOW TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ HER SKIN IS WARM AND HER COLOUR "
      + "IS GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["သူ ခေါင်းခါတယ်။",
      "“မရောက်ဖူးဘူး…”",
      "“တကယ်လား?”"] },

  { t: "Her Voice Stayed Level", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "“တကယ်ပါ သီဟ…” — သူ့အသံက အခုထိ တည်ငြိမ်နေတယ်။ — ဒါပေမယ့် ကျွန်တော် သူ့ကို မယုံနိုင်တော့ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND NARROWED AND FIXED ON ONE THING OUT OF FRAME AND HIS MOUTH IS CLOSED. ⚠️ HIS BROW IS DRAWN "
      + "HARD TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS "
      + "WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE TEASHOP IS BLACK. Warm oil lamp light low from "
      + "one side, deep shadow on the other half of his face.",
    u: ["“တကယ်ပါ သီဟ…”",
      "သူ့အသံက အခုထိ တည်ငြိမ်နေတယ်။",
      "ဒါပေမယ့် ကျွန်တော် သူ့ကို မယုံနိုင်တော့ဘူး။"] },

  { t: "A Voice in the Bamboo", l: "ဝါးတော", k: "grove", tm: "dark",
    w: [],
    g: "အဲဒီအချိန်မှာပဲ— — ကျွန်တော့်ခေါင်းထဲကို ဒုတိယပွဲတုန်းက အဖြစ်အပျက်တစ်ခု ပြန်ပေါ်လာတယ်။",
    p: "At chest height on the narrow earth path running into the bamboo grove, the tall close-packed "
      + "culms leaning over it from both sides and closing it in overhead. ⚠️ THE PATH RUNS AWAY FROM THE "
      + "CAMERA AND IS SWALLOWED IN BLACK A SHORT WAY IN. ⚠️ TWO ABANDONED TIMBER HOUSES STAND BACK AMONG "
      + "THE STEMS, grey, shuttered and sagging. ⚠️ THE LEAVES ARE BLACK AGAINST A FAINTLY LIGHTER SKY "
      + "AND ALMOST NO LIGHT REACHES THE GROUND. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin moonlight, "
      + "colour gone, shapes just legible in outline.",
    u: ["အဲဒီအချိန်မှာပဲ—",
      "ကျွန်တော့်ခေါင်းထဲကို ဒုတိယပွဲတုန်းက အဖြစ်အပျက်တစ်ခု ပြန်ပေါ်လာတယ်။",
      "ဝါးတောထဲမှာ မေခရဲ့အသံကို ကြားခဲ့တယ်။"] },

  { t: "She Held My Arm Back", l: "ဝါးတော", k: "two", tm: "dark",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် အဲဒီအသံနောက်ကို လိုက်မလို့လုပ်တော့ နန္ဒာက ကျွန်တော့်လက်ကို ဆွဲတားခဲ့တယ်။",
    p: "At chest height holding two people on the narrow earth path at the mouth of the bamboo grove, "
      + "both complete in frame: Thiha in the slate-grey shirt on the left, turned away towards the black "
      + "of the path; Nanda in the deep teal-green blouse on the right, BOTH HER HANDS CLOSED ROUND HIS "
      + "FOREARM AND HER WEIGHT BACK ON HER HEELS. ⚠️ HER FACE IS TURNED UP TO HIM. ⚠️ THE BAMBOO LEANS "
      + "OVER THEM FROM BOTH SIDES. ⚠️ BOTH ARE SOLID, ORDINARY AND LIT THE SAME. Thin cold moonlight "
      + "through the leaves, almost no colour.",
    u: ["ကျွန်တော် အဲဒီအသံနောက်ကို လိုက်မလို့လုပ်တော့ နန္ဒာက ကျွန်တော့်လက်ကို ဆွဲတားခဲ့တယ်။",
      "ပြီးတော့ သူ့အမေက တစ်ယောက်ယောက်ကို မယုံဖို့ သတိပေးခဲ့တယ်လို့ ပြောခဲ့တယ်။"] },

  { t: "She Never Said Which of Us", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒါပေမယ့်— — ကျွန်တော် ဘယ်သူ့ကို မယုံရမှာလဲလို့ မေးတော့ သူ ပြန်မဖြေခဲ့ဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND FIXED ON NOTHING AND HIS MOUTH IS CLOSED. ⚠️ HIS "
      + "BROW IS SMOOTH AND HIS FACE IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT "
      + "EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROOM IS SOFT, "
      + "DARK AND OUT OF FOCUS. Warm oil lamp light low from one side.",
    u: ["ဒါပေမယ့်—",
      "ကျွန်တော် ဘယ်သူ့ကို မယုံရမှာလဲလို့ မေးတော့ သူ ပြန်မဖြေခဲ့ဘူး။"] },

  { t: "Nanda", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။ — “နန္ဒာ…” — “ဟင်?”",
    p: "Close on Nanda at eye height, head and shoulders, her face coming up towards something out of "
      + "frame. ⚠️ HER EYES ARE OPEN AND LEVEL AND HER LIPS ARE PARTED. ⚠️ HER FACE IS SMOOTH AND CALM. "
      + "⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ HER SKIN IS WARM, HER COLOUR IS "
      + "GOOD AND THE LAMPLIGHT FALLS ON HER EXACTLY AS IT FALLS ON EVERYTHING ELSE IN THE ROOM. ⚠️ "
      + "BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။",
      "“နန္ဒာ…”",
      "“ဟင်?”"] },

  { t: "Her Face Came Apart", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ဒုတိယပွဲတုန်းက မင်းအမေက ဘယ်သူ့ကို မယုံဖို့ သတိပေးခဲ့တာလဲ?” — နန္ဒာရဲ့မျက်နှာ ပျက်သွားတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER EYES ARE OPEN AND "
      + "WIDE AND HER MOUTH HAS COME OPEN A LITTLE. ⚠️ HER BROW IS DRAWN TOGETHER AND THE CALM HAS GONE "
      + "OUT OF HER FACE. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD AND HER BLACK HAIR IS STILL PULLED "
      + "BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from "
      + "one side, the other half of her face in deep shadow.",
    u: ["“ဒုတိယပွဲတုန်းက မင်းအမေက ဘယ်သူ့ကို မယုံဖို့ သတိပေးခဲ့တာလဲ?”",
      "နန္ဒာရဲ့မျက်နှာ ပျက်သွားတယ်။"] },

  { t: "Why Ask Me That Now", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ဘာလို့ အခုမှ အဲဒါမေးတာလဲ?” — “ငါ သိချင်လို့…” — သူ ခဏတိတ်သွားတယ်။",
    p: "At chest height holding two people across the corner of the low table, both complete in frame "
      + "and turned to each other: Nanda in the deep teal-green blouse on the left with her mouth open "
      + "and her chin lifted, Thiha in the slate-grey shirt on the right with his face level and steady "
      + "on her. ⚠️ NEITHER OF THEM IS TOUCHING ANYTHING. ⚠️ BOTH ARE WARM SKINNED, GOOD IN COLOUR AND "
      + "LIT EXACTLY THE SAME. ⚠️ THE ROOM BEHIND THEM IS BLACK. Warm oil lamp light low between them.",
    u: ["“ဘာလို့ အခုမှ အဲဒါမေးတာလဲ?”",
      "“ငါ သိချင်လို့…”",
      "သူ ခဏတိတ်သွားတယ်။"] },

  { t: "It Matters No Longer", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ပြီးတော့— — “အဲဒါ အရေးမကြီးတော့ပါဘူး သီဟ…”",
    p: "Close on Nanda at eye height, head and shoulders, turned away from the camera and down. ⚠️ HER "
      + "EYES ARE OPEN AND LOWERED AND HER MOUTH IS OPEN. ⚠️ HER FACE IS SMOOTH AND SHOWS NOTHING. ⚠️ HER "
      + "BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL AND THE LINE OF HER JAW IS LIT FROM BELOW. "
      + "⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM FALLS AWAY INTO BLACK. Warm "
      + "oil lamp light low from one side.",
    u: ["ပြီးတော့—",
      "“အဲဒါ အရေးမကြီးတော့ပါဘူး သီဟ…”"] },

  { t: "It Matters to Me", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် ခေါင်းခါလိုက်တယ်။ — “ငါ့အတွက်တော့ အရေးကြီးတယ်…” — သူ ပြန်မဖြေဘူး။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera with his head going "
      + "slowly from side to side. ⚠️ HIS EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HIS MOUTH IS "
      + "OPEN. ⚠️ HIS JAW IS SET AND HIS BROW IS DRAWN TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS "
      + "LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS "
      + "BLACK. Warm oil lamp light low from one side.",
    u: ["ကျွန်တော် ခေါင်းခါလိုက်တယ်။",
      "“ငါ့အတွက်တော့ အရေးကြီးတယ်…”",
      "သူ ပြန်မဖြေဘူး။"] },

  { t: "She Had Always Helped Me", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "အဲဒီအချိန်မှာ ကျွန်တော် တစ်ခု နားလည်သွားတယ်။ — **နန္ဒာက ကျွန်တော့်ကို အမြဲကူညီနေခဲ့တာ မှန်တယ်။**",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned a little down and his eyes "
      + "raised and fixed on something out of frame. ⚠️ HIS MOUTH IS CLOSED AND HIS FACE IS COMPLETELY "
      + "STILL. ⚠️ HIS BROW IS SMOOTH. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ "
      + "HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE TEASHOP IS SOFT, DARK AND OUT OF "
      + "FOCUS WITH ONE ORANGE FLAME IN IT. Warm oil lamp light low from one side.",
    u: ["အဲဒီအချိန်မှာ ကျွန်တော် တစ်ခု နားလည်သွားတယ်။",
      "နန္ဒာက ကျွန်တော့်ကို အမြဲကူညီနေခဲ့တာ မှန်တယ်။"] },

  { t: "What Was She Helping Me For", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "ဒါပေမယ့်— — **သူ ကျွန်တော့်ကို ဘာကြောင့် ကူညီနေခဲ့တာလဲ?**",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera and completely still. ⚠️ "
      + "HER EYES ARE OPEN, LEVEL AND ON THE CAMERA AND HER MOUTH IS CLOSED. ⚠️ HER FACE CARRIES NO "
      + "EXPRESSION AT ALL. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ HER SKIN IS "
      + "WARM, HER COLOUR IS GOOD, AND THE LAMPLIGHT FALLS ON HER EXACTLY AS IT FALLS ON THE WOOD BESIDE "
      + "HER. ⚠️ BEHIND HER THERE IS BLACK. Warm oil lamp light low from one side.",
    u: ["ဒါပေမယ့်—",
      "သူ ကျွန်တော့်ကို ဘာကြောင့် ကူညီနေခဲ့တာလဲ?"] },

  { t: "Tell Me the Truth", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် နန္ဒာ့ရှေ့ကို တစ်လှမ်းတိုးလိုက်တယ်။ — “နန္ဒာ… မင်း ငါ့ကို အမှန်အတိုင်း ပြောပါ…”",
    p: "At chest height holding two people standing close together on the floor of the lit room, both "
      + "complete in frame and barely half a pace apart: Thiha in the slate-grey shirt on the left, "
      + "square to her with his chin down and his eyes up on her face; Nanda in the deep teal-green "
      + "blouse on the right, standing straight and watching him. ⚠️ HER ARMS ARE DOWN AT HER SIDES AND "
      + "HIS ARE TOO. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low between "
      + "them, black behind.",
    u: ["ကျွန်တော် နန္ဒာ့ရှေ့ကို တစ်လှမ်းတိုးလိုက်တယ်။",
      "“နန္ဒာ… မင်း ငါ့ကို အမှန်အတိုင်း ပြောပါ…”",
      "သူက ကျွန်တော့်ကို ကြည့်နေတယ်။"] },

  { t: "Who Are You", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "“မင်း ဘယ်သူလဲ?” — ဆိုင်ထဲမှာ တိတ်ဆိတ်သွားတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND WIDE AND LOCKED ON SOMETHING JUST PAST THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ EVERY LINE IN "
      + "HIS FACE IS SET HARD. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN "
      + "IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROOM IS COMPLETELY BLACK. Warm oil lamp light "
      + "low from one side, half his face in deep shadow.",
    u: ["“မင်း ဘယ်သူလဲ?”",
      "ဆိုင်ထဲမှာ တိတ်ဆိတ်သွားတယ်။"] },

  { t: "A Smile I Had Never Seen", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ခဏကြာတော့ ပြုံးလိုက်တယ်။ — ဒါပေမယ့် အဲဒီအပြုံးက ကျွန်တော် သိခဲ့တဲ့ နန္ဒာရဲ့အပြုံး မဟုတ်တော့ဘူး။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS DRAWN "
      + "WIDE INTO A SMILE AND HELD THERE, the lips closed and the corners carried further back than they "
      + "have ever been. ⚠️ HER EYES ARE OPEN AND LEVEL AND ENTIRELY UNCHANGED BY IT. ⚠️ THE REST OF HER "
      + "FACE HAS NOT MOVED AT ALL. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD AND HER BLACK HAIR IS "
      + "PULLED BACK INTO THE LOW TIDY PONYTAIL. Warm oil lamp light low from one side, the other half of "
      + "her face in shadow.",
    u: ["နန္ဒာက ခဏကြာတော့ ပြုံးလိုက်တယ်။",
      "ဒါပေမယ့် အဲဒီအပြုံးက ကျွန်တော် သိခဲ့တဲ့ နန္ဒာရဲ့အပြုံး မဟုတ်တော့ဘူး။",
      "တစ်ခုခု ပြောင်းလဲနေတယ်။"] },

  { t: "Do You Doubt Me", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    her: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“သီဟ…” — သူ့အသံက အရင်ထက် ပိုတိုးလာတယ်။ — “မင်း ငါ့ကို သံသယဝင်နေတာလား?”",
    p: "At chest height holding two people standing close together on the floor of the lit room, both "
      + "complete in frame: Nanda in the deep teal-green blouse on the left, straight-backed and square "
      + "to him with her mouth open; Thiha in the slate-grey shirt on the right, half a step back from "
      + "her with his head drawn away. ⚠️ HER ARMS ARE DOWN AT HER SIDES AND HER SHOULDERS ARE LEVEL. ⚠️ "
      + "BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, the room "
      + "behind black.",
    u: ["“သီဟ…”",
      "သူ့အသံက အရင်ထက် ပိုတိုးလာတယ်။",
      "“မင်း ငါ့ကို သံသယဝင်နေတာလား?”"] },

  { t: "Yes", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "ကျွန်တော် ပြန်ဖြေလိုက်တယ်။ — “ဟုတ်တယ်…” — သူ ခေါင်းငုံ့လိုက်တယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her head tipped down so that her face is "
      + "angled at the floor and the top of her head is towards the camera. ⚠️ HER EYES ARE LOWERED AND "
      + "HER MOUTH IS CLOSED. ⚠️ THE LOW TIDY PONYTAIL AND THE LINE OF HER NECK ARE CLEAR. ⚠️ HER SKIN IS "
      + "WARM AND HER COLOUR IS GOOD. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light coming down "
      + "from above onto the crown of her head, her face in shadow under it.",
    u: ["ကျွန်တော် ပြန်ဖြေလိုက်တယ်။",
      "“ဟုတ်တယ်…”",
      "သူ ခေါင်းငုံ့လိုက်တယ်။"] },

  { t: "A Small Laugh Under Her Breath", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "ပြီးတော့ တိုးတိုးလေး ရယ်လိုက်တယ်။ — “ဟင်း… ဟင်း…” — ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her head still tipped down and her face angled "
      + "up towards the camera from under her brow. ⚠️ HER MOUTH IS OPEN A LITTLE AND HELD THERE AND HER "
      + "EYES ARE RAISED AND LEVEL ON THE CAMERA. ⚠️ HER SHOULDERS ARE LEVEL AND COMPLETELY STILL. ⚠️ HER "
      + "SKIN IS WARM AND HER COLOUR IS GOOD AND HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY "
      + "PONYTAIL. ⚠️ BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["ပြီးတော့ တိုးတိုးလေး ရယ်လိုက်တယ်။",
      "“ဟင်း… ဟင်း…”",
      "ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။"] },

  { t: "Two Voices, Then Three", l: "လက်ဖက်ရည်ဆိုင်", k: "insert", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "သူ့ရယ်သံက တဖြည်းဖြည်း ပြောင်းလဲလာတယ်။ — မိန်းမတစ်ယောက်ရဲ့ ရယ်သံမဟုတ်တော့ဘူး။",
    p: "Tight on Nanda's mouth and jaw alone, filling the frame, shallow focus, the rest of her face out "
      + "of the top of the frame. ⚠️ THE MOUTH IS OPEN AND HELD OPEN AND THE TEETH AND THE EDGE OF THE "
      + "TONGUE ARE VISIBLE INSIDE IT. ⚠️ THE LIPS AND THE SKIN ROUND THEM ARE WARM, SMOOTH AND ORDINARY "
      + "IN COLOUR. ⚠️ THE LINE OF THE JAW AND THE THROAT BELOW IT ARE COMPLETELY STILL. ⚠️ THE DEEP "
      + "TEAL-GREEN COLLAR SITS AT THE BOTTOM EDGE OF THE FRAME. Warm oil lamp light raking low across "
      + "the mouth, black behind.",
    u: ["သူ့ရယ်သံက တဖြည်းဖြည်း ပြောင်းလဲလာတယ်။",
      "မိန်းမတစ်ယောက်ရဲ့ ရယ်သံမဟုတ်တော့ဘူး။",
      "အသံနှစ်သံ၊ သုံးသံ တစ်ပြိုင်တည်း ရယ်နေသလိုပဲ။"] },

  { t: "She Brought Her Head Up", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "ပြီးတော့— — နန္ဒာက ခေါင်းမော့လာတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her head coming up level and square to the "
      + "camera. ⚠️ HER EYES ARE OPEN AND LOOKING STRAIGHT INTO THE CAMERA AND HER MOUTH IS CLOSED. ⚠️ "
      + "HER FACE IS SMOOTH AND CARRIES NOTHING AT ALL. ⚠️ HER SKIN IS WARM, HER COLOUR IS GOOD AND HER "
      + "BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS COMPLETELY "
      + "BLACK. Warm oil lamp light low from one side, half her face in deep shadow.",
    u: ["ပြီးတော့—",
      "နန္ဒာက ခေါင်းမော့လာတယ်။"] },

  { t: "So You Have It at Last, Thiha", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "**“နောက်ဆုံးတော့ မင်း သိသွားပြီပေါ့ သီဟ…”**",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera and very slightly closer "
      + "than before. ⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HER MOUTH IS OPEN. ⚠️ HER FACE "
      + "IS WARM, EVEN IN COLOUR AND ENTIRELY ORDINARY, AND IT IS HELD PERFECTLY STILL. ⚠️ HER BLACK HAIR "
      + "IS PULLED BACK INTO THE LOW TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ BEHIND HER THE "
      + "ROOM IS COMPLETELY BLACK. Warm oil lamp light low from one side.",
    u: ["“နောက်ဆုံးတော့ မင်း သိသွားပြီပေါ့ သီဟ…”"] },

  { t: "All of Us Gave Ground", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး နောက်ဆုတ်သွားကြတယ်။ — မေဇင်က ထိတ်လန့်ပြီး အော်လိုက်တယ်။ — “နန္ဒာ!”",
    p: "At chest height holding five people standing in a loose arc on the floor of the lit room, all "
      + "five complete and a clear space between each: Thiha in slate-grey, U Ba Oo in the off-white "
      + "taikpon, Thazin in powder-blue with her hair loose, May Zin in the white blouse and round "
      + "spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM HAS THEIR WEIGHT BACK ON THEIR "
      + "HEELS AND EVERY FACE IS TURNED THE SAME WAY TOWARDS SOMETHING OUT OF FRAME. ⚠️ MAY ZIN'S MOUTH "
      + "IS WIDE OPEN. ⚠️ ALL FIVE ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low "
      + "from one side.",
    u: ["ကျွန်တော်တို့အားလုံး နောက်ဆုတ်သွားကြတယ်။",
      "မေဇင်က ထိတ်လန့်ပြီး အော်လိုက်တယ်။",
      "“နန္ဒာ!”"] },

  { t: "What Is It, May Zin", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    her: true,
    w: ["နန္ဒာ", "မေဇင်"],
    g: "နန္ဒာက သူ့ကို လှည့်ကြည့်တယ်။ — ပြီးတော့— — **“ဘာလဲ မေဇင်?”**",
    p: "At chest height holding two women standing a pace apart on the floor of the lit room, both "
      + "complete in frame: Nanda in the deep teal-green blouse on the left, straight-backed and turned "
      + "towards the other with her mouth open; May Zin in the crisp white blouse and round spectacles on "
      + "the right, leaning back from her. ⚠️ NANDA'S SHOULDERS ARE LEVEL AND HER ARMS ARE DOWN AT HER "
      + "SIDES. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, "
      + "the room behind black.",
    u: ["နန္ဒာက သူ့ကို လှည့်ကြည့်တယ်။",
      "ပြီးတော့—",
      "“ဘာလဲ မေဇင်?”"] },

  { t: "It Was Her Own Voice", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["မေဇင်"],
    g: "သူ့အသံဟာ ရုတ်တရက် မေဇင်ရဲ့အသံနဲ့ တစ်ပုံစံတည်း ဖြစ်သွားတယ်။ — မေဇင်က ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။",
    p: "Close on May Zin at eye height, head and shoulders, square to the camera. ⚠️ BOTH HER HANDS ARE "
      + "PRESSED FLAT OVER HER OWN MOUTH AND HER FINGERS ARE SPREAD ACROSS HER CHEEKS. ⚠️ HER EYES ARE "
      + "WIDE OPEN AND FIXED BEHIND THE ROUND THIN-RIMMED SPECTACLES. ⚠️ HER SHOULDER-LENGTH HAIR IS HELD "
      + "BACK BEHIND ONE EAR WITH THE SMALL DARK CLIP. ⚠️ HER SKIN IS WARM AND HER COLOUR IS GOOD. ⚠️ "
      + "BEHIND HER THE ROOM IS BLACK. Warm oil lamp light low from one side.",
    u: ["သူ့အသံဟာ ရုတ်တရက် မေဇင်ရဲ့အသံနဲ့ တစ်ပုံစံတည်း ဖြစ်သွားတယ်။",
      "မေဇင်က ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။"] },

  { t: "Then Thet Mon's, Then Min Khant's", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ပြန်ရယ်တယ်။ — ဒီတစ်ခါတော့ သက်မွန်ရဲ့အသံ။ — ပြီးတော့ မင်းခန့်ရဲ့အသံ။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS OPEN AND "
      + "HELD OPEN AND HER EYES ARE OPEN AND LEVEL ON THE CAMERA. ⚠️ HER FACE IS SMOOTH AND WARM AND "
      + "CARRIES NO EXPRESSION WITH THE MOUTH OPEN LIKE THAT. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE "
      + "LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS COMPLETELY BLACK. Warm oil lamp light low from one "
      + "side, the other half of her face in deep shadow.",
    u: ["နန္ဒာက ပြန်ရယ်တယ်။",
      "ဒီတစ်ခါတော့ သက်မွန်ရဲ့အသံ။",
      "ပြီးတော့ မင်းခန့်ရဲ့အသံ။"] },

  { t: "Brother Thiha", l: "လက်ဖက်ရည်ဆိုင်", k: "insert", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "နောက်ဆုံးမှာ— — **“အစ်ကိုသီဟ…”**",
    p: "Tight on Nanda's mouth and chin alone, filling the frame, shallow focus, the rest of her face "
      + "out of the top of the frame. ⚠️ THE MOUTH IS OPEN AND ROUNDED AND HELD THERE. ⚠️ THE LIPS AND "
      + "THE SKIN ROUND THEM ARE WARM, SMOOTH AND ORDINARY IN COLOUR AND THE LINE OF THE JAW BELOW IS "
      + "COMPLETELY STILL. ⚠️ THE DEEP TEAL-GREEN COLLAR SITS AT THE BOTTOM EDGE OF THE FRAME. Warm oil "
      + "lamp light raking low across the mouth, the rest of the frame black.",
    u: ["နောက်ဆုံးမှာ—",
      "“အစ်ကိုသီဟ…”"] },

  { t: "My Sister's Voice", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်နှလုံးခုန်သံ ရပ်သွားသလိုပဲ။ — မေခ။ — ကျွန်တော့်ညီမလေးရဲ့အသံ။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE WIDE "
      + "OPEN AND FIXED AND HIS MOUTH IS OPEN. ⚠️ ALL THE COLOUR AND ALL THE EXPRESSION HAVE DROPPED OUT "
      + "OF HIS FACE AND IT IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS "
      + "SHARP. ⚠️ HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND HIM THE ROOM IS COMPLETELY BLACK. Warm oil "
      + "lamp light low from one side, deep shadow across the other half of his face.",
    u: ["ကျွန်တော့်နှလုံးခုန်သံ ရပ်သွားသလိုပဲ။",
      "မေခ။",
      "ကျွန်တော့်ညီမလေးရဲ့အသံ။"] },

  { t: "Do Not Leave Me Behind This Time", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်ကို စိုက်ကြည့်နေတယ်။ — သူ့ပါးစပ်ကနေ မေခရဲ့အသံ ထွက်လာတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera and very close. ⚠️ HER "
      + "EYES ARE OPEN AND LOCKED STRAIGHT INTO THE CAMERA AND HER MOUTH IS OPEN. ⚠️ THE WHOLE FACE IS "
      + "HELD PERFECTLY STILL AND IS WARM, SMOOTH AND EVEN IN COLOUR. ⚠️ HER BLACK HAIR IS PULLED BACK "
      + "INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. Warm oil lamp light low "
      + "from one side, the other half of her face in deep shadow.",
    u: ["နန္ဒာက ကျွန်တော့်ကို စိုက်ကြည့်နေတယ်။",
      "သူ့ပါးစပ်ကနေ မေခရဲ့အသံ ထွက်လာတယ်။",
      "“အစ်ကို… ဒီတစ်ခါတော့ သမီးကို မထားခဲ့ပါနဲ့…”"] },

  { t: "I Gave Ground", l: "လက်ဖက်ရည်ဆိုင်", k: "behind", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် နောက်ဆုတ်လိုက်တယ်။ — ဒုတိယပွဲတုန်းက ကျွန်တော် ကြားခဲ့ရတဲ့အသံ။ — အဲဒီအသံကို—",
    p: "At standing height a little way back and behind Thiha, the back of his head and his slate-grey "
      + "shoulders filling the lower half of the frame and out of focus. ⚠️ BEYOND HIM AND SHARP, A WOMAN "
      + "IN A DEEP TEAL-GREEN BLOUSE STANDS SQUARE ON THE PACKED EARTH FLOOR WITH HER ARMS DOWN AT HER "
      + "SIDES AND HER FACE TOWARDS HIM. ⚠️ THE FLOOR BETWEEN THEM IS EMPTY AND THE ROOM BEHIND HER IS "
      + "BLACK. Warm oil lamp light low from one side on both of them.",
    u: ["ကျွန်တော် နောက်ဆုတ်လိုက်တယ်။",
      "ဒုတိယပွဲတုန်းက ကျွန်တော် ကြားခဲ့ရတဲ့အသံ။",
      "အဲဒီအသံကို—"] },

  { t: "Had She Made That Voice", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "**နန္ဒာက ဖန်တီးခဲ့တာလား?**",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE "
      + "OPEN, WIDE AND HARD AND HIS MOUTH IS CLOSED AND SET. ⚠️ THE MUSCLE ALONG HIS JAW IS STANDING OUT "
      + "AND HIS BROW IS DRAWN HARD TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS "
      + "SHARP. ⚠️ HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROOM IS BLACK. Warm oil "
      + "lamp light low from one side.",
    u: ["နန္ဒာက ဖန်တီးခဲ့တာလား?"] },

  { t: "You Used Her Voice", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    her: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် ဒေါသတွေနဲ့ မေးလိုက်တယ်။ — “မင်း… မင်းက မေခရဲ့အသံကို လုပ်ခဲ့တာလား!” — နန္ဒာက ပြုံးလိုက်တယ်။",
    p: "At chest height holding two people standing a pace apart on the floor of the lit room, both "
      + "complete in frame: Thiha in the slate-grey shirt on the left, leaning forward from the waist "
      + "with one arm half raised and his mouth wide open; Nanda in the deep teal-green blouse on the "
      + "right, standing straight with her arms down and her face level. ⚠️ HER SHOULDERS ARE EVEN AND "
      + "SHE HAS NOT MOVED. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Warm oil lamp light low "
      + "between them, black behind.",
    u: ["ကျွန်တော် ဒေါသတွေနဲ့ မေးလိုက်တယ်။",
      "“မင်း… မင်းက မေခရဲ့အသံကို လုပ်ခဲ့တာလား!”",
      "နန္ဒာက ပြုံးလိုက်တယ်။"] },

  { t: "Some of the Voices Here Were Mine", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "“မေခရဲ့အသံတစ်ခုတည်း မဟုတ်ပါဘူး သီဟ…” — သူ ခဏရပ်တယ်။ — **“ဒီရွာထဲမှာ မင်းတို့ကြားခဲ့ရတဲ့ အသံတချို့က ငါ့အသံတွေပဲ…”**",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS DRAWN "
      + "INTO A SMALL CLOSED SMILE AND HELD THERE AND HER EYES ARE OPEN, LEVEL AND UNCHANGED BY IT. ⚠️ "
      + "HER FACE IS WARM, SMOOTH AND EVEN IN COLOUR. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY "
      + "PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ BEHIND HER THE ROOM IS COMPLETELY BLACK. Warm oil "
      + "lamp light low from one side.",
    u: ["“မေခရဲ့အသံတစ်ခုတည်း မဟုတ်ပါဘူး သီဟ…”",
      "သူ ခဏရပ်တယ်။",
      "“ဒီရွာထဲမှာ မင်းတို့ကြားခဲ့ရတဲ့ အသံတချို့က ငါ့အသံတွေပဲ…”"] },

  { t: "The Voices Out of the Bamboo", l: "ဝါးတော", k: "grove", tm: "dark",
    w: [],
    g: "ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။ — ဒါဆို ဝါးတောထဲက အသံတွေ။ — သေပြီးသားလူတွေရဲ့အသံတွေ။",
    p: "At chest height on the narrow earth path well inside the bamboo grove, tall close-packed culms "
      + "leaning in from both sides and closing overhead. ⚠️ THE PATH BENDS AWAY AND IS GONE INTO BLACK "
      + "WITHIN A FEW PACES. ⚠️ A RUINED BRICK WELL-HEAD WITH ITS COPING HALF COLLAPSED SITS BESIDE THE "
      + "PATH IN THE NEAR DARK. ⚠️ THE LEAVES ARE BLACK AGAINST A FAINTLY LIGHTER SKY. ⚠️ THERE IS NOBODY "
      + "IN THE PICTURE. Thin cold moonlight, colour drained away, shapes just legible in outline.",
    u: ["ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။",
      "ဒါဆို ဝါးတောထဲက အသံတွေ။",
      "သေပြီးသားလူတွေရဲ့အသံတွေ။"] },

  { t: "Everything That Had Called Them In", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "သူတို့ကို အန္တရာယ်ထဲ ဆွဲခေါ်ခဲ့တဲ့အသံတွေ။ — အဲဒါတွေအားလုံးရဲ့ နောက်ကွယ်မှာ နန္ဒာ ပါနေခဲ့တာလား?",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND FIXED ON NOTHING AND HIS MOUTH IS CLOSED. ⚠️ HIS "
      + "FACE IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE TEASHOP IS BLACK WITH ONE SMALL ORANGE "
      + "FLAME FAR OFF IN IT. Warm oil lamp light low from one side.",
    u: ["သူတို့ကို အန္တရာယ်ထဲ ဆွဲခေါ်ခဲ့တဲ့အသံတွေ။",
      "အဲဒါတွေအားလုံးရဲ့ နောက်ကွယ်မှာ နန္ဒာ ပါနေခဲ့တာလား?"] },

  { t: "You—", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက နောက်ဆုတ်ရင်း ပြောလိုက်တယ်။ — “မင်း…” — သူ့အသံက တုန်နေတယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, leaning back and away from the camera. ⚠️ "
      + "HIS EYES ARE WIDE OPEN AND FIXED AND HIS MOUTH IS OPEN. ⚠️ HIS CHIN IS TREMBLING AND THE DEEP "
      + "VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS WHITE HAIR IS COMBED BACK AND HIS SKIN "
      + "IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROOM IS BLACK. Warm oil lamp light low from "
      + "one side, the other half of his face in deep shadow.",
    u: ["ဦးဘဦးက နောက်ဆုတ်ရင်း ပြောလိုက်တယ်။",
      "“မင်း…”",
      "သူ့အသံက တုန်နေတယ်။"] },

  { t: "You Have Been Here All Along", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    her: true,
    w: ["ဦးဘဦး", "နန္ဒာ"],
    g: "“မင်း ဒီရွာထဲမှာ ရှိနေသေးတာလား…” — နန္ဒာက သူ့ကို လှည့်ကြည့်လိုက်တယ်။ — “ဘဦး…”",
    p: "At chest height holding two people standing a pace apart on the floor of the lit room, both "
      + "complete in frame: U Ba Oo in the off-white taikpon on the left with his weight back and his "
      + "mouth open, Nanda in the deep teal-green blouse on the right turned towards him with her face "
      + "level. ⚠️ HER ARMS ARE DOWN AT HER SIDES AND HER SHOULDERS ARE EVEN. ⚠️ BOTH ARE WARM SKINNED "
      + "AND LIT EXACTLY THE SAME. Warm oil lamp light low between them, the room behind them black.",
    u: ["“မင်း ဒီရွာထဲမှာ ရှိနေသေးတာလား…”",
      "နန္ဒာက သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဘဦး…”"] },

  { t: "Eighteen Years, Ba Oo", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    her: true,
    w: ["နန္ဒာ"],
    g: "သူ့အပြုံး ပိုကျယ်လာတယ်။ — **“ဆယ့်ရှစ်နှစ်တောင် ကြာသွားပြီနော်…”**",
    p: "Close on Nanda at eye height, head and shoulders, turned a little towards the camera. ⚠️ HER "
      + "MOUTH IS DRAWN WIDER INTO A CLOSED SMILE THAN IT HAS BEEN YET AND IS HELD THERE. ⚠️ HER EYES ARE "
      + "OPEN AND LEVEL AND ENTIRELY UNCHANGED BY IT. ⚠️ HER FACE IS WARM, SMOOTH AND EVEN IN COLOUR. ⚠️ "
      + "HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THE ROOM IS COMPLETELY "
      + "BLACK. Warm oil lamp light low from one side, deep shadow on the other half of her face.",
    u: ["သူ့အပြုံး ပိုကျယ်လာတယ်။",
      "“ဆယ့်ရှစ်နှစ်တောင် ကြာသွားပြီနော်…”"] },

  { t: "The Puppet Stirs", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "အဲဒီအချိန် မျက်နှာကြက်ပေါ်က ရုပ်သေးက ရုတ်တရက် လှုပ်လာတယ်။ — “အဖြေမှန်ကန်ပါသည်…”",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "IT HAS SWUNG ROUND ON ITS CORDS SO THAT IT IS TURNED FURTHER TO ONE SIDE THAN IT WAS, its whole "
      + "body square in that new direction and its head level with it. ⚠️ ITS CARVED ARMS HANG STRAIGHT "
      + "DOWN AND ITS WOODEN FEET ARE CLEAR OF ANYTHING. ⚠️ THE SMOOTH BLACK FACE HAS NOT CHANGED. ⚠️ THE "
      + "FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. Warm oil lamp light low along one side of "
      + "it.",
    u: ["အဲဒီအချိန် မျက်နှာကြက်ပေါ်က ရုပ်သေးက ရုတ်တရက် လှုပ်လာတယ်။",
      "“အဖြေမှန်ကန်ပါသည်…”"] },

  { t: "Eleven Human, One of Another Kind", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး ရုပ်သေးကို လှည့်ကြည့်လိုက်ကြတယ်။ — “လူသားဆယ့်တစ်ဦး…” — “လူမဟုတ်သူ တစ်ဦး…”",
    p: "At chest height holding five people standing in a loose arc on the floor of the lit room, all "
      + "five complete and a clear space between each: Thiha in slate-grey, U Ba Oo in the off-white "
      + "taikpon, Thazin in powder-blue with her hair loose, May Zin in the white blouse and round "
      + "spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM HAS THEIR FACE RAISED AND TURNED "
      + "UP TOWARDS SOMETHING HIGH AND OUT OF FRAME. ⚠️ ALL FIVE ARE WARM SKINNED AND LIT EXACTLY THE "
      + "SAME. Warm oil lamp light coming up from below, the ceiling black.",
    u: ["ကျွန်တော်တို့အားလုံး ရုပ်သေးကို လှည့်ကြည့်လိုက်ကြတယ်။",
      "“လူသားဆယ့်တစ်ဦး…”",
      "“လူမဟုတ်သူ တစ်ဦး…”"] },

  { t: "The Lamps Begin Going Out", l: "လက်ဖက်ရည်ဆိုင်", k: "wide", tm: "onelamp",
    dim: true,
    w: [],
    g: "“လူမဟုတ်သူ၏ သရုပ်မှန်ကို ဖော်ထုတ်နိုင်ခဲ့ပါပြီ…” — ဆိုင်ထဲက မီးတွေ တစ်လုံးပြီးတစ်လုံး မှိတ်သွားတယ်။",
    p: "At chest height from one corner of the room, far enough back to hold the counter and three of "
      + "the tables. ⚠️ ONE SMALL ORANGE FLAME BURNS ON THE NEAREST TABLE AND EVERYTHING BEYOND THAT "
      + "TABLE IS FALLING AWAY INTO BLACK. ⚠️ TWO OTHER OIL LAMPS STAND ON THE FURTHER TABLES, dark, each "
      + "with a thin grey thread standing straight up above the wick. ⚠️ THE WOODEN CUP RACK AND THE "
      + "COUNTER ARE ONLY JUST LEGIBLE AT THE BACK. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["“လူမဟုတ်သူ၏ သရုပ်မှန်ကို ဖော်ထုတ်နိုင်ခဲ့ပါပြီ…”",
      "ဆိုင်ထဲက မီးတွေ တစ်လုံးပြီးတစ်လုံး မှိတ်သွားတယ်။"] },

  { t: "Are You Still Shielding Them", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာရဲ့မျက်နှာပေါ်က အပြုံး ပျောက်သွားတယ်။ — သူက ရုပ်သေးကို မော့ကြည့်ပြီး ပြောလိုက်တယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her face raised and turned up towards "
      + "something high and out of frame. ⚠️ HER MOUTH IS CLOSED AND FLAT AND NO SMILE IS ANYWHERE ON HER "
      + "FACE. ⚠️ HER EYES ARE OPEN AND LEVEL. ⚠️ HER SKIN IS WARM AND EVEN IN COLOUR AND HER BLACK HAIR "
      + "IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One small "
      + "oil lamp off to one side, a narrow warm edge down one cheek and the rest of her in deep shadow.",
    u: ["နန္ဒာရဲ့မျက်နှာပေါ်က အပြုံး ပျောက်သွားတယ်။",
      "သူက ရုပ်သေးကို မော့ကြည့်ပြီး ပြောလိုက်တယ်။",
      "“မင်းက အခုထိ သူတို့ကို ကာကွယ်ဖို့ ကြိုးစားနေတုန်းပဲလား?”"] },

  { t: "This Time It Goes My Way", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "ရုပ်သေးက ပြန်မဖြေဘူး။ — နန္ဒာက ရယ်လိုက်တယ်။ — **“ဒီတစ်ခါတော့ မင်း အနိုင်ရမှာမဟုတ်ဘူး…”**",
    p: "Close on Nanda at eye height, head and shoulders, her face still raised and her chin lifted. ⚠️ "
      + "HER MOUTH IS OPEN AND HELD OPEN AND HER EYES ARE OPEN AND LEVEL. ⚠️ THE WHOLE FACE IS HELD "
      + "PERFECTLY STILL AND IS WARM AND EVEN IN COLOUR. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW "
      + "TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One small oil lamp low off to one side, "
      + "a narrow warm edge along her jaw and the rest of her in deep shadow.",
    u: ["ရုပ်သေးက ပြန်မဖြေဘူး။",
      "နန္ဒာက ရယ်လိုက်တယ်။",
      "“ဒီတစ်ခါတော့ မင်း အနိုင်ရမှာမဟုတ်ဘူး…”"] },

  { t: "Which of Them Was the Enemy", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "onelamp",
    dim: true,
    w: ["သီဟ"],
    g: "ကျွန်တော် အဲဒီစကားကြားတော့ တုန်လှုပ်သွားတယ်။ — ဒါဆို— — ရုပ်သေးနဲ့ နန္ဒာက ရန်သူတွေလား?",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND MOVING BETWEEN TWO THINGS OUT OF FRAME AND HIS LIPS ARE PARTED. ⚠️ HIS BROW IS DRAWN "
      + "TOGETHER AND HIS FACE IS UNSETTLED. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS "
      + "SHARP. ⚠️ HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND HIM THERE IS NOTHING BUT BLACK. One small oil "
      + "lamp low off to one side, a narrow warm edge down one side of his face.",
    u: ["ကျွန်တော် အဲဒီစကားကြားတော့ တုန်လှုပ်သွားတယ်။",
      "ဒါဆို—",
      "ရုပ်သေးနဲ့ နန္ဒာက ရန်သူတွေလား?"] },

  { t: "It Kills Them and She Calls It Enemy", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "onelamp",
    puppet: true, dim: true,
    w: ["ရုပ်သေး"],
    g: "ရုပ်သေးက လူတွေကို ပွဲကစားခိုင်းပြီး သတ်နေတယ်။ — ဒါပေမယ့် နန္ဒာက ရုပ်သေးကို ရန်သူလို ပြောနေတယ်။",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "IT IS SQUARE TO THE CAMERA WITH ITS HEAD LEVEL AND ITS CARVED ARMS STRAIGHT DOWN AT ITS SIDES. "
      + "⚠️ THE SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD AND HAS NOT CHANGED. ⚠️ THE FINE DARK CORDS "
      + "RUN UP OUT OF THE TOP OF THE FRAME. ⚠️ BEHIND IT THERE IS NOTHING BUT BLACK. One small oil lamp "
      + "far below and to one side, only the lower front of the carved body catching it and the head "
      + "almost lost in black.",
    u: ["ရုပ်သေးက လူတွေကို ပွဲကစားခိုင်းပြီး သတ်နေတယ်။",
      "ဒါပေမယ့် နန္ဒာက ရုပ်သေးကို ရန်သူလို ပြောနေတယ်။",
      "ကျွန်တော် ဘာကို ယုံရမှန်း မသိတော့ဘူး။"] },

  { t: "He Came Close Again", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "onelamp",
    dim: true,
    w: ["သီဟ", "ဦးဘဦး"],
    g: "အဲဒီအချိန် ဦးဘဦးက ကျွန်တော့်နားကို ကပ်လာတယ်။ — “သီဟ…” — “ဟင် ဦးလေး?”",
    p: "At chest height holding two men very close together, both complete in frame: U Ba Oo in the "
      + "off-white taikpon on the left with HIS FACE CLOSE TO THIHA'S EAR AND HIS LIPS PARTED, Thiha in "
      + "the slate-grey shirt on the right with his head turned towards him. ⚠️ ONE OF THE OLD MAN'S "
      + "HANDS IS CLOSED ON THIHA'S FOREARM. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. One small "
      + "oil lamp low and off to one side, a narrow warm pool on both faces and black everywhere past "
      + "them.",
    u: ["အဲဒီအချိန် ဦးဘဦးက ကျွန်တော့်နားကို ကပ်လာတယ်။",
      "“သီဟ…”",
      "“ဟင် ဦးလေး?”"] },

  { t: "That Is Why the Village Emptied", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    dim: true,
    w: ["ဦးဘဦး"],
    g: "“ဒီအရာက လူမဟုတ်ဘူး…” — သူ့အသံ တုန်နေတယ်။ — “၂၀၀၈ ခုနှစ်တုန်းက ဒီရွာက လူတွေအားလုံး ပျောက်သွားရတဲ့အကြောင်းရင်းက…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, turned a little towards the camera. ⚠️ HIS "
      + "EYES ARE OPEN AND WET AND HIS MOUTH IS OPEN. ⚠️ HIS CHIN IS TREMBLING AND THE DEEP VERTICAL "
      + "LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS WHITE HAIR IS COMBED BACK AND HIS SKIN IS WARM "
      + "AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THERE IS NOTHING BUT BLACK. One small oil lamp low off to "
      + "one side, a narrow warm edge down one cheek.",
    u: ["“ဒီအရာက လူမဟုတ်ဘူး…”",
      "သူ့အသံ တုန်နေတယ်။",
      { text: "“၂၀၀၈ ခုနှစ်တုန်းက ဒီရွာက လူတွေအားလုံး ပျောက်သွားရတဲ့အကြောင်းရင်းက…”",
        say: "“နှစ်ထောင့်ရှစ် ခုနှစ်တုန်းက ဒီရွာက လူတွေအားလုံး ပျောက်သွားရတဲ့အကြောင်းရင်းက…”" }] },

  { t: "He Points Across the Room at Her", l: "လက်ဖက်ရည်ဆိုင်", k: "behind", tm: "onelamp",
    her: true, dim: true,
    w: ["ဦးဘဦး", "နန္ဒာ"],
    g: "သူက နန္ဒာကို လက်ညှိုးထိုးပြတယ်။ — **“အဲဒီအရာကြောင့်ပဲ…”**",
    p: "At standing height a little behind and to one side of U Ba Oo, his off-white shoulder and one "
      + "raised arm filling the lower left of the frame and out of focus, HIS FOREFINGER HELD OUT "
      + "STRAIGHT ACROSS THE ROOM. ⚠️ BEYOND HIM AND SHARP, A WOMAN IN A DEEP TEAL-GREEN BLOUSE STANDS "
      + "SQUARE ON THE PACKED EARTH FLOOR WITH HER ARMS DOWN AT HER SIDES AND HER FACE TOWARDS THE "
      + "CAMERA. ⚠️ THE FLOOR BETWEEN THEM IS EMPTY AND EVERYTHING ROUND HER IS BLACK. One small oil lamp "
      + "low off to one side.",
    u: ["သူက နန္ဒာကို လက်ညှိုးထိုးပြတယ်။",
      "“အဲဒီအရာကြောင့်ပဲ…”"] },

  { t: "And the Puppet", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "onelamp",
    dim: true,
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် မယုံနိုင်ဘူး။ — “ဒါဆို ရုပ်သေးကရော?” — ဦးဘဦးက ကျွန်တော့်ကို ကြည့်တယ်။",
    p: "At chest height holding two men standing close together, both complete in frame and turned to "
      + "each other: Thiha in the slate-grey shirt on the left with his mouth open and his brow drawn "
      + "together, U Ba Oo in the off-white taikpon on the right with his face level and steady on Thiha. "
      + "⚠️ THE OLD MAN'S HANDS ARE DOWN AT HIS SIDES NOW. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE "
      + "SAME. One small oil lamp low between them, a narrow warm pool on the two faces and black past "
      + "them.",
    u: ["ကျွန်တော် မယုံနိုင်ဘူး။",
      "“ဒါဆို ရုပ်သေးကရော?”",
      "ဦးဘဦးက ကျွန်တော့်ကို ကြည့်တယ်။"] },

  { t: "It Was Set There to Hold Her In", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    dim: true,
    w: ["ဦးဘဦး"],
    g: "“ရုပ်သေးက အဲဒီအရာကို ဒီရွာထဲမှာ ပိတ်ထားဖို့ သုံးခဲ့တာ…” — ကျွန်တော် အသက်ရှူမေ့သွားတယ်။ — “ဒါဆို ဒီသေမင်းပွဲတွေက…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN, "
      + "LEVEL AND ON THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ HIS FACE IS COMPLETELY STILL AND THE DEEP "
      + "VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS WHITE HAIR IS COMBED BACK AND HIS SKIN "
      + "IS WARM, SMOOTH BETWEEN THE LINES AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THERE IS NOTHING BUT "
      + "BLACK. One small oil lamp low off to one side, half his face in deep shadow.",
    u: ["“ရုပ်သေးက အဲဒီအရာကို ဒီရွာထဲမှာ ပိတ်ထားဖို့ သုံးခဲ့တာ…”",
      "ကျွန်တော် အသက်ရှူမေ့သွားတယ်။",
      "“ဒါဆို ဒီသေမင်းပွဲတွေက…”"] },

  { t: "The Games Were Also a Search", l: "လက်ဖက်ရည်ဆိုင်", k: "up", tm: "onelamp",
    puppet: true, dim: true,
    w: ["ရုပ်သေး"],
    g: "ဦးဘဦးက ခေါင်းညိတ်တယ်။ — **“ဒီအရာကို ဘယ်သူလဲဆိုတာ ဖော်ထုတ်နိုင်ဖို့လည်း ပါတယ်…”**",
    p: "Low in the room and tilted up towards the dark rafters, the black marionette hanging small and "
      + "high in the frame on its fine dark cords with the thatch and the beams black all round it. ⚠️ IT "
      + "HANGS SQUARE AND STILL WITH ITS CARVED ARMS STRAIGHT DOWN AND ITS HEAD LEVEL. ⚠️ THE EDGE OF ONE "
      + "LOW TABLE AND THE TOP OF ONE OIL LAMP SHOW AT THE BOTTOM OF THE FRAME. ⚠️ THE ROOM ROUND THE "
      + "LAMP IS A NARROW WARM POOL AND EVERYTHING ABOVE IT IS BLACK. One small oil lamp from below.",
    u: ["ဦးဘဦးက ခေါင်းညိတ်တယ်။",
      "“ဒီအရာကို ဘယ်သူလဲဆိုတာ ဖော်ထုတ်နိုင်ဖို့လည်း ပါတယ်…”",
      "ကျွန်တော် ရုပ်သေးကို ပြန်ကြည့်လိုက်တယ်။"] },

  { t: "Five Games and Six Taken", l: "လက်ဖက်ရည်ဆိုင်", k: "high", tm: "onelamp",
    count: true, dim: true,
    w: ["သီဟ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ပွဲငါးပွဲ။ — လူခြောက်ယောက် သေဆုံးခဲ့ရတယ်။ — ဒါပေမယ့် အခုမှ ကျွန်တော်တို့ နားလည်လာတာက—",
    p: "From above head height looking down across the dark room. ⚠️ FIVE PEOPLE STAND APART FROM ONE "
      + "ANOTHER ON THE PACKED EARTH FLOOR, each one complete and separate and seen from above: "
      + "slate-grey, off-white taikpon, powder-blue, white blouse, mustard-yellow. ⚠️ ONE SMALL OIL LAMP "
      + "ON ONE TABLE MAKES THE ONLY POOL OF LIGHT AND THE FLOOR BEYOND THE FIVE OF THEM IS BLACK. ⚠️ THE "
      + "EMPTY TABLES AND STOOLS ROUND THEM ARE ONLY JUST LEGIBLE.",
    u: ["ပွဲငါးပွဲ။",
      "လူခြောက်ယောက် သေဆုံးခဲ့ရတယ်။",
      "ဒါပေမယ့် အခုမှ ကျွန်တော်တို့ နားလည်လာတာက—"] },

  { t: "Their Names Stay With Me", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "onelamp",
    dim: true,
    w: ["သီဟ"],
    g: "ကျွန်တော်တို့ ရန်သူလို့ ထင်ခဲ့တဲ့ ရုပ်သေးဟာ ဒီထက်ပိုကြီးတဲ့ အန္တရာယ်တစ်ခုကို တားထားတဲ့အရာ ဖြစ်နေနိုင်တယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND HIS MOUTH IS CLOSED AND SET. ⚠️ HIS BROW IS DRAWN "
      + "TOGETHER AND HIS JAW IS TIGHT. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ "
      + "HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THERE IS NOTHING BUT BLACK. One small oil "
      + "lamp low off to one side, a narrow warm edge down one side of his face.",
    u: ["ကျွန်တော်တို့ ရန်သူလို့ ထင်ခဲ့တဲ့ ရုပ်သေးဟာ ဒီထက်ပိုကြီးတဲ့ အန္တရာယ်တစ်ခုကို တားထားတဲ့အရာ ဖြစ်နေနိုင်တယ်။",
      "ဒါပေမယ့် ရုပ်သေးရဲ့ပွဲတွေကြောင့် အသက်ဆုံးရှုံးခဲ့ရတဲ့သူတွေကိုတော့ ကျွန်တော် မေ့လို့မရဘူး။"] },

  { t: "Stay Where You Are", l: "လက်ဖက်ရည်ဆိုင်", k: "behind", tm: "onelamp",
    her: true, dim: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်ဆီ ဖြည်းဖြည်းချင်း လျှောက်လာတယ်။ — ကျွန်တော် နောက်ဆုတ်လိုက်တယ်။ — “မလာနဲ့!”",
    p: "At standing height a little way behind Thiha, the back of his head and his slate-grey shoulders "
      + "filling the lower frame and out of focus. ⚠️ BEYOND HIM AND SHARP, NANDA IN THE DEEP TEAL-GREEN "
      + "BLOUSE IS CLOSER THAN SHE WAS, standing square on the packed earth floor with her arms down at "
      + "her sides and her face towards him. ⚠️ THE FLOOR BETWEEN THEM IS BARE AND EVERYTHING ROUND HER "
      + "IS BLACK. One small oil lamp low off to one side, a narrow warm edge down one side of her.",
    u: ["နန္ဒာက ကျွန်တော့်ဆီ ဖြည်းဖြည်းချင်း လျှောက်လာတယ်။",
      "ကျွန်တော် နောက်ဆုတ်လိုက်တယ်။",
      "“မလာနဲ့!”"] },

  { t: "Are You Afraid of Me Now", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "သူ ရပ်လိုက်တယ်။ — ပြီးတော့ ကျွန်တော့်ကို ပြုံးပြတယ်။ — “သီဟ… မင်း ငါ့ကို ကြောက်နေပြီလား?”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS DRAWN "
      + "INTO A SMALL CLOSED SMILE AND HELD THERE AND HER EYES ARE OPEN, LEVEL AND UNCHANGED BY IT. ⚠️ "
      + "HER FACE IS WARM, SMOOTH AND EVEN IN COLOUR AND IS HELD PERFECTLY STILL. ⚠️ HER BLACK HAIR IS "
      + "PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One small oil "
      + "lamp low off to one side, half her face in deep shadow.",
    u: ["သူ ရပ်လိုက်တယ်။",
      "ပြီးတော့ ကျွန်တော့်ကို ပြုံးပြတယ်။",
      "“သီဟ… မင်း ငါ့ကို ကြောက်နေပြီလား?”"] },

  { t: "I Have Helped You From the First", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "onelamp",
    her: true, dim: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် ဘာမှပြန်မပြောဘူး။ — သူ ဆက်ပြောတယ်။ — “မင်းကို ငါ အစကတည်းက ကူညီခဲ့တာလေ…”",
    p: "At chest height holding two people standing a pace apart on the dark floor, both complete in "
      + "frame: Thiha in the slate-grey shirt on the left with his face level and his mouth closed, Nanda "
      + "in the deep teal-green blouse on the right turned square to him with her mouth open. ⚠️ HER ARMS "
      + "ARE DOWN AT HER SIDES AND HER SHOULDERS ARE EVEN. ⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE "
      + "SAME. One small oil lamp low between them, a narrow warm pool round the two of them and black "
      + "everywhere past it.",
    u: ["ကျွန်တော် ဘာမှပြန်မပြောဘူး။",
      "သူ ဆက်ပြောတယ်။",
      "“မင်းကို ငါ အစကတည်းက ကူညီခဲ့တာလေ…”"] },

  { t: "And You Are Standing Here Still", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "“ပထမပွဲမှာ မင်းကို သတိထားဖို့ ပြောခဲ့တယ်…” — “ဒုတိယပွဲမှာ မင်းကို ဝါးတောထဲကနေ ကယ်ခဲ့တယ်…”",
    p: "Close on Nanda at eye height, head and shoulders, turned towards the camera with her chin a "
      + "little lifted. ⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HER MOUTH IS OPEN. ⚠️ THE "
      + "WHOLE FACE IS HELD PERFECTLY STILL AND IS WARM AND EVEN IN COLOUR. ⚠️ HER BLACK HAIR IS PULLED "
      + "BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One small oil lamp "
      + "low off to one side, a narrow warm edge along her cheek and jaw.",
    u: ["“ပထမပွဲမှာ မင်းကို သတိထားဖို့ ပြောခဲ့တယ်…”",
      "“ဒုတိယပွဲမှာ မင်းကို ဝါးတောထဲကနေ ကယ်ခဲ့တယ်…”",
      "“အခုထိလည်း မင်း အသက်ရှင်နေတယ်…”"] },

  { t: "What For", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "onelamp",
    dim: true,
    w: ["သီဟ"],
    g: "ကျွန်တော် သူ့ကို စိုက်ကြည့်လိုက်တယ်။ — “ဘာလို့လဲ?” — နန္ဒာရဲ့အပြုံး တဖြည်းဖြည်း ပျောက်သွားတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND HARD AND HOLDING ON ONE THING OUT OF FRAME AND HIS MOUTH IS OPEN. ⚠️ HIS BROW IS DRAWN HARD "
      + "TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND "
      + "HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THERE IS NOTHING BUT BLACK. One small oil lamp low off to one "
      + "side, a narrow warm edge down one side of his face.",
    u: ["ကျွန်တော် သူ့ကို စိုက်ကြည့်လိုက်တယ်။",
      "“ဘာလို့လဲ?”",
      "နန္ဒာရဲ့အပြုံး တဖြည်းဖြည်း ပျောက်သွားတယ်။"] },

  { t: "She Came One Step Nearer", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "onelamp",
    her: true, dim: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ဘာလို့ဆိုတာ မင်းသိချင်လား?” — ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။ — သူက ကျွန်တော့်နားကို တစ်လှမ်းတိုးလာတယ်။",
    p: "At chest height holding two people standing barely half a pace apart on the dark floor, both "
      + "complete in frame: Nanda in the deep teal-green blouse on the left, straight-backed and square "
      + "to him and very close; Thiha in the slate-grey shirt on the right with his chin down and his "
      + "eyes up on her face. ⚠️ HER ARMS ARE DOWN AT HER SIDES AND HER SHOULDERS ARE LEVEL. ⚠️ BOTH ARE "
      + "WARM SKINNED AND LIT EXACTLY THE SAME. One small oil lamp low between them, black everywhere "
      + "past the two of them.",
    u: ["“ဘာလို့ဆိုတာ မင်းသိချင်လား?”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။",
      "သူက ကျွန်တော့်နားကို တစ်လှမ်းတိုးလာတယ်။"] },

  { t: "Because I Have Need of You", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "**“ဘာလို့လဲဆိုတော့ မင်းကို ငါ လိုအပ်လို့ပဲ…”** — ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။ — “ဘာအတွက်လဲ?”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera and very close. ⚠️ HER "
      + "EYES ARE OPEN AND LOCKED STRAIGHT INTO THE CAMERA AND HER MOUTH IS OPEN. ⚠️ THE WHOLE FACE IS "
      + "HELD PERFECTLY STILL AND IS WARM, SMOOTH AND EVEN IN COLOUR, exactly as it has been all night. "
      + "⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT "
      + "BLACK. One small oil lamp low off to one side, half her face in deep shadow.",
    u: ["“ဘာလို့လဲဆိုတော့ မင်းကို ငါ လိုအပ်လို့ပဲ…”",
      "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "“ဘာအတွက်လဲ?”"] },

  { t: "She Looked Out of the Window", l: "လက်ဖက်ရည်ဆိုင်", k: "window", tm: "onelamp",
    dim: true,
    w: [],
    g: "နန္ဒာက အပြင်ဘက်ကို လှမ်းကြည့်လိုက်တယ်။ — ဆိုင်ပြတင်းပေါက်ကနေ ရွာအဝင်တံခါးကြီးကို မြင်နေရတယ်။",
    p: "At chest height inside the dark teashop, square to the open window in the plank wall, the "
      + "opening filling the middle of the frame. ⚠️ THROUGH IT, FAR OFF DOWN THE VILLAGE ROAD, THE HUGE "
      + "OLD TIMBER GATE STANDS SHUT AND SMALL IN THE MOONLIGHT WITH ITS CARVED POSTS AND ITS SMALL "
      + "TIERED ROOF BLACK AGAINST THE SKY. ⚠️ THE ROAD BETWEEN HERE AND THERE IS EMPTY PACKED EARTH. ⚠️ "
      + "THE PLANK WALL ROUND THE OPENING IS ALMOST BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin cold "
      + "moonlight outside, one small lamp inside.",
    u: ["နန္ဒာက အပြင်ဘက်ကို လှမ်းကြည့်လိုက်တယ်။",
      "ဆိုင်ပြတင်းပေါက်ကနေ ရွာအဝင်တံခါးကြီးကို မြင်နေရတယ်။",
      "သူက အဲဒီတံခါးကို လက်ညှိုးထိုးပြတယ်။"] },

  { t: "For That Gate", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "**“အဲဒီတံခါးအတွက်…”** — ကျွန်တော် သူ့ကို ကြည့်နေမိတယ်။ — နန္ဒာက ဆက်ပြောတယ်။",
    p: "Close on Nanda at eye height, head and shoulders, her face turned away from the camera towards "
      + "the window and ONE ARM RAISED WITH HER FOREFINGER HELD OUT STRAIGHT PAST THE EDGE OF THE FRAME. "
      + "⚠️ HER EYES ARE OPEN AND LEVEL ALONG HER OWN ARM AND HER MOUTH IS OPEN. ⚠️ THE WHOLE FACE IS "
      + "HELD PERFECTLY STILL AND IS WARM AND EVEN IN COLOUR. ⚠️ BEHIND HER THERE IS BLACK WITH ONE PALE "
      + "RECTANGLE OF MOONLIT WALL IN IT. One small oil lamp low off to one side.",
    u: ["“အဲဒီတံခါးအတွက်…”",
      "ကျွန်တော် သူ့ကို ကြည့်နေမိတယ်။",
      "နန္ဒာက ဆက်ပြောတယ်။"] },

  { t: "You Walked Out and I Stayed", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "“၂၀၀၈ ခုနှစ်တုန်းက မင်း ဒီရွာကနေ ထွက်သွားနိုင်ခဲ့တယ်…” — “ဒါပေမယ့် ငါက ဒီမှာ ကျန်ခဲ့ရတယ်…”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera with her arm down again. "
      + "⚠️ HER EYES ARE OPEN AND LEVEL AND ON THE CAMERA AND HER MOUTH IS OPEN. ⚠️ HER FACE IS HELD "
      + "PERFECTLY STILL AND IS WARM AND EVEN IN COLOUR. ⚠️ HER BLACK HAIR IS PULLED BACK INTO THE LOW "
      + "TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One "
      + "small oil lamp low off to one side, the other half of her face lost in shadow.",
    u: [{ text: "“၂၀၀၈ ခုနှစ်တုန်းက မင်း ဒီရွာကနေ ထွက်သွားနိုင်ခဲ့တယ်…”",
        say: "“နှစ်ထောင့်ရှစ် ခုနှစ်တုန်းက မင်း ဒီရွာကနေ ထွက်သွားနိုင်ခဲ့တယ်…”" },
      "“ဒါပေမယ့် ငါက ဒီမှာ ကျန်ခဲ့ရတယ်…”",
      "သူ့အသံက တဖြည်းဖြည်း အေးစက်လာတယ်။"] },

  { t: "Eighteen Years Inside This Village", l: "လက်ဖက်ရည်ဆိုင်", k: "window", tm: "onelamp",
    dim: true,
    w: [],
    g: "“ဆယ့်ရှစ်နှစ်လုံး…” — “ဒီရွာထဲမှာပဲ…” — “မင်းတို့ လူတွေ အပြင်မှာ အသက်ရှင်နေကြတဲ့အချိန် ငါက ဒီမှာ ပိတ်မိနေခဲ့တာ…”",
    p: "At chest height inside the dark teashop, square to the open window and closer to it, the opening "
      + "filling most of the frame. ⚠️ THROUGH IT THE VILLAGE ROAD RUNS AWAY UNDER STRINGS OF LIT "
      + "COLOURED PAPER LANTERNS towards the shut timber gate at the far end of it. ⚠️ TIMBER AND BAMBOO "
      + "HOUSES STAND CLOSE ALONG BOTH SIDES WITH THEIR FRONT DOORS OPEN AND THEIR YARDS EMPTY. ⚠️ THE "
      + "ROAD ITSELF IS SWEPT, BARE AND EMPTY. ⚠️ THERE IS NOBODY IN THE PICTURE. Lantern colour outside, "
      + "one small lamp inside the dark room.",
    u: ["“ဆယ့်ရှစ်နှစ်လုံး…”",
      "“ဒီရွာထဲမှာပဲ…”",
      "“မင်းတို့ လူတွေ အပြင်မှာ အသက်ရှင်နေကြတဲ့အချိန် ငါက ဒီမှာ ပိတ်မိနေခဲ့တာ…”"] },

  { t: "What Is It You Want", l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "onelamp",
    her: true, dim: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "ကျွန်တော် တိုးတိုးမေးလိုက်တယ်။ — “ဒါဆို အခု မင်းဘာလုပ်ချင်တာလဲ?” — နန္ဒာက ကျွန်တော့်ကို တည့်တည့်ကြည့်တယ်။",
    p: "At chest height holding two people standing close together on the dark floor, both complete in "
      + "frame and square to each other: Thiha in the slate-grey shirt on the left with his mouth open "
      + "and his face level, Nanda in the deep teal-green blouse on the right with her eyes straight on "
      + "his. ⚠️ HER ARMS ARE DOWN AT HER SIDES AND SHE HAS NOT MOVED. ⚠️ BOTH ARE WARM SKINNED AND LIT "
      + "EXACTLY THE SAME. One small oil lamp low between them, black everywhere past the two of them.",
    u: ["ကျွန်တော် တိုးတိုးမေးလိုက်တယ်။",
      "“ဒါဆို အခု မင်းဘာလုပ်ချင်တာလဲ?”",
      "နန္ဒာက ကျွန်တော့်ကို တည့်တည့်ကြည့်တယ်။"] },

  { t: "You Are the One Who Can Take Me Out", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "**“ငါလည်း အပြင်ထွက်ချင်တယ် သီဟ…”** — ပြီးတော့— — **“မင်းက ငါ့ကို အပြင်ခေါ်ထုတ်ပေးနိုင်တဲ့သူပဲ…”**",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera and closer than any shot "
      + "of her yet, her face filling most of the frame. ⚠️ HER EYES ARE OPEN AND LOCKED STRAIGHT INTO "
      + "THE CAMERA AND HER MOUTH IS OPEN. ⚠️ EVERY PART OF THE FACE IS WARM, SMOOTH AND EVEN IN COLOUR "
      + "AND IS HELD PERFECTLY STILL. ⚠️ A FEW FINE HAIRS LIE ALONG HER TEMPLE AND THE REST IS PULLED "
      + "BACK INTO THE LOW TIDY PONYTAIL. ⚠️ BEHIND HER THERE IS NOTHING BUT BLACK. One small oil lamp "
      + "low off to one side.",
    u: ["“ငါလည်း အပြင်ထွက်ချင်တယ် သီဟ…”",
      "ပြီးတော့—",
      "“မင်းက ငါ့ကို အပြင်ခေါ်ထုတ်ပေးနိုင်တဲ့သူပဲ…”"] },

  { t: "The Fifth Game Is Finished", l: "လက်ဖက်ရည်ဆိုင်", k: "puppet", tm: "onelamp",
    puppet: true, dim: true,
    w: ["ရုပ်သေး"],
    g: "အဲဒီအချိန်မှာပဲ ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။ — “ပဉ္စမပွဲ ပြီးဆုံးပါပြီ…” — “နောက်ဆုံးပွဲအတွက် ပြင်ဆင်ကြပါ…”",
    p: "Level with the puppet and close enough that it fills most of the frame, hanging in black air. ⚠️ "
      + "IT IS SQUARE TO THE CAMERA WITH ITS HEAD LEVEL AND ITS CARVED ARMS STRAIGHT DOWN AT ITS SIDES, "
      + "exactly as it hung at the start. ⚠️ THE SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD AND HAS NOT "
      + "CHANGED. ⚠️ THE FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. ⚠️ BEHIND IT THERE IS "
      + "NOTHING BUT BLACK. One small oil lamp far below and to one side, only the lower front of the "
      + "carved body catching it.",
    u: ["အဲဒီအချိန်မှာပဲ ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။",
      "“ပဉ္စမပွဲ ပြီးဆုံးပါပြီ…”",
      "“နောက်ဆုံးပွဲအတွက် ပြင်ဆင်ကြပါ…”"] },

  { t: "The Door Swings Open by Itself", l: "လက်ဖက်ရည်ဆိုင်", k: "door", tm: "onelamp",
    dim: true,
    w: [],
    g: "“မိုးလင်းရန် အချိန် နီးကပ်လာပါပြီ…” — လက်ဖက်ရည်ဆိုင်တံခါးကြီး အလိုလို ပွင့်သွားတယ်။",
    p: "At chest height inside the dark teashop, square to the wide timber doorway. ⚠️ BOTH LEAVES OF "
      + "THE DOOR NOW STAND WIDE OPEN AND THE HEAVY TIMBER BAR LIES ON THE PACKED EARTH BESIDE THE "
      + "THRESHOLD. ⚠️ THROUGH THE OPENING THE VILLAGE ROAD RUNS AWAY INTO THIN GREY AIR. ⚠️ THE STEP AND "
      + "THE EARTH IN FRONT OF THE DOORWAY ARE BARE AND NOBODY IS STANDING AT IT. ⚠️ THERE IS NOBODY IN "
      + "THE PICTURE. One small oil lamp low behind the camera, cold grey light coming in through the "
      + "opening.",
    u: ["“မိုးလင်းရန် အချိန် နီးကပ်လာပါပြီ…”",
      "လက်ဖက်ရည်ဆိုင်တံခါးကြီး အလိုလို ပွင့်သွားတယ်။"] },

  { t: "The Lanterns Going Out Down the Road", l: "ရွာလယ်လမ်းမ", k: "road", tm: "going",
    w: [],
    g: "အပြင်ဘက်မှာတော့ ရွာလမ်းမကြီးတစ်လျှောက် မီးပုံးတွေ တစ်လုံးပြီးတစ်လုံး မှိတ်သွားနေတယ်။",
    p: "At chest height in the middle of the earth road looking down its whole length away from the "
      + "camera. ⚠️ TIMBER AND BAMBOO HOUSES STAND CLOSE ALONG BOTH SIDES AND STRINGS OF COLOURED PAPER "
      + "LANTERNS RUN OVERHEAD ALL THE WAY DOWN — MOST OF THEM ARE DARK AND TWO OR THREE ARE STILL LIT "
      + "FAR OFF. ⚠️ AT THE VERY END OF THE ROAD THE SKY ABOVE THE ROOFLINE HAS GONE A THIN PALE GREY. ⚠️ "
      + "THE ROAD BETWEEN HERE AND THERE IS EMPTY PACKED EARTH. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["အပြင်ဘက်မှာတော့ ရွာလမ်းမကြီးတစ်လျှောက် မီးပုံးတွေ တစ်လုံးပြီးတစ်လုံး မှိတ်သွားနေတယ်။",
      "အရှေ့ဘက်က ကောင်းကင်မှာ အလင်းရောင်ဖျော့ဖျော့ စပေါ်လာပြီ။",
      "မနက်မိုးလင်းတော့မယ်။"] },

  { t: "One Last Smile", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, dim: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်ကို နောက်ဆုံးတစ်ခါ ပြုံးပြလိုက်တယ်။",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER MOUTH IS DRAWN "
      + "INTO A SMALL CLOSED SMILE AND HELD THERE AND HER EYES ARE OPEN, LEVEL AND UNCHANGED BY IT. ⚠️ "
      + "HER FACE IS WARM, SMOOTH AND EVEN IN COLOUR AND IS HELD PERFECTLY STILL. ⚠️ HER BLACK HAIR IS "
      + "PULLED BACK INTO THE LOW TIDY PONYTAIL AND NOTHING IS LOOSE AT THE FRONT. ⚠️ BEHIND HER THERE IS "
      + "NOTHING BUT BLACK. One small oil lamp low off to one side, half her face in deep shadow.",
    u: ["နန္ဒာက ကျွန်တော့်ကို နောက်ဆုံးတစ်ခါ ပြုံးပြလိုက်တယ်။"] },

  { t: "Black Smoke Off Her Shoulders", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "onelamp",
    her: true, smoke: true, dim: true,
    w: ["နန္ဒာ"],
    g: "ပြီးတော့ သူ့ခန္ဓာကိုယ်ကနေ အနက်ရောင်မီးခိုးတွေ ထွက်လာတယ်။",
    p: "At chest height a few paces back, holding Nanda complete and alone on the packed earth floor of "
      + "the dark room, standing square to the camera with her arms down at her sides. ⚠️ HER FACE AND "
      + "THE FRONT OF HER BODY ARE CLEAR AND SHARP AND HER DEEP TEAL-GREEN BLOUSE AND BLACK HTAMEIN ARE "
      + "EXACTLY AS THEY HAVE BEEN ALL NIGHT. ⚠️ THE FLOOR ROUND HER IS BARE AND THE ROOM BEHIND HER IS "
      + "BLACK. One small oil lamp low off to one side.",
    u: ["ပြီးတော့ သူ့ခန္ဓာကိုယ်ကနေ အနက်ရောင်မီးခိုးတွေ ထွက်လာတယ်။"] },

  { t: "Her Outline Comes Apart", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "onelamp",
    her: true, smoke: true, dim: true,
    w: ["နန္ဒာ"],
    g: "သူ့ပုံရိပ်ဟာ တဖြည်းဖြည်း မှုန်ဝါးသွားတယ်။",
    p: "At chest height a few paces back, holding Nanda complete and alone on the packed earth floor of "
      + "the dark room, standing square to the camera. ⚠️ THE EDGES OF HER ARMS, HER SHOULDERS AND THE "
      + "HEM OF HER BLACK HTAMEIN HAVE GONE SOFT AND INDEFINITE AND THE DARK ROOM BEHIND HER SHOWS "
      + "FAINTLY THROUGH THEM, while her face and the centre of her chest are still completely clear. ⚠️ "
      + "THE FLOOR UNDER HER IS BARE PACKED EARTH. One small oil lamp low off to one side, the rest of "
      + "the room black.",
    u: ["သူ့ပုံရိပ်ဟာ တဖြည်းဖြည်း မှုန်ဝါးသွားတယ်။"] },

  { t: "At the Very Last", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "onelamp",
    her: true, smoke: true, dim: true,
    w: ["နန္ဒာ"],
    g: "နောက်ဆုံးမှာတော့—",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ HER FACE IS STILL "
      + "CLEAR, WARM AND EVEN IN COLOUR AND HER EYES ARE OPEN AND LEVEL ON THE CAMERA, BUT HER HAIR, HER "
      + "SHOULDERS AND THE WHOLE EDGE OF HER HEAD HAVE GONE SOFT AND ARE BREAKING UP INTO THE DARK. ⚠️ "
      + "THE BLACK BEHIND HER AND THE BLACK COMING OFF HER ARE THE SAME BLACK. One small oil lamp low off "
      + "to one side, a narrow warm edge still on one cheek.",
    u: ["နောက်ဆုံးမှာတော့—"] },

  { t: "Bare Earth Where She Stood", l: "လက်ဖက်ရည်ဆိုင်", k: "floor", tm: "onelamp",
    dim: true,
    w: [],
    g: "နန္ဒာ ပျောက်ကွယ်သွားတယ်။ — ကျွန်တော်တို့ ငါးယောက်ပဲ ဆိုင်ထဲမှာ ကျန်ခဲ့တယ်။",
    p: "A hand's width above the packed earth floor of the teashop, holding the ground where somebody "
      + "was standing. ⚠️ THE EARTH IS SWEPT, DRY, FLAT AND COMPLETELY BARE, with the ordinary small "
      + "ridges and scuffs of a floor people have walked on all night. ⚠️ THE AIR ABOVE IT IS PLAIN EMPTY "
      + "AIR THAT RESOLVES INTO NOTHING AT ALL. ⚠️ THE LEGS OF A LOW TABLE AND ONE SHORT PLASTIC STOOL "
      + "STAND SOFT AND OUT OF FOCUS BEYOND. ⚠️ THERE IS NOBODY IN THE PICTURE. One small oil lamp from "
      + "off to one side, the floor past it black.",
    u: ["နန္ဒာ ပျောက်ကွယ်သွားတယ်။",
      "ကျွန်တော်တို့ ငါးယောက်ပဲ ဆိုင်ထဲမှာ ကျန်ခဲ့တယ်။"] },

  { t: "Five of Us Were Left", l: "လက်ဖက်ရည်ဆိုင်", k: "group", tm: "onelamp",
    count: true, dim: true,
    w: ["သီဟ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ဦးဘဦး။ — သဇင်။ — မေဇင်။ — ဒေါ်ခင်မာ။ — ပြီးတော့ ကျွန်တော်။",
    p: "At chest height holding five people standing in a row on the dark floor of the room, all five "
      + "complete and a clear space between each: Thiha in slate-grey, U Ba Oo in the off-white taikpon, "
      + "Thazin in powder-blue with her hair loose, May Zin in the white blouse and round spectacles, Daw "
      + "Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM IS FACING THE CAMERA AND EVERY FACE IS STILL. ⚠️ "
      + "ALL FIVE ARE WARM SKINNED AND LIT EXACTLY THE SAME. One small oil lamp low to one side, a narrow "
      + "warm pool holding all five and black everywhere past them.",
    u: ["ဦးဘဦး။",
      "သဇင်။",
      "မေဇင်။",
      "ဒေါ်ခင်မာ။",
      "ပြီးတော့ ကျွန်တော်။"] },

  { t: "We Stood in the Doorway", l: "ရွာလယ်လမ်းမ", k: "group", tm: "dawn",
    count: true,
    w: ["သီဟ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး တံခါးရှေ့မှာ ရပ်နေကြတယ်။ — ခဏကြာတော့ ဦးဘဦးက ပြောတယ်။ — “သီဟ… အခု မင်းသိပြီ…”",
    p: "At chest height from out in the road, holding five people standing together on the earth just "
      + "outside a wide open timber doorway, all five complete and a clear space between each: Thiha in "
      + "slate-grey, U Ba Oo in the off-white taikpon, Thazin in powder-blue with her hair loose, May Zin "
      + "in the white blouse and round spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM IS "
      + "TURNED THE SAME WAY, LOOKING OFF DOWN THE ROAD PAST THE CAMERA. ⚠️ THE OPEN DOORWAY BEHIND THEM "
      + "IS BLACK. Thin colourless grey first light, flat and cold.",
    u: ["ကျွန်တော်တို့အားလုံး တံခါးရှေ့မှာ ရပ်နေကြတယ်။",
      "ခဏကြာတော့ ဦးဘဦးက ပြောတယ်။",
      "“သီဟ… အခု မင်းသိပြီ…”"] },

  { t: "Now You Know Why", l: "ရွာလယ်လမ်းမ", k: "two", tm: "dawn",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။ — “ဘာကိုလဲ ဦးလေး?”",
    p: "At chest height holding two men standing in the middle of the earth road facing each other in "
      + "profile, a pace apart and both complete in frame: Thiha in the slate-grey shirt on the left with "
      + "his head turned to the old man, U Ba Oo in the off-white taikpon on the right with his mouth "
      + "open. ⚠️ THE ROAD BEHIND THEM RUNS AWAY BETWEEN DARK HOUSES UNDER UNLIT PAPER LANTERNS. ⚠️ BOTH "
      + "ARE WARM SKINNED AND LIT EXACTLY THE SAME. Thin colourless grey first light, flat and cold, no "
      + "warmth anywhere in it.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဘာကိုလဲ ဦးလေး?”",
      "“ဘာလို့ ရုပ်သေးက မင်းတို့ကို ဒီပွဲတွေ ကစားခိုင်းနေတာလဲဆိုတာ…”"] },

  { t: "What Does the Last Game Ask", l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "dawn",
    w: ["သီဟ"],
    g: "ကျွန်တော် ခဏတိတ်သွားတယ်။ — “ဒါဆို နောက်ဆုံးပွဲမှာ ဘာလုပ်ရမှာလဲ?”",
    p: "Close on Thiha at his eye height, head and shoulders, turned a little towards the camera. ⚠️ HIS "
      + "EYES ARE OPEN AND LEVEL AND HIS MOUTH IS OPEN. ⚠️ HIS FACE IS DRAWN AND TIRED AND THERE ARE "
      + "SHADOWS UNDER HIS EYES. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROAD AND THE DARK HOUSES ARE SOFT AND OUT "
      + "OF FOCUS. Thin colourless grey first light, flat and even on his face.",
    u: ["ကျွန်တော် ခဏတိတ်သွားတယ်။",
      "“ဒါဆို နောက်ဆုံးပွဲမှာ ဘာလုပ်ရမှာလဲ?”"] },

  { t: "Open It, or Keep It Shut", l: "ရွာလယ်လမ်းမ", k: "face", tm: "dawn",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက ရွာတံခါးကြီးကို လှမ်းကြည့်တယ်။ — သူ့မျက်နှာမှာ ကြောက်ရွံ့မှုတွေ ပြည့်နေတယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, his face turned away from the camera and off "
      + "down the road. ⚠️ HIS EYES ARE OPEN AND WIDE AND FIXED ON SOMETHING FAR OFF AND HIS MOUTH IS "
      + "OPEN. ⚠️ HIS WHITE HAIR IS COMBED BACK AND THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE SHARP IN "
      + "THE FLAT LIGHT. ⚠️ HIS SKIN IS WARM AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE ROAD IS SOFT AND "
      + "OUT OF FOCUS. Thin colourless grey first light, flat and cold on the whole face.",
    u: ["ဦးဘဦးက ရွာတံခါးကြီးကို လှမ်းကြည့်တယ်။",
      "သူ့မျက်နှာမှာ ကြောက်ရွံ့မှုတွေ ပြည့်နေတယ်။",
      "“တံခါးကို ဖွင့်မလား… ပိတ်ထားမလား…”"] },

  { t: "What Are You Telling Me", l: "ရွာလယ်လမ်းမ", k: "two", tm: "dawn",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။ — “ဘာကို ဆိုလိုတာလဲ?” — ဦးဘဦးက ကျွန်တော့်ကို ပြန်ကြည့်တယ်။",
    p: "At chest height holding two men facing each other in profile in the middle of the earth road, a "
      + "pace apart and both complete in frame: U Ba Oo in the off-white taikpon on the left with his "
      + "face coming back round towards Thiha, Thiha in the slate-grey shirt on the right with his brow "
      + "drawn hard together. ⚠️ THE ROAD BEHIND THEM RUNS AWAY BETWEEN THE DARK HOUSES. ⚠️ BOTH ARE WARM "
      + "SKINNED AND LIT EXACTLY THE SAME. Thin colourless grey first light, flat and cold, hard edges "
      + "and no warmth anywhere.",
    u: ["ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။",
      "“ဘာကို ဆိုလိုတာလဲ?”",
      "ဦးဘဦးက ကျွန်တော့်ကို ပြန်ကြည့်တယ်။"] },

  { t: "Hold It Inside These Walls", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "**“ဒီရွာထဲမှာ ပိတ်မိနေတဲ့အရာကို အပြင်မထွက်နိုင်အောင် တားမလား…”** — “ဒါမှမဟုတ်…” — သူ ခဏရပ်လိုက်တယ်။",
    p: "At chest height square to the huge old timber gate from well back inside the village, the two "
      + "massive teak leaves filling most of the frame and shut fast with the heavy timber bar across "
      + "them in its iron brackets. ⚠️ THE WOOD IS GREY, SPLIT AND VERY OLD AND THE IRON STRAPS AND STUDS "
      + "ARE ORANGE WITH RUST. ⚠️ THE CARVED POSTS AND THE SMALL TIERED ROOF ABOVE IT ARE SHARP AGAINST A "
      + "PALE EMPTY SKY. ⚠️ THE GROUND IN FRONT OF IT IS BARE PACKED EARTH. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE. Thin colourless grey first light, flat and cold.",
    u: ["“ဒီရွာထဲမှာ ပိတ်မိနေတဲ့အရာကို အပြင်မထွက်နိုင်အောင် တားမလား…”",
      "“ဒါမှမဟုတ်…”",
      "သူ ခဏရပ်လိုက်တယ်။"] },

  { t: "Or Carry It Out With You", l: "ရွာလယ်လမ်းမ", k: "face", tm: "dawn",
    w: ["ဦးဘဦး"],
    g: "**“မင်းတို့ အိမ်ပြန်ဖို့အတွက် သူ့ကိုပါ အပြင်ခေါ်သွားမလား…”** — ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN, "
      + "LEVEL AND ON THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ HIS FACE IS COMPLETELY STILL AND VERY TIRED "
      + "AND THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF FLAT GREY SHADOW. ⚠️ HIS WHITE HAIR IS "
      + "COMBED BACK AND HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND HIM THE ROAD IS SOFT AND OUT OF FOCUS. "
      + "Thin colourless grey first light, even across the whole face.",
    u: ["“မင်းတို့ အိမ်ပြန်ဖို့အတွက် သူ့ကိုပါ အပြင်ခေါ်သွားမလား…”",
      "ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။"] },

  { t: "Our Own Lives, or Everybody Else's", l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "dawn",
    w: ["သီဟ"],
    g: "ဒါဆို နောက်ဆုံးပွဲမှာ ကျွန်တော်တို့ ရွေးချယ်ရမယ့်အရာက— — ကိုယ့်အသက်ကို ကယ်မလား။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera with his head level. "
      + "⚠️ HIS EYES ARE OPEN AND FIXED ON SOMETHING FAR PAST THE CAMERA AND HIS MOUTH IS CLOSED. ⚠️ HIS "
      + "FACE IS COMPLETELY STILL. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS "
      + "SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROAD RUNS AWAY SOFT AND OUT OF FOCUS "
      + "TOWARDS A PALE SKY. Thin colourless grey first light, flat and cold.",
    u: ["ဒါဆို နောက်ဆုံးပွဲမှာ ကျွန်တော်တို့ ရွေးချယ်ရမယ့်အရာက—",
      "ကိုယ့်အသက်ကို ကယ်မလား။",
      "ဒါမှမဟုတ် အပြင်က လူတွေကို ကာကွယ်မလား။"] },

  { t: "A Voice From the Far Side", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "ကျွန်တော် အဲဒီအတွေးနဲ့ ရွာတံခါးကြီးကို စိုက်ကြည့်နေမိတယ်။ — အဲဒီအချိန်မှာပဲ—",
    p: "At chest height square to the huge old timber gate and closer to it, the shut teak leaves and "
      + "the heavy bar across them filling the whole frame. ⚠️ THE GRAIN OF THE OLD GREY WOOD, THE SPLITS "
      + "IN IT AND THE RUST RUNNING DOWN FROM EACH IRON STUD ARE ALL SHARP. ⚠️ A NARROW BLACK GAP RUNS "
      + "DOWN BETWEEN THE TWO LEAVES FROM TOP TO BOTTOM. ⚠️ THE BARE PACKED EARTH AT THE FOOT OF IT IS "
      + "EMPTY. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin colourless grey first light, flat and cold on the "
      + "timber.",
    u: ["ကျွန်တော် အဲဒီအတွေးနဲ့ ရွာတံခါးကြီးကို စိုက်ကြည့်နေမိတယ်။",
      "အဲဒီအချိန်မှာပဲ—",
      "တံခါးကြီးရဲ့ အပြင်ဘက်ကနေ အသံတစ်သံ ထွက်လာတယ်။"] },

  { t: "Brother Thiha", l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "dawn",
    w: ["သီဟ"],
    g: "**“အစ်ကိုသီဟ…”** — ကျွန်တော့်နှလုံးခုန်သံ မြန်လာတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, his head turning sharply towards something "
      + "off to one side. ⚠️ HIS EYES ARE WIDE OPEN AND HAVE GONE AHEAD OF HIS HEAD AND HIS LIPS ARE "
      + "PARTED. ⚠️ EVERY LINE IN HIS FACE IS SET. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW "
      + "IS SHARP. ⚠️ HIS SKIN IS WARM AND HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE ROAD AND THE DARK HOUSES "
      + "ARE SOFT AND OUT OF FOCUS. Thin colourless grey first light, flat and cold.",
    u: ["“အစ်ကိုသီဟ…”",
      "ကျွန်တော့်နှလုံးခုန်သံ မြန်လာတယ်။"] },

  { t: "My Sister, and From Outside", l: "ရွာလယ်လမ်းမ", k: "road", tm: "dawn",
    w: [],
    g: "မေခ။ — ကျွန်တော့်ညီမလေးရဲ့အသံ။ — ဒါပေမယ့် ဒီတစ်ခါ အသံက ရွာထဲက မဟုတ်ဘူး။",
    p: "At chest height in the middle of the earth road looking down its whole length towards the far "
      + "end. ⚠️ THE HUGE OLD TIMBER GATE STANDS SHUT ACROSS THE END OF THE ROAD, small in the distance "
      + "under its carved posts and its small tiered roof. ⚠️ TIMBER AND BAMBOO HOUSES STAND CLOSE ALONG "
      + "BOTH SIDES WITH UNLIT PAPER LANTERNS HANGING DARK OVERHEAD. ⚠️ THE ROAD BETWEEN HERE AND THE "
      + "GATE IS EMPTY PACKED EARTH. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin colourless grey first light, "
      + "flat and cold, nothing warm anywhere in it.",
    u: ["မေခ။",
      "ကျွန်တော့်ညီမလေးရဲ့အသံ။",
      "ဒါပေမယ့် ဒီတစ်ခါ အသံက ရွာထဲက မဟုတ်ဘူး။"] },

  { t: "From the Far Side of the Gate", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "**ရွာတံခါးရဲ့ အပြင်ဘက်က လာနေတာ။** — “အစ်ကို…” — အသံက ထပ်ခေါ်တယ်။",
    p: "Low and very close on the foot of the shut timber gate, the bottom edge of the two teak leaves "
      + "and the bare packed earth under them filling the frame. ⚠️ A NARROW LINE OF PALE GREY DAYLIGHT "
      + "SHOWS ALONG THE GROUND UNDER THE GATE where the old timber has worn away from the earth. ⚠️ THE "
      + "WOOD ABOVE IT IS GREY, SPLIT AND VERY OLD AND THE IRON AT ITS FOOT IS ORANGE WITH RUST. ⚠️ THE "
      + "EARTH ON THIS SIDE IS BARE, DRY AND UNMARKED. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin colourless "
      + "grey first light.",
    u: ["ရွာတံခါးရဲ့ အပြင်ဘက်က လာနေတာ။",
      "“အစ်ကို…”",
      "အသံက ထပ်ခေါ်တယ်။"] },

  { t: "I Am Waiting on This Side", l: "ရွာလယ်လမ်းမ", k: "feet", tm: "dawn",
    w: [],
    g: "**“သမီး ဒီဘက်မှာ စောင့်နေတယ်…”** — ကျွန်တော် တံခါးဘက်ကို တစ်လှမ်းတိုးလိုက်တယ်။",
    p: "A few inches above the ground in the middle of the earth road, holding one pair of feet and the "
      + "hem of black trousers above them. ⚠️ THE DARK TRAINERS ARE SQUARE ON THE PACKED EARTH AND ONE OF "
      + "THEM HAS COME FORWARD HALF A PACE AHEAD OF THE OTHER, the weight carried onto it. ⚠️ THE EARTH "
      + "ROUND THEM IS SWEPT, DRY AND BARE WITH TWO WORN CART RUTS RUNNING AWAY INTO THE DISTANCE. ⚠️ THE "
      + "ROAD AHEAD OF THE FEET IS EMPTY. Thin colourless grey first light, flat and cold, the shadows "
      + "weak and short.",
    u: ["“သမီး ဒီဘက်မှာ စောင့်နေတယ်…”",
      "ကျွန်တော် တံခါးဘက်ကို တစ်လှမ်းတိုးလိုက်တယ်။"] },

  { t: "He Caught Hold of My Arm", l: "ရွာလယ်လမ်းမ", k: "hands", tm: "dawn",
    w: [],
    g: "ဦးဘဦးက ကျွန်တော့်လက်ကို လှမ်းဆွဲလိုက်တယ်။ — “သီဟ! မသွားနဲ့!”",
    p: "Close in on two hands at waist height in the open air, the rest of both bodies out of frame. ⚠️ "
      + "AN OLD MAN'S THIN VEINED HAND IS CLOSED HARD ROUND A YOUNGER MAN'S FOREARM, the knuckles "
      + "standing out and the fingers pressed into the skin. ⚠️ THE CUFF OF AN OFF-WHITE COLLARLESS "
      + "JACKET SHOWS AT ONE EDGE OF THE FRAME AND A SLATE-GREY SHORT SLEEVE AT THE OTHER. ⚠️ BOTH HANDS "
      + "ARE WARM SKINNED AND ORDINARY. ⚠️ THE EARTH ROAD BEHIND THEM IS SOFT AND OUT OF FOCUS. Thin "
      + "colourless grey first light.",
    u: ["ဦးဘဦးက ကျွန်တော့်လက်ကို လှမ်းဆွဲလိုက်တယ်။",
      "“သီဟ! မသွားနဲ့!”"] },

  { t: "But She Is Out There", l: "ရွာလယ်လမ်းမ", k: "two", tm: "dawn",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။ — “ဒါပေမယ့်… မေခက အပြင်မှာ…” — ဦးဘဦးက ခေါင်းခါတယ်။",
    p: "At chest height holding two men standing close together in the middle of the earth road, both "
      + "complete in frame: Thiha in the slate-grey shirt on the left, half turned away towards the far "
      + "end of the road with his face coming back round; U Ba Oo in the off-white taikpon on the right "
      + "with one hand still on Thiha's arm and his head going from side to side. ⚠️ BOTH ARE WARM "
      + "SKINNED AND LIT EXACTLY THE SAME. Thin colourless grey first light, flat and cold, the road "
      + "behind them empty.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဒါပေမယ့်… မေခက အပြင်မှာ…”",
      "ဦးဘဦးက ခေါင်းခါတယ်။"] },

  { t: "Remember the Year She Died", l: "ရွာလယ်လမ်းမ", k: "face", tm: "dawn",
    w: ["ဦးဘဦး"],
    g: "သူ့မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။ — **“သီဟ… မင်းညီမက ၂၀၁၈ ခုနှစ်မှာ သေသွားပြီဆိုတာ မမေ့နဲ့…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND WIDE AND LOCKED ON SOMETHING JUST PAST THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ HIS FACE HAS "
      + "GONE COMPLETELY STILL AND ALL THE EXPRESSION HAS LEFT IT. ⚠️ HIS WHITE HAIR IS COMBED BACK AND "
      + "THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE SHARP. ⚠️ HIS SKIN IS WARM AND ORDINARY. Thin "
      + "colourless grey first light, flat and even across the whole face.",
    u: ["သူ့မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။",
      { text: "“သီဟ… မင်းညီမက ၂၀၁၈ ခုနှစ်မှာ သေသွားပြီဆိုတာ မမေ့နဲ့…”",
        say: "“သီဟ… မင်းညီမက နှစ်ထောင့်တစ်ဆယ့်ရှစ် ခုနှစ်မှာ သေသွားပြီဆိုတာ မမေ့နဲ့…”" }] },

  { t: "I Stopped Where I Was", l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "dawn",
    w: ["သီဟ"],
    g: "ကျွန်တော် ရပ်သွားတယ်။ — ဟုတ်တယ်။ — မေခ သေပြီးပြီ။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE OPEN "
      + "AND FIXED AND HIS MOUTH IS CLOSED. ⚠️ HIS WHOLE FACE IS COMPLETELY STILL AND HIS SHOULDERS HAVE "
      + "DROPPED. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN IS WARM AND "
      + "HIS COLOUR IS GOOD. ⚠️ BEHIND HIM THE EARTH ROAD RUNS AWAY SOFT AND OUT OF FOCUS. Thin "
      + "colourless grey first light, flat and cold, nothing warm anywhere in it.",
    u: ["ကျွန်တော် ရပ်သွားတယ်။",
      "ဟုတ်တယ်။",
      "မေခ သေပြီးပြီ။"] },

  { t: "The Voice Went On Calling", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "ဒါပေမယ့်— — တံခါးအပြင်ဘက်က အသံက ဆက်ခေါ်နေတယ်။ — “အစ်ကို…”",
    p: "At chest height square to the huge old timber gate from a few paces back, the two shut teak "
      + "leaves and the heavy bar filling most of the frame and the carved posts standing up on either "
      + "side. ⚠️ THE NARROW BLACK GAP BETWEEN THE TWO LEAVES RUNS THE WHOLE HEIGHT OF THE GATE. ⚠️ THE "
      + "SMALL TIERED ROOF ABOVE IT IS SHARP AGAINST A PALE EMPTY SKY. ⚠️ THE BARE PACKED EARTH IN FRONT "
      + "OF IT IS EMPTY AND UNMARKED. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin colourless grey first "
      + "light, flat and cold.",
    u: ["ဒါပေမယ့်—",
      "တံခါးအပြင်ဘက်က အသံက ဆက်ခေါ်နေတယ်။",
      "“အစ်ကို…”"] },

  { t: "Come and Fetch Me This Time", l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "dawn",
    w: ["သီဟ"],
    g: "“ဒီတစ်ခါတော့ သမီးကို လာခေါ်ပါ…” — ကျွန်တော် အသက်ရှူသံတွေ မြန်လာတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned towards the far end of the "
      + "road. ⚠️ HIS MOUTH IS OPEN AND HIS CHEST IS HIGH AND HIS EYES ARE OPEN AND WET. ⚠️ HIS BROW IS "
      + "DRAWN HARD TOGETHER. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ HIS SKIN "
      + "IS WARM AND HIS COLOUR IS GOOD. ⚠️ AN OFF-WHITE SLEEVE SITS SOFT AND OUT OF FOCUS AT THE BOTTOM "
      + "EDGE OF THE FRAME. Thin colourless grey first light, flat and cold.",
    u: ["“ဒီတစ်ခါတော့ သမီးကို လာခေါ်ပါ…”",
      "ကျွန်တော် အသက်ရှူသံတွေ မြန်လာတယ်။",
      "ဦးဘဦးက ကျွန်တော့်လက်ကို ပိုတင်းတင်း ဆုပ်ထားတယ်။"] },

  { t: "They Want the Gate Opened", l: "ရွာလယ်လမ်းမ", k: "two", tm: "dawn",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“သီဟ… သူတို့က မင်းကို တံခါးဖွင့်စေချင်နေတာ…” — ကျွန်တော် မေးလိုက်တယ်။ — “ဒါဆို ဘာလုပ်ရမှာလဲ?”",
    p: "At chest height holding two men standing close together in the middle of the earth road, both "
      + "complete in frame and turned to each other: U Ba Oo in the off-white taikpon on the left with "
      + "his mouth open and both hands now on Thiha's forearm, Thiha in the slate-grey shirt on the right "
      + "with his face down towards the old man. ⚠️ THE ROAD BEHIND THEM RUNS AWAY TOWARDS THE SHUT GATE. "
      + "⚠️ BOTH ARE WARM SKINNED AND LIT EXACTLY THE SAME. Thin colourless grey first light, flat and "
      + "cold.",
    u: ["“သီဟ… သူတို့က မင်းကို တံခါးဖွင့်စေချင်နေတာ…”",
      "ကျွန်တော် မေးလိုက်တယ်။",
      "“ဒါဆို ဘာလုပ်ရမှာလဲ?”"] },

  { t: "He Had No Answer", l: "ရွာလယ်လမ်းမ", k: "face", tm: "dawn",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက ပြန်မဖြေဘူး။ — အဲဒီအချိန်မှာပဲ— — **ဒုန်း!**",
    p: "Close on U Ba Oo at eye height, head and shoulders, his face turned down and away from the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LOWERED AND HIS MOUTH IS CLOSED. ⚠️ HIS FACE IS COMPLETELY "
      + "STILL AND VERY TIRED. ⚠️ HIS WHITE HAIR IS COMBED BACK AND THE DEEP VERTICAL LINES DOWN HIS "
      + "CHEEKS ARE FULL OF FLAT GREY SHADOW. ⚠️ HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND HIM THE ROAD IS "
      + "SOFT AND OUT OF FOCUS. Thin colourless grey first light, flat and even across the face.",
    u: ["ဦးဘဦးက ပြန်မဖြေဘူး။",
      "အဲဒီအချိန်မှာပဲ—",
      "ဒုန်း!"] },

  { t: "The Bell at the Gate", l: "ရွာတံခါးကြီး", k: "high", tm: "dawn",
    w: [],
    g: "ရွာတံခါးကြီးဆီက ခေါင်းလောင်းသံ ထွက်လာတယ်။ — အနက်ရောင်ရုပ်သေးရဲ့အသံက တစ်ရွာလုံးကို ပျံ့နှံ့သွားတယ်။",
    p: "From above head height looking down across the open ground inside the great village gate. ⚠️ THE "
      + "TWO SHUT TEAK LEAVES AND THE HEAVY TIMBER BAR ACROSS THEM FILL THE LOWER PART OF THE FRAME, seen "
      + "from above and slightly behind, and the small tiered roof runs across the top. ⚠️ THE BARE "
      + "PACKED EARTH IN FRONT OF THE GATE IS SWEPT AND COMPLETELY EMPTY. ⚠️ THE EARTH ROAD RUNS AWAY "
      + "FROM IT BETWEEN DARK HOUSES. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin colourless grey first "
      + "light, flat and cold.",
    u: ["ရွာတံခါးကြီးဆီက ခေါင်းလောင်းသံ ထွက်လာတယ်။",
      "အနက်ရောင်ရုပ်သေးရဲ့အသံက တစ်ရွာလုံးကို ပျံ့နှံ့သွားတယ်။"] },

  { t: "The Sixth Game, the Last Door", l: "ရွာလယ်လမ်းမ", k: "puppet", tm: "dawn",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“ဆဋ္ဌမပွဲ…”** — **“နောက်ဆုံးတံခါး…”** — **“မိုးမလင်းခင်… နောက်ဆုံးအကြွေးကို ဆပ်ရမည်…”**",
    p: "Level with the puppet out in the open air above the earth road, close enough that it fills most "
      + "of the frame, hanging on fine dark cords that run up out of the top of the frame. ⚠️ IT IS "
      + "SQUARE TO THE CAMERA WITH ITS HEAD LEVEL AND ITS CARVED ARMS STRAIGHT DOWN AT ITS SIDES. ⚠️ THE "
      + "SMOOTH BLACK FACE IS TURNED STRAIGHT FORWARD AND HAS NOT CHANGED. ⚠️ FAR BEHIND IT AND WELL OUT "
      + "OF FOCUS, THE DARK HOUSES AND THE PALE SKY ABOVE THE ROOFLINE. Thin colourless grey first light, "
      + "flat and cold on the black carved wood.",
    u: ["“ဆဋ္ဌမပွဲ…”",
      "“နောက်ဆုံးတံခါး…”",
      "“မိုးမလင်းခင်… နောက်ဆုံးအကြွေးကို ဆပ်ရမည်…”"] },

  { t: "Smoke From Under the Timber", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "ကျွန်တော်တို့အားလုံး တံခါးကြီးကို စိုက်ကြည့်နေကြတယ်။",
    p: "Low and close on the foot of the shut timber gate, the bottom edge of the two teak leaves and "
      + "the bare packed earth under them filling the frame. ⚠️ FINE BLACK SMOKE IS COMING OUT FROM THE "
      + "NARROW GAP UNDER THE GATE IN SLOW LOW THREADS and lying along the ground on this side of it "
      + "before it lifts. ⚠️ THE SMOKE IS DRY, BLACK AND WEIGHTLESS. ⚠️ THE TIMBER ABOVE IT IS GREY, "
      + "SPLIT AND VERY OLD AND THE IRON IS ORANGE WITH RUST. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin "
      + "colourless grey first light, flat and cold.",
    u: ["ကျွန်တော်တို့အားလုံး တံခါးကြီးကို စိုက်ကြည့်နေကြတယ်။",
      "အဲဒီအချိန် တံခါးကြီးရဲ့ အောက်ခြေကနေ အနက်ရောင်မီးခိုးတွေ တဖြည်းဖြည်း ထွက်လာတယ်။",
      "ပြီးတော့—"] },

  { t: "Take Me Out With You", l: "ရွာတံခါးကြီး", k: "gate", tm: "dawn",
    w: [],
    g: "တံခါးရဲ့ တစ်ဖက်ခြမ်းကနေ နန္ဒာရဲ့အသံကို ကြားလိုက်ရတယ်။ — **“သီဟ…”** — **“ငါ့ကို အပြင်ခေါ်ထုတ်ပေးဖို့ မမေ့နဲ့နော်…”**",
    p: "At chest height square to the huge old timber gate from a few paces back, the two shut teak "
      + "leaves filling most of the frame with the heavy bar across them and the carved posts on either "
      + "side. ⚠️ THE NARROW BLACK GAP BETWEEN THE TWO LEAVES RUNS THE WHOLE HEIGHT OF THE GATE AND IS "
      + "THE DARKEST THING IN THE PICTURE. ⚠️ THE BARE PACKED EARTH IN FRONT OF IT IS SWEPT AND EMPTY. ⚠️ "
      + "THE SKY ABOVE THE SMALL TIERED ROOF HAS GONE PALE. ⚠️ THERE IS NOBODY IN THE PICTURE. Thin "
      + "colourless grey first light, flat and cold.",
    u: ["တံခါးရဲ့ တစ်ဖက်ခြမ်းကနေ နန္ဒာရဲ့အသံကို ကြားလိုက်ရတယ်။",
      "“သီဟ…”",
      "“ငါ့ကို အပြင်ခေါ်ထုတ်ပေးဖို့ မမေ့နဲ့နော်…”"] },

];

/**
 * Burmese units under about fourteen characters come back from TTS
 * mispronounced or as nothing at all, so a fragment is folded into the line it
 * introduces; the pause comes from the beat between units instead.
 *
 * ⚠️ A UNIT MAY BE AN OBJECT. Numerals need a `say` written out in words —
 * ၂၀၀၈ comes back as four digits — so those units are { text, say } and are
 * left exactly where the board put them. push-board.mjs cannot carry a `say`
 * up to the lab and names the shots at the end of the run instead.
 */
const MIN_UNIT = 14;
SCENES.forEach((s) => {
  const out = [];
  for (const u of s.u) {
    const last = out[out.length - 1];
    if (out.length && typeof last === "string" && typeof u === "string" && last.length < MIN_UNIT)
      out[out.length - 1] = last + " " + u;
    else out.push(u);
  }
  while (out.length > 1 && typeof out[out.length - 1] === "string"
    && typeof out[out.length - 2] === "string" && out[out.length - 1].length < MIN_UNIT)
    out[out.length - 2] += " " + out.pop();
  s.u = out;
});

/**
 * ⚠️ THE ROOM RIDES ON THE LOCATION AND ON THE FRAMING, NOT ON A FLAG.
 *
 * Episode 3 set its table dressing with a per-shot flag, remembered it
 * thirteen times out of a hundred and ten, and got ninety-seven bare tables.
 * Episode 3 also put the crowd clause on every shot in the room, close-ups
 * included, and got invented faces at invented tables behind people's heads.
 * Both lessons are in the two lines below: the shop is claimed whenever a shot
 * says it is in the shop, and the group in it is claimed only by a frame wide
 * enough to hold one.
 */
SCENES.forEach((s) => {
  s.cam = CAM5[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "lamp"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.l === SHOP && ROOM_K.has(s.k)) {
    cont += CONT_ROOM;
    if (s.k !== "door") cont += CONT_INSIDE;
  }
  if (s.cups !== undefined) cont += cupsClause(s.cups);
  if (s.smash) cont += CONT_SMASH;
  if (s.photo) cont += CONT_PHOTO;
  if (s.woman) cont += CONT_WOMAN;
  if (s.her) cont += CONT_HER;
  if (s.smoke) cont += CONT_SMOKE;
  if (s.dim) cont += CONT_DIM;
  if (s.puppet) cont += CONT_PUPPET;
  if (s.count) cont += CONT_COUNT;
  s.cont = cont;
  s.style = STYLE;
});

/**
 * ⚠️ EVERY NAME IN `w` MUST BE A REFERENCE THIS BOARD ACTUALLY CARRIES.
 *
 * A name with a dropped character reads to the flow bot as a reference it
 * cannot find, which it reports as a staging failure rather than as the typo
 * it is. Checking here means the board refuses to load instead.
 */
const NAMES = new Set([...CAST, ...PROPS, ...LOCS].map((r) => r.name));
SCENES.forEach((s, i) => {
  for (const n of [...(s.w ?? []), ...(s.l ? [s.l] : [])]) {
    if (!NAMES.has(n)) throw new Error(`shot ${i + 1} "${s.t}" attaches unknown reference "${n}"`);
  }
});

/**
 * ⚠️ NO REFERENCE NAME MAY BE A SUBSTRING OF ANOTHER.
 *
 * Flow's asset picker filters by what is typed and cannot tell a name from the
 * first half of a longer one, so the bot attaches whichever row it finds
 * first. လက်ဖက်ရည်ခွက် and လက်ဖက်ရည်ဆိုင် share nine characters and are the
 * reason this check is here rather than in a comment.
 */
[...NAMES].forEach((a) => [...NAMES].forEach((b) => {
  if (a !== b && b.includes(a)) throw new Error(`"${a}" is inside "${b}" — the picker cannot tell them apart`);
}));

/**
 * ⚠️ SIX FACES AND A PLACE IS THE CEILING THE SERIES WORKS AT.
 *
 * Episodes 1 to 4 never attach more than six subjects plus a location, even on
 * a head count of twelve, because the staging time per shot is what a long run
 * actually costs. The prompt names everybody in frame by their own garment
 * colour; the chips only anchor the faces the generator would otherwise invent.
 */
SCENES.forEach((s, i) => {
  const n = new Set([...(s.w ?? []), ...(s.l ? [s.l] : [])]).size;
  if (n > 7) throw new Error(`shot ${i + 1} "${s.t}" attaches ${n} references`);
});

/**
 * ⚠️ THREE IDENTICAL REPEATS IN ONE UNIT IS A TERMINAL 400 AND TAKES THE WHOLE
 * SCENE'S AUDIO WITH IT.
 *
 * Measured on heels: two repeats record, three come back as a bare 400 with no
 * message body, and because synthSolo throws, the lines beside it in the same
 * scene lose their audio too. The fix is a `say` with two; the caption keeps
 * all three, because the repeated sound is usually the point of the shot. This
 * runs AFTER the merge above, since the merge is what decides whether a third
 * token lands in the same unit.
 */
const said = (u) => (typeof u === "string" ? u : u.say ?? u.text);
SCENES.forEach((s, i) => {
  for (const u of s.u) {
    const seen = {};
    for (const tok of said(u).split(/[\s…·]+/).map((x) => x.replace(/[၊။!?"“”]/g, "")).filter(Boolean))
      if ((seen[tok] = (seen[tok] ?? 0) + 1) >= 3)
        throw new Error(`shot ${i + 1} "${s.t}" says "${tok}" three times in one unit`);
  }
});

/**
 * ⚠️ THE THINGS THAT ARE WRONG WITH NANDA ALL BELONG TO NANDA, AND THE LAST
 * ONE HAPPENS THREE TIMES.
 *
 * Rule 3. `her` and `smoke` describe a woman, so a shot carrying either has to
 * have her in it; and the dissolution is three shots at the end of act 32 and
 * nowhere else, because a board that lets it creep forward has drawn the
 * season's answer into a frame that was still a question.
 */
const NANDA = "နန္ဒာ";
SCENES.forEach((s, i) => {
  for (const k of ["her", "smoke"])
    if (s[k] && !(s.w ?? []).includes(NANDA))
      throw new Error(`shot ${i + 1} "${s.t}" sets \`${k}\` without ${NANDA} in frame`);
  if (s.woman && !s.photo)
    throw new Error(`shot ${i + 1} "${s.t}" sets \`woman\` without \`photo\` — she lives in the print`);
  if (s.photo && (s.w ?? []).includes(NANDA))
    throw new Error(`shot ${i + 1} "${s.t}" attaches ${NANDA} to a shot of the print — see rule 4`);
});
const smoke = SCENES.filter((s) => s.smoke).length;
if (smoke !== 3) throw new Error(`\`smoke\` is set on ${smoke} shots — she goes in three`);

/**
 * ⚠️ THE GLASSES ARE ONLY EVER ON THE TABLE IN THE TEASHOP, AND THE TALLY ONLY
 * EVER GOES DOWN.
 *
 * `cups` is the number still full, so across the board it must fall from six
 * to none and never climb — a shot that puts tea back in a drained glass is a
 * continuity error the audience is specifically counting.
 */
let full = 6;
SCENES.forEach((s, i) => {
  if (s.cups === undefined) return;
  if (s.l !== SHOP) throw new Error(`shot ${i + 1} "${s.t}" sets \`cups\` outside the teashop`);
  if (s.cups > full) throw new Error(`shot ${i + 1} "${s.t}" has ${s.cups} full after ${full}`);
  full = s.cups;
});

export { CONT, STYLE };
