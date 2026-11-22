/**
 * မိုးမလင်းခင် — BEFORE DAWN. SEASON 1, EPISODE 4: ရှင်ပြု.
 *
 * Eight walk out of the monastery into drums. A shinpyu procession comes up
 * the village road — gold umbrellas, a boy on a horse, thirty figures in white
 * with their faces covered and their heads down — and the fourth game is to
 * walk behind it. Two white lines appear down the sides of the road. Stay
 * between them. Stop three times. Each time, one person is asked one true
 * thing about their own past, and has until the third drumbeat to say it.
 *
 * ⚠️ THE EPISODE IS A CONFESSION FILM AND NOT A CHASE. Ko Han Zaw shouted a
 * dead man's name to buy himself a head start. Ye Aung rewrote a report
 * because he was told to and was frightened of losing his job. U Ba Oo shut
 * the village gate in 2008 with people still on the wrong side of it, and
 * lived. All three say it out loud, and all three are right to be afraid of
 * what it costs.
 *
 * ⚠️ AND THEN IT COSTS THE WRONG PEOPLE. Ko Han Zaw tells the truth, is
 * forgiven by the game, and dies forty shots later chasing the man he killed
 * out of the lines. Ye Aung tells the truth, and dies pushing U Ba Oo back
 * inside them. Seven become six.
 *
 * ⚠️ THE LAST ACT IS THE SEASON TURNING OVER. The photograph the game used
 * against U Ba Oo has two children in the bottom corner, holding hands at a
 * village festival in 2008: a boy of ten who is plainly Thiha, and a girl of
 * six with a red thread round her wrist who is May Kha — ⚠️ THIHA'S SISTER,
 * WHO DIED EIGHT YEARS AGO, AND WHOSE VOICE WAS AT THE GATE IN EPISODE 2. He
 * has been in this village before. He was pulled out of it. She was not.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * ⚠️ IT IMPORTS THE SERIES REFS AND DEFINES NOTHING. Every face, prop and
 * location comes from refs-beforedawn.mjs, including the ten plates episode 4
 * added to it. See that file's header.
 *
 * SEVEN RULES THIS EPISODE IS BUILT ON.
 *
 * 1. ⚠️ THE WALKERS' FEET ARE THE WHOLE TRICK AND THEY ARE NOT IN THE PLATE.
 *    ပွဲလှည့်သူ stands on bare earth on two bare feet, like anybody. From shot
 *    22 a low flat band of ground mist lies across the road at knee height and
 *    every procession figure is inside it, so they read clear from the knees
 *    up and dissolve below — which is what May Zin notices and what Thiha
 *    confirms. That is CONT_HIDDEN, per shot, and it is why the series CONT no
 *    longer bans mist outright.
 *
 * 2. ⚠️ NOBODY IS TAKEN ON SCREEN. Twice the procession closes round a man and
 *    opens again with nobody there. ⚠️ THE FRAMES ARE THE CROWD CLOSING, THE
 *    CROWD STANDING, AND THE EMPTY GROUND — never a hand on him, never a body,
 *    never a mark on the earth. What is left behind is a wristwatch held in a
 *    walker's open palm, and that is all. See CONT_LOSS.
 *
 * 3. ⚠️ THE COUNT IS THE BODY COUNT. Eight start, seven leave the banyan, six
 *    go through the monastery gate. Every group shot states its own number and
 *    keeps each person complete, separate and lit the same. See CONT_COUNT.
 *
 * 4. ⚠️ TUN MYAT IS SOLID. He is dead since episode 2 and he stands under a
 *    banyan and in a doorway as plainly as anybody in the shot — grey-white
 *    skin, open steady eyes, his own clothes, clean and whole. ⚠️ TRANSPARENCY,
 *    glow, smoke and torn cloth are all how this stops being frightening. See
 *    CONT_GHOST.
 *
 * 5. ⚠️ 2008 IS A WHOLE VILLAGE, NOT A RUIN. Ye Aung at twenty-one and U Ba Oo
 *    at forty-three are both eighteen years younger than their plates, so ⚠️
 *    NO CHARACTER PLATE IS ATTACHED TO A 2008 SHOT — the same rule the broken
 *    pot got in episode 3. Both reveals are degraded images anyway, a face on
 *    black well-water and a face in an old snapshot, which is a gift. See
 *    CONT_PAST.
 *
 * 6. ⚠️ THE PHOTOGRAPH GIVES UP ONE THING AT A TIME. The procession, then the
 *    young man at the centre, then the black puppet in his hands, then — forty
 *    shots later, in a different act — two children in the bottom corner. ⚠️
 *    THE PLATE HOLDS NONE OF THEM. A print that already has the children in it
 *    ends the episode the first time it is taken out of a pocket.
 *
 * 7. ⚠️ MAY KHA IS ALIVE IN EVERY FRAME SHE IS IN. A six-year-old at a festival
 *    with thanaka on her cheeks and a red thread on her wrist. The last ten
 *    shots work because she is completely ordinary and because the audience
 *    has to do the arithmetic themselves.
 */
import { CAST as ALL_CAST, PROPS as ALL_PROPS, LOCS as ALL_LOCS, CAM, TIME as T,
  CONT as C, CONT_PUPPET, STYLE } from "./refs-beforedawn.mjs";

/** ⚠️ SUBSET, NEVER REDESCRIBE. See the same note in episode 3. */
const pick = (all, names) => names.map((n) => {
  const r = all.find((x) => x.name === n);
  if (!r) throw new Error(`refs-beforedawn.mjs has no "${n}"`);
  return r;
});

/**
 * Eight living, the puppet, the procession, the boy on the horse, the dead man
 * who walks, and two children from 2008.
 *
 * ⚠️ မင်းခန့်, ဖြိုးဝေ and သက်မွန် are dead and are NOT on this board. They are
 * named in the roll of the lost and nowhere else, and a plate would eventually
 * put one of them back in a frame.
 */
export const CAST = pick(ALL_CAST, ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ဦးဘဦး", "သဇင်", "ရဲအောင်",
  "မေဇင်", "ဒေါ်ခင်မာ", "ရုပ်သေး", "ပွဲလှည့်သူ", "ရှင်လောင်း", "ထွန်းမြတ်", "မေခ", "သီဟငယ်"]);
export const PROPS = pick(ALL_PROPS, ["အစီရင်ခံစာ", "ဓာတ်ပုံဟောင်း", "လက်ဖက်ရည်ခွက်"]);
export const LOCS = pick(ALL_LOCS, ["ရွာလယ်လမ်းမ", "ညောင်ပင်ကြီး", "ရေတွင်းဟောင်း", "ကုက္ကိုပင်",
  "ရွာလယ်ဇရပ်", "ဘုန်းကြီးကျောင်းဟောင်း", "ရွာပွဲခင်း", "လက်ဖက်ရည်ဆိုင်", "ရွာတံခါးကြီး"]);

/**
 * ⚠️ ရှင်လောင်းထီး IS NOT ATTACHED ANYWHERE, AND THAT IS DELIBERATE.
 *
 * The series plate for the novice's umbrella is one closed umbrella standing
 * alone against a plain background — made for a single insert. Every umbrella
 * in this episode is open, carried, and one of twenty in a moving procession.
 * Attaching a plate of a closed one to a shot of twenty open ones fights
 * itself, so the umbrellas live in CONT_PROC and in the shots' own words.
 */

/** The project title in the lab. */
export const TITLE = "မိုးမလင်းခင် — အပိုင်း ၄ · ရှင်ပြု";

/** Episode-local camera keys the series grammar does not carry. */
const CAM4 = {
  ...CAM,
  row: "IN A ROW. Camera at chest height facing a row of people standing side by side, far enough "
    + "back to hold all of them with clear space between each.",
  road: "ALONG THE VILLAGE ROAD. Camera at chest height in the middle of the earth road, looking "
    + "down its length.",
  proc: "ON THE PROCESSION. Camera at chest height in the road facing the procession head on, far "
    + "enough back to hold the front rank of it and the umbrellas above.",
  follow: "BEHIND THE PROCESSION. Camera at chest height in the road behind the procession, "
    + "holding the backs of the walkers and the umbrellas going away down the road.",
  horse: "ON THE NOVICE. Camera at chest height square to the side of the standing horse, holding "
    + "the boy on it and the horse's head and shoulders.",
  tree: "UNDER THE BANYAN. Camera at chest height facing the foot of the banyan, the hanging roots "
    + "and the black under the branches filling the back of the frame.",
  well: "AT THE WELL. Camera at chest height square to the brick well-head, holding it and the "
    + "ground round it.",
  water: "INTO THE WELL. Camera straight down over the coping onto the flat water far below, the "
    + "round brick shaft closing in round it.",
  door: "AT AN OPEN DOORWAY. Camera at chest height in the road square to one house, holding its "
    + "open front door and the lit room behind it.",
  window: "AT A WINDOW. Camera at chest height square to one house window from the road, holding "
    + "the opening and the room beyond it.",
  line: "ON THE WHITE LINE. Camera a hand's width above the ground, square across one white line "
    + "drawn on the packed earth, the road on one side of it and bare ground on the other.",
  print: "ON THE PHOTOGRAPH. Camera straight down on an old print held open in two hands, the "
    + "print filling the frame and the fingertips at its edges.",
  paper: "ON THE PAPER. Camera straight down on one sheet held flat, the sheet filling the frame.",
  ground: "ON THE GROUND. Camera at knee height a little way back, holding one person down on the "
    + "bare earth.",
  tea: "ON THE TEA TABLE. Camera at table height square to a low teashop table, holding the table "
    + "top and what stands on it.",
  doors: "ON THE MONASTERY DOORS. Camera at chest height square to the tall timber doors at the "
    + "head of the monastery steps.",
  hand: "ON ONE OPEN HAND. Camera close in on a single open upturned palm and what lies on it, "
    + "the rest of the body out of frame.",
};

/** Episode-local lighting the series grammar does not carry. */
const TIME = {
  ...T,
  proc: "TIME: NIGHT UNDER THE PROCESSION LANTERNS. Warm uneven light from strung paper lanterns "
    + "overhead and from oil lamps along the road, gold leaf catching it, deep shadow between the "
    + "pools. No electric light anywhere.",
  night2008: "TIME: NIGHT, EIGHTEEN YEARS AGO, FESTIVAL LANTERNS AND OIL LAMPS. Warm uneven light "
    + "in a village that is still lived in and still has its paint, deep shadow past it. No "
    + "electric light anywhere.",
};

const CONT = C;

/**
 * ⚠️ THIRTY FIGURES THAT HAVE TO BE THE SAME THIRTY FIGURES FOR NINETY SHOTS.
 *
 * The plate holds one of them. This holds the crowd: what they wear, what they
 * carry, how they stand, and — the part that matters most — that they are
 * ordinary opaque people in the same light as everybody else. ⚠️ THE MOMENT ONE
 * OF THEM GLOWS OR GOES THIN THE EPISODE IS A GHOST STORY INSTEAD OF A FUNERAL.
 */
const CONT_PROC =
  " ⚠️ THE PROCESSION IS THE SAME PROCESSION IN EVERY SHOT: figures in traditional off-white "
  + "cotton festival clothes, each with a narrow white cloth headband and a square of plain white "
  + "cotton hanging down over the whole face from hairline to chin, heads bowed so the chins are "
  + "close to the chests, arms hanging straight down at their sides. ⚠️ TALL GOLD CEREMONIAL "
  + "UMBRELLAS ARE CARRIED UPRIGHT AMONG THEM AND STRINGS OF LIT COLOURED PAPER LANTERNS RUN "
  + "OVERHEAD. ⚠️ EVERY ONE OF THEM IS SOLID, OPAQUE AND LIT EXACTLY THE SAME AS EVERYTHING ELSE "
  + "IN THE FRAME, with ordinary cloth and ordinary bare hands. ⚠️ THEY STAND AND FACE ONE WAY, "
  + "EVENLY SPACED, AND NONE OF THEM IS TOUCHING ANYBODY FROM THE GROUP OF STRANGERS.";

/**
 * ⚠️ THE ONE THING WRONG WITH THEM, AND IT IS A BAND OF AIR.
 *
 * May Zin says it at shot 22 and the picture has already been saying it for
 * four. ⚠️ IT IS A FLAT SHALLOW LAYER AND NOT WEATHER: the air above it is
 * clear, so the figures are sharp from the knees up and there is simply no
 * answer to where they stand. Fog the whole frame and it reads as atmosphere.
 */
const CONT_HIDDEN =
  " ⚠️ A LOW FLAT BAND OF THIN WHITE GROUND MIST LIES ACROSS THE ROAD AT ABOUT KNEE HEIGHT, AND "
  + "THE LOWER LEGS AND FEET OF EVERY PROCESSION FIGURE IN THIS FRAME ARE INSIDE IT — each of them "
  + "clear and sharp from the knee up and dissolving into the flat white below that. ⚠️ THE BAND "
  + "IS AN EVEN SHALLOW LAYER WITH A STRAIGHT TOP EDGE AND THE AIR ABOVE IT IS COMPLETELY CLEAR. "
  + "⚠️ ANY MEMBER OF THE GROUP OF STRANGERS IN THIS FRAME STANDS ON THE ROAD ON TWO VISIBLE FEET.";

/**
 * ⚠️ THE GAME IS A LINE ON THE GROUND AND THE AUDIENCE HAS TO SEE IT EVERY TIME.
 *
 * Two men die crossing these. They appear under the puppet's last rule and
 * they are in every road shot after it, including the ones that are about
 * somebody's face — because the shot where a foot is suddenly on the wrong
 * side of one has to read instantly, and it only does if the line was already
 * part of the road.
 */
const CONT_LINES =
  " ⚠️ TWO STRAIGHT WHITE LINES RUN ALONG THE ROAD, ONE DOWN EACH SIDE OF IT, each a hand's width "
  + "across and laid in dry white powder on the packed earth with its edges a little ragged where "
  + "the powder has spread. ⚠️ THEY RUN THE WHOLE LENGTH OF THE ROAD IN THIS FRAME AND STAY "
  + "PARALLEL TO IT. ⚠️ THE SWEPT ROAD LIES BETWEEN THEM AND ORDINARY DARK EARTH LIES BEYOND EACH "
  + "OF THEM.";

/** ⚠️ EIGHT, THEN SEVEN, THEN SIX. The arithmetic is the episode. */
const CONT_COUNT =
  " ⚠️ THIS SHOT IS A HEAD COUNT AND THE NUMBER IS THE WHOLE POINT OF IT. Every member of the "
  + "group of strangers in frame is complete, separated from the others by clear space, "
  + "unoccluded, and lit exactly the same as everybody else. ⚠️ THE NUMBER OF THEM DESCRIBED ABOVE "
  + "IS THE NUMBER OF THEM IN THE PICTURE.";

const CONT_LOSS =
  " ⚠️ NOBODY IS TAKEN IN SHOT AND NO BODY IS EVER IN FRAME. A loss is shown by the crowd standing, "
  + "by the ground where somebody was, and by what is left on it. ⚠️ NOBODY IN THIS FRAME IS "
  + "HOLDING, PULLING OR TOUCHING ANYBODY ELSE. ⚠️ EVERY SURFACE IN IT IS CLEAN, DRY AND WHOLE AND "
  + "EVERYBODY IN IT IS STANDING COMPLETE ON THE GROUND.";

/**
 * ⚠️ EIGHTEEN YEARS AGO THIS PLACE WAS SOMEBODY'S VILLAGE.
 *
 * Every 2008 frame has to look lived in, because the horror of the present is
 * that the same lanes are swept and lit and empty. ⚠️ AND NO PLATE GOES ON
 * THESE SHOTS: the two men the audience is being shown are eighteen years
 * younger than the only descriptions of them that exist.
 */
const CONT_PAST =
  " ⚠️ THIS FRAME IS EIGHTEEN YEARS AGO AND THE VILLAGE IS WHOLE AND LIVED IN: whitewash and paint "
  + "still on the posts, swept yards, washing on a line, sound roofs, pots and tools where people "
  + "left them. ⚠️ EVERY PERSON IN IT IS A VILLAGER OF THAT TIME IN THE ORDINARY EVERYDAY BURMESE "
  + "CLOTHES OF THAT TIME, warm skinned, clear eyed and completely ordinary.";

/**
 * ⚠️ A DEAD MAN WHO IS PLAINLY IN THE ROOM.
 *
 * Tun Myat was killed in episode 2 and stands under a banyan in episode 4. The
 * series has exactly one way of doing this and it is the opposite of the
 * obvious one: photograph him like anybody, drain the colour out of his skin,
 * and let the fact that he is there do the work.
 */
const CONT_GHOST =
  " ⚠️ HIS SKIN IS AN EVEN FLAT GREY-WHITE ALL OVER WITH NO WARMTH ANYWHERE IN IT AND HIS LIPS ARE "
  + "THE SAME COLOUR AS THE REST OF HIS FACE. ⚠️ HIS EYES ARE OPEN, LEVEL AND STEADY AND HIS MOUTH "
  + "IS CLOSED AND STILL. ⚠️ HIS CLOTHES, HIS HAIR AND HIS BUILD ARE EXACTLY AS THEY HAVE ALWAYS "
  + "BEEN AND THE CLOTH IS CLEAN, DRY AND WHOLE. ⚠️ HIS SKIN IS SMOOTH AND EVEN AND CONTINUOUS. ⚠️ "
  + "HE IS SOLID AND OPAQUE AND STANDS SQUARELY ON THE GROUND ON BOTH FEET, PHOTOGRAPHED EXACTLY "
  + "AS ANY LIVING MAN IN THE SHOT WOULD BE.";

/**
 * ⚠️ THE HOUSES ALONG THE ROAD ARE OPEN AND LIT AND THERE IS NOBODY IN THE YARDS.
 *
 * This is the series' emptiness clause made specific to the one street the
 * episode walks down. The doors standing open is a plot point — one of them
 * has Tun Myat in it — so the street cannot be shuttered.
 */
const CONT_HOUSES =
  " ⚠️ THE TIMBER AND BAMBOO HOUSES ALONG BOTH SIDES OF THE ROAD HAVE THEIR FRONT DOORS STANDING "
  + "WIDE OPEN, and a steady warm orange lamplight stands inside several of them so that each open "
  + "doorway is a plain lit rectangle with the room behind it going back into shadow. ⚠️ THE "
  + "STEPS, YARDS AND FENCES IN FRONT OF THEM ARE EMPTY.";

/**
 * ⚠️ ONE PRINT, TWENTY SHOTS, AND A DIFFERENT PICTURE ON IT EVERY TIME IS HOW
 * THIS GOES WRONG. The physical object is restated here; what the shot is
 * pointing at in it is stated by the shot.
 */
const CONT_PHOTO =
  " ⚠️ IT IS THE SAME PRINT IN EVERY SHOT: an old colour photograph about the size of a hand, "
  + "curled up at two corners, soft and furred along one old fold, rubbed pale round the edges, a "
  + "narrow white border round the picture, the colours gone warm yellow-orange and low in "
  + "contrast. ⚠️ THE SCENE ON IT IS A VILLAGE SHINPYU PROCESSION IN FLAT OVERCAST DAYLIGHT with "
  + "gold ceremonial umbrellas along a dirt street and villagers standing about watching. ⚠️ EVERY "
  + "FACE IN IT STAYS SMALL, SOFT AND GRAINY the way a face is in an old snapshot.";

/** ⚠️ IT NEVER SPELLS. A date and a village name, and the narration reads them. */
const CONT_PAPER =
  " ⚠️ THE TYPING ON THE SHEET STAYS SOFT, FADED AND SLIGHTLY OUT OF FOCUS AND READS AS ROWS OF "
  + "SMALL DARK MARKS RATHER THAN AS LEGIBLE WORDS — one short line alone at the top right, a "
  + "second short line below it on the left, and a block of close lines filling the lower part. ⚠️ "
  + "IT IS THE SAME SHEET OF DRY TAN-BROWN FOXED PAPER IN EVERY SHOT, FURRED ALONG ONE FOLD ACROSS "
  + "THE MIDDLE.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "အဖွင့် · မြင်ဖူးတဲ့ပွဲ",
  5: "အခန်း ၁ · ရွှေထီးတွေ",
  10: "အခန်း ၂ · ရှစ်ယောက်",
  13: "အခန်း ၃ · စည်းကမ်းသုံးချက်",
  19: "အခန်း ၄ · လာကြလေ",
  23: "အခန်း ၅ · ခြေထောက်တွေ",
  27: "အခန်း ၆ · ပထမအမှန်တရား",
  34: "အခန်း ၇ · ညောင်ပင်အောက်က လူရိပ်",
  43: "အခန်း ၈ · ငါ တမင်ခေါ်ခဲ့တာ",
  50: "အခန်း ၉ · တံခါးတွေ အလိုလို ပွင့်တယ်",
  55: "အခန်း ၁၀ · လမ်းကနေ ထွက်သွားတဲ့သူ",
  71: "အခန်း ၁၁ · ဒုတိယအမှန်တရား",
  80: "အခန်း ၁၂ · ရေတွင်းထဲက မျက်နှာ",
  88: "အခန်း ၁၃ · အစီရင်ခံစာကို ပြင်ရေးခဲ့ကြတာ",
  104: "အခန်း ၁၄ · ဘုန်းကြီးကျောင်းကို နီးလာပြီ",
  111: "အခန်း ၁၅ · တတိယအမှန်တရား",
  123: "အခန်း ၁၆ · ၂၀၀၈ ခုနှစ်က ရှင်ပြုပွဲ",
  135: "အခန်း ၁၇ · မမီတော့ဘူး",
  148: "အခန်း ၁၈ · ဒီတစ်ခါတော့",
  158: "အခန်း ၁၉ · တံခါးကြီး ပြန်ပိတ်သွားတယ်",
  166: "အခန်း ၂၀ · ရုပ်သေးရဲ့ ရည်ရွယ်ချက်",
  172: "အခန်း ၂၁ · ဓာတ်ပုံရဲ့ထောင့်",
  183: "အခန်း ၂၂ · မင်းလည်း ပါခဲ့တယ်",
  192: "အခန်း ၂၃ · မေခ",
  202: "နောက်ဆုံးအခန်း · ငါ့ကိုလည်း မယုံနဲ့",
};

/* ──────────────────────────────────────────────────────────────────────── */

export const SCENES = [

  { t: "I Have Seen This Festival", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "⚠️ **“ဒီပွဲကို ငါ မြင်ဖူးတယ်…”** — ဦးဘဦးရဲ့အသံက တုန်နေတယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, turned a little towards the camera. ⚠️ "
      + "HE IS THE OLD MAN IN THE OFF-WHITE COLLARLESS TAIKPON JACKET, his white hair combed back "
      + "and the deep vertical lines standing down his cheeks. ⚠️ HIS EYES ARE OPEN AND FIXED ON "
      + "SOMETHING PAST THE CAMERA AND HIS LIPS ARE PARTED. ⚠️ BEHIND HIM AND WELL OUT OF FOCUS, A "
      + "LINE OF LIT COLOURED PAPER LANTERNS RUNS AWAY DOWN A DARK VILLAGE ROAD. Warm lantern light "
      + "across one side of his face, deep shadow on the other.",
    u: ["“ဒီပွဲကို ငါ မြင်ဖူးတယ်…”",
      "ဦးဘဦးရဲ့အသံက တုန်နေတယ်။",
      "ကျွန်တော် သူ့ကို စိုက်ကြည့်လိုက်တယ်။"] },

  { t: "Which Year, Uncle", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဘယ်တုန်းကလဲ ဦးလေး?” — သူက မီးပုံးတွေကို ကြည့်ရင်း ပြန်ဖြေတယ်။ **“၂၀၀၈ ခုနှစ်က…”**",
    p: "At chest height holding two men facing each other in profile in the middle of the earth "
      + "road: Thiha in the slate-grey shirt on the left, U Ba Oo in the off-white taikpon on the "
      + "right, a pace apart and both complete in frame. ⚠️ U BA OO'S FACE IS TURNED UP AND AWAY "
      + "TOWARDS THE LIT LANTERNS STRUNG OVERHEAD AND THIHA IS SQUARE TO HIM, WATCHING HIS FACE. ⚠️ "
      + "THE ROAD BEHIND THEM RUNS AWAY INTO BLACK. Warm uneven lantern light from above, deep "
      + "shadow at their feet.",
    u: ["“ဘယ်တုန်းကလဲ ဦးလေး?”",
      "သူက ရွာလမ်းမကြီးပေါ်မှာ လင်းနေတဲ့ မီးပုံးတွေကို ကြည့်ရင်း ပြန်ဖြေတယ်။",
      { text: "“၂၀၀၈ ခုနှစ်က…”", say: "“နှစ်ထောင့်ရှစ် ခုနှစ်က…”" }] },

  { t: "The Day the Village Emptied", l: "ရွာလယ်လမ်းမ", k: "group", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ဦးဘဦး", "ရဲအောင်", "မေဇင်"],
    g: "**“ဒီရွာက လူတွေအားလုံး ပျောက်သွားတဲ့နေ့မှာ…”** — အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
    p: "⚠️ EIGHT PEOPLE STANDING TOGETHER IN A LOOSE CLUSTER IN THE MIDDLE OF THE EARTH ROAD, held "
      + "at chest height from in front, all eight complete and clear of one another: Thiha in "
      + "slate-grey, Nanda in teal-green, Ko Han Zaw in the blue-and-white checked shirt, U Ba Oo "
      + "in the off-white taikpon, Thazin in powder-blue, Ye Aung in the grey zip jacket, May Zin "
      + "in the white blouse and spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM "
      + "HAS STOPPED WHERE THEY STAND AND EVERY FACE IS TURNED TOWARDS THE OLD MAN. ⚠️ LIT PAPER "
      + "LANTERNS RUN OVERHEAD ABOVE THEM.",
    u: ["“ဒီရွာက လူတွေအားလုံး ပျောက်သွားတဲ့နေ့မှာ…”",
      "အဲဒီစကားကြားလိုက်တဲ့အချိန် ကျွန်တော်တို့အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
      "ဒါဆို ဦးဘဦးက ဒီရွာကို အရင်ကတည်းက သိနေတာလား?"] },

  { t: "Drums at the Far End", l: "ရွာလယ်လမ်းမ", k: "road", tm: "proc",
    w: [],
    g: "**ဒုံး… ဒုံး… ဒုံး…** — အိုးစည်သံတွေ ပိုကျယ်လာတယ်။",
    p: "At chest height in the middle of the earth road looking down its whole length away from "
      + "the camera. ⚠️ TIMBER AND BAMBOO HOUSES STAND CLOSE ALONG BOTH SIDES AND STRINGS OF LIT "
      + "COLOURED PAPER LANTERNS RUN OVERHEAD ALL THE WAY DOWN. ⚠️ FAR OFF AT THE END OF THE ROAD "
      + "THERE IS A WARM ORANGE GLOW LOW DOWN, AND THE ROAD BETWEEN HERE AND THERE IS EMPTY PACKED "
      + "EARTH. ⚠️ THERE IS NOBODY IN THE PICTURE. Lantern colour close in, black past the last of "
      + "it.",
    u: ["ကျွန်တော် သူ့ကို နောက်ထပ်မေးမလို့ လုပ်လိုက်တယ်။",
      "အဲဒီအချိန်—",
      "ဒုံး… ဒုံး… ဒုံး…",
      "အိုးစည်သံတွေ ပိုကျယ်လာတယ်။"] },

  { t: "Gold Umbrellas", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "proc", tm: "proc",
    proc: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ရွာလမ်းမကြီးရဲ့ အဆုံးကနေ ရွှေရောင်ထီးကြီးတွေ တဖြည်းဖြည်း ပေါ်လာတယ်။ အလှဆင်ထားတဲ့ ရှင်လောင်းမြင်းတစ်ကောင်။",
    p: "At chest height in the road facing the far end of it. ⚠️ A ROW OF TALL GOLD CEREMONIAL "
      + "UMBRELLAS STANDS ACROSS THE ROAD IN THE MIDDLE DISTANCE, open and held upright on long "
      + "shafts, their foil catching the lantern light. ⚠️ UNDER AND BETWEEN THEM STANDS THE FRONT "
      + "RANK OF A PROCESSION IN OFF-WHITE FESTIVAL CLOTHES WITH SQUARES OF WHITE CLOTH OVER THEIR "
      + "FACES AND THEIR HEADS BOWED, and a small horse in a red and gold caparison with flower "
      + "garlands at its neck stands among them. ⚠️ THE ROAD IN FRONT OF THEM IS EMPTY PACKED "
      + "EARTH. Warm uneven lantern light.",
    u: ["ရွာလမ်းမကြီးရဲ့ အဆုံးကနေ ရွှေရောင်ထီးကြီးတွေ တဖြည်းဖြည်း ပေါ်လာတယ်။",
      "အလှဆင်ထားတဲ့ ရှင်လောင်းမြင်းတစ်ကောင်။",
      "ပန်းကုံးတွေ။"] },

  { t: "A Procession Coming Up the Road", l: "ရွာလယ်လမ်းမ", k: "proc", tm: "proc",
    proc: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ရောင်စုံမီးပုံးတွေ။ ရိုးရာအဝတ်အစားတွေ ဝတ်ထားတဲ့ လူအုပ်ကြီးတစ်အုပ်။ ရှင်ပြုလှည့်ပွဲကြီးတစ်ခု ချီတက်လာနေတယ်။",
    p: "At chest height in the road facing a procession of about thirty figures filling the width "
      + "of the road from edge to edge, the front rank sharp and the ranks behind them falling off "
      + "into the lantern light. ⚠️ ALL OF THEM ARE IN TRADITIONAL OFF-WHITE COTTON FESTIVAL "
      + "CLOTHES WITH NARROW WHITE CLOTH HEADBANDS AND SQUARES OF WHITE CLOTH HANGING DOWN OVER "
      + "THEIR FACES. ⚠️ GOLD CEREMONIAL UMBRELLAS STAND UPRIGHT AMONG THEM AND TWO LINES OF LIT "
      + "COLOURED PAPER LANTERNS RUN OVERHEAD ALONG THE ROAD. Warm uneven lantern light, deep "
      + "shadow between the pools.",
    u: ["ရောင်စုံမီးပုံးတွေ။",
      "ပြီးတော့ ရိုးရာအဝတ်အစားတွေ ဝတ်ထားတဲ့ လူအုပ်ကြီးတစ်အုပ်။",
      "ရှင်ပြုလှည့်ပွဲကြီးတစ်ခု ကျွန်တော်တို့ဆီကို ချီတက်လာနေတယ်။"] },

  { t: "Every Head Is Down", l: "ရွာလယ်လမ်းမ", k: "insert", tm: "proc",
    proc: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ဒါပေမယ့် ထူးဆန်းတာတစ်ခု ရှိတယ်။ ပွဲလှည့်လာတဲ့ လူတွေအားလုံး ခေါင်းငုံ့ထားကြတယ်။",
    p: "Tight on the heads and shoulders of three figures in the front rank of the procession, "
      + "filling the frame side to side at eye height, shallow focus. ⚠️ EACH ONE WEARS A NARROW "
      + "WHITE CLOTH HEADBAND TAKEN TWICE ROUND THE HEAD AND A SQUARE OF PLAIN WHITE COTTON HANGING "
      + "DOWN FROM UNDER IT ACROSS THE WHOLE FACE FROM HAIRLINE TO CHIN, the cloth flat, smooth and "
      + "even with its weave visible. ⚠️ ALL THREE CHINS ARE DOWN CLOSE TO THE CHESTS. ⚠️ THE CLOTH "
      + "HANGS STRAIGHT AND STILL. Warm lantern light from above and across.",
    u: ["ဒါပေမယ့် ထူးဆန်းတာတစ်ခု ရှိတယ်။",
      "ပွဲလှည့်လာတဲ့ လူတွေအားလုံး ခေါင်းငုံ့ထားကြတယ်။",
      "မျက်နှာတွေကို မမြင်ရဘူး။"] },

  { t: "The Road Stays Quiet", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "feet", tm: "proc",
    proc: true,
    w: [],
    g: "**သူတို့လမ်းလျှောက်နေပေမယ့် ခြေသံ လုံးဝမကြားရဘူး။**",
    p: "Camera a few inches above the packed earth of the road, holding the bare feet and the "
      + "white hems of four procession figures mid-stride, the rest of them out of frame above. ⚠️ "
      + "THE FEET ARE ORDINARY BARE HUMAN FEET AND THE EARTH UNDER THEM IS FINE PALE DUST, SWEPT "
      + "SMOOTH AND EVEN. ⚠️ THE DUST LIES FLAT RIGHT UP TO EACH FOOT AND ITS SURFACE IS SMOOTH AND "
      + "CONTINUOUS ALL THE WAY ACROSS THE FRAME. Lantern light raking low across the ground, black "
      + "above.",
    u: ["ပြီးတော့—",
      "သူတို့လမ်းလျှောက်နေပေမယ့် ခြေသံ လုံးဝမကြားရဘူး။"] },

  { t: "The Puppet Lifts Its Head", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "ဇရပ်ပေါ်က အနက်ရောင်ရုပ်သေးက ခေါင်းမော့လာတယ်။ **“စတုတ္ထပွဲ… ရှင်ပြု…”**",
    p: "Level with the black marionette on the dark planks of the zayat platform, close enough "
      + "that it fills most of the frame, hanging from its wooden control bar with its strings "
      + "taut. ⚠️ ITS CARVED HEAD IS ALREADY TILTED BACK AND UP AND IS HELD THERE, THE SMOOTH BLACK "
      + "FACE TURNED TOWARDS THE TOP OF THE FRAME. ⚠️ ITS ARMS HANG STRAIGHT DOWN AT ITS SIDES AND "
      + "ITS FEET ARE CLEAR OF THE PLANKS. ⚠️ ONE CLAY OIL LAMP BURNS ON THE PLATFORM BESIDE IT. "
      + "Black past the lamp.",
    u: ["အဲဒီအချိန် ဇရပ်ပေါ်က အနက်ရောင်ရုပ်သေးက ခေါင်းမော့လာတယ်။",
      "“စတုတ္ထပွဲ…”",
      "“ရှင်ပြု…”"] },

  { t: "Eight in Front of the Zayat", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်", "ကိုဟန်ဇော်", "ဦးဘဦး", "သဇင်"],
    g: "ကျွန်တော်တို့ရှစ်ယောက်လုံး ဇရပ်ရှေ့မှာ စုနေကြတယ်။ သီဟဆိုတဲ့ ကျွန်တော်။ နန္ဒာ။",
    p: "⚠️ EIGHT PEOPLE STANDING ON THE BARE EARTH IN FRONT OF THE RAISED TIMBER ZAYAT, held at "
      + "chest height from in front, all eight complete, evenly spread and clear of one another: "
      + "Thiha in slate-grey, Nanda in teal-green, Ye Aung in the grey zip jacket, Ko Han Zaw in "
      + "the checked shirt, U Ba Oo in the off-white taikpon, Thazin in powder-blue, May Zin in the "
      + "white blouse and spectacles, Daw Khin Ma in mustard-yellow. ⚠️ ALL EIGHT FACE THE "
      + "PAVILION. ⚠️ CLAY OIL LAMPS BURN ALONG THE EDGE OF THE PLATFORM BEHIND THEM AND LIGHT ALL "
      + "EIGHT FACES THE SAME.",
    u: ["ကျွန်တော်တို့ရှစ်ယောက်လုံး ဇရပ်ရှေ့မှာ စုနေကြတယ်။",
      "သီဟဆိုတဲ့ ကျွန်တော်။",
      "နန္ဒာ။"] },

  { t: "The Names We Still Have", l: "ရွာလယ်ဇရပ်", k: "row", tm: "lamp",
    w: ["ရဲအောင်", "ကိုဟန်ဇော်", "ဦးဘဦး", "သဇင်"],
    g: "ရဲအောင်။ ကိုဟန်ဇော်။ ဦးဘဦး။ သဇင်။",
    p: "At chest height facing four people standing side by side in a row on the bare earth, each "
      + "one complete and separated from the next by clear space: ⚠️ YE AUNG IN THE PLAIN MID-GREY "
      + "ZIP JACKET WITH HIS HAIR COMBED SHARPLY TO ONE SIDE, KO HAN ZAW IN THE BLUE-AND-WHITE "
      + "CHECKED SHIRT OVER A WHITE VEST, U BA OO IN THE OFF-WHITE TAIKPON WITH FULL WHITE HAIR, "
      + "AND THAZIN IN THE PALE POWDER-BLUE BLOUSE WITH HER LONG BLACK HAIR LOOSE. ⚠️ ALL FOUR FACE "
      + "THE CAMERA AND ALL FOUR FACES ARE LEVEL AND LIT THE SAME BY OIL LAMPS OFF TO ONE SIDE. ⚠️ "
      + "NOBODY IS TOUCHING ANYBODY.",
    u: ["ရဲအောင်။",
      "ကိုဟန်ဇော်။",
      "ဦးဘဦး။",
      "သဇင်။"] },

  { t: "Twelve Came, Eight Are Here", l: "ရွာလယ်ဇရပ်", k: "high", tm: "lamp",
    count: true,
    w: ["မေဇင်", "ဒေါ်ခင်မာ"],
    g: "မေဇင်။ ဒေါ်ခင်မာ။ ပထမဆုံး ဒီရွာကို ရောက်လာတုန်းက လူဆယ့်နှစ်ယောက် ရှိခဲ့တယ်။ အခုတော့ ရှစ်ယောက်ပဲ ကျန်တော့တယ်။",
    p: "Camera above head height looking down on the bare swept earth in front of the zayat. ⚠️ "
      + "EIGHT PEOPLE STAND ON IT IN A LOOSE RING, each one complete and separated from the others "
      + "by clear ground, all of them in modern everyday Burmese clothes and seen from above, among "
      + "them a white collared blouse and a mustard-yellow blouse. ⚠️ THE RING IS WIDE AND THE "
      + "GROUND INSIDE IT IS EMPTY SWEPT EARTH. ⚠️ FOUR CLAY OIL LAMPS BURN ON THE EDGE OF THE "
      + "PLATFORM AT THE TOP OF THE FRAME. ⚠️ THERE ARE EIGHT PEOPLE IN THIS PICTURE AND THE GROUND "
      + "ROUND THEM IS BARE.",
    u: ["မေဇင်။",
      "ဒေါ်ခင်မာ။",
      "ပထမဆုံး ဒီရွာကို ရောက်လာတုန်းက လူဆယ့်နှစ်ယောက် ရှိခဲ့တယ်။",
      "အခုတော့ ရှစ်ယောက်ပဲ ကျန်တော့တယ်။"] },

  { t: "The Fourth Game Has Rules", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“ဒီပွဲမှာ မင်းတို့အားလုံး ရှင်ပြုလှည့်ပွဲနောက်ကို လိုက်ရမယ်…”**",
    p: "Level with the black marionette on the zayat platform, close enough that it fills most of "
      + "the frame, hanging from its wooden control bar. ⚠️ IT IS TURNED SQUARE TO THE CAMERA WITH "
      + "ITS CARVED FACE LEVEL AND ITS ARMS HANGING STRAIGHT DOWN. ⚠️ THE STRINGS RUN UP OUT OF THE "
      + "TOP OF THE FRAME AND ARE TAUT. ⚠️ BEHIND IT AND OUT OF FOCUS, THE DARK PLANKS OF THE "
      + "PLATFORM RUN AWAY AND THE AIR ABOVE THEM IS BLACK. One clay oil lamp burns low at the edge "
      + "of the frame.",
    u: ["ရုပ်သေးက စည်းကမ်းကို စတင်ကြေညာတယ်။",
      "“ဒီပွဲမှာ မင်းတို့အားလုံး ရှင်ပြုလှည့်ပွဲနောက်ကို လိုက်ရမယ်…”",
      "“ပွဲလှည့်တဲ့လမ်းမှာ နေရာသုံးနေရာ ရပ်မယ်…”"] },

  { t: "One True Thing at Each Stop", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်", "မေဇင်"],
    g: "“ရပ်တဲ့နေရာတိုင်းမှာ တစ်ယောက်ယောက်ရဲ့ အတိတ်က အမှန်တရားတစ်ခုကို မေးမယ်…”",
    p: "At chest height facing four people standing close together on the bare earth, all four "
      + "complete and clear of one another: Thiha in slate-grey, Nanda in teal-green, Ye Aung in "
      + "the grey zip jacket, May Zin in the white blouse and spectacles. ⚠️ ALL FOUR ARE FACING "
      + "THE SAME WAY, TOWARDS THE RAISED PLATFORM OUT OF FRAME, AND ALL FOUR FACES ARE LEVEL. ⚠️ "
      + "OIL LAMPS OFF TO ONE SIDE LIGHT ALL FOUR OF THEM THE SAME. The ground under them is bare "
      + "packed earth.",
    u: ["“ရပ်တဲ့နေရာတိုင်းမှာ တစ်ယောက်ယောက်ရဲ့ အတိတ်က အမှန်တရားတစ်ခုကို မေးမယ်…”",
      "“မေးခံရတဲ့သူက အမှန်အတိုင်း ဖြေရမယ်…”"] },

  { t: "What Happens If I Lie", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ရဲအောင်"],
    g: "ရဲအောင်က မေးတယ်။ “လိမ်ရင် ဘာဖြစ်မလဲ?”",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HE IS THE MAN "
      + "IN THE PLAIN MID-GREY ZIP JACKET OVER A DARK T-SHIRT, his short hair combed sharply to one "
      + "side and his square face clean-shaven. ⚠️ HIS CHIN IS UP AND HIS EYES ARE OPEN AND LEVEL. "
      + "⚠️ ONE SHOULDER OF SOMEBODY IN A PALE BLOUSE SITS SOFT AND OUT OF FOCUS AT THE EDGE OF THE "
      + "FRAME. Warm oil lamp light on one side of his face, black behind him.",
    u: ["ရဲအောင်က မေးတယ်။",
      "“လိမ်ရင် ဘာဖြစ်မလဲ?”",
      "ရုပ်သေးက ဖြည်းဖြည်း ပြန်ဖြေတယ်။"] },

  { t: "Until the Third Drum", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“ပွဲလှည့်သံ သုံးချက်ပြန်မြည်တဲ့အထိ အမှန်မပြောရင် အကြွေးဆပ်ရမယ်…”**",
    p: "Level with the black marionette, close enough that it fills most of the frame. ⚠️ IT HANGS "
      + "STRAIGHT DOWN FROM ITS CONTROL BAR WITH ITS CARVED FACE TURNED A LITTLE TO ONE SIDE AND "
      + "HELD THERE. ⚠️ THE TARNISHED SILVER THREAD AT THE HEMS OF ITS BLACKENED SILK COSTUME "
      + "CATCHES THE LAMP AND THE REST OF IT IS DEAD MATT BLACK. ⚠️ ITS CARVED WOODEN JOINTS AT THE "
      + "SHOULDERS AND ELBOWS ARE PLAINLY VISIBLE AND ITS WOODEN HANDS ARE OPEN AND EMPTY. Warm "
      + "light from one side.",
    u: ["“ပွဲလှည့်သံ သုံးချက်ပြန်မြည်တဲ့အထိ အမှန်မပြောရင် အကြွေးဆပ်ရမယ်…”",
      "ပြီးတော့—",
      "“ပွဲလှည့်နေစဉ် သတ်မှတ်ထားတဲ့လမ်းကနေ ဘယ်သူမှ မထွက်ရဘူး…”"] },

  { t: "Two Lines on the Earth", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "line", tm: "proc",
    lines: true,
    w: [],
    g: "ခုနက မရှိခဲ့တဲ့ အဖြူရောင်မျဉ်းနှစ်ကြောင်းက လမ်းရဲ့တစ်ဖက်တစ်ချက်မှာ ပေါ်လာတယ်။",
    p: "Camera a hand's width above the packed earth, square across one white line on the ground, "
      + "the line running from the bottom of the frame up into the distance. ⚠️ IT IS A HAND'S "
      + "WIDTH ACROSS AND LAID IN DRY WHITE POWDER, its edges a little ragged where the powder has "
      + "spread into the dust. ⚠️ THE SWEPT EARTH OF THE ROAD LIES ON ONE SIDE OF IT AND ORDINARY "
      + "DARK EARTH LIES ON THE OTHER. ⚠️ THERE IS NOBODY IN THE PICTURE. Lantern light raking low "
      + "across the ground.",
    u: ["“ထွက်တဲ့သူကို ပွဲလှည့်သူတွေက ခေါ်သွားမယ်…”",
      "ကျွန်တော် လမ်းမကြီးဘက်ကို ကြည့်လိုက်တယ်။",
      "ခုနက မရှိခဲ့တဲ့ အဖြူရောင်မျဉ်းနှစ်ကြောင်းက လမ်းရဲ့တစ်ဖက်တစ်ချက်မှာ ပေါ်လာတယ်။"] },

  { t: "Three Truths to the Monastery", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "**“အမှန်တရားသုံးခု ပြည့်မှ ဘုန်းကြီးကျောင်းကို ရောက်မယ်…”**",
    p: "Level with the black marionette, close enough that it fills most of the frame, hanging "
      + "from its control bar with its strings taut. ⚠️ ITS CARVED HEAD IS TURNED SO THE SMOOTH "
      + "BLACK FACE LOOKS STRAIGHT OUT OF THE FRAME AT THE CAMERA. ⚠️ THE STIFF POINTED HEADDRESS "
      + "AND THE SHORT CAPE OVER ITS SHOULDERS ARE THE SAME DEAD BLACK AS THE REST OF IT. ⚠️ ITS "
      + "FEET HANG CLEAR OF THE PLANKS. Warm light close in on the carving, solid black behind it.",
    u: ["ရုပ်သေးက နောက်ဆုံးပြောတယ်။",
      "“အမှန်တရားသုံးခု ပြည့်မှ ဘုန်းကြီးကျောင်းကို ရောက်မယ်…”"] },

  { t: "It Stops in Front of Us", l: "ရွာလယ်လမ်းမ", k: "horse", tm: "proc",
    proc: true, lines: true,
    w: ["ရှင်လောင်း"],
    g: "ပွဲလှည့်အဖွဲ့က ကျွန်တော်တို့ရှေ့မှာ ရပ်လိုက်တယ်။ အလယ်မှာ ရှင်လောင်းဝတ်စုံဝတ်ထားတဲ့ ကလေးတစ်ယောက် မြင်းပေါ်ထိုင်နေတယ်။",
    p: "At chest height square to the side of the standing horse in the middle of the road, "
      + "holding the boy on it and the horse's head and shoulders. ⚠️ THE BOY SITS UPRIGHT AND "
      + "STILL IN HIS RED AND GOLD SHINPYU COSTUME WITH BOTH HANDS ON THE FRONT OF THE SADDLE. ⚠️ "
      + "THE HANGING GOLD FRINGE OF THE LARGE CEREMONIAL UMBRELLA HELD BEHIND HIM CROSSES THE UPPER "
      + "HALF OF HIS FACE AND LEAVES HIS MOUTH AND CHIN CLEAR. ⚠️ THE HORSE'S HEAD IS LOW AND "
      + "STILL. ⚠️ WHITE-CLOTHED FIGURES STAND BEHIND THEM, SOFT AND OUT OF FOCUS. Warm uneven "
      + "lantern light.",
    u: ["အဲဒီအချိန် ပွဲလှည့်အဖွဲ့က ကျွန်တော်တို့ရှေ့မှာ ရပ်လိုက်တယ်။",
      "အလယ်မှာ ရှင်လောင်းဝတ်စုံဝတ်ထားတဲ့ ကလေးတစ်ယောက် မြင်းပေါ်ထိုင်နေတယ်။",
      "သူ့မျက်နှာကို ရွှေထီးကြီးက ကွယ်ထားတယ်။"] },

  { t: "Come. It Will Be Light Soon", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "insert", tm: "proc",
    proc: true,
    w: ["ရှင်လောင်း"],
    g: "ကလေးက ကျွန်တော်တို့ဘက်ကို ခေါင်းလှည့်လာတယ်။ **“လာကြလေ… မိုးလင်းတော့မယ်…”**",
    p: "Tight on the lower half of the boy's face filling the frame, taken at his height from in "
      + "front, shallow focus. ⚠️ THE HANGING GOLD FRINGE OF THE UMBRELLA CROSSES THE FRAME ABOVE "
      + "HIS MOUTH AND THE SKIN BELOW IT IS A CHILD'S SKIN WITH A ROUND PATCH OF THANAKA ON THE "
      + "VISIBLE CHEEK. ⚠️ HIS LIPS ARE PARTED AND HIS CHIN IS LEVEL AND TURNED TOWARDS THE CAMERA. "
      + "⚠️ THE STIFF GOLD COLLAR OF THE COSTUME SITS ACROSS THE BOTTOM OF THE FRAME. Warm uneven "
      + "lantern light, dark past him.",
    u: ["ကလေးက ကျွန်တော်တို့ဘက်ကို ခေါင်းလှည့်လာတယ်။",
      "ပြီးတော့ တိုးတိုးလေး ပြောလိုက်တယ်။",
      "“လာကြလေ… မိုးလင်းတော့မယ်…”"] },

  { t: "Eight Fall In Behind", l: "ရွာလယ်လမ်းမ", k: "follow", tm: "proc",
    proc: true, lines: true, hidden: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး"],
    g: "ပွဲလှည့်အဖွဲ့ စတင်ထွက်ခွာတယ်။ ကျွန်တော်တို့ ရှစ်ယောက်လည်း နောက်က လိုက်သွားကြတယ်။",
    p: "At chest height in the road behind the procession, holding the backs of the walkers and "
      + "the gold umbrellas going away down the road. ⚠️ BETWEEN THE CAMERA AND THEM, SEEN FROM "
      + "BEHIND, THREE MEMBERS OF THE GROUP OF STRANGERS WALK IN MODERN EVERYDAY BURMESE CLOTHES — "
      + "a slate-grey shirt, a teal-green blouse and an off-white taikpon jacket — all three "
      + "complete and clear of one another. ⚠️ THE WHITE LINES RUN ALONG BOTH SIDES OF THE ROAD "
      + "PAST THEM AND LIT PAPER LANTERNS RUN OVERHEAD. Warm uneven lantern light.",
    u: ["ပွဲလှည့်အဖွဲ့ စတင်ထွက်ခွာတယ်။",
      "ကျွန်တော်တို့ ရှစ်ယောက်လည်း နောက်က လိုက်သွားကြတယ်။",
      "ဘေးနှစ်ဖက်မှာ ရိုးရာမီးပုံးတွေ တန်းစီလင်းနေတယ်။"] },

  { t: "Drums and Cymbals", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    proc: true, lines: true,
    w: ["သဇင်", "ဒေါ်ခင်မာ"],
    g: "အိုးစည်သံ၊ လင်းကွင်းသံတွေ ဆူညံနေတယ်။ ဒါပေမယ့် ဘယ်သူမှ စကားမပြောကြဘူး။",
    p: "At chest height holding two women walking side by side in the road, both complete and a "
      + "little apart: ⚠️ THAZIN IN THE PALE POWDER-BLUE BLOUSE WITH HER LONG BLACK HAIR LOOSE AND "
      + "DAW KHIN MA IN THE MUSTARD-YELLOW BLOUSE WITH THANAKA ON HER CHEEKS. ⚠️ BOTH FACE THE SAME "
      + "WAY, DOWN THE ROAD, AND BOTH MOUTHS ARE CLOSED. ⚠️ LIT COLOURED PAPER LANTERNS RUN IN TWO "
      + "LINES OVERHEAD AND THE WHITE LINE ON THE GROUND RUNS PAST THEIR FEET. Warm uneven lantern "
      + "light from above.",
    u: ["အိုးစည်သံ၊ လင်းကွင်းသံတွေ ဆူညံနေတယ်။",
      "ဒါပေမယ့် ဘယ်သူမှ စကားမပြောကြဘူး။"] },

  { t: "May Zin Leans In", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    proc: true, lines: true,
    w: ["သီဟ", "မေဇင်"],
    g: "“သီဟ… ရှေ့က လူတွေကို သတိထားမိလား?”",
    p: "At chest height holding two people close together in the road in profile: ⚠️ MAY ZIN IN "
      + "THE CRISP WHITE COLLARED BLOUSE AND ROUND THIN-RIMMED SPECTACLES, HER FACE CLOSE TO "
      + "THIHA'S EAR, AND THIHA IN THE SLATE-GREY SHIRT WITH HIS HEAD TURNED TOWARDS HER. ⚠️ HER "
      + "LIPS ARE PARTED AND HIS EYES ARE ON HER. ⚠️ BEHIND THEM AND WELL OUT OF FOCUS, WHITE "
      + "SHAPES AND GOLD UMBRELLAS FILL THE ROAD. Warm lantern light from above, both faces lit the "
      + "same.",
    u: ["ခဏကြာတော့ မေဇင်က ကျွန်တော့်နားကို ကပ်ပြီး တိုးတိုးပြောတယ်။",
      "“သီဟ… ရှေ့က လူတွေကို သတိထားမိလား?”",
      "“ဘာဖြစ်လို့လဲ?”"] },

  { t: "The Band Across the Road", l: "ရွာလယ်လမ်းမ", k: "feet", tm: "proc",
    proc: true, hidden: true,
    w: [],
    g: "“သူတို့အားလုံး ခြေထောက်တွေ မမြင်ရဘူး…”",
    p: "Camera a few inches above the road, holding the lower half of five procession figures "
      + "across the frame. ⚠️ A LOW FLAT BAND OF THIN WHITE GROUND MIST LIES ACROSS THE ROAD AT "
      + "KNEE HEIGHT WITH A STRAIGHT EVEN TOP EDGE, AND ALL FIVE OF THEM ARE CLEAR AND SHARP FROM "
      + "THE KNEE UP AND DISSOLVE INTO THE FLAT WHITE BELOW IT. ⚠️ THE WHITE HEMS OF THEIR CLOTHES "
      + "GO DOWN INTO THE BAND AND END IN IT. ⚠️ THE AIR ABOVE THE BAND IS COMPLETELY CLEAR. "
      + "Lantern light across the white.",
    u: ["“သူတို့အားလုံး ခြေထောက်တွေ မမြင်ရဘူး…”",
      "ကျွန်တော် သေချာကြည့်လိုက်တယ်။"] },

  { t: "Walking in the Air", l: "ရွာလယ်လမ်းမ", k: "wide", tm: "proc",
    proc: true, hidden: true, lines: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်နေတဲ့ လူတွေရဲ့ ခြေထောက်အောက်ပိုင်းကို မြူခိုးတွေက ဖုံးထားတယ်။",
    p: "At chest height far enough back to hold the whole width of the road and twenty procession "
      + "figures in it. ⚠️ EVERY ONE OF THEM IS SHARP AND COMPLETE FROM THE KNEE UP IN OFF-WHITE "
      + "FESTIVAL CLOTHES WITH A WHITE CLOTH OVER THE FACE, AND EVERY ONE OF THEM ENDS AT THE SAME "
      + "FLAT WHITE LINE ACROSS THE ROAD. ⚠️ GOLD UMBRELLAS STAND ABOVE THEM AND LIT LANTERNS RUN "
      + "OVERHEAD. ⚠️ THE TOP EDGE OF THE WHITE BAND IS STRAIGHT AND LEVEL ALL THE WAY ACROSS AND "
      + "THE AIR ABOVE IT IS COMPLETELY CLEAR. Warm uneven lantern light.",
    u: ["တကယ်ပဲ။",
      "ပွဲလှည့်နေတဲ့ လူတွေရဲ့ ခြေထောက်အောက်ပိုင်းကို မြူခိုးတွေက ဖုံးထားတယ်။",
      "သူတို့ဟာ မြေပြင်ပေါ်မှာ လျှောက်နေတာထက် လေထဲမှာ ရွေ့နေသလိုပဲ။"] },

  { t: "The Drums Stop", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "proc", tm: "proc",
    proc: true, hidden: true, lines: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ကျွန်တော် ကြက်သီးထသွားတယ်။ အဲဒီအချိန်မှာပဲ အိုးစည်သံတွေ ရုတ်တရက် ရပ်သွားတယ်။",
    p: "At chest height in the road facing the procession, far enough back to hold the front rank "
      + "and the umbrellas above. ⚠️ EVERY FIGURE IS STOPPED SQUARE AND STILL WITH BOTH ARMS DOWN "
      + "AND THE HEAD BOWED, AND THEY ARE ALL AT EXACTLY THE SAME ANGLE TO THE CAMERA. ⚠️ THE GOLD "
      + "UMBRELLAS STAND UPRIGHT AND LEVEL ABOVE THEM. ⚠️ THE WHITE BAND LIES FLAT ACROSS THE ROAD "
      + "AT KNEE HEIGHT AND ITS TOP EDGE IS STRAIGHT. Warm uneven lantern light, deep shadow "
      + "between the pools.",
    u: ["ကျွန်တော် ကြက်သီးထသွားတယ်။",
      "အဲဒီအချိန်မှာပဲ အိုးစည်သံတွေ ရုတ်တရက် ရပ်သွားတယ်။",
      "ပွဲလှည့်အဖွဲ့တစ်ခုလုံး တစ်ပြိုင်တည်း ရပ်လိုက်ကြတယ်။"] },

  { t: "The First Stop", c: [[1, "stinger"]], l: "ညောင်ပင်ကြီး", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပထမဆုံး ရပ်နားတဲ့နေရာ။ ရွာထိပ်က ညောင်ပင်ကြီးအောက်။",
    p: "At chest height far enough back to hold the whole banyan and the ground under it. ⚠️ THE "
      + "HUGE FLUTED TRUNK AND ITS HANGING AERIAL ROOTS FILL THE LEFT OF THE FRAME AND THE LOW "
      + "WHITEWASHED BRICK PLATFORM RUNS ROUND ITS FOOT. ⚠️ THE PROCESSION STANDS STOPPED ON THE "
      + "EARTH BENEATH THE BRANCHES, twenty figures in off-white with gold umbrellas upright among "
      + "them, all of them still and facing one way. ⚠️ THE SPACE BETWEEN THE HANGING ROOTS BEHIND "
      + "THEM IS DEEP BLACK. Lantern light on the white cloth, the canopy above it black.",
    u: ["ပထမဆုံး ရပ်နားတဲ့နေရာ။",
      "ရွာထိပ်က ညောင်ပင်ကြီးအောက်။",
      "ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "The First Truth: Ko Han Zaw", l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "“ပထမအမှန်တရား…” **“ကိုဟန်ဇော်…”** — ကိုဟန်ဇော်ရဲ့မျက်နှာ ချက်ချင်း ပျက်သွားတယ်။",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, square to the camera. ⚠️ HE IS THE "
      + "THICKSET MAN IN THE BLUE-AND-WHITE CHECKED SHIRT WORN OPEN OVER A WHITE VEST, with a short "
      + "coarse stubble beard along his jaw and his hair cut short and receding at the temples. ⚠️ "
      + "HIS EYES ARE WIDE AND HIS MOUTH IS OPEN AND THE SKIN OF HIS FACE IS SLACK. ⚠️ BEHIND HIM "
      + "AND WELL OUT OF FOCUS, WHITE SHAPES AND HANGING ROOTS. Warm lantern light on his face, "
      + "black behind.",
    u: ["“ပထမအမှန်တရား…”",
      "“ကိုဟန်ဇော်…”",
      "ကိုဟန်ဇော်ရဲ့မျက်နှာ ချက်ချင်း ပျက်သွားတယ်။"] },

  { t: "Why Me", l: "ညောင်ပင်ကြီး", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ကိုဟန်ဇော်", "ပွဲလှည့်သူ"],
    g: "“ဘာ… ဘာလို့ ငါလဲ?” — ပွဲလှည့်အဖွဲ့ထဲက လူတစ်ယောက် ရှေ့ကိုထွက်လာတယ်။",
    p: "At chest height holding two figures facing each other in profile under the banyan, a pace "
      + "apart and both complete: ⚠️ KO HAN ZAW IN THE CHECKED SHIRT ON THE LEFT WITH HIS CHIN UP, "
      + "AND ONE PROCESSION FIGURE IN OFF-WHITE ON THE RIGHT, STANDING CLEAR OF THE RANK BEHIND IT "
      + "WITH ITS HEAD BOWED AND ITS ARMS AT ITS SIDES. ⚠️ THE GROUND BETWEEN THEM IS BARE SWEPT "
      + "EARTH. ⚠️ THE REST OF THE PROCESSION STANDS BEHIND IT, SOFT AND OUT OF FOCUS. Warm lantern "
      + "light on both of them.",
    u: ["“ဘာ… ဘာလို့ ငါလဲ?”",
      "ပွဲလှည့်အဖွဲ့ထဲက လူတစ်ယောက် ရှေ့ကိုထွက်လာတယ်။"] },

  { t: "White Headband, White Cloth", l: "ညောင်ပင်ကြီး", k: "insert", tm: "proc",
    proc: true,
    w: ["ပွဲလှည့်သူ"],
    g: "သူ့ခေါင်းမှာ အဖြူရောင်ခေါင်းပေါင်း စည်းထားတယ်။ မျက်နှာကိုတော့ အဝတ်ဖြူနဲ့ ဖုံးထားတယ်။",
    p: "Tight on the head and shoulders of one procession figure filling the frame at eye height, "
      + "shallow focus. ⚠️ A NARROW WHITE CLOTH HEADBAND IS TAKEN TWICE ROUND THE HEAD AND ITS END "
      + "IS TUCKED IN. ⚠️ A SQUARE OF PLAIN WHITE COTTON HANGS DOWN FROM UNDER IT ACROSS THE WHOLE "
      + "FACE FROM HAIRLINE TO CHIN, the cloth flat, smooth and even, its loose lower edge clear of "
      + "the collar and its weave visible. ⚠️ THE COLLARLESS OFF-WHITE JACKET SITS AT THE BOTTOM OF "
      + "THE FRAME. Warm lantern light raking across the cloth.",
    u: ["သူ့ခေါင်းမှာ အဖြူရောင်ခေါင်းပေါင်း စည်းထားတယ်။",
      "မျက်နှာကိုတော့ အဝတ်ဖြူနဲ့ ဖုံးထားတယ်။",
      "သူက ကိုဟန်ဇော်ရှေ့မှာ ရပ်ပြီး မေးလိုက်တယ်။"] },

  { t: "Who Killed Tun Myat", c: [[1, "bigstinger"]], l: "ညောင်ပင်ကြီး", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ကိုဟန်ဇော်", "ပွဲလှည့်သူ"],
    g: "**“ထွန်းမြတ်ကို ဘယ်သူသတ်ခဲ့တာလဲ?”** — ကိုဟန်ဇော် တုန်သွားတယ်။",
    p: "At chest height holding the same two figures facing each other in profile under the "
      + "banyan, closer now and both complete. ⚠️ THE PROCESSION FIGURE STANDS SQUARE AND STILL "
      + "WITH ITS HEAD BOWED AND THE WHITE CLOTH HANGING FLAT OVER ITS FACE. ⚠️ KO HAN ZAW'S HEAD "
      + "IS DRAWN BACK ON HIS NECK AND HIS SHOULDERS ARE UP AND HIS EYES ARE FIXED ON THE CLOTH. ⚠️ "
      + "BOTH OF THEM STAND SQUARELY ON THE BARE EARTH AND NEITHER IS TOUCHING THE OTHER. Warm "
      + "lantern light, black behind.",
    u: ["“ထွန်းမြတ်ကို ဘယ်သူသတ်ခဲ့တာလဲ?”",
      "ကိုဟန်ဇော် တုန်သွားတယ်။"] },

  { t: "We All Knew About This", l: "ညောင်ပင်ကြီး", k: "group", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ဒုတိယပွဲမှာ သေဆုံးသွားတဲ့ ကိုထွန်းမြတ်။ ကျွန်တော်တို့အားလုံး ဒီအကြောင်းကို သိနေကြတယ်။",
    p: "⚠️ SEVEN PEOPLE STANDING IN A LOOSE GROUP ON THE EARTH UNDER THE BANYAN, held at chest "
      + "height from in front, all seven complete and clear of one another: Thiha in slate-grey, "
      + "Nanda in teal-green, Ye Aung in the grey zip jacket, U Ba Oo in the off-white taikpon, "
      + "Thazin in powder-blue, May Zin in the white blouse and spectacles, Daw Khin Ma in "
      + "mustard-yellow. ⚠️ ALL SEVEN ARE TURNED THE SAME WAY, TOWARDS SOMETHING OUT OF FRAME, AND "
      + "EVERY FACE IS LIT THE SAME. ⚠️ THERE ARE SEVEN PEOPLE IN THIS PICTURE. Lantern light from "
      + "above, roots black behind them.",
    u: ["ဒုတိယပွဲမှာ သေဆုံးသွားတဲ့ ကိုထွန်းမြတ်။",
      "ကျွန်တော်တို့အားလုံး ဒီအကြောင်းကို သိနေကြတယ်။",
      "ရဲအောင်က ပြောတယ်။"] },

  { t: "I Called Him to Warn Him", l: "ညောင်ပင်ကြီး", k: "two", tm: "proc",
    w: ["ရဲအောင်", "ကိုဟန်ဇော်"],
    g: "“ဟန်ဇော်… မင်း သူ့နာမည်ကို တမင်အော်ခေါ်ခဲ့တာ မဟုတ်လား?” — “မဟုတ်ဘူး! ငါ သူ့ကို သတိပေးဖို့ ခေါ်ခဲ့တာ!”",
    p: "At chest height holding two men facing each other in profile under the banyan, a pace "
      + "apart and both complete: ⚠️ YE AUNG IN THE MID-GREY ZIP JACKET ON THE LEFT, HIS CHIN LEVEL "
      + "AND HIS EYES ON THE OTHER MAN, AND KO HAN ZAW IN THE CHECKED SHIRT ON THE RIGHT WITH HIS "
      + "MOUTH OPEN AND BOTH HANDS HALF RAISED AND OPEN IN FRONT OF HIS CHEST. ⚠️ NEITHER OF THEM "
      + "IS TOUCHING THE OTHER. ⚠️ BARE SWEPT EARTH UNDER THEM AND BLACK BETWEEN THE ROOTS BEHIND. "
      + "Warm lantern light on both.",
    u: ["“ဟန်ဇော်… မင်း သူ့နာမည်ကို တမင်အော်ခေါ်ခဲ့တာ မဟုတ်လား?”",
      "ကိုဟန်ဇော်က ချက်ချင်း ပြန်ဖြေတယ်။",
      "“မဟုတ်ဘူး! ငါ သူ့ကို သတိပေးဖို့ ခေါ်ခဲ့တာ!”"] },

  { t: "One Drum", l: "ညောင်ပင်ကြီး", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "**ဒုံး!** — အိုးစည်သံတစ်ချက် ကျယ်ကျယ်မြည်သွားတယ်။",
    p: "At chest height far enough back to hold the banyan and the stopped procession under it. ⚠️ "
      + "THE FIGURES IN OFF-WHITE STAND IN THEIR RANKS WITH GOLD UMBRELLAS UPRIGHT AMONG THEM, ALL "
      + "STILL AND ALL FACING ONE WAY. ⚠️ ON THE NEAR SIDE OF THEM AND SMALL IN THE FRAME, ONE MAN "
      + "IN A BLUE-AND-WHITE CHECKED SHIRT STANDS ALONE ON THE BARE EARTH. ⚠️ THE CANOPY AND THE "
      + "HANGING ROOTS ABOVE THEM ARE BLACK. Lantern light on the white cloth and the gold, black "
      + "above it.",
    u: ["အဲဒီအချိန်—",
      "ဒုံး!",
      "အိုးစည်သံတစ်ချက် ကျယ်ကျယ်မြည်သွားတယ်။"] },

  { t: "The Line Under His Feet", c: [[1, "stinger"]], l: "ညောင်ပင်ကြီး", k: "line", tm: "proc",
    lines: true,
    w: [],
    g: "ကိုဟန်ဇော်ရဲ့ခြေထောက်အောက်က အဖြူရောင်မျဉ်းဟာ အနက်ရောင်ပြောင်းသွားတယ်။",
    p: "Camera a hand's width above the packed earth, square across one line on the ground running "
      + "from the bottom of the frame up into the distance. ⚠️ THE NEAR PART OF THE LINE IS DRY "
      + "WHITE POWDER AND THE FAR PART OF THE SAME LINE IS DEAD MATT BLACK POWDER, and the change "
      + "from one to the other happens at one clean edge across it. ⚠️ A PAIR OF RUBBER SLIPPERS "
      + "AND TWO BARE ANKLES STAND ON THE ROAD SIDE OF IT AT THE TOP OF THE FRAME. ⚠️ THE EARTH "
      + "ROUND BOTH IS SMOOTH AND EVEN. Lantern light raking low across the ground.",
    u: ["ကိုဟန်ဇော်ရဲ့ခြေထောက်အောက်က အဖြူရောင်မျဉ်းဟာ အနက်ရောင်ပြောင်းသွားတယ်။",
      "ပြီးတော့ ညောင်ပင်အောက်ကနေ အသံတစ်သံ ထွက်လာတယ်။"] },

  { t: "Han Zaw Steps Back", l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "“ဟန်ဇော်…” — ကိုဟန်ဇော် နောက်ဆုတ်လိုက်တယ်။ ကျွန်တော်လည်း လန့်သွားတယ်။",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, his face turned away from the "
      + "camera towards the dark under the banyan. ⚠️ HIS CHIN IS DOWN AND HIS EYES ARE WIDE AND "
      + "FIXED ON SOMETHING LOW AND FAR BACK. ⚠️ THE TENDONS STAND OUT IN HIS NECK AND HIS JAW IS "
      + "SET. ⚠️ THE STUBBLE ALONG HIS JAW AND THE OPEN COLLAR OF THE CHECKED SHIRT ARE SHARP. ⚠️ "
      + "BEHIND HIM THE FRAME IS HANGING ROOTS AND BLACK. Warm lantern light on one side of his "
      + "face.",
    u: ["“ဟန်ဇော်…”",
      "ကိုဟန်ဇော် နောက်ဆုတ်လိုက်တယ်။",
      "ကျွန်တော်လည်း လန့်သွားတယ်။"] },

  { t: "That Was His Voice", c: [[1, "bigstinger"]], l: "ညောင်ပင်ကြီး", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "ဘာလို့လဲဆိုတော့ အဲဒီအသံက— **ကိုထွန်းမြတ်ရဲ့အသံ။**",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HE IS THE "
      + "LEAN MAN IN THE SLATE-GREY SHIRT WITH SHORT NEAT HAIR AND ONE SMALL PALE HEALED SCAR ABOVE "
      + "HIS LEFT EYEBROW. ⚠️ HIS EYES ARE WIDE OPEN AND HIS LIPS ARE PARTED AND HIS HEAD IS TURNED "
      + "A LITTLE TO ONE SIDE. ⚠️ THE SKIN OF HIS FACE IS TIGHT ACROSS THE CHEEKBONES. ⚠️ BEHIND "
      + "HIM AND FAR OUT OF FOCUS, HANGING ROOTS AND A FEW WHITE SHAPES. Warm lantern light on his "
      + "face, black behind.",
    u: ["ဘာလို့လဲဆိုတော့ အဲဒီအသံက—",
      "ကိုထွန်းမြတ်ရဲ့အသံ။"] },

  { t: "He Shakes His Head", l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "“မင်း ငါ့နာမည်ကို ဘာလို့ အော်ခဲ့တာလဲ?” — “မဟုတ်ဘူး… ငါ မရည်ရွယ်ဘူး…”",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, his head turned a little away. ⚠️ "
      + "HIS CHIN IS DOWN AND TO ONE SIDE AND HIS EYES ARE SCREWED HALF SHUT. ⚠️ HIS MOUTH IS OPEN "
      + "AND THE LINES ROUND IT ARE DEEP. ⚠️ ONE OF HIS BROAD HANDS IS UP AT THE EDGE OF THE FRAME, "
      + "OPEN AND FLAT, PALM OUT. ⚠️ BEHIND HIM AND OUT OF FOCUS, THE BLACK UNDER THE BANYAN. Warm "
      + "lantern light from one side, hard shadow down the other half of his face.",
    u: ["“မင်း ငါ့နာမည်ကို ဘာလို့ အော်ခဲ့တာလဲ?”",
      "ကိုဟန်ဇော်က ခေါင်းခါနေတယ်။",
      "“မဟုတ်ဘူး… ငါ မရည်ရွယ်ဘူး…”"] },

  { t: "A Shape Under the Banyan", l: "ညောင်ပင်ကြီး", k: "tree", tm: "dark",
    w: [],
    g: "**ဒုံး!** — ညောင်ပင်အောက်မှာ အနက်ရောင်လူရိပ်တစ်ခု ပေါ်လာတယ်။",
    p: "At chest height facing the foot of the banyan, the hanging roots coming down across the "
      + "frame and the space between them filling the back of it. ⚠️ FAR BACK AMONG THE ROOTS AND "
      + "LOW DOWN THERE IS ONE UPRIGHT DARKER SHAPE ABOUT THE SIZE AND PROPORTION OF A STANDING "
      + "MAN, its edges soft and its surface the same black as the ground behind it. ⚠️ THE ROOTS "
      + "IN FRONT OF IT ARE SHARP AND LIT. ⚠️ THE LOW WHITEWASHED BRICK PLATFORM RUNS ACROSS THE "
      + "BOTTOM OF THE FRAME. Only a thin wash of light reaches the roots, and nothing reaches the "
      + "shape.",
    u: ["ဒုံး!",
      "ဒုတိယအိုးစည်သံ မြည်လာတယ်။",
      "ညောင်ပင်အောက်မှာ အနက်ရောင်လူရိပ်တစ်ခု ပေါ်လာတယ်။"] },

  { t: "Tun Myat", c: [[1, "bigstinger"]], l: "ညောင်ပင်ကြီး", k: "tree", tm: "proc",
    ghost: true,
    w: ["ထွန်းမြတ်"],
    g: "လူရိပ်က တဖြည်းဖြည်း ရှင်းလာတယ်။ **ကိုထွန်းမြတ်။**",
    p: "At chest height facing the foot of the banyan, the hanging roots down both sides of the "
      + "frame. ⚠️ ONE MAN STANDS IN THE MIDDLE OF THE FRAME ON THE BARE EARTH, HEAVY-SET AND "
      + "POWERFULLY BUILT WITH BROAD SHOULDERS AND THICK FOREARMS, IN A DARK OLIVE-GREEN WORK SHIRT "
      + "WITH THE SLEEVES ROLLED ABOVE THE ELBOW AND A DARK CHECKED LONGYI HITCHED UP, his hair "
      + "cropped very short and his jaw square and clean-shaven. ⚠️ HIS ARMS HANG AT HIS SIDES AND "
      + "HIS FEET ARE PLANTED. ⚠️ HE IS LIT BY THE SAME LANTERN LIGHT AS THE ROOTS AROUND HIM. The "
      + "canopy above him is black.",
    u: ["လူရိပ်က တဖြည်းဖြည်း ရှင်းလာတယ်။",
      "ကိုထွန်းမြတ်။",
      "သူ့မျက်နှာက ဖြူဖပ်ဖြူရော်ဖြစ်နေတယ်။"] },

  { t: "I Trusted You", c: [[1, "stinger"]], l: "ညောင်ပင်ကြီး", k: "two", tm: "proc",
    ghost: true,
    w: ["ထွန်းမြတ်", "ကိုဟန်ဇော်"],
    g: "သူ့မျက်လုံးတွေက ကိုဟန်ဇော်ကို စိုက်ကြည့်နေတယ်။ “ငါ မင်းကို ယုံခဲ့တယ်…”",
    p: "At chest height holding two men facing each other in profile under the banyan, several "
      + "paces apart and both complete: ⚠️ TUN MYAT IN THE OLIVE-GREEN WORK SHIRT ON THE LEFT, "
      + "STILL AND SQUARE, HIS EYES LEVEL ON THE OTHER MAN, AND KO HAN ZAW IN THE CHECKED SHIRT ON "
      + "THE RIGHT WITH HIS HEAD DRAWN BACK. ⚠️ THE BARE EARTH BETWEEN THEM IS EMPTY AND SWEPT. ⚠️ "
      + "NEITHER OF THEM IS TOUCHING THE OTHER. ⚠️ BOTH ARE LIT BY THE SAME LANTERN LIGHT FROM "
      + "ABOVE AND TO ONE SIDE.",
    u: ["သူ့မျက်လုံးတွေက ကိုဟန်ဇော်ကို စိုက်ကြည့်နေတယ်။",
      "“ငါ မင်းကို ယုံခဲ့တယ်…”",
      "ကိုဟန်ဇော်က အသည်းအသန် ပြန်ပြောတယ်။"] },

  { t: "Forgive Me", l: "ညောင်ပင်ကြီး", k: "two", tm: "proc",
    ghost: true,
    w: ["ထွန်းမြတ်", "ကိုဟန်ဇော်"],
    g: "“ငါ့ကို ခွင့်လွှတ်ပါကွာ!” — ဒါပေမယ့် လူရိပ်က တစ်လှမ်းချင်း နီးလာတယ်။",
    p: "At chest height holding the same two men under the banyan, closer together now, both "
      + "complete and a pace and a half apart. ⚠️ KO HAN ZAW IS LOWER IN THE FRAME WITH BOTH KNEES "
      + "ON THE BARE EARTH AND BOTH HANDS TOGETHER AND RAISED IN FRONT OF HIS CHEST, HIS FACE "
      + "TURNED UP. ⚠️ TUN MYAT STANDS SQUARE ABOVE HIM WITH HIS ARMS AT HIS SIDES AND HIS FACE "
      + "LEVEL. ⚠️ THE GROUND BETWEEN THEM IS CLEAN SWEPT EARTH AND NEITHER IS TOUCHING THE OTHER. "
      + "Lantern light on both faces.",
    u: ["“ငါ့ကို ခွင့်လွှတ်ပါကွာ!”",
      "ဒါပေမယ့် လူရိပ်က တစ်လှမ်းချင်း နီးလာတယ်။",
      "“ငါ့ကို ဘာလို့ သတ်ခဲ့တာလဲ?”"] },

  { t: "Tell It Straight", l: "ညောင်ပင်ကြီး", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "“ကိုဟန်ဇော်! အမှန်အတိုင်း ပြောလိုက်တော့!”",
    p: "Close on Thiha at his eye height, head and shoulders, his body turned towards something "
      + "out of frame and his face in three quarters. ⚠️ HIS MOUTH IS WIDE OPEN AND HIS JAW IS DOWN "
      + "AND THE CORDS STAND OUT IN HIS NECK. ⚠️ HIS EYES ARE OPEN AND FIXED. ⚠️ THE SMALL PALE "
      + "HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP IN THE LIGHT. ⚠️ BEHIND HIM AND FAR OUT OF "
      + "FOCUS, WHITE SHAPES AND HANGING ROOTS. Warm lantern light hard on one side of his face.",
    u: ["တတိယအိုးစည်သံ မမြည်ခင် ကျွန်တော် အော်လိုက်တယ်။",
      "“ကိုဟန်ဇော်! အမှန်အတိုင်း ပြောလိုက်တော့!”",
      "ကိုဟန်ဇော်က မျက်ရည်ဝဲနေတယ်။"] },

  { t: "Yes", l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "ကိုဟန်ဇော်က မျက်ရည်ဝဲနေတယ်။ သူ့လက်တွေ တုန်နေတယ်။ “ဟုတ်တယ်!”",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, square to the camera and lower in "
      + "the frame than usual. ⚠️ HIS EYES ARE OPEN AND WET AND THERE IS A BRIGHT WET LINE DOWN "
      + "EACH CHEEK THROUGH THE STUBBLE. ⚠️ HIS MOUTH IS OPEN WIDE AND HIS BROW IS DRAWN RIGHT "
      + "DOWN. ⚠️ HIS SKIN IS SMOOTH AND EVEN AND HIS FACE IS WHOLE AND ORDINARY. ⚠️ BEHIND HIM AND "
      + "OUT OF FOCUS, THE BLACK UNDER THE BANYAN. Warm lantern light low from one side.",
    u: ["သူ့လက်တွေ တုန်နေတယ်။",
      "ပြီးတော့ နောက်ဆုံးမှာ—",
      "“ဟုတ်တယ်!”"] },

  { t: "I Called Him on Purpose", c: [[1, "bigstinger"]], l: "ညောင်ပင်ကြီး", k: "group", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်", "ဦးဘဦး", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "**“ငါ တမင်ခေါ်ခဲ့တာ!”** — အားလုံး တိတ်သွားကြတယ်။",
    p: "⚠️ SEVEN PEOPLE STANDING IN A LOOSE GROUP ON THE EARTH UNDER THE BANYAN, held at chest "
      + "height from in front, all seven complete and clear of one another: Thiha in slate-grey, "
      + "Nanda in teal-green, Ye Aung in the grey zip jacket, U Ba Oo in the off-white taikpon, "
      + "Thazin in powder-blue, May Zin in the white blouse and spectacles, Daw Khin Ma in "
      + "mustard-yellow. ⚠️ EVERY ONE OF THEM IS FACING THE SAME WAY AND EVERY MOUTH IS CLOSED. ⚠️ "
      + "THERE ARE SEVEN PEOPLE IN THIS PICTURE AND THE GROUND BETWEEN THEM IS BARE. Lantern light "
      + "on all seven faces equally.",
    u: ["သူ အော်လိုက်တယ်။",
      "“ငါ တမင်ခေါ်ခဲ့တာ!”",
      "အားလုံး တိတ်သွားကြတယ်။"] },

  { t: "I Was Afraid of Dying", l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "“ရဲအောင်က ငါတို့ကို ရှာတွေ့တော့မယ်ဆိုတာ ငါသိတယ်… ငါ သေမှာကြောက်တယ်…”",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, his face turned down and away from "
      + "the camera. ⚠️ HIS EYES ARE HALF SHUT AND WET AND HIS MOUTH IS OPEN A LITTLE. ⚠️ THE SKIN "
      + "ROUND HIS EYES IS SWOLLEN AND THE WET LINES DOWN HIS CHEEKS HAVE SPREAD INTO THE STUBBLE. "
      + "⚠️ ONE SHOULDER OF THE OPEN CHECKED SHIRT AND THE WHITE VEST UNDER IT SIT AT THE BOTTOM OF "
      + "THE FRAME. ⚠️ BEHIND HIM THE FRAME IS BLACK. Warm lantern light low and from one side.",
    u: ["ကိုဟန်ဇော်က ဆက်ပြောတယ်။",
      "“ရဲအောင်က ငါတို့ကို ရှာတွေ့တော့မယ်ဆိုတာ ငါသိတယ်…”",
      "“ငါ သေမှာကြောက်တယ်…”"] },

  { t: "So I Could Run", c: [[1, "stinger"]], l: "ညောင်ပင်ကြီး", k: "face", tm: "proc",
    w: ["ကိုဟန်ဇော်"],
    g: "**“သူ့ကို ဖမ်းနေတဲ့အချိန်မှာ ငါ လွတ်အောင်ပြေးနိုင်မယ်လို့ တွက်ခဲ့တာ…”**",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, square to the camera. ⚠️ HIS CHIN "
      + "IS DOWN ON HIS CHEST AND HIS EYES ARE CLOSED AND HIS MOUTH IS A FLAT LINE. ⚠️ HIS FACE IS "
      + "WET AND THE SKIN OF IT IS SMOOTH AND EVEN AND ORDINARY. ⚠️ HIS SHOULDERS ARE DROPPED AND "
      + "THE OPEN COLLAR OF THE CHECKED SHIRT HANGS AWAY FROM HIS NECK. ⚠️ BEHIND HIM THE FRAME IS "
      + "THE BLACK UNDER THE BANYAN. Warm lantern light from above, falling off fast.",
    u: ["“ဒါကြောင့် ထွန်းမြတ်ရဲ့နာမည်ကို တမင်အော်လိုက်တာ…”",
      "သူ့အသံ တိမ်ဝင်သွားတယ်။",
      "“သူ့ကို ဖမ်းနေတဲ့အချိန်မှာ ငါ လွတ်အောင်ပြေးနိုင်မယ်လို့ တွက်ခဲ့တာ…”"] },

  { t: "The First Truth Is Paid", l: "ညောင်ပင်ကြီး", k: "tree", tm: "proc",
    w: [],
    g: "အိုးစည်သံတွေ ပြန်မြည်လာတယ်။ ပထမအမှန်တရား ပြည့်သွားပြီ။",
    p: "At chest height facing the foot of the banyan, the hanging roots down both sides of the "
      + "frame and the low whitewashed brick platform running across the bottom of it. ⚠️ THE "
      + "GROUND BETWEEN THE ROOTS IS BARE SWEPT EARTH SCATTERED WITH DRY LEAVES AND IT IS "
      + "COMPLETELY EMPTY. ⚠️ THE SPACE BEHIND THE ROOTS IS DEEP BLACK AND RESOLVES INTO NOTHING AT "
      + "ALL. ⚠️ THERE IS NOBODY IN THE PICTURE. Lantern light on the roots and the brick, black "
      + "past them.",
    u: ["အဲဒီစကားဆုံးသွားတာနဲ့ ညောင်ပင်အောက်က ကိုထွန်းမြတ်ရဲ့လူရိပ်ဟာ တဖြည်းဖြည်း ပျောက်ကွယ်သွားတယ်။",
      "အိုးစည်သံတွေ ပြန်မြည်လာတယ်။",
      "ပထမအမှန်တရား ပြည့်သွားပြီ။"] },

  { t: "They Let Him Walk Alone", l: "ရွာလယ်လမ်းမ", k: "follow", tm: "proc",
    proc: true, lines: true, hidden: true,
    w: ["ကိုဟန်ဇော်"],
    g: "ဘယ်သူမှ ကိုဟန်ဇော်ကို စကားမပြောကြတော့ဘူး။ သူက ကိုယ့်အသက်ရှင်ဖို့အတွက် သူ့ကို ယုံကြည်တဲ့လူတစ်ယောက်ကို တမင်သေစေခဲ့တာ။",
    p: "At chest height in the road behind the procession, the backs of the walkers and the gold "
      + "umbrellas going away down the road. ⚠️ BETWEEN THE CAMERA AND THEM, SEEN FROM BEHIND AND "
      + "WELL OFF TO ONE SIDE OF THE ROAD, ONE MAN IN A BLUE-AND-WHITE CHECKED SHIRT WALKS ALONE "
      + "WITH CLEAR EMPTY GROUND ALL ROUND HIM. ⚠️ THE OTHERS WALK IN A LOOSE CLUSTER WELL AHEAD OF "
      + "HIM. ⚠️ THE WHITE LINES RUN ALONG BOTH SIDES OF THE ROAD. Warm uneven lantern light from "
      + "above.",
    u: ["ဒါပေမယ့် ကျွန်တော်တို့ထဲမှာ ဘယ်သူမှ ကိုဟန်ဇော်ကို စကားမပြောကြတော့ဘူး။",
      "သူက ကိုယ့်အသက်ရှင်ဖို့အတွက် သူ့ကို ယုံကြည်တဲ့လူတစ်ယောက်ကို တမင်သေစေခဲ့တာ။",
      "အခုတော့ အဲဒီအမှန်တရားကို လူတိုင်းသိသွားပြီ။"] },

  { t: "Doors Standing Open", l: "ရွာလယ်လမ်းမ", k: "road", tm: "proc",
    houses: true, lines: true,
    w: [],
    g: "လမ်းဘေးအိမ်တွေက တံခါးတွေ အလိုလို ပွင့်နေကြတယ်။ တချို့အိမ်တွေထဲမှာ မီးရောင်တွေ လင်းနေတယ်။",
    p: "At chest height in the middle of the earth road looking down its length. ⚠️ THE TIMBER AND "
      + "BAMBOO HOUSES ALONG BOTH SIDES HAVE THEIR FRONT DOORS STANDING WIDE OPEN AND SEVERAL OF "
      + "THEM HOLD A STEADY WARM ORANGE LAMPLIGHT INSIDE, so that each open doorway is a plain lit "
      + "rectangle at the head of its plank steps. ⚠️ THE STEPS, THE YARDS AND THE FENCES IN FRONT "
      + "OF THEM ARE EMPTY. ⚠️ THE WHITE LINES RUN DOWN BOTH SIDES OF THE ROAD. ⚠️ THERE IS NOBODY "
      + "IN THE PICTURE.",
    u: ["ပွဲလှည့်အဖွဲ့က ရွာလယ်လမ်းမကြီးတစ်လျှောက် ဆက်လျှောက်လာတယ်။",
      "လမ်းဘေးအိမ်တွေက တံခါးတွေ အလိုလို ပွင့်နေကြတယ်။",
      "တချို့အိမ်တွေထဲမှာ မီးရောင်တွေ လင်းနေတယ်။"] },

  { t: "A Family at Dinner", l: "ရွာလယ်လမ်းမ", k: "window", tm: "proc",
    houses: true,
    w: [],
    g: "အထဲမှာ မိသားစုတစ်စု ထမင်းစားနေကြတယ်။ အဖေ။",
    p: "At chest height from the road, square to one house window, the opening filling most of the "
      + "frame and the room beyond it lit by a single oil lamp. ⚠️ INSIDE, FOUR PEOPLE SIT ON THE "
      + "FLOOR ROUND A LOW ROUND TABLE WITH ENAMEL PLATES AND A POT ON IT: a man, a woman and two "
      + "children, all of them in ordinary everyday Burmese village clothes. ⚠️ EVERY ONE OF THEM "
      + "IS COMPLETE, SEATED AND SEPARATE. ⚠️ THE WINDOW FRAME IS WEATHERED TIMBER. Warm steady "
      + "lamplight inside, black outside.",
    u: ["ကျွန်တော် အိမ်တစ်လုံးရဲ့ ပြတင်းပေါက်ကို လှမ်းကြည့်မိလိုက်တယ်။",
      "အထဲမှာ မိသားစုတစ်စု ထမင်းစားနေကြတယ်။",
      "အဖေ။"] },

  { t: "Four at the Table", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "window", tm: "proc",
    houses: true,
    w: [],
    g: "အမေ။ ကလေးနှစ်ယောက်။ ဒါပေမယ့် သူတို့အားလုံး မလှုပ်ကြဘူး။",
    p: "At chest height from the road, square to the same window, framed a little tighter on the "
      + "four seated people round the low table. ⚠️ EVERY ONE OF THEM IS HELD IN ONE EXACT "
      + "POSITION: a hand stopped above a plate, a head turned halfway, a spoon level, eyes open "
      + "and fixed on nothing in particular. ⚠️ NOT ONE OF THEM IS LOOKING AT THE WINDOW. ⚠️ THE "
      + "LAMP FLAME ON THE TABLE IS SMALL, STEADY AND UPRIGHT. ⚠️ THEIR FACES ARE WARM SKINNED AND "
      + "COMPLETELY ORDINARY. Flat warm lamplight inside the room, black round the window frame.",
    u: ["အမေ။",
      "ကလေးနှစ်ယောက်။",
      "ဒါပေမယ့် သူတို့အားလုံး မလှုပ်ကြဘူး။"] },

  { t: "Like a Photograph", l: "ရွာလယ်လမ်းမ", k: "insert", tm: "proc",
    houses: true,
    w: [],
    g: "ရုပ်ပုံတစ်ပုံလို ငြိမ်နေကြတယ်။",
    p: "Tight on one of the two seated children through the window at the child's eye height, head "
      + "and shoulders filling the frame, shallow focus. ⚠️ THE CHILD IS ABOUT SEVEN, IN AN "
      + "ORDINARY COTTON SHIRT, WITH THANAKA ON BOTH CHEEKS AND WARM SKIN AND GOOD COLOUR. ⚠️ THE "
      + "EYES ARE OPEN AND LEVEL AND THE MOUTH IS CLOSED AND THE FACE IS COMPLETELY CALM. ⚠️ THE "
      + "EYELIDS ARE FULLY UP AND THE LASHES ARE CLEAR. ⚠️ BEHIND THE CHILD THE ROOM IS SOFT AND "
      + "WARM AND OUT OF FOCUS. Steady oil lamplight from the side.",
    u: ["ရုပ်ပုံတစ်ပုံလို ငြိမ်နေကြတယ်။",
      "နန္ဒာက ကျွန်တော့်လက်ကို ဆွဲလိုက်တယ်။"] },

  { t: "Let's Keep Going", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်လက်ကို ဆွဲလိုက်တယ်။ “သီဟ… ဆက်သွားရအောင်…”",
    p: "At chest height holding two people in the road facing each other in profile, both complete "
      + "and close: ⚠️ NANDA IN THE DEEP TEAL-GREEN BLOUSE AND BLACK HTAMEIN ON THE LEFT WITH HER "
      + "HAIR IN A LOW TIDY PONYTAIL, HER HAND CLOSED ROUND THIHA'S FOREARM, AND THIHA IN THE "
      + "SLATE-GREY SHIRT ON THE RIGHT WITH HIS HEAD TURNED BACK OVER HIS SHOULDER AWAY FROM HER. "
      + "⚠️ HER FACE IS TURNED UP TO HIS. ⚠️ BEHIND THEM A LIT OPEN DOORWAY SITS SMALL AND OUT OF "
      + "FOCUS. Warm lantern light.",
    u: ["“သီဟ… ဆက်သွားရအောင်…”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "Tun Myat!", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "face", tm: "proc",
    houses: true,
    w: ["ကိုဟန်ဇော်"],
    g: "အဲဒီအချိန် နောက်ဘက်ကနေ ကိုဟန်ဇော်ရဲ့အော်သံ ထွက်လာတယ်။ “ထွန်းမြတ်!”",
    p: "Close on Ko Han Zaw at eye height, head and shoulders, his body square to the camera and "
      + "his face turned off to one side. ⚠️ HIS MOUTH IS WIDE OPEN AND HIS EYES ARE WIDE AND FIXED "
      + "ON SOMETHING AT THE SIDE OF THE ROAD. ⚠️ HIS SHOULDERS ARE UP AND HIS CHIN IS FORWARD. ⚠️ "
      + "BEHIND HIM AND FAR OUT OF FOCUS, A LIT OPEN DOORWAY AND THE DARK ROAD. Warm lantern light "
      + "from above and one side, the rest of the frame dark.",
    u: ["အဲဒီအချိန် နောက်ဘက်ကနေ ကိုဟန်ဇော်ရဲ့အော်သံ ထွက်လာတယ်။",
      "“ထွန်းမြတ်!”",
      "ကျွန်တော်တို့ လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "A Man in the Doorway", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "door", tm: "proc",
    ghost: true, houses: true,
    w: ["ထွန်းမြတ်"],
    g: "အိမ်တံခါးဝမှာ လူတစ်ယောက် ရပ်နေတယ်။ ကိုထွန်းမြတ်နဲ့ တစ်ပုံစံတည်း။",
    p: "At chest height in the road square to one house, holding its open front door and the lit "
      + "room behind it. ⚠️ ONE MAN STANDS IN THE MIDDLE OF THE OPEN DOORWAY, HEAVY-SET AND BROAD "
      + "SHOULDERED, IN A DARK OLIVE-GREEN WORK SHIRT WITH THE SLEEVES ROLLED ABOVE THE ELBOW AND A "
      + "DARK CHECKED LONGYI HITCHED UP, his hair cropped very short and his jaw square. ⚠️ HE "
      + "STANDS SQUARELY ON THE THRESHOLD ON BOTH FEET WITH HIS ARMS AT HIS SIDES. ⚠️ THE LAMPLIT "
      + "ROOM BEHIND HIM IS EMPTY. Warm steady lamplight from behind and lantern light from the "
      + "road on his front.",
    u: ["ကိုဟန်ဇော်က လမ်းဘေးအိမ်တစ်လုံးကို စိုက်ကြည့်နေတယ်။",
      "အိမ်တံခါးဝမှာ လူတစ်ယောက် ရပ်နေတယ်။",
      "ကိုထွန်းမြတ်နဲ့ တစ်ပုံစံတည်း။"] },

  { t: "Come Here", l: "ရွာလယ်လမ်းမ", k: "door", tm: "proc",
    ghost: true, houses: true,
    w: ["ထွန်းမြတ်"],
    g: "သူက ကိုဟန်ဇော်ကို လက်ယပ်ခေါ်နေတယ်။ “လာခဲ့…”",
    p: "At chest height in the road square to the same open doorway, framed a little tighter on "
      + "the man standing in it. ⚠️ ONE OF HIS ARMS IS RAISED TO CHEST HEIGHT AND HELD THERE WITH "
      + "THE PALM UP AND THE FINGERS CURLED IN TOWARDS HIMSELF. ⚠️ THE OTHER ARM HANGS AT HIS SIDE. "
      + "⚠️ HIS MOUTH IS OPEN A LITTLE AND HIS EYES ARE LEVEL AND ON THE CAMERA. ⚠️ HIS CLOTHES ARE "
      + "CLEAN, DRY AND WHOLE AND THE CLOTH HANGS STRAIGHT. The lamplit doorway behind him and "
      + "black at the edges.",
    u: ["သူက ကိုဟန်ဇော်ကို လက်ယပ်ခေါ်နေတယ်။",
      "“လာခဲ့…”",
      "ကိုဟန်ဇော်က တုန်တုန်ယင်ယင်နဲ့ နောက်ဆုတ်လိုက်တယ်။"] },

  { t: "You Are Dead", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    ghost: true, houses: true,
    w: ["ကိုဟန်ဇော်", "ထွန်းမြတ်"],
    g: "ကိုဟန်ဇော်က တုန်တုန်ယင်ယင်နဲ့ နောက်ဆုတ်လိုက်တယ်။ “မင်း… မင်း သေပြီးပြီလေ…”",
    p: "At chest height holding two men in profile, several paces apart and both complete: ⚠️ KO "
      + "HAN ZAW IN THE CHECKED SHIRT ON THE LEFT, STANDING IN THE ROAD WITH HIS WEIGHT BACK AND "
      + "ONE HAND HALF RAISED, AND TUN MYAT IN THE OLIVE-GREEN WORK SHIRT ON THE RIGHT, STANDING ON "
      + "THE THRESHOLD OF THE LIT DOORWAY. ⚠️ THE GROUND BETWEEN THEM IS BARE EARTH AND THE PLANK "
      + "STEPS OF THE HOUSE. ⚠️ NEITHER IS TOUCHING THE OTHER. Lantern light on one, lamplight "
      + "behind the other.",
    u: ["“မင်း… မင်း သေပြီးပြီလေ…”",
      "လူရိပ်က ပြုံးလိုက်တယ်။",
      "“ငါနဲ့လိုက်ခဲ့…”"] },

  { t: "A Promise at the Door", l: "ရွာလယ်လမ်းမ", k: "insert", tm: "proc",
    ghost: true,
    w: ["ထွန်းမြတ်"],
    g: "“ငါနဲ့လိုက်ခဲ့…” ပြီးတော့— “မင်းကို မသတ်ပါဘူး…”",
    p: "Tight on Tun Myat's face filling the frame at eye height, shallow focus, the lit doorway "
      + "soft behind him. ⚠️ HIS SKIN IS AN EVEN FLAT GREY-WHITE AND HIS LIPS ARE THE SAME COLOUR "
      + "AS THE REST OF HIS FACE. ⚠️ THE CORNERS OF HIS MOUTH ARE TURNED UP AND HELD THERE AND HIS "
      + "TEETH ARE NOT SHOWING. ⚠️ HIS EYES ARE OPEN, LEVEL AND STEADY. ⚠️ HIS SKIN IS SMOOTH AND "
      + "EVEN AND CONTINUOUS AND HIS FACE IS WHOLE. Warm lamplight from behind him, cool lantern "
      + "light on his face.",
    u: ["ပြီးတော့—",
      "“မင်းကို မသတ်ပါဘူး…”"] },

  { t: "He Runs", l: "ရွာလယ်လမ်းမ", k: "behind", tm: "proc",
    lines: true, houses: true,
    w: ["ကိုဟန်ဇော်"],
    g: "ကိုဟန်ဇော်က ရုတ်တရက် နောက်ကိုလှည့်ပြီး ပြေးတယ်။ သူက ပွဲလှည့်အဖွဲ့နဲ့ ဝေးရာကို ပြေးထွက်သွားတာ။",
    p: "Camera at standing height a little way back in the road, the back of one man's head and "
      + "shoulders filling the lower frame and the space beyond him. ⚠️ HE IS IN A BLUE-AND-WHITE "
      + "CHECKED SHIRT WORN OPEN OVER A WHITE VEST AND HIS ARMS ARE BACK AND HIS HEELS ARE OFF THE "
      + "GROUND. ⚠️ IN FRONT OF HIM THE ROAD RUNS AWAY PAST THE WHITE LINE INTO OPEN DARK GROUND "
      + "WITH NO LANTERNS OVER IT. ⚠️ BEHIND HIM AND OUT OF FOCUS, THE LIT ROAD. Warm lantern light "
      + "behind, black ahead.",
    u: ["ကိုဟန်ဇော်က ရုတ်တရက် နောက်ကိုလှည့်ပြီး ပြေးတယ်။",
      "သူက ပွဲလှည့်အဖွဲ့နဲ့ ဝေးရာကို ပြေးထွက်သွားတာ။",
      "“ကိုဟန်ဇော်! မပြေးနဲ့!”"] },

  { t: "His Foot Crosses the Line", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "line", tm: "proc",
    lines: true,
    w: [],
    g: "ဒါပေမယ့် နောက်ကျသွားပြီ။ သူ့ခြေထောက်က အဖြူရောင်မျဉ်းကို ကျော်သွားတယ်။",
    p: "Camera a hand's width above the packed earth, square across one white line running from "
      + "the bottom of the frame up into the distance. ⚠️ ONE BARE FOOT IN A RUBBER SLIPPER IS "
      + "PLANTED FLAT ON THE DARK EARTH ON THE FAR SIDE OF THE LINE, with the white powder of the "
      + "line itself in front of it and the swept road behind it. ⚠️ THE DUST ROUND THE SLIPPER IS "
      + "SCUFFED AND THE WHITE POWDER IS DRAGGED A LITTLE ACROSS THE EDGE. ⚠️ THE REST OF HIM IS "
      + "OUT OF FRAME ABOVE. Lantern light from one side raking low across the ground.",
    u: ["ကျွန်တော် အော်လိုက်တယ်။",
      "ဒါပေမယ့် နောက်ကျသွားပြီ။",
      "သူ့ခြေထောက်က အဖြူရောင်မျဉ်းကို ကျော်သွားတယ်။"] },

  { t: "Thirty Heads Turn", l: "ရွာလယ်လမ်းမ", k: "proc", tm: "proc",
    proc: true, hidden: true, lines: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်နေတဲ့ လူတွေအားလုံး တစ်ပြိုင်တည်း ခေါင်းလှည့်လာကြတယ်။",
    p: "At chest height in the road facing the procession, far enough back to hold twenty of them. "
      + "⚠️ EVERY SINGLE FIGURE HAS ITS HEAD TURNED THE SAME WAY, OFF TO ONE SIDE OF THE ROAD, AND "
      + "HELD THERE — the white cloth over each face angled across the frame at exactly the same "
      + "angle as every other. ⚠️ THEIR BODIES STAY SQUARE TO THE ROAD AND THEIR ARMS STAY AT THEIR "
      + "SIDES. ⚠️ THE GOLD UMBRELLAS ABOVE THEM STAND UPRIGHT AND LEVEL. Warm uneven lantern "
      + "light.",
    u: ["အဲဒီအချိန်—",
      "အိုးစည်သံတွေ ရပ်သွားတယ်။",
      "ပွဲလှည့်နေတဲ့ လူတွေအားလုံး တစ်ပြိုင်တည်း ခေါင်းလှည့်လာကြတယ်။"] },

  { t: "Outside the Road", l: "ရွာလယ်လမ်းမ", k: "wide", tm: "proc",
    lines: true,
    w: ["ကိုဟန်ဇော်"],
    g: "ကိုဟန်ဇော်က လမ်းအပြင်ဘက်မှာ ရပ်နေတယ်။ သူ့ကိုယ်သူ ဘာဖြစ်သွားမှန်း သိပုံမရဘူး။",
    p: "At chest height far enough back to hold the width of the road and the open ground beyond "
      + "it. ⚠️ ONE MAN IN A BLUE-AND-WHITE CHECKED SHIRT STANDS ALONE ON THE DARK EARTH ON THE FAR "
      + "SIDE OF THE WHITE LINE, small in the frame, complete, square to the camera with his arms "
      + "down. ⚠️ THE LIT ROAD AND THE LANTERNS ARE BEHIND HIM AND TO ONE SIDE AND THE GROUND HE IS "
      + "ON HAS NOTHING ON IT AT ALL. ⚠️ THE WHITE LINE RUNS BETWEEN HIM AND THE ROAD. Lantern "
      + "light on the road, cold moonlight on him.",
    u: ["ကိုဟန်ဇော်က လမ်းအပြင်ဘက်မှာ ရပ်နေတယ်။",
      "သူ့ကိုယ်သူ ဘာဖြစ်သွားမှန်း သိပုံမရဘူး။",
      "“ငါ… ငါ ပြန်ဝင်မယ်…”"] },

  { t: "He Cannot Lift His Feet", l: "ရွာလယ်လမ်းမ", k: "feet", tm: "proc",
    lines: true,
    w: [],
    g: "“ငါ… ငါ ပြန်ဝင်မယ်…” — ဒါပေမယ့် သူ့ခြေထောက်တွေ မလှုပ်တော့ဘူး။",
    p: "Camera a few inches above the ground, holding one man's feet and the hem of his dark navy "
      + "pasoe above them, the rest of him out of frame. ⚠️ BOTH FEET ARE IN RUBBER SLIPPERS AND "
      + "BOTH ARE FLAT ON THE DARK EARTH WITH THE TOES SPREAD AND THE TENDONS RAISED ACROSS THE "
      + "INSTEPS. ⚠️ THE EARTH ROUND THEM IS UNDISTURBED AND SMOOTH. ⚠️ A WHITE LINE RUNS ACROSS "
      + "THE TOP OF THE FRAME A STEP IN FRONT OF THEM. Cold moonlight raking low across the ground, "
      + "lantern colour far behind.",
    u: ["သူ လမ်းပေါ် ပြန်တက်ဖို့ ကြိုးစားတယ်။",
      "ဒါပေမယ့် သူ့ခြေထောက်တွေ မလှုပ်တော့ဘူး။",
      "ပွဲလှည့်အဖွဲ့ထဲက လူတွေက သူ့ဆီကို တစ်ယောက်ပြီးတစ်ယောက် လျှောက်သွားကြတယ်။"] },

  { t: "Save Me", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "wide", tm: "proc",
    proc: true, hidden: true, loss: true,
    w: ["ကိုဟန်ဇော်", "ပွဲလှည့်သူ"],
    g: "သူတို့ ဝိုင်းရံလိုက်တဲ့အချိန် ကိုဟန်ဇော်က အော်လိုက်တယ်။ “သီဟ! ငါ့ကို ကယ်ပါဦး!”",
    p: "At chest height far enough back to hold the open ground beyond the road. ⚠️ ONE MAN IN A "
      + "BLUE-AND-WHITE CHECKED SHIRT STANDS IN THE MIDDLE OF THE FRAME WITH HIS MOUTH OPEN AND ONE "
      + "ARM RAISED, AND EIGHT FIGURES IN OFF-WHITE FESTIVAL CLOTHES STAND IN A WIDE EVEN RING "
      + "ROUND HIM WITH CLEAR GROUND BETWEEN HIM AND EVERY ONE OF THEM. ⚠️ ALL EIGHT HAVE THEIR "
      + "HEADS BOWED AND THEIR ARMS AT THEIR SIDES. ⚠️ NOBODY IS TOUCHING ANYBODY. Cold moonlight, "
      + "lantern colour behind.",
    u: ["သူတို့ ဝိုင်းရံလိုက်တဲ့အချိန် ကိုဟန်ဇော်က အော်လိုက်တယ်။",
      "“သီဟ! ငါ့ကို ကယ်ပါဦး!”",
      "ကျွန်တော် သူ့ဆီ ပြေးသွားမလို့ လုပ်လိုက်တယ်။"] },

  { t: "Nanda Holds Him Back", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“မသွားနဲ့! မင်းလည်း သေသွားလိမ့်မယ်!” — ကျွန်တော် ဘာမှမလုပ်နိုင်တော့ဘူး။",
    p: "At chest height holding two people in the road, both complete and very close: ⚠️ THIHA IN "
      + "THE SLATE-GREY SHIRT TURNED AWAY FROM THE CAMERA TOWARDS THE EDGE OF THE ROAD WITH HIS "
      + "WEIGHT FORWARD, AND NANDA IN THE DEEP TEAL-GREEN BLOUSE BEHIND HIM WITH BOTH HANDS CLOSED "
      + "ROUND HIS UPPER ARM AND HER HEELS DUG IN. ⚠️ HER FACE IS TURNED UP AND HER MOUTH IS OPEN. "
      + "⚠️ THE WHITE LINE RUNS ACROSS THE GROUND IN FRONT OF THEM. Warm lantern light on both of "
      + "them.",
    u: ["ဒါပေမယ့် နန္ဒာက ကျွန်တော့်ကို ဖမ်းဆွဲထားတယ်။",
      "“မသွားနဲ့! မင်းလည်း သေသွားလိမ့်မယ်!”",
      "ကျွန်တော် ဘာမှမလုပ်နိုင်တော့ဘူး။"] },

  { t: "They Close Round Him", l: "ရွာလယ်လမ်းမ", k: "wide", tm: "proc",
    proc: true, hidden: true, loss: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်အဖွဲ့က ကိုဟန်ဇော်ကို ဝိုင်းထားတယ်။ အထဲကနေ သူ့အော်သံ ထွက်လာတယ်။",
    p: "At chest height far enough back to hold the open ground beyond the road. ⚠️ TWELVE FIGURES "
      + "IN OFF-WHITE FESTIVAL CLOTHES STAND SHOULDER TO SHOULDER IN A CLOSED RING ON THE DARK "
      + "EARTH, THEIR BACKS TO THE CAMERA AND THEIR HEADS BOWED, so that the ring is solid white "
      + "all the way round and whatever is inside it is out of sight. ⚠️ THE GROUND ROUND THE RING "
      + "IS SMOOTH AND EMPTY. ⚠️ THE WHITE LINE RUNS ACROSS THE FOREGROUND. Cold moonlight on the "
      + "white cloth.",
    u: ["ပွဲလှည့်အဖွဲ့က ကိုဟန်ဇော်ကို ဝိုင်းထားတယ်။",
      "အထဲကနေ သူ့အော်သံ ထွက်လာတယ်။",
      "ပြီးတော့—"] },

  { t: "The Crowd Opens", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "wide", tm: "proc",
    proc: true, hidden: true, loss: true,
    w: ["ပွဲလှည့်သူ"],
    g: "လူအုပ်ကြီး ပြန်ရွေ့သွားတဲ့အချိန်မှာ ကိုဟန်ဇော် မရှိတော့ဘူး။",
    p: "At chest height far enough back to hold the same patch of open ground beyond the road. ⚠️ "
      + "THE FIGURES IN OFF-WHITE HAVE SPREAD OUT INTO A LOOSE LINE FACING THE ROAD WITH WIDE CLEAR "
      + "GROUND IN FRONT OF THEM. ⚠️ THE GROUND WHERE THE RING STOOD IS BARE DARK EARTH, SMOOTH, "
      + "EVEN AND COMPLETELY EMPTY, WITH NOTHING LYING ON IT AND NOTHING STANDING ON IT. ⚠️ THE "
      + "WHITE LINE RUNS ACROSS THE FOREGROUND WHOLE AND CLEAN. Cold moonlight, lantern colour far "
      + "behind.",
    u: ["ရုတ်တရက် တိတ်သွားတယ်။",
      "လူအုပ်ကြီး ပြန်ရွေ့သွားတဲ့အချိန်မှာ ကိုဟန်ဇော် မရှိတော့ဘူး။",
      "ဒါပေမယ့် ပွဲလှည့်အဖွဲ့ရဲ့နောက်ဆုံးမှာ လူသစ်တစ်ယောက် ပါလာတယ်။"] },

  { t: "A New One at the Back", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "hand", tm: "proc",
    w: [],
    g: "သူ့လက်ထဲမှာတော့ ကိုဟန်ဇော် ဝတ်ခဲ့တဲ့ နာရီတစ်လုံး ရှိနေတယ်။",
    p: "Camera close in on a single open upturned palm filling the frame, the white cuff of a "
      + "collarless off-white cotton jacket at the wrist and the rest of the body out of frame. ⚠️ "
      + "ONE MAN'S WRISTWATCH LIES FLAT ON THE PALM: a plain steel case on a worn brown leather "
      + "strap, the strap buckled and curled round on itself, the glass scratched. ⚠️ THE HAND IS "
      + "AN ORDINARY WARM-SKINNED HAND AND IT IS OPEN AND STILL. ⚠️ THE SKIN OF THE PALM IS SMOOTH "
      + "AND EVEN. Cool lantern light across the metal, everything past the hand soft and dark.",
    u: ["အဖြူရောင်ရိုးရာအဝတ်အစားနဲ့။",
      "မျက်နှာကို အဝတ်ဖြူဖုံးထားတယ်။",
      "သူ့လက်ထဲမှာတော့ ကိုဟန်ဇော် ဝတ်ခဲ့တဲ့ နာရီတစ်လုံး ရှိနေတယ်။"] },

  { t: "Seven Left", l: "ရွာလယ်လမ်းမ", k: "group", tm: "proc",
    count: true, lines: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "**ကိုဟန်ဇော်ဟာ ပွဲလှည့်သူတွေထဲက တစ်ယောက် ဖြစ်သွားပြီ။** ကျွန်တော်တို့ ခုနစ်ယောက်ပဲ ကျန်တော့တယ်။",
    p: "⚠️ SEVEN PEOPLE STANDING TOGETHER IN THE MIDDLE OF THE EARTH ROAD, held at chest height "
      + "from in front, all seven complete and clear of one another: Thiha in slate-grey, Nanda in "
      + "teal-green, U Ba Oo in the off-white taikpon, Thazin in powder-blue, Ye Aung in the grey "
      + "zip jacket, May Zin in the white blouse and spectacles, Daw Khin Ma in mustard-yellow. ⚠️ "
      + "ALL SEVEN ARE TURNED TOWARDS THE SIDE OF THE ROAD AND EVERY FACE IS LIT THE SAME. ⚠️ THERE "
      + "ARE SEVEN PEOPLE IN THIS PICTURE. ⚠️ THE WHITE LINES RUN DOWN BOTH SIDES OF THE ROAD PAST "
      + "THEM.",
    u: ["ကျွန်တော် ကြက်သီးထသွားတယ်။",
      "ကိုဟန်ဇော်ဟာ ပွဲလှည့်သူတွေထဲက တစ်ယောက် ဖြစ်သွားပြီ။",
      "ကျွန်တော်တို့ ခုနစ်ယောက်ပဲ ကျန်တော့တယ်။"] },

  { t: "The Second Stop", c: [[1, "stinger"]], l: "ရေတွင်းဟောင်း", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်အဖွဲ့က ရွာအလယ်ပိုင်းက ရေတွင်းဟောင်းတစ်ခုရှေ့မှာ ရပ်လိုက်တယ်။ ဒုတိယရပ်နားတဲ့နေရာ။",
    p: "At chest height far enough back to hold the old brick well and the ground round it. ⚠️ THE "
      + "ROUND WAIST-HIGH WELL-HEAD STANDS IN THE MIDDLE OF THE FRAME WITH ITS TWO TIMBER POSTS AND "
      + "CROSSBAR OVER IT AND A DENTED ALUMINIUM BUCKET HANGING FROM THE BAR. ⚠️ THE PROCESSION "
      + "STANDS STOPPED IN A WIDE ARC BEHIND AND AROUND IT, figures in off-white with gold "
      + "umbrellas upright among them, all still and all facing the well. ⚠️ THE EARTH ROUND THE "
      + "WELL IS WORN DARK AND SMOOTH. Warm uneven lantern light, black above.",
    u: ["ပွဲလှည့်အဖွဲ့က ရွာအလယ်ပိုင်းက ရေတွင်းဟောင်းတစ်ခုရှေ့မှာ ရပ်လိုက်တယ်။",
      "ဒုတိယရပ်နားတဲ့နေရာ။",
      "ရုပ်သေးရဲ့အသံ ထပ်ထွက်လာတယ်။"] },

  { t: "The Second Truth: Ye Aung", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "“ဒုတိယအမှန်တရား…” **“ရဲအောင်…”** — ရဲအောင်က မျက်နှာတင်းမာသွားတယ်။",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HE IS THE MAN "
      + "IN THE PLAIN MID-GREY ZIP JACKET OVER A DARK T-SHIRT, his short hair combed sharply to one "
      + "side and his square face clean-shaven. ⚠️ HIS JAW IS SET AND THE MUSCLE AT THE CORNER OF "
      + "IT STANDS OUT, HIS LIPS ARE PRESSED TOGETHER IN A FLAT LINE AND HIS EYES ARE OPEN AND "
      + "LEVEL. ⚠️ BEHIND HIM AND OUT OF FOCUS, WHITE SHAPES AND A BRICK WELL-HEAD. Warm lantern "
      + "light from one side.",
    u: ["“ဒုတိယအမှန်တရား…”",
      "“ရဲအောင်…”",
      "ရဲအောင်က မျက်နှာတင်းမာသွားတယ်။"] },

  { t: "A Sheet of Old Paper", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ရဲအောင်", "ပွဲလှည့်သူ"],
    g: "“ဘာကို သိချင်တာလဲ?” — ပွဲလှည့်အဖွဲ့ထဲက လူတစ်ယောက် ရှေ့ထွက်လာတယ်။ သူ့လက်ထဲမှာ စာရွက်ဟောင်းတစ်ရွက် ရှိနေတယ်။",
    p: "At chest height holding two figures facing each other in profile beside the well, a pace "
      + "apart and both complete: ⚠️ YE AUNG IN THE MID-GREY ZIP JACKET ON THE LEFT WITH HIS CHIN "
      + "UP, AND ONE PROCESSION FIGURE IN OFF-WHITE ON THE RIGHT, CLEAR OF THE RANK BEHIND IT, ITS "
      + "HEAD BOWED AND ITS ARMS HALF RAISED. ⚠️ IN BOTH ITS OPEN HANDS IT HOLDS ONE SINGLE SHEET "
      + "OF DRY TAN-BROWN PAPER, FLAT AND LEVEL. ⚠️ THE GROUND BETWEEN THEM IS BARE PACKED EARTH. "
      + "Warm lantern light.",
    u: ["“ဘာကို သိချင်တာလဲ?”",
      "ပွဲလှည့်အဖွဲ့ထဲက လူတစ်ယောက် ရှေ့ထွက်လာတယ်။",
      "သူ့လက်ထဲမှာ စာရွက်ဟောင်းတစ်ရွက် ရှိနေတယ်။"] },

  { t: "Very Old Paper", l: "ရေတွင်းဟောင်း", k: "paper", tm: "proc",
    paper: true,
    w: ["အစီရင်ခံစာ"],
    g: "ကျွန်တော် စာရွက်ကို လှမ်းကြည့်လိုက်တယ်။ စာရွက်ဟာ အရမ်းဟောင်းနေပြီ။",
    p: "Camera straight down on one sheet of old typed paper held flat, the sheet filling the "
      + "frame and two sets of fingertips at its edges. ⚠️ THE PAPER IS DRY TAN-BROWN, SPECKLED ALL "
      + "OVER WITH SMALL RUST-COLOURED FOXING SPOTS, SOFT AND FURRED ALONG ONE HORIZONTAL FOLD "
      + "ACROSS THE MIDDLE AND FRAYED ALONG ONE EDGE. ⚠️ THE FINGERS HOLDING IT ARE ORDINARY "
      + "WARM-SKINNED FINGERS WITH OFF-WHITE CUFFS BEHIND THEM. ⚠️ THE SURFACE OF THE SHEET IS "
      + "WHOLE AND CONTINUOUS. Flat even lantern light, a soft shadow along the fold.",
    u: ["ရဲအောင့်ရှေ့ကို လာချထားတယ်။",
      "ကျွန်တော် စာရွက်ကို လှမ်းကြည့်လိုက်တယ်။",
      "စာရွက်ဟာ အရမ်းဟောင်းနေပြီ။"] },

  { t: "A Date at the Top", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "paper", tm: "proc",
    paper: true,
    w: ["အစီရင်ခံစာ"],
    g: "ထိပ်မှာ ရက်စွဲတစ်ခု ရေးထားတယ်။ **၂၀၀၈ ခုနှစ်၊ မေလ ၃ ရက်။**",
    p: "Camera straight down on the same sheet, framed tighter on its upper third so the top right "
      + "corner fills most of the frame. ⚠️ ONE SHORT LINE OF TYPED BURMESE SITS ALONE NEAR THE TOP "
      + "RIGHT WITH CLEAR EMPTY PAPER ALL ROUND IT, THE TYPING FADED TO A WARM GREY-BROWN AND SOFT "
      + "AT THE EDGES. ⚠️ THE FOXING SPOTS AND THE GRAIN OF THE PAPER ARE SHARP AND THE TYPING IS "
      + "NOT. ⚠️ THE TOP EDGE OF THE SHEET IS A LITTLE WAVY. Flat even lantern light, shallow focus "
      + "on the paper grain.",
    u: ["ထိပ်မှာ ရက်စွဲတစ်ခု ရေးထားတယ်။",
      { text: "၂၀၀၈ ခုနှစ်၊ မေလ ၃ ရက်။", say: "နှစ်ထောင့်ရှစ် ခုနှစ်၊ မေလ သုံးရက်။" },
      "အောက်မှာတော့ ရွာတစ်ရွာရဲ့အမည်။"] },

  { t: "Tamachaung Village", c: [[1, "stinger"]], l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "အောက်မှာတော့ ရွာတစ်ရွာရဲ့အမည်။ **တမာချောင်းရွာ။** — ရဲအောင်က စာရွက်ကို မြင်လိုက်တာနဲ့ မျက်နှာပျက်သွားတယ်။",
    p: "Close on Ye Aung at eye height, head and shoulders, his face angled down towards something "
      + "held below the frame. ⚠️ HIS EYES ARE WIDE AND FIXED AND LOW AND THE WHITES OF THEM SHOW "
      + "ABOVE THE IRISES. ⚠️ HIS MOUTH IS OPEN A LITTLE AND THE SET HAS GONE OUT OF HIS JAW. ⚠️ "
      + "THE SKIN OF HIS FACE IS SMOOTH AND EVEN AND HAS LOST ITS COLOUR. ⚠️ BEHIND HIM AND OUT OF "
      + "FOCUS, BRICK AND WHITE CLOTH. Cool lantern light up onto his face from below, black behind "
      + "him.",
    u: ["တမာချောင်းရွာ။",
      "ရဲအောင်က စာရွက်ကို မြင်လိုက်တာနဲ့ မျက်နှာပျက်သွားတယ်။",
      "သူ တစ်လှမ်းနောက်ဆုတ်လိုက်တယ်။"] },

  { t: "What Paper Is That", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ရဲအောင်"],
    g: "သူ တစ်လှမ်းနောက်ဆုတ်လိုက်တယ်။ “အဲဒါ ဘာစာရွက်လဲ?”",
    p: "At chest height holding two men beside the well in profile, a pace and a half apart and "
      + "both complete: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT, TURNED TOWARDS THE OTHER MAN "
      + "WITH HIS MOUTH OPEN, AND YE AUNG IN THE MID-GREY ZIP JACKET ON THE RIGHT, SQUARE TO THE "
      + "PAPER OUT OF FRAME WITH HIS WEIGHT ON HIS BACK FOOT. ⚠️ YE AUNG'S FACE STAYS ANGLED DOWN "
      + "AND AWAY FROM THIHA. ⚠️ THE BRICK WELL-HEAD SITS BETWEEN THEM AND BEHIND. Warm lantern "
      + "light on both faces.",
    u: ["ကျွန်တော် မေးလိုက်တယ်။",
      "“အဲဒါ ဘာစာရွက်လဲ?”",
      "ရဲအောင်က ပြန်မဖြေဘူး။"] },

  { t: "Who Buried It", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ရဲအောင်", "ပွဲလှည့်သူ"],
    g: "**“တမာချောင်းရွာ ပျောက်ဆုံးမှုကို ဘယ်သူ ဖုံးကွယ်ခဲ့တာလဲ?”**",
    p: "At chest height holding Ye Aung and one procession figure facing each other in profile "
      + "beside the well, closer now and both complete. ⚠️ THE PROCESSION FIGURE STANDS SQUARE AND "
      + "STILL WITH ITS HEAD BOWED AND THE WHITE CLOTH HANGING FLAT OVER ITS FACE, AND THE SHEET OF "
      + "TAN-BROWN PAPER IS HELD OUT FLAT AND LEVEL IN BOTH ITS HANDS BETWEEN THEM. ⚠️ YE AUNG'S "
      + "EYES ARE ON THE PAPER AND HIS ARMS ARE AT HIS SIDES. ⚠️ NEITHER IS TOUCHING THE OTHER. "
      + "Warm lantern light on both.",
    u: ["စာရွက်ကို မျက်လုံးမခွာဘဲ ကြည့်နေတယ်။",
      "အဲဒီအချိန် အဝတ်ဖြူဖုံးထားတဲ့သူက မေးလိုက်တယ်။",
      "“တမာချောင်းရွာ ပျောက်ဆုံးမှုကို ဘယ်သူ ဖုံးကွယ်ခဲ့တာလဲ?”"] },

  { t: "His First Answer", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "ရဲအောင်က ချက်ချင်း ပြန်ဖြေတယ်။ “ငါ မသိဘူး!”",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HIS MOUTH IS "
      + "WIDE OPEN AND HIS BROW IS DRAWN DOWN HARD AND THE CORDS STAND OUT IN HIS NECK. ⚠️ HIS EYES "
      + "ARE OPEN AND FIXED STRAIGHT AHEAD. ⚠️ A WET SHINE SITS ALONG HIS HAIRLINE. ⚠️ BEHIND HIM "
      + "AND FAR OUT OF FOCUS, THE BRICK WELL-HEAD AND WHITE SHAPES. Warm lantern light hard from "
      + "one side, deep shadow down the other half of his face.",
    u: ["ရဲအောင်က ချက်ချင်း ပြန်ဖြေတယ်။",
      "“ငါ မသိဘူး!”"] },

  { t: "One Drum at the Well", c: [[1, "stinger"]], l: "ရေတွင်းဟောင်း", k: "well", tm: "proc",
    w: [],
    g: "**ဒုံး!** — ရေတွင်းဟောင်းထဲကနေ ရေသံတွေ ထွက်လာတယ်။",
    p: "At chest height square to the brick well-head, holding it and the ground round it. ⚠️ THE "
      + "ROUND MOUTH OF THE WELL IS OPEN AND THE SHAFT BELOW THE COPING IS SOLID BLACK. ⚠️ THE "
      + "ALUMINIUM BUCKET HANGS STILL FROM THE CROSSBAR AND ITS ROPE IS SLACK. ⚠️ THE OLD CEMENT "
      + "RENDER IS RUBBED AWAY IN PATCHES TO THE SMALL WORN RED BRICKS UNDERNEATH AND THE COPING "
      + "STONES ARE GREEN WITH MOSS. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm lantern light on the "
      + "brick, black in the shaft.",
    u: ["ဒုံး!",
      "အိုးစည်သံတစ်ချက် မြည်သွားတယ်။",
      "ရေတွင်းဟောင်းထဲကနေ ရေသံတွေ ထွက်လာတယ်။"] },

  { t: "Shapes Round the Well", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "wide", tm: "moon",
    w: [],
    g: "ရေတွင်းပတ်ပတ်လည်မှာ လူရိပ်တွေ ပေါ်လာတယ်။ ရဲဝတ်စုံဝတ်ထားတဲ့ လူတွေ။",
    p: "At chest height far enough back to hold the well and the bare earth round it. ⚠️ FIVE MEN "
      + "STAND IN A WIDE EVEN RING ROUND THE WELL-HEAD IN DARK OLD-PATTERN MYANMAR POLICE UNIFORMS "
      + "WITH PEAKED CAPS, each one complete, separated from the next by clear ground and square to "
      + "the well. ⚠️ ALL FIVE HAVE THEIR ARMS AT THEIR SIDES AND THEIR FACES ARE TURNED THE SAME "
      + "WAY, OUT OF THE FRAME TO ONE SIDE. ⚠️ THEY ARE SOLID AND OPAQUE AND STAND ON THE EARTH ON "
      + "BOTH FEET. Cold blue-grey moonlight, colour drained almost to monochrome.",
    u: ["ပြီးတော့ ရေတွင်းပတ်ပတ်လည်မှာ လူရိပ်တွေ ပေါ်လာတယ်။",
      "ရဲဝတ်စုံဝတ်ထားတဲ့ လူတွေ။",
      "သူတို့အားလုံး ရဲအောင်ကို စိုက်ကြည့်နေကြတယ်။"] },

  { t: "Were You Here in 2008", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ရဲအောင်"],
    g: "“အစ်ကို… **၂၀၀၈ ခုနှစ်မှာ** ဒီရွာကို ရောက်ဖူးတာလား?”",
    p: "At chest height holding two men beside the well in profile, a pace apart and both "
      + "complete: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS FACE SQUARE TO THE OTHER "
      + "MAN AND HIS MOUTH OPEN, AND YE AUNG IN THE MID-GREY ZIP JACKET ON THE RIGHT WITH HIS FACE "
      + "TURNED AWAY FROM THIHA AND HIS CHIN DOWN. ⚠️ BOTH ARE LIT THE SAME BY THE LANTERNS ABOVE. "
      + "⚠️ THE BRICK WELL-HEAD AND A FEW WHITE SHAPES SIT BEHIND THEM, SOFT AND OUT OF FOCUS.",
    u: ["ကျွန်တော် သူ့ကို မေးလိုက်တယ်။",
      { text: "“အစ်ကို… ၂၀၀၈ ခုနှစ်မှာ ဒီရွာကို ရောက်ဖူးတာလား?”", say: "“အစ်ကို… နှစ်ထောင့်ရှစ် ခုနှစ်မှာ ဒီရွာကို ရောက်ဖူးတာလား?”" },
      "ရဲအောင်က ခေါင်းခါတယ်။"] },

  { t: "His Second Answer", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "ရဲအောင်က ခေါင်းခါတယ်။ “မရောက်ဖူးဘူး!”",
    p: "Close on Ye Aung at eye height, head and shoulders, his head turned hard to one side and "
      + "held there. ⚠️ HIS EYES ARE SHUT AND HIS MOUTH IS OPEN AND THE SKIN IS PULLED TIGHT ACROSS "
      + "HIS CHEEKBONES. ⚠️ HIS SHOULDERS ARE UP AND THE COLLAR OF THE GREY ZIP JACKET IS PUSHED "
      + "AGAINST HIS JAW. ⚠️ THE SKIN OF HIS FACE IS SMOOTH, EVEN AND WHOLE. ⚠️ BEHIND HIM THE "
      + "FRAME IS DARK. Warm lantern light from one side, falling off fast.",
    u: ["“မရောက်ဖူးဘူး!”",
      "ဒုံး!"] },

  { t: "The Water Goes Black", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "water", tm: "moon",
    w: [],
    g: "ရေတွင်းထဲက ရေတွေဟာ အနက်ရောင်ပြောင်းသွားတယ်။",
    p: "Camera straight down over the coping onto the water far below, the round brick shaft "
      + "closing in round it and filling the edges of the frame. ⚠️ THE DISC OF WATER AT THE BOTTOM "
      + "IS FLAT, STILL AND DEAD MATT BLACK EDGE TO EDGE, with no sky in it and no light on it and "
      + "nothing showing through it. ⚠️ THE BRICKWORK OF THE SHAFT IS DAMP, DARK AND MOSSED AND "
      + "GOES DOWN IN EVEN COURSES. ⚠️ THE SURFACE OF THE WATER IS SMOOTH AND CONTINUOUS. Thin cold "
      + "light down the shaft.",
    u: ["ဒုတိယအိုးစည်သံ။",
      "ရေတွင်းထဲက ရေတွေဟာ အနက်ရောင်ပြောင်းသွားတယ်။",
      "ပြီးတော့ ရေမျက်နှာပြင်ပေါ်မှာ ပုံရိပ်တစ်ခု ပေါ်လာတယ်။"] },

  { t: "A Young Man in Uniform", l: "ရေတွင်းဟောင်း", k: "water", tm: "moon",
    past: true,
    w: [],
    g: "ရေမျက်နှာပြင်ပေါ်မှာ ပုံရိပ်တစ်ခု ပေါ်လာတယ်။ ရဲဝတ်စုံနဲ့ လူငယ်တစ်ယောက်။",
    p: "Camera straight down over the coping onto the flat water far below, the brick shaft round "
      + "the edges of the frame. ⚠️ ON THE BLACK SURFACE THERE IS ONE CLEAR PICTURE OF A YOUNG MAN "
      + "SEEN FROM THE WAIST UP IN A DARK OLD-PATTERN MYANMAR POLICE UNIFORM WITH A PEAKED CAP, in "
      + "flat ordinary daylight, with a sunlit village street and timber houses behind him. ⚠️ A "
      + "SHEAF OF PAPERS IS HELD IN BOTH HIS HANDS AGAINST HIS CHEST. ⚠️ THE PICTURE SITS FLAT ON "
      + "THE WATER AND THE WATER ROUND IT IS BLACK. The picture is lit like daylight and the shaft "
      + "is lit by the moon.",
    u: ["ရဲဝတ်စုံနဲ့ လူငယ်တစ်ယောက်။",
      "သူ့လက်ထဲမှာ စာရွက်တွေ။",
      "မျက်နှာကို သေချာကြည့်လိုက်တော့—"] },

  { t: "Ye Aung, Eighteen Years Ago", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "water", tm: "moon",
    past: true,
    w: [],
    g: "မျက်နှာကို သေချာကြည့်လိုက်တော့— **ရဲအောင်။** အခုထက် အသက်အများကြီး ငယ်နေတဲ့ ရဲအောင်။",
    p: "Camera straight down onto the water, framed tighter so the young man's head and shoulders "
      + "fill most of the frame. ⚠️ HE IS A BURMESE MAN OF ABOUT TWENTY-ONE, SOLIDLY BUILT AND VERY "
      + "UPRIGHT, CLEAN-SHAVEN WITH A SQUARE FACE AND SHORT SHARPLY CUT HAIR UNDER THE PEAKED CAP, "
      + "in a dark old-pattern police uniform buttoned to the throat. ⚠️ HIS SKIN IS WARM AND HIS "
      + "EYES ARE CLEAR AND LEVEL AND HE IS LOOKING STRAIGHT UP OUT OF THE WATER. ⚠️ THE EDGES OF "
      + "THE PICTURE GO SOFT INTO BLACK WATER. Flat ordinary daylight inside the picture.",
    u: ["ရဲအောင်။",
      "အခုထက် အသက်အများကြီး ငယ်နေတဲ့ ရဲအောင်။",
      "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "You Are Lying", c: [[1, "stinger"]], l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ရဲအောင်"],
    g: "“အစ်ကို လိမ်နေတာပဲ…” — ရဲအောင်က မျက်လုံးမှိတ်လိုက်တယ်။",
    p: "At chest height holding two men beside the well in profile, close and both complete: ⚠️ "
      + "THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS FACE TURNED FULL ON TO THE OTHER MAN "
      + "AND HIS EYES WIDE, AND YE AUNG IN THE MID-GREY ZIP JACKET ON THE RIGHT WITH HIS EYES SHUT "
      + "AND HIS CHIN DOWN ON HIS CHEST. ⚠️ YE AUNG'S HANDS ARE CLOSED AT HIS SIDES. ⚠️ THE BRICK "
      + "WELL-HEAD SITS BEHIND THEM. Warm lantern light on both faces, equally.",
    u: ["“အစ်ကို လိမ်နေတာပဲ…”",
      "ရဲအောင်က မျက်လုံးမှိတ်လိုက်တယ်။"] },

  { t: "Yes", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "တတိယအိုးစည်သံ မြည်ခါနီး— **“ဟုတ်တယ်!”** — သူ အော်လိုက်တယ်။",
    p: "Close on Ye Aung at eye height, head and shoulders, his face tipped back and up. ⚠️ HIS "
      + "MOUTH IS WIDE OPEN AND HIS EYES ARE SHUT AND HIS BROW IS DRAWN RIGHT UP. ⚠️ THE CORDS OF "
      + "HIS NECK STAND OUT AND THE COLLAR OF THE GREY ZIP JACKET IS OPEN AT HIS THROAT. ⚠️ THE "
      + "SKIN OF HIS FACE IS SMOOTH, EVEN AND WHOLE AND WET ALONG THE HAIRLINE. ⚠️ BEHIND HIM THE "
      + "FRAME IS BLACK AND SOFT WHITE SHAPES. Warm lantern light from below and one side.",
    u: ["တတိယအိုးစည်သံ မြည်ခါနီး—",
      "“ဟုတ်တယ်!”",
      "သူ အော်လိုက်တယ်။"] },

  { t: "I Have Been Here", l: "ရေတွင်းဟောင်း", k: "group", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "“ငါ ဒီရွာကို ရောက်ဖူးတယ်!” — အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
    p: "⚠️ SIX PEOPLE STANDING IN A LOOSE GROUP ON THE EARTH BESIDE THE WELL, held at chest height "
      + "from in front, all six complete and clear of one another: Thiha in slate-grey, Nanda in "
      + "teal-green, U Ba Oo in the off-white taikpon, Thazin in powder-blue, May Zin in the white "
      + "blouse and spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM IS TURNED THE "
      + "SAME WAY AND EVERY MOUTH IS CLOSED. ⚠️ THERE ARE SIX PEOPLE IN THIS PICTURE. ⚠️ THE BRICK "
      + "WELL-HEAD STANDS BEHIND THEM. Warm lantern light on all six faces equally.",
    u: ["“ငါ ဒီရွာကို ရောက်ဖူးတယ်!”",
      "အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
      "ရဲအောင်က အသက်ပြင်းပြင်း ရှူလိုက်တယ်။"] },

  { t: "New to the Force", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "**“၂၀၀၈ ခုနှစ်တုန်းက** ငါ ရဲတပ်ဖွဲ့ထဲ ဝင်တာ သိပ်မကြာသေးဘူး…”",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera and lower in the "
      + "frame than usual. ⚠️ HIS CHIN IS DOWN AND HIS EYES ARE OPEN AND ANGLED AT THE GROUND. ⚠️ "
      + "HIS MOUTH IS OPEN A LITTLE AND THE SET HAS GONE OUT OF HIS JAW. ⚠️ HIS SHORT HAIR IS "
      + "DISPLACED ON ONE SIDE WHERE IT IS USUALLY COMBED FLAT. ⚠️ BEHIND HIM AND OUT OF FOCUS, "
      + "BRICK AND BLACK. Warm lantern light from above, deep shadow in the eye sockets.",
    u: [{ text: "“၂၀၀၈ ခုနှစ်တုန်းက ငါ ရဲတပ်ဖွဲ့ထဲ ဝင်တာ သိပ်မကြာသေးဘူး…”", say: "“နှစ်ထောင့်ရှစ် ခုနှစ်တုန်းက ငါ ရဲတပ်ဖွဲ့ထဲ ဝင်တာ သိပ်မကြာသေးဘူး…”" },
      "“ဒီရွာမှာ လူတွေပျောက်နေတယ်ဆိုတဲ့ သတင်းရလို့ အထက်အရာရှိတွေနဲ့ လိုက်လာခဲ့တာ…”"] },

  { t: "What Did You Find", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ရဲအောင်"],
    g: "ကျွန်တော် ချက်ချင်း မေးလိုက်တယ်။ “ဘာတွေ့ခဲ့လဲ?”",
    p: "At chest height holding two men beside the well in profile, both complete and a pace "
      + "apart: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT, LEANING IN A LITTLE WITH HIS FACE "
      + "SQUARE TO THE OTHER MAN, AND YE AUNG IN THE MID-GREY ZIP JACKET ON THE RIGHT WITH HIS HEAD "
      + "DOWN. ⚠️ NEITHER IS TOUCHING THE OTHER AND THE GROUND BETWEEN THEM IS BARE EARTH. ⚠️ "
      + "BEHIND THEM THE WELL AND A FEW WHITE SHAPES ARE SOFT AND OUT OF FOCUS. Warm lantern light "
      + "on both faces.",
    u: ["ကျွန်တော် ချက်ချင်း မေးလိုက်တယ်။",
      "“ဘာတွေ့ခဲ့လဲ?”"] },

  { t: "An Empty Village", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "“ရွာတစ်ရွာလုံးမှာ လူတစ်ယောက်မှ မရှိတော့ဘူး… အိမ်တွေကတော့ အကောင်းအတိုင်းပဲ…”",
    p: "Close on Ye Aung at eye height, head and shoulders, his face angled away from the camera "
      + "and his eyes open and focused on nothing close by. ⚠️ HIS MOUTH IS OPEN AND HIS BROW IS "
      + "FLAT. ⚠️ THE SKIN UNDER HIS EYES IS DARK AND HIS FACE IS OTHERWISE SMOOTH AND EVEN. ⚠️ THE "
      + "COLLAR OF THE GREY ZIP JACKET AND THE DARK T-SHIRT UNDER IT SIT ACROSS THE BOTTOM OF THE "
      + "FRAME. ⚠️ BEHIND HIM THE FRAME IS BLACK. Warm lantern light low from one side.",
    u: ["ရဲအောင်က ခေါင်းခါတယ်။",
      "“ရွာတစ်ရွာလုံးမှာ လူတစ်ယောက်မှ မရှိတော့ဘူး…”",
      "“အိမ်တွေကတော့ အကောင်းအတိုင်းပဲ…”"] },

  { t: "Plates and Clothes Still There", l: "ရေတွင်းဟောင်း", k: "insert", tm: "proc",
    past: true,
    w: [],
    g: "“ထမင်းပန်းကန်တွေ၊ အဝတ်အစားတွေ… အားလုံး ရှိနေတယ်… ဒါပေမယ့် လူတွေ ပျောက်သွားကြတာ…”",
    p: "Tight on a low round timber table on a plank floor in flat ordinary daylight, filling the "
      + "frame, shallow focus. ⚠️ FOUR WHITE ENAMEL PLATES WITH CHIPPED DARK-BLUE RIMS STAND ON IT "
      + "WITH FOOD STILL ON THEM AND FOUR METAL SPOONS LYING BESIDE THEM, and a folded cotton shirt "
      + "lies across one corner of the floor beside a pair of rubber slippers. ⚠️ EVERYTHING ON THE "
      + "TABLE IS WHOLE, UPRIGHT AND IN ITS PLACE. ⚠️ THERE IS NOBODY IN THE PICTURE. Flat overcast "
      + "daylight from one side, the room beyond soft and out of focus.",
    u: ["“ထမင်းပန်းကန်တွေ၊ အဝတ်အစားတွေ… အားလုံး ရှိနေတယ်…”",
      "“ဒါပေမယ့် လူတွေ ပျောက်သွားကြတာ…”"] },

  { t: "Then Why a Natural Disaster", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["နန္ဒာ"],
    g: "“ဒါဆို ဘာကြောင့် သဘာဝဘေးအန္တရာယ်ကြောင့် ပျောက်သွားတယ်လို့ သတင်းထွက်ခဲ့တာလဲ?”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ SHE IS THE SLIM "
      + "COMPOSED WOMAN IN THE DEEP TEAL-GREEN LONG-SLEEVED BLOUSE WITH HER HAIR PULLED BACK INTO A "
      + "LOW TIDY PONYTAIL AND A PLAIN METAL WRISTWATCH ON HER LEFT WRIST. ⚠️ HER CHIN IS LEVEL, "
      + "HER EYES ARE OPEN AND STEADY AND HER LIPS ARE PARTED. ⚠️ HER FACE IS CALM AND COMPLETELY "
      + "ORDINARY. ⚠️ BEHIND HER AND OUT OF FOCUS, LANTERN COLOUR AND BLACK. Warm lantern light, "
      + "even on her face.",
    u: ["နန္ဒာက မေးတယ်။",
      "“ဒါဆို ဘာကြောင့် သဘာဝဘေးအန္တရာယ်ကြောင့် ပျောက်သွားတယ်လို့ သတင်းထွက်ခဲ့တာလဲ?”",
      "ရဲအောင် တိတ်သွားတယ်။"] },

  { t: "We Rewrote the Report", c: [[1, "bigstinger"]], l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "ရဲအောင် တိတ်သွားတယ်။ ပြီးတော့— **“ငါတို့ အစီရင်ခံစာကို ပြင်ရေးခဲ့ကြတာ…”**",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE "
      + "OPEN AND LEVEL AND ON THE CAMERA FOR THE FIRST TIME, AND HIS MOUTH IS OPEN. ⚠️ HIS FACE IS "
      + "COMPLETELY STILL AND THE SKIN OF IT IS SMOOTH AND EVEN. ⚠️ ONE WET LINE RUNS FROM THE "
      + "INNER CORNER OF ONE EYE DOWN ALONGSIDE HIS NOSE. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, THE "
      + "BRICK WELL AND WHITE CLOTH. Warm lantern light flat on his face.",
    u: ["ပြီးတော့—",
      "“ငါတို့ အစီရင်ခံစာကို ပြင်ရေးခဲ့ကြတာ…”",
      "ကျွန်တော် မယုံနိုင်ဘူး။"] },

  { t: "Orders from Above", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ရဲအောင်"],
    g: "“ဘာလို့လဲ?” — “အထက်က အမိန့်ပေးခဲ့တာ…”",
    p: "At chest height holding two men beside the well in profile, both complete and a pace "
      + "apart: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS HEAD BACK A LITTLE AND HIS "
      + "MOUTH OPEN, AND YE AUNG IN THE MID-GREY ZIP JACKET ON THE RIGHT FACING HIM SQUARELY WITH "
      + "HIS CHIN LEVEL. ⚠️ BOTH SETS OF ARMS HANG AT THEIR SIDES AND NEITHER IS TOUCHING THE "
      + "OTHER. ⚠️ BEHIND THEM THE BRICK WELL-HEAD AND THE WHITE SHAPES ARE SOFT AND DARK. Warm "
      + "lantern light on both faces.",
    u: ["“ဘာလို့လဲ?”",
      "ရဲအောင်က ကျွန်တော်တို့ကို ကြည့်တယ်။",
      "“အထက်က အမိန့်ပေးခဲ့တာ…”"] },

  { t: "Write It This Way", l: "ရေတွင်းဟောင်း", k: "paper", tm: "proc",
    paper: true,
    w: ["အစီရင်ခံစာ"],
    g: "“ရွာသားတွေ သဘာဝဘေးအန္တရာယ်ကြောင့် ပျောက်ဆုံးသွားတယ်လို့ပဲ ရေးရမယ်တဲ့…” — သူ ခဏရပ်လိုက်တယ်။",
    p: "Camera straight down on the same sheet of old typed paper held flat, framed on its lower "
      + "two thirds so the block of close typed lines fills the frame. ⚠️ THE LINES RUN EVENLY "
      + "ACROSS THE SHEET AS ROWS OF SMALL SOFT DARK MARKS, FADED AND SLIGHTLY OUT OF FOCUS. ⚠️ A "
      + "FADED PURPLE INK STAMP SITS ACROSS ONE BOTTOM CORNER, BLURRED AND SOFT. ⚠️ THE FOXING "
      + "SPOTS AND THE GRAIN OF THE PAPER ARE SHARP. Flat even lantern light, a soft shadow along "
      + "the fold.",
    u: ["“ရွာသားတွေ သဘာဝဘေးအန္တရာယ်ကြောင့် ပျောက်ဆုံးသွားတယ်လို့ပဲ ရေးရမယ်တဲ့…”",
      "သူ ခဏရပ်လိုက်တယ်။"] },

  { t: "I Was Afraid Too", l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ရဲအောင်"],
    g: "“အဲဒီအချိန်က ငါလည်း ကြောက်ခဲ့တယ်… အလုပ်ပြုတ်မှာကြောက်တယ်…”",
    p: "Close on Ye Aung at eye height, head and shoulders, his face angled down. ⚠️ BOTH EYES ARE "
      + "OPEN AND WET AND LOW AND THE SKIN ROUND THEM IS SWOLLEN. ⚠️ HIS MOUTH IS OPEN AND HIS "
      + "BOTTOM LIP IS LOOSE. ⚠️ THE TIDY SIDE PARTING IN HIS HAIR IS BROKEN UP. ⚠️ THE SKIN OF HIS "
      + "FACE IS SMOOTH, EVEN AND WHOLE. ⚠️ BEHIND HIM THE FRAME IS BLACK. Warm lantern light low "
      + "from one side, hard shadow across the other half of his face.",
    u: ["“အဲဒီအချိန်က ငါလည်း ကြောက်ခဲ့တယ်…”",
      "“အလုပ်ပြုတ်မှာကြောက်တယ်…”",
      "“အမိန့်မနာခံရင် ဘာဖြစ်မလဲဆိုတာ ကြောက်တယ်…”"] },

  { t: "He Wrote Something Else", l: "ရေတွင်းဟောင်း", k: "behind", tm: "proc",
    w: ["ရဲအောင်"],
    g: "သူ ခေါင်းငုံ့လိုက်တယ်။ **“ဒါကြောင့် ငါမြင်ခဲ့တဲ့အတိုင်း မရေးခဲ့ဘူး…”**",
    p: "Camera at standing height a little way back, the back of one man's head and shoulders "
      + "filling the lower frame in a plain mid-grey zip jacket, his head bowed so the nape of his "
      + "neck is turned to the camera. ⚠️ BEYOND HIM THE OLD BRICK WELL-HEAD STANDS IN THE MIDDLE "
      + "DISTANCE WITH ITS TIMBER POSTS AND HANGING BUCKET, and beyond that a wide arc of figures "
      + "in off-white festival clothes stands facing him. ⚠️ THE GROUND BETWEEN HIM AND THE WELL IS "
      + "BARE EARTH. Warm lantern light from above.",
    u: ["သူ ခေါင်းငုံ့လိုက်တယ်။",
      "“ဒါကြောင့် ငါမြင်ခဲ့တဲ့အတိုင်း မရေးခဲ့ဘူး…”",
      "ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။"] },

  { t: "A Whole Village, Buried", l: "ရေတွင်းဟောင်း", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "လူတွေ ပျောက်ဆုံးသွားတဲ့ အမှုကြီးတစ်ခု။ ဒါကို သဘာဝဘေးအန္တရာယ်ဆိုပြီး ဖုံးကွယ်ထားခဲ့တာ။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES "
      + "ARE OPEN AND LEVEL AND ANGLED PAST THE CAMERA AND HIS MOUTH IS CLOSED IN A FLAT LINE. ⚠️ "
      + "THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP AND HIS SHORT HAIR IS NEAT. ⚠️ "
      + "HIS JAW IS SET AND HIS SHOULDERS ARE SQUARE. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, LANTERN "
      + "COLOUR AND WHITE SHAPES. Warm lantern light on his face, black behind him.",
    u: ["လူတွေ ပျောက်ဆုံးသွားတဲ့ အမှုကြီးတစ်ခု။",
      "ဒါကို သဘာဝဘေးအန္တရာယ်ဆိုပြီး ဖုံးကွယ်ထားခဲ့တာ။",
      "ဒါဆို ဒီရွာမှာ တကယ်ဘာဖြစ်ခဲ့တာလဲ?"] },

  { t: "I Know, Said U Ba Oo", c: [[1, "stinger"]], l: "ရေတွင်းဟောင်း", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "အဲဒီအချိန် ဦးဘဦးက တိုးတိုးပြောတယ်။ **“ငါ သိတယ်…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HE IS THE "
      + "THIN OLD MAN IN THE OFF-WHITE COLLARLESS TAIKPON JACKET WITH FULL WHITE HAIR COMBED BACK "
      + "AND DEEP VERTICAL LINES DOWN HIS LONG NARROW FACE. ⚠️ HIS EYES ARE OPEN AND STEADY AND HIS "
      + "LIPS ARE PARTED A LITTLE. ⚠️ HIS FACE IS CALM AND HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND "
      + "HIM AND OUT OF FOCUS, LANTERN COLOUR AND BLACK. Warm lantern light soft across his face.",
    u: ["အဲဒီအချိန် ဦးဘဦးက တိုးတိုးပြောတယ်။",
      "“ငါ သိတယ်…”",
      "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "He Stops Talking", l: "ရေတွင်းဟောင်း", k: "two", tm: "proc",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ဦးဘဦးက စကားဆက်မပြောတော့ဘူး။ သူ့မျက်လုံးတွေက ပွဲလှည့်အဖွဲ့ကို ကြည့်နေတယ်။",
    p: "At chest height holding two men beside the well in profile, both complete and a pace "
      + "apart: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT, TURNED FULL ON TO THE OLD MAN, AND U "
      + "BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT, HIS FACE TURNED PAST THIHA AND AWAY DOWN THE "
      + "ROAD. ⚠️ U BA OO'S MOUTH IS CLOSED AND HIS EYES ARE OPEN AND FIXED ON SOMETHING FAR OFF. "
      + "⚠️ BEHIND THEM, WHITE SHAPES SOFT AND OUT OF FOCUS. Warm lantern light on both faces.",
    u: ["ဒါပေမယ့် ဦးဘဦးက စကားဆက်မပြောတော့ဘူး။",
      "သူ့မျက်လုံးတွေက ပွဲလှည့်အဖွဲ့ကို ကြည့်နေတယ်။",
      "ရဲအောင် အမှန်အတိုင်းဝန်ခံလိုက်တဲ့အတွက် အိုးစည်သံတွေ ပြန်မြည်လာတယ်။"] },

  { t: "The Second Truth Is Paid", l: "ရေတွင်းဟောင်း", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ရဲအောင် အမှန်အတိုင်းဝန်ခံလိုက်တဲ့အတွက် အိုးစည်သံတွေ ပြန်မြည်လာတယ်။ ဒုတိယအမှန်တရား ပြည့်သွားပြီ။",
    p: "At chest height far enough back to hold the well and the procession round it. ⚠️ THE "
      + "FIGURES IN OFF-WHITE HAVE TURNED AWAY FROM THE WELL AND FACE DOWN THE ROAD, THEIR HEADS "
      + "BOWED AND THEIR ARMS AT THEIR SIDES, AND THE GOLD UMBRELLAS ABOVE THEM ARE UPRIGHT AND "
      + "LEVEL. ⚠️ THE GROUND BESIDE THE WELL-HEAD IS BARE PACKED EARTH. ⚠️ THE ALUMINIUM BUCKET "
      + "HANGS STILL FROM THE CROSSBAR. Warm uneven lantern light, black above.",
    u: ["ဒုတိယအမှန်တရား ပြည့်သွားပြီ။",
      "ကျွန်တော်တို့ ခုနစ်ယောက် ပွဲလှည့်အဖွဲ့နောက်ကို ဆက်လိုက်ခဲ့ကြတယ်။"] },

  { t: "The Monastery Is Close", l: "ရွာလယ်လမ်းမ", k: "road", tm: "proc",
    lines: true, houses: true,
    w: [],
    g: "ကျွန်တော်တို့ ခုနစ်ယောက် ပွဲလှည့်အဖွဲ့နောက်ကို ဆက်လိုက်ခဲ့ကြတယ်။ အခုတော့ ဘုန်းကြီးကျောင်းဟောင်းကို နီးလာပြီ။",
    p: "At chest height in the middle of the earth road looking down its length. ⚠️ AT THE FAR END "
      + "OF THE ROAD AND STILL SMALL IN THE FRAME STANDS A LARGE OLD WOODEN MYANMAR MONASTERY: a "
      + "long teak hall raised on heavy round posts, three tiered shingle roofs rising behind one "
      + "another, tall timber doors at the head of a flight of steps, all of it unlit and black "
      + "against the sky. ⚠️ THE LANTERNS OVERHEAD STOP SHORT OF IT. ⚠️ THE WHITE LINES RUN DOWN "
      + "BOTH SIDES OF THE ROAD. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["အခုတော့ ဘုန်းကြီးကျောင်းဟောင်းကို နီးလာပြီ။",
      "ဒါပေမယ့် ဦးဘဦးရဲ့မျက်နှာက ပိုပြီး ပျက်လာတယ်။",
      "ကျွန်တော် သူ့အနားကို ကပ်သွားတယ်။"] },

  { t: "Too Soon to Know", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဦးလေး… ဒီရွာမှာ တကယ်ဘာဖြစ်ခဲ့တာလဲ?” — “သီဟ… မင်း သိဖို့ အချိန်မတန်သေးဘူး…”",
    p: "At chest height holding two men walking side by side in the road in profile, both complete "
      + "and close: ⚠️ THIHA IN THE SLATE-GREY SHIRT WITH HIS FACE TURNED TO THE OLD MAN, AND U BA "
      + "OO IN THE OFF-WHITE TAIKPON WITH HIS FACE TURNED TO THIHA AND HIS CHIN A LITTLE DOWN. ⚠️ U "
      + "BA OO'S EYES ARE OPEN AND STEADY AND HIS MOUTH IS OPEN. ⚠️ THE WHITE LINE RUNS ALONG THE "
      + "GROUND PAST THEIR FEET AND LIT LANTERNS RUN OVERHEAD. Warm uneven lantern light on both "
      + "faces.",
    u: ["“ဦးလေး… ဒီရွာမှာ တကယ်ဘာဖြစ်ခဲ့တာလဲ?”",
      "သူက ကျွန်တော့်ကို လှည့်ကြည့်တယ်။",
      "“သီဟ… မင်း သိဖို့ အချိန်မတန်သေးဘူး…”"] },

  { t: "Four of Us Are Dead", c: [[1, "stinger"]], l: "ရွာလယ်လမ်းမ", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "“ကျွန်တော်တို့ လူလေးယောက် သေပြီးပြီ။ ခုနကတစ်ယောက် ထပ်သေတယ်။ အခုထိ ဘာမှမသိရသေးဘူး!”",
    p: "Close on Thiha at his eye height, head and shoulders, turned three quarters to the camera. "
      + "⚠️ HIS MOUTH IS WIDE OPEN AND HIS BROW IS DRAWN DOWN HARD AND THE CORDS STAND OUT IN HIS "
      + "NECK. ⚠️ HIS EYES ARE OPEN AND FIXED OFF TO ONE SIDE. ⚠️ THE SMALL PALE HEALED SCAR ABOVE "
      + "HIS LEFT EYEBROW IS SHARP. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, LANTERNS AND THE DARK ROAD. "
      + "Warm lantern light hard on one side of his face.",
    u: ["“အဲဒီစကားပဲ ထပ်မပြောပါနဲ့တော့ ဦးလေး!”",
      "ကျွန်တော် စိတ်မရှည်တော့ဘူး။",
      "“ကျွန်တော်တို့ လူလေးယောက် သေပြီးပြီ။ ခုနကတစ်ယောက် ထပ်သေတယ်။ အခုထိ ဘာမှမသိရသေးဘူး!”"] },

  { t: "Why Did You Keep It", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဦးလေးက ဒီရွာကို သိတယ်ဆိုရင် ဘာလို့ အစကတည်းက မပြောခဲ့တာလဲ?”",
    p: "At chest height holding two men in the road in profile, both complete and a pace apart: ⚠️ "
      + "THIHA IN THE SLATE-GREY SHIRT ON THE LEFT, SQUARE TO THE OLD MAN WITH HIS MOUTH OPEN, AND "
      + "U BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT WITH HIS HEAD BOWED AND HIS EYES ON THE "
      + "GROUND. ⚠️ THE OLD MAN'S HANDS HANG AT HIS SIDES. ⚠️ THE WHITE LINE RUNS ALONG THE GROUND "
      + "BESIDE THEM AND LIT LANTERNS RUN OVERHEAD. Warm lantern light from above, both faces lit "
      + "the same.",
    u: ["ဦးဘဦးက ဘာမှပြန်မပြောဘူး။",
      "ကျွန်တော် ဆက်မေးလိုက်တယ်။",
      "“ဦးလေးက ဒီရွာကို သိတယ်ဆိုရင် ဘာလို့ အစကတည်းက မပြောခဲ့တာလဲ?”"] },

  { t: "Because I Was Afraid", l: "ရွာလယ်လမ်းမ", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“ငါ ကြောက်လို့ပါကွာ…” — “ဘာကိုကြောက်တာလဲ?”",
    p: "Close on U Ba Oo at eye height, head and shoulders, his head bowed and turned a little "
      + "away. ⚠️ HIS EYES ARE OPEN AND ANGLED DOWN AND THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE "
      + "FULL OF SHADOW. ⚠️ HIS MOUTH IS OPEN A LITTLE AND HIS BOTTOM LIP IS LOOSE. ⚠️ HIS WHITE "
      + "HAIR IS COMBED BACK AND NEAT. ⚠️ BEHIND HIM AND OUT OF FOCUS, LANTERN COLOUR AND BLACK. "
      + "Warm lantern light from above, deep shadow in the eye sockets.",
    u: ["သူက ခေါင်းငုံ့လိုက်တယ်။",
      "“ငါ ကြောက်လို့ပါကွာ…”",
      "“ဘာကိုကြောက်တာလဲ?”"] },

  { t: "Something Getting Out", c: [[1, "bigstinger"]], l: "ရွာလယ်လမ်းမ", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက တိုးတိုးပြောတယ်။ **“ဒီရွာက အရာတစ်ခု ထွက်သွားမှာကို…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, his face lifted and turned full on to "
      + "the camera. ⚠️ HIS EYES ARE WIDE OPEN AND STEADY AND HIS MOUTH IS OPEN. ⚠️ THE SKIN OF HIS "
      + "FACE IS SMOOTH BETWEEN THE DEEP LINES AND HIS COLOUR IS WARM AND ORDINARY. ⚠️ ONE SHOULDER "
      + "OF THE OFF-WHITE TAIKPON SITS ACROSS THE BOTTOM OF THE FRAME. ⚠️ BEHIND HIM AND FAR OUT OF "
      + "FOCUS, A ROW OF LIT PAPER LANTERNS. Warm lantern light flat across his face.",
    u: ["ဦးဘဦးက တိုးတိုးပြောတယ်။",
      "“ဒီရွာက အရာတစ်ခု ထွက်သွားမှာကို…”",
      "ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။"] },

  { t: "What Thing", l: "ရွာလယ်လမ်းမ", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဘာအရာလဲ?” — သူ ပြန်မဖြေတော့ဘူး။",
    p: "At chest height holding two men in the road in profile, both complete and a pace apart: ⚠️ "
      + "THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS FACE SQUARE TO THE OLD MAN AND HIS BROW "
      + "DRAWN IN, AND U BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT WITH HIS FACE TURNED AWAY DOWN "
      + "THE ROAD AND HIS MOUTH CLOSED. ⚠️ NEITHER IS TOUCHING THE OTHER. ⚠️ THE WHITE LINE RUNS "
      + "ALONG THE GROUND BESIDE THEM. Warm uneven lantern light from above.",
    u: ["“ဘာအရာလဲ?”",
      "သူ ပြန်မဖြေတော့ဘူး။"] },

  { t: "The Drums Stop Again", l: "ကုက္ကိုပင်", k: "proc", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "အိုးစည်သံတွေ ရပ်သွားတယ်။ တတိယရပ်နားတဲ့နေရာ။",
    p: "At chest height in the open ground facing the procession, far enough back to hold the "
      + "front rank and the umbrellas above. ⚠️ EVERY FIGURE IS STOPPED SQUARE AND STILL WITH ITS "
      + "HEAD BOWED AND ITS ARMS DOWN. ⚠️ BEHIND AND ABOVE THEM THE WIDE FLAT BRANCHES OF A LARGE "
      + "OLD RAIN TREE SPREAD RIGHT ACROSS THE TOP OF THE FRAME, black against a black sky with a "
      + "few long seed pods hanging. ⚠️ THE GOLD UMBRELLAS STAND UPRIGHT AND LEVEL AMONG THEM. Warm "
      + "uneven lantern light.",
    u: ["အဲဒီအချိန်မှာပဲ—",
      "အိုးစည်သံတွေ ရပ်သွားတယ်။",
      "တတိယရပ်နားတဲ့နေရာ။"] },

  { t: "Under the Rain Tree", l: "ကုက္ကိုပင်", k: "wide", tm: "proc",
    w: [],
    g: "ဘုန်းကြီးကျောင်းရှေ့က ကုက္ကိုပင်ကြီးအောက်။",
    p: "At chest height far enough back to hold the rain tree and the monastery behind it. ⚠️ THE "
      + "BROAD DARK TRUNK STANDS IN THE LEFT OF THE FRAME WITH ITS BRANCHES SPREADING WIDE AND FLAT "
      + "ACROSS THE TOP OF IT. ⚠️ BEHIND IT AND A LITTLE TO ONE SIDE STANDS THE MONASTERY: a long "
      + "teak hall raised on heavy round posts with a broad verandah and a carved balustrade, three "
      + "tiered shingle roofs rising behind one another, tall timber doors bound with black iron at "
      + "the head of worn timber steps. ⚠️ THE BUILDING IS UNLIT. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE. Lantern light on the trunk.",
    u: ["ဘုန်းကြီးကျောင်းရှေ့က ကုက္ကိုပင်ကြီးအောက်။",
      "ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "The Third Truth: U Ba Oo", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“တတိယအမှန်တရား…” **“ဦးဘဦး…”** — ဦးဘဦးက မျက်လုံးမှိတ်လိုက်တယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ BOTH HIS EYES "
      + "ARE CLOSED AND THE LIDS ARE SMOOTH AND THE LASHES ARE DOWN. ⚠️ HIS MOUTH IS CLOSED AND "
      + "LEVEL AND HIS CHIN IS UP. ⚠️ HIS WHITE HAIR IS COMBED BACK AND THE DEEP VERTICAL LINES RUN "
      + "DOWN HIS LONG NARROW FACE. ⚠️ HIS FACE IS COMPLETELY STILL AND HIS SKIN IS WARM AND "
      + "ORDINARY. ⚠️ BEHIND HIM AND OUT OF FOCUS, A DARK TRUNK AND WHITE CLOTH. Warm lantern light "
      + "soft across his face.",
    u: ["“တတိယအမှန်တရား…”",
      "“ဦးဘဦး…”",
      "ဦးဘဦးက မျက်လုံးမှိတ်လိုက်တယ်။"] },

  { t: "A Face That Expected This", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "သူ့မျက်နှာမှာ အံ့ဩမှုမရှိဘူး။ ဒီလိုဖြစ်လာမယ်ဆိုတာ သိထားသလိုပဲ။",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera with his eyes "
      + "open again. ⚠️ HIS EYES ARE LEVEL AND STEADY AND HIS BROW IS SMOOTH AND FLAT. ⚠️ HIS MOUTH "
      + "IS CLOSED AND THE CORNERS OF IT ARE LEVEL. ⚠️ HIS SHOULDERS ARE DOWN AND SQUARE AND THE "
      + "OFF-WHITE TAIKPON IS BUTTONED TO THE THROAT. ⚠️ HIS FACE IS CALM AND COMPLETELY ORDINARY. "
      + "⚠️ BEHIND HIM AND FAR OUT OF FOCUS, LANTERN COLOUR AND THE DARK TREE. Warm even lantern "
      + "light.",
    u: ["သူ့မျက်နှာမှာ အံ့ဩမှုမရှိဘူး။",
      "ဒီလိုဖြစ်လာမယ်ဆိုတာ သိထားသလိုပဲ။",
      "ပွဲလှည့်အဖွဲ့ထဲက အဝတ်ဖြူဖုံးထားတဲ့သူတစ်ယောက် ရှေ့ထွက်လာတယ်။"] },

  { t: "An Old Photograph", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ဦးဘဦး", "ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်အဖွဲ့ထဲက အဝတ်ဖြူဖုံးထားတဲ့သူတစ်ယောက် ရှေ့ထွက်လာတယ်။ သူ့လက်ထဲမှာ ဓာတ်ပုံဟောင်းတစ်ပုံ။",
    p: "At chest height holding two figures facing each other in profile under the rain tree, a "
      + "pace apart and both complete: ⚠️ U BA OO IN THE OFF-WHITE TAIKPON ON THE LEFT WITH HIS "
      + "CHIN LEVEL, AND ONE PROCESSION FIGURE IN OFF-WHITE ON THE RIGHT, CLEAR OF THE RANK BEHIND "
      + "IT, ITS HEAD BOWED. ⚠️ IT HOLDS ONE SMALL OLD COLOUR PHOTOGRAPHIC PRINT FLAT AND LEVEL IN "
      + "BOTH OPEN HANDS BETWEEN THEM. ⚠️ THE GROUND BETWEEN THEM IS BARE PACKED EARTH. Warm "
      + "lantern light on both.",
    u: ["သူ့လက်ထဲမှာ ဓာတ်ပုံဟောင်းတစ်ပုံ။",
      "ဦးဘဦးရှေ့ကို ချလိုက်တယ်။",
      "ကျွန်တော် ဓာတ်ပုံကို လှမ်းကြည့်လိုက်တယ်။"] },

  { t: "Gold Umbrellas in Daylight", l: "ကုက္ကိုပင်", k: "print", tm: "proc",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ရှေးဟောင်းရွာတစ်ရွာ။ ရှင်ပြုလှည့်ပွဲ။ ရွှေထီးတွေ။",
    p: "Camera straight down on the old print held open in two hands, the print filling the frame "
      + "and the fingertips at its edges. ⚠️ THE PICTURE ON IT IS A VILLAGE SHINPYU PROCESSION IN "
      + "FLAT OVERCAST DAYLIGHT: tall gold ceremonial umbrellas standing along a dirt village "
      + "street, timber houses and a split-bamboo fence behind them, the whole scene warm "
      + "yellow-orange and low in contrast. ⚠️ THE PRINT IS CURLED AT TWO CORNERS AND RUBBED PALE "
      + "ROUND THE EDGES AND HAS A NARROW WHITE BORDER. Flat even lantern light across the paper.",
    u: ["ရှေးဟောင်းရွာတစ်ရွာ။",
      "ရှင်ပြုလှည့်ပွဲ။",
      "ရွှေထီးတွေ။"] },

  { t: "A Man in the Middle of It", l: "ကုက္ကိုပင်", k: "print", tm: "proc",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ဓာတ်ပုံရဲ့အလယ်မှာ ရပ်နေတဲ့ လူတစ်ယောက်။ **ဦးဘဦး။** အခုထက် အများကြီးငယ်နေတဲ့ ဦးဘဦး။",
    p: "Camera straight down on the same print, framed tighter on the middle of the picture. ⚠️ "
      + "ONE MAN STANDS AT THE CENTRE OF THE PHOTOGRAPHED CROWD, A BURMESE MAN OF ABOUT "
      + "FORTY-THREE, THIN AND UPRIGHT, IN A COLLARLESS TAIKPON JACKET AND A PASOE, his hair dark "
      + "and combed back and his face long and narrow and clean-shaven. ⚠️ HE IS FACING THE CAMERA "
      + "THAT TOOK THE PHOTOGRAPH AND HIS FACE IS SMALL, SOFT AND GRAINY the way a face is in an "
      + "old snapshot. ⚠️ THE VILLAGERS AROUND HIM ARE SOFTER STILL. Flat even lantern light across "
      + "the paper.",
    u: ["ပွဲကြည့်နေတဲ့ ရွာသားတွေ။",
      "ပြီးတော့ ဓာတ်ပုံရဲ့အလယ်မှာ ရပ်နေတဲ့ လူတစ်ယောက်။",
      "ဦးဘဦး။"] },

  { t: "The Black Puppet in His Hands", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "print", tm: "proc",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ကျွန်တော် မျက်လုံးပြူးသွားတာက သူ့လက်ထဲက အရာကြောင့်ပဲ။ **အနက်ရောင်ရုပ်သေးရုပ်။**",
    p: "Camera straight down on the same print, framed tighter still on the man's arms and chest. "
      + "⚠️ HELD AGAINST HIM IN BOTH ARMS IS A CARVED WOODEN MARIONETTE ABOUT SEVENTY CENTIMETRES "
      + "TALL, PAINTED MATT BLACK ALL OVER, IN A MINISTER'S COSTUME OF VERY DARK SILK WITH A STIFF "
      + "POINTED HEADDRESS AND A SHORT CAPE. ⚠️ ITS CARVED WOODEN JOINTS ARE VISIBLE AND ITS "
      + "STRINGS HANG SLACK DOWN PAST HIS ARM. ⚠️ IT READS AS ONE SOLID BLACK SHAPE AGAINST THE "
      + "PALE CLOTH OF HIS JACKET. ⚠️ EVERYTHING IN THE PICTURE STAYS SOFT AND GRAINY. Flat even "
      + "lantern light.",
    u: ["အခုထက် အများကြီးငယ်နေတဲ့ ဦးဘဦး။",
      "ဒါပေမယ့် ကျွန်တော် မျက်လုံးပြူးသွားတာက သူ့လက်ထဲက အရာကြောင့်ပဲ။",
      "အနက်ရောင်ရုပ်သေးရုပ်။"] },

  { t: "The Same Puppet", l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "အခု ကျွန်တော်တို့ကို ပွဲကစားခိုင်းနေတဲ့ ရုပ်သေးရုပ်နဲ့ တစ်ပုံစံတည်း။ ကျွန်တော် ဓာတ်ပုံကို လက်ညှိုးထိုးလိုက်တယ်။",
    p: "At chest height holding two men under the rain tree in profile, both complete and close: "
      + "⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH ONE ARM RAISED AND ONE FOREFINGER OUT "
      + "AND DOWN TOWARDS SOMETHING HELD BELOW THE FRAME, AND U BA OO IN THE OFF-WHITE TAIKPON ON "
      + "THE RIGHT WITH HIS FACE TURNED TO THIHA. ⚠️ THIHA'S EYES ARE WIDE AND HIS MOUTH IS OPEN. "
      + "⚠️ THE OLD MAN'S MOUTH IS CLOSED. ⚠️ BEHIND THEM THE DARK TRUNK AND WHITE CLOTH ARE SOFT. "
      + "Warm lantern light.",
    u: ["အခု ကျွန်တော်တို့ကို ပွဲကစားခိုင်းနေတဲ့ ရုပ်သေးရုပ်နဲ့ တစ်ပုံစံတည်း။",
      "ကျွန်တော် ဓာတ်ပုံကို လက်ညှိုးထိုးလိုက်တယ်။",
      "“ဦးလေး… အဲဒါ…”"] },

  { t: "I Held That Puppet", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“ဟုတ်တယ်…” — သူ့အသံက တုန်နေတယ်။ “အဲဒီရုပ်သေးကို ငါ ကိုင်ခဲ့ဖူးတယ်…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE "
      + "OPEN AND WET AND HIS MOUTH IS OPEN A LITTLE AND HIS BOTTOM LIP IS LOOSE. ⚠️ HIS CHIN IS "
      + "DOWN AND HIS HEAD IS TIPPED FORWARD. ⚠️ HIS WHITE HAIR IS COMBED BACK AND THE DEEP "
      + "VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS SKIN IS SMOOTH BETWEEN THEM AND "
      + "WARM AND ORDINARY. ⚠️ BEHIND HIM THE FRAME IS DARK. Warm lantern light from above, falling "
      + "off fast.",
    u: ["ဦးဘဦးက ခေါင်းညိတ်တယ်။",
      "“ဟုတ်တယ်…”",
      "သူ့အသံက တုန်နေတယ်။",
      "“အဲဒီရုပ်သေးကို ငါ ကိုင်ခဲ့ဖူးတယ်…”"] },

  { t: "What Did You Do That Day", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    proc: true, hidden: true,
    w: ["ဦးဘဦး", "ပွဲလှည့်သူ"],
    g: "**“၂၀၀၈ ခုနှစ် မေလ ၃ ရက်နေ့မှာ မင်း ဘာလုပ်ခဲ့သလဲ?”**",
    p: "At chest height holding U Ba Oo and one procession figure facing each other in profile "
      + "under the rain tree, close and both complete. ⚠️ THE PROCESSION FIGURE STANDS SQUARE AND "
      + "STILL WITH ITS HEAD BOWED AND THE WHITE CLOTH HANGING FLAT OVER ITS FACE AND BOTH ITS "
      + "HANDS OPEN AND EMPTY AT ITS SIDES. ⚠️ U BA OO FACES IT WITH HIS CHIN UP AND HIS EYES OPEN "
      + "AND LEVEL. ⚠️ THE GROUND BETWEEN THEM IS BARE EARTH AND NEITHER IS TOUCHING THE OTHER. "
      + "Warm lantern light on both.",
    u: ["အဲဒီအချိန် အဝတ်ဖြူဖုံးထားတဲ့သူက မေးလိုက်တယ်။",
      { text: "“၂၀၀၈ ခုနှစ် မေလ ၃ ရက်နေ့မှာ မင်း ဘာလုပ်ခဲ့သလဲ?”", say: "“နှစ်ထောင့်ရှစ် ခုနှစ် မေလ သုံးရက်နေ့မှာ မင်း ဘာလုပ်ခဲ့သလဲ?”" }] },

  { t: "Tell the Truth", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“အမှန်အတိုင်း ပြောပါ…” — ဦးဘဦးက အသက်ပြင်းပြင်း ရှူလိုက်တယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS CHEST IS "
      + "RAISED AND HIS SHOULDERS ARE UP AND HIS NOSTRILS ARE WIDE. ⚠️ HIS EYES ARE CLOSED AND HIS "
      + "MOUTH IS OPEN. ⚠️ THE SKIN OF HIS FACE IS SMOOTH BETWEEN THE DEEP LINES AND HIS COLOUR IS "
      + "WARM AND ORDINARY. ⚠️ THE COLLAR OF THE OFF-WHITE TAIKPON IS BUTTONED AT HIS THROAT. ⚠️ "
      + "BEHIND HIM AND OUT OF FOCUS, THE DARK TREE. Warm lantern light soft and even on his face.",
    u: ["ဦးဘဦး တိတ်သွားတယ်။",
      "အဝတ်ဖြူဖုံးထားတဲ့သူက ထပ်မေးတယ်။",
      "“အမှန်အတိုင်း ပြောပါ…”",
      "ဦးဘဦးက အသက်ပြင်းပြင်း ရှူလိုက်တယ်။"] },

  { t: "A Shinbyu That Day", l: "ရွာပွဲခင်း", k: "wide", tm: "night2008",
    past: true,
    w: [],
    g: "“အဲဒီနေ့က ဒီရွာမှာ ရှင်ပြုပွဲ ရှိခဲ့တယ်… ပွဲပြီးခါနီးမှာ ထူးဆန်းတာတွေ ဖြစ်လာတယ်…”",
    p: "At chest height far enough back to hold the whole festival ground. ⚠️ TALL GOLD CEREMONIAL "
      + "UMBRELLAS STAND IN TWO ROWS WITH STRINGS OF LIT COLOURED PAPER LANTERNS HUNG BETWEEN "
      + "BAMBOO POLES ABOVE THEM, AND RED AND GOLD CLOTH BUNTING IS TIED ALONG THE POLES. ⚠️ ABOUT "
      + "THIRTY VILLAGERS STAND AND SIT ABOUT THE GROUND IN ORDINARY EVERYDAY BURMESE CLOTHES, SOME "
      + "WITH CHILDREN, all of them complete, separate and warm-skinned. ⚠️ A CIRCLE OF DRUMS AND A "
      + "HSAING WAING STANDS ON ONE SIDE WITH MEN SEATED AT IT. Warm uneven lantern light, lived in "
      + "and ordinary.",
    u: ["“အဲဒီနေ့က ဒီရွာမှာ ရှင်ပြုပွဲ ရှိခဲ့တယ်…”",
      "“ပွဲပြီးခါနီးမှာ ထူးဆန်းတာတွေ ဖြစ်လာတယ်…”",
      "သူ့မျက်လုံးထဲမှာ မျက်ရည်တွေ ဝဲလာတယ်။"] },

  { t: "The Drummers Stopped", c: [[1, "stinger"]], l: "ရွာပွဲခင်း", k: "insert", tm: "night2008",
    past: true,
    w: [],
    g: "“အိုးစည်တီးနေတဲ့လူတွေက ရုတ်တရက် တီးတာရပ်သွားကြတယ်… ရွာထဲမှာ လူတွေ အော်ပြေးနေကြတယ်…”",
    p: "Tight on the circle of drums of a hsaing waing standing on the festival ground at chest "
      + "height, filling the frame. ⚠️ THE TUNED DRUMS HANG IN THEIR CARVED AND GILDED RING WITH "
      + "THEIR HEADS UP AND THE PLAYER'S LOW STOOL INSIDE THE RING IS EMPTY. ⚠️ TWO DRUMSTICKS LIE "
      + "ACROSS ONE DRUM HEAD WHERE THEY WERE PUT DOWN. ⚠️ THE GILDING ON THE RING IS WORN AND THE "
      + "LACQUER IS CHIPPED. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm lantern light, the ground "
      + "beyond soft and out of focus.",
    u: ["“အိုးစည်တီးနေတဲ့လူတွေက ရုတ်တရက် တီးတာရပ်သွားကြတယ်…”",
      "“ရွာထဲမှာ လူတွေ အော်ပြေးနေကြတယ်…”",
      "“ပြီးတော့ ရွာတံခါးကြီးဆီကနေ အသံတစ်သံ ကြားလာရတယ်…”"] },

  { t: "What Voice", l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ပြီးတော့ ရွာတံခါးကြီးဆီကနေ အသံတစ်သံ ကြားလာရတယ်…” — “ဘာအသံလဲ?”",
    p: "At chest height holding two men under the rain tree in profile, both complete and close: "
      + "⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS FACE SQUARE TO THE OLD MAN AND HIS "
      + "MOUTH OPEN, AND U BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT WITH HIS EYES ON THIHA. ⚠️ "
      + "THE OLD MAN'S FACE IS WET BELOW BOTH EYES. ⚠️ BEHIND THEM THE DARK TRUNK AND A FEW WHITE "
      + "SHAPES ARE SOFT AND OUT OF FOCUS. Warm lantern light, both faces lit the same.",
    u: ["ကျွန်တော် မေးလိုက်တယ်။",
      "“ဘာအသံလဲ?”",
      "ဦးဘဦးက ကျွန်တော့်ကို ကြည့်တယ်။"] },

  { t: "Voices We Knew", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "**“ငါတို့ သိတဲ့လူတွေရဲ့အသံ…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE "
      + "OPEN AND WIDE AND LEVEL ON THE CAMERA AND THERE IS A WET LINE DOWN EACH CHEEK THROUGH THE "
      + "DEEP VERTICAL FOLDS. ⚠️ HIS MOUTH IS OPEN AND HIS CHIN IS UP. ⚠️ HIS WHITE HAIR IS COMBED "
      + "BACK AND HIS SKIN IS WARM AND ORDINARY. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, LANTERN COLOUR "
      + "AND BLACK. Warm lantern light flat across his face.",
    u: ["“ငါတို့ သိတဲ့လူတွေရဲ့အသံ…”",
      "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။"] },

  { t: "May Kha's Voice", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "ဒုတိယပွဲတုန်းက ကြားခဲ့ရတဲ့ အသံတွေ။ **မေခရဲ့အသံ။**",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES "
      + "ARE OPEN AND FIXED AND FOCUSED ON NOTHING CLOSE BY, AND HIS LIPS ARE PARTED. ⚠️ THE SKIN "
      + "OF HIS FACE IS SMOOTH AND EVEN AND HAS LOST ITS COLOUR. ⚠️ THE SMALL PALE HEALED SCAR "
      + "ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, LANTERN COLOUR AND "
      + "THE DARK TREE. Warm lantern light on his face, falling away fast behind him.",
    u: ["ဒုတိယပွဲတုန်းက ကြားခဲ့ရတဲ့ အသံတွေ။",
      "မေခရဲ့အသံ။",
      "ဖြိုးဝေရဲ့အမေအသံ။"] },

  { t: "Were They All Those Voices", l: "ကုက္ကိုပင်", k: "thiha", tm: "proc",
    w: ["သီဟ"],
    g: "ဖြိုးဝေရဲ့အမေအသံ။ အားလုံး အဲဒီအသံတွေနဲ့ တူနေတာလား?",
    p: "Close on Thiha at his eye height, head and shoulders, his head turned a little away from "
      + "the camera and down. ⚠️ HIS EYES ARE HALF SHUT AND ANGLED AT THE GROUND AND HIS BROW IS "
      + "DRAWN TOGETHER. ⚠️ HIS MOUTH IS CLOSED AND HIS JAW IS TIGHT. ⚠️ HIS SHORT HAIR IS NEAT AND "
      + "HIS SKIN IS SMOOTH AND EVEN. ⚠️ BEHIND HIM THE FRAME IS DARK WITH A FEW SOFT POINTS OF "
      + "LANTERN COLOUR. Warm lantern light from above, deep shadow in the eye sockets.",
    u: ["အားလုံး အဲဒီအသံတွေနဲ့ တူနေတာလား?",
      "ဦးဘဦးက ဆက်ပြောတယ်။"] },

  { t: "They Brought Me the Puppet", c: [[1, "stinger"]], l: "ရွာပွဲခင်း", k: "wide", tm: "night2008",
    past: true,
    w: [],
    g: "“သေပြီးသားလူတွေက ရွာထဲကို ပြန်လာကြသလိုပဲ… ရွာသားတွေက ရုပ်သေးရုပ်ကို ငါ့ဆီ ယူလာကြတယ်…”",
    p: "At chest height far enough back to hold a group of villagers on the festival ground. ⚠️ "
      + "FIVE OR SIX VILLAGERS IN ORDINARY EVERYDAY BURMESE CLOTHES OF THE TIME STAND IN A TIGHT "
      + "CLUSTER FACING THE CAMERA, each one complete and separate. ⚠️ THE ONE AT THE FRONT CARRIES "
      + "A CARVED WOODEN MARIONETTE ABOUT SEVENTY CENTIMETRES TALL AND PAINTED MATT BLACK ALL OVER, "
      + "HELD ACROSS BOTH FOREARMS WITH ITS STRINGS AND CONTROL BAR GATHERED ON TOP OF IT. ⚠️ THEIR "
      + "FACES ARE WARM SKINNED AND COMPLETELY ORDINARY. Warm uneven lantern light, deep shadow "
      + "between the poles.",
    u: ["“သေပြီးသားလူတွေက ရွာထဲကို ပြန်လာကြသလိုပဲ…”",
      "“အဲဒီအချိန်မှာ ရွာသားတွေက ရုပ်သေးရုပ်ကို ငါ့ဆီ ယူလာကြတယ်…”",
      "“အဲဒီရုပ်သေးနဲ့ တံခါးကို ပိတ်ထားနိုင်မယ်လို့ သူတို့ပြောတယ်…”"] },

  { t: "Which Gate", l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“အဲဒီရုပ်သေးနဲ့ တံခါးကို ပိတ်ထားနိုင်မယ်လို့ သူတို့ပြောတယ်…” — “ဘာတံခါးလဲ?”",
    p: "At chest height holding two men under the rain tree in profile, both complete and a pace "
      + "apart: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT, LEANING IN WITH HIS MOUTH OPEN, AND U "
      + "BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT WITH HIS HEAD BOWED AND HIS HANDS LOOSE AT HIS "
      + "SIDES. ⚠️ NEITHER IS TOUCHING THE OTHER AND THE GROUND BETWEEN THEM IS BARE EARTH. ⚠️ THE "
      + "BROAD DARK TRUNK STANDS BEHIND THEM. Warm lantern light from above, both faces lit the "
      + "same.",
    u: ["ကျွန်တော် မေးလိုက်တယ်။",
      "“ဘာတံခါးလဲ?”",
      "“ရွာအဝင်က တံခါးကြီး…”"] },

  { t: "We Shut the Gate", c: [[1, "bigstinger"]], l: "ရွာတံခါးကြီး", k: "gate", tm: "night2008",
    past: true,
    w: [],
    g: "“ရွာအဝင်က တံခါးကြီး…” — “ငါတို့ တံခါးကို ပိတ်ခဲ့ကြတယ်…”",
    p: "At chest height square to the great timber gate from inside the village, the gate filling "
      + "the frame. ⚠️ TWO MASSIVE TEAK LEAVES BOUND WITH BLACK IRON STRAPS AND STUDS STAND SHUT "
      + "BETWEEN TWO CARVED POSTS UNDER A SMALL TIERED ROOF, AND ONE HEAVY TIMBER BAR LIES ACROSS "
      + "BOTH LEAVES IN ITS IRON BRACKETS. ⚠️ SIX VILLAGERS IN ORDINARY EVERYDAY BURMESE CLOTHES OF "
      + "THE TIME STAND WITH THEIR BACKS TO THE CAMERA ALONG THE FOOT OF IT, their palms flat "
      + "against the wood. ⚠️ THE TIMBER IS SOLID AND THE IRON IS DARK. Warm lantern light from "
      + "behind the camera.",
    u: ["ဦးဘဦး ခေါင်းငုံ့လိုက်တယ်။",
      "“ငါတို့ တံခါးကို ပိတ်ခဲ့ကြတယ်…”",
      "“ဒါပေမယ့်…”"] },

  { t: "Too Late for Everyone", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“ဒါပေမယ့်…” — သူ့အသံ တိမ်ဝင်သွားတယ်။ “အားလုံးကို ကယ်ဖို့ မမီတော့ဘူး…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, his head bowed and his face angled "
      + "down and away. ⚠️ HIS EYES ARE OPEN AND WET AND LOW AND HIS MOUTH IS OPEN A LITTLE WITH "
      + "THE BOTTOM LIP LOOSE. ⚠️ THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW AND "
      + "WET ALONG THEIR LENGTH. ⚠️ HIS SKIN IS SMOOTH BETWEEN THEM AND WARM AND ORDINARY. ⚠️ "
      + "BEHIND HIM THE FRAME IS BLACK. Warm lantern light from above, falling off fast.",
    u: ["သူ့အသံ တိမ်ဝင်သွားတယ်။",
      "“အားလုံးကို ကယ်ဖို့ မမီတော့ဘူး…”",
      "ကျွန်တော် သူ့ကို စိုက်ကြည့်နေမိတယ်။"] },

  { t: "Some Were Left Inside", c: [[1, "stinger"]], l: "ရွာတံခါးကြီး", k: "gate", tm: "night2008",
    past: true,
    w: [],
    g: "“ငါ အဲဒီနေ့မှာ လူတွေကို ကယ်ဖို့ ကြိုးစားခဲ့တယ်… ဒါပေမယ့် တချို့လူတွေကို တံခါးအတွင်းမှာ ထားခဲ့ရတယ်…”",
    p: "At chest height square to the great timber gate from inside the village, the gate filling "
      + "the frame and shut, with the heavy timber bar across both leaves in its brackets. ⚠️ THE "
      + "GROUND IN FRONT OF IT IS BARE PACKED EARTH AND IT IS COMPLETELY EMPTY. ⚠️ ONE RUBBER "
      + "SLIPPER LIES ON ITS SIDE ON THE EARTH NEAR THE FOOT OF THE GATE AND A FOLDED CLOTH LIES A "
      + "LITTLE WAY FROM IT. ⚠️ THE TIMBER IS GREY AND SOLID AND THE IRON IS DARK. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE. Warm lantern light raking across the wood, black above the roof.",
    u: ["ဦးဘဦးက ဆက်ပြောတယ်။",
      "“ငါ အဲဒီနေ့မှာ လူတွေကို ကယ်ဖို့ ကြိုးစားခဲ့တယ်…”",
      "“ဒါပေမယ့် တချို့လူတွေကို တံခါးအတွင်းမှာ ထားခဲ့ရတယ်…”"] },

  { t: "I Let Them Go So I Could Live", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "သူ့မျက်လုံးထဲက မျက်ရည်တွေ စီးကျလာတယ်။ **“ငါ အသက်ရှင်ဖို့ သူတို့ကို စွန့်လွှတ်ခဲ့တာ…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, his face lifted and square to the "
      + "camera. ⚠️ BOTH EYES ARE OPEN AND THE WET RUNS FROM THEM IN TWO CLEAR LINES DOWN HIS "
      + "CHEEKS AND ALONG HIS JAW. ⚠️ HIS MOUTH IS OPEN AND HIS CHIN IS TREMBLING. ⚠️ HIS EYES ARE "
      + "LEVEL ON THE CAMERA AND DO NOT LEAVE IT. ⚠️ HIS SKIN IS SMOOTH, EVEN AND WARM AND HIS FACE "
      + "IS WHOLE AND ORDINARY. Warm lantern light flat on his face, black behind him.",
    u: ["သူ့မျက်လုံးထဲက မျက်ရည်တွေ စီးကျလာတယ်။",
      "“ငါ အသက်ရှင်ဖို့ သူတို့ကို စွန့်လွှတ်ခဲ့တာ…”"] },

  { t: "The Third Truth Is Paid", l: "ကုက္ကိုပင်", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "အိုးစည်သံတွေ ပြန်မြည်လာတယ်။ တတိယအမှန်တရား ပြည့်သွားပြီ။",
    p: "At chest height far enough back to hold the rain tree and the procession under it. ⚠️ THE "
      + "FIGURES IN OFF-WHITE HAVE TURNED AWAY AND FACE THE MONASTERY, THEIR HEADS BOWED AND THEIR "
      + "ARMS AT THEIR SIDES, with the gold umbrellas upright and level above them. ⚠️ THE WIDE "
      + "FLAT BRANCHES OF THE RAIN TREE SPREAD ACROSS THE TOP OF THE FRAME. ⚠️ THE GROUND UNDER "
      + "THEM IS BARE PACKED EARTH. Warm uneven lantern light, black above.",
    u: ["အဲဒီစကားဆုံးသွားတဲ့အချိန်—",
      "အိုးစည်သံတွေ ပြန်မြည်လာတယ်။",
      "တတိယအမှန်တရား ပြည့်သွားပြီ။"] },

  { t: "The Fourth Game Is Nearly Done", l: "ကုက္ကိုပင်", k: "group", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး အသက်ရှူချောင်သွားကြတယ်။ ဒါဆို စတုတ္ထပွဲ ပြီးတော့မယ်။",
    p: "⚠️ SEVEN PEOPLE STANDING IN A LOOSE GROUP ON THE BARE EARTH UNDER THE RAIN TREE, held at "
      + "chest height from in front, all seven complete and clear of one another: Thiha in "
      + "slate-grey, Nanda in teal-green, U Ba Oo in the off-white taikpon, Thazin in powder-blue, "
      + "Ye Aung in the grey zip jacket, May Zin in the white blouse and spectacles, Daw Khin Ma in "
      + "mustard-yellow. ⚠️ EVERY ONE OF THEM HAS THEIR SHOULDERS DOWN AND THEIR FACES TURNED THE "
      + "SAME WAY. ⚠️ THERE ARE SEVEN PEOPLE IN THIS PICTURE. Warm lantern light on all seven faces "
      + "equally.",
    u: ["ကျွန်တော်တို့အားလုံး အသက်ရှူချောင်သွားကြတယ်။",
      "ဒါဆို စတုတ္ထပွဲ ပြီးတော့မယ်။",
      "ဒါပေမယ့်—"] },

  { t: "He Goes Down", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "ground", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးက ရုတ်တရက် မြေပြင်ပေါ် လဲကျသွားတယ်။ “ဦးလေး!”",
    p: "Camera at knee height a little way back, holding one old man down on the bare earth under "
      + "the rain tree. ⚠️ U BA OO IN THE OFF-WHITE TAIKPON LIES PROPPED ON ONE ELBOW AND ONE HIP "
      + "WITH HIS OTHER HAND FLAT ON THE GROUND AND HIS LEGS FOLDED UNDER HIM. ⚠️ HIS HEAD IS DOWN "
      + "AND HIS WHITE HAIR IS DISPLACED. ⚠️ THE EARTH ROUND HIM IS SMOOTH, DRY AND SCATTERED WITH "
      + "LEAVES AND IS OTHERWISE CLEAN. ⚠️ HIS CLOTHES ARE WHOLE AND DUSTY AT ONE KNEE. Warm "
      + "lantern light from above.",
    u: ["ကျွန်တော်တို့ မျှော်လင့်မထားတဲ့ အရာတစ်ခု ဖြစ်လာတယ်။",
      "ဦးဘဦးက ရုတ်တရက် မြေပြင်ပေါ် လဲကျသွားတယ်။",
      "“ဦးလေး!”"] },

  { t: "His Breathing Is Fast", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "သူ့အသက်ရှူသံတွေ မြန်နေတယ်။ မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။",
    p: "Close on U Ba Oo at eye height from slightly above, head and shoulders, his face tipped "
      + "back and up towards the camera. ⚠️ HIS MOUTH IS OPEN WIDE AND HIS NOSTRILS ARE FLARED AND "
      + "HIS CHEST IS RAISED. ⚠️ HIS EYES ARE HALF SHUT. ⚠️ THE SKIN OF HIS FACE HAS GONE AN EVEN "
      + "PALE GREY-WHITE AND IS WET ALONG THE HAIRLINE, AND IT IS SMOOTH AND CONTINUOUS. ⚠️ HIS "
      + "WHITE HAIR IS PUSHED OFF HIS FOREHEAD. Warm lantern light from above and one side.",
    u: ["ကျွန်တော် သူ့ဆီ ပြေးသွားတယ်။",
      "သူ့အသက်ရှူသံတွေ မြန်နေတယ်။",
      "မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။"] },

  { t: "Lift Him", l: "ကုက္ကိုပင်", k: "group", tm: "proc",
    w: ["သီဟ", "ရဲအောင်", "ဦးဘဦး"],
    g: "ရဲအောင်လည်း လာကူတယ်။ “သူ့ကို ထူရအောင်!”",
    p: "At chest height facing three men on the bare earth under the rain tree, all three "
      + "complete: ⚠️ U BA OO IN THE OFF-WHITE TAIKPON LOW IN THE MIDDLE OF THE FRAME, HALF UP OFF "
      + "THE GROUND, WITH THIHA IN THE SLATE-GREY SHIRT CROUCHED ON ONE SIDE OF HIM AND YE AUNG IN "
      + "THE GREY ZIP JACKET CROUCHED ON THE OTHER. ⚠️ EACH OF THEM HAS ONE HAND UNDER ONE OF THE "
      + "OLD MAN'S ARMS. ⚠️ ALL THREE FACES ARE CLEAR AND LIT THE SAME. ⚠️ THE EARTH ROUND THEM IS "
      + "SMOOTH AND CLEAN. Warm lantern light from above.",
    u: ["ရဲအောင်လည်း လာကူတယ်။",
      "“သူ့ကို ထူရအောင်!”",
      "ကျွန်တော်တို့နှစ်ယောက် ဦးဘဦးကို ထူလိုက်ကြတယ်။"] },

  { t: "The Procession Moves On", l: "ကုက္ကိုပင်", k: "follow", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ဒါပေမယ့် ပွဲလှည့်အဖွဲ့က မရပ်ဘူး။ ဘုန်းကြီးကျောင်းတံခါးဆီကို ဆက်လျှောက်နေတယ်။",
    p: "At chest height behind the procession, holding the backs of the walkers and the gold "
      + "umbrellas going away across the open ground. ⚠️ BEYOND THEM AND STILL SOME WAY OFF STAND "
      + "THE TALL TIMBER DOORS OF THE MONASTERY AT THE HEAD OF THEIR FLIGHT OF WORN STEPS. ⚠️ THE "
      + "GROUND BETWEEN THE CAMERA AND THE PROCESSION IS BARE PACKED EARTH AND IS EMPTY. ⚠️ THE "
      + "UMBRELLAS ARE UPRIGHT AND LEVEL. Warm uneven lantern light on the white cloth, the "
      + "building ahead unlit.",
    u: ["ဒါပေမယ့် ပွဲလှည့်အဖွဲ့က မရပ်ဘူး။",
      "ဘုန်းကြီးကျောင်းတံခါးဆီကို ဆက်လျှောက်နေတယ်။",
      "ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "Whoever Falls Behind", l: "ကုက္ကိုပင်", k: "wide", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "**“ပွဲလှည့်အဖွဲ့နောက်ကို လိုက်ပါ…”** — “နောက်ကျကျန်ခဲ့သူကို ခေါ်သွားမည်…”",
    p: "At chest height far enough back to hold the open ground, the procession on the far side of "
      + "it and the rain tree in the foreground. ⚠️ THE FIGURES IN OFF-WHITE ARE ALL WELL ACROSS "
      + "THE GROUND AND FACING THE MONASTERY, AND THE STRIP OF BARE EARTH BETWEEN THEM AND THE TREE "
      + "IS WIDE AND EMPTY. ⚠️ THE GOLD UMBRELLAS STAND UPRIGHT ABOVE THEM. ⚠️ THE BRANCHES OF THE "
      + "RAIN TREE ARE BLACK ACROSS THE TOP OF THE FRAME. Warm lantern light on the far side, dark "
      + "in front.",
    u: ["“ပွဲလှည့်အဖွဲ့နောက်ကို လိုက်ပါ…”",
      "“နောက်ကျကျန်ခဲ့သူကို ခေါ်သွားမည်…”",
      "ကျွန်တော် ဦးဘဦးကို ဆွဲထူလိုက်တယ်။"] },

  { t: "I Can't", l: "ကုက္ကိုပင်", k: "face", tm: "proc",
    w: ["ဦးဘဦး"],
    g: "“ဦးလေး… ထနိုင်လား?” — သူက ခေါင်းခါတယ်။ “ငါ မရတော့ဘူး…”",
    p: "Close on U Ba Oo at eye height, head and shoulders, his head turned to one side and tipped "
      + "down. ⚠️ HIS EYES ARE HALF SHUT AND HIS MOUTH IS OPEN. ⚠️ THE SKIN OF HIS FACE IS AN EVEN "
      + "PALE GREY-WHITE AND SMOOTH AND WET AT THE TEMPLE. ⚠️ ONE SHOULDER OF THE OFF-WHITE TAIKPON "
      + "IS PUSHED UP BESIDE HIS JAW WHERE SOMEBODY IS HOLDING HIM. ⚠️ BEHIND HIM AND OUT OF FOCUS, "
      + "A DARK TRUNK. Warm lantern light from above and one side.",
    u: ["“ဦးလေး… ထနိုင်လား?”",
      "သူက ခေါင်းခါတယ်။",
      "“ငါ မရတော့ဘူး…”"] },

  { t: "I'll Help You", l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    w: ["ရဲအောင်", "ဦးဘဦး"],
    g: "ရဲအောင်က သူ့လက်မောင်းတစ်ဖက်ကို ပခုံးပေါ်တင်လိုက်တယ်။ “ရတယ်။ ငါ ကူမယ်…”",
    p: "At chest height holding two men under the rain tree, both complete and close together: ⚠️ "
      + "YE AUNG IN THE MID-GREY ZIP JACKET ON THE LEFT, UPRIGHT, WITH U BA OO'S FOREARM DRAWN "
      + "ACROSS THE BACK OF HIS SHOULDERS AND HIS OWN ARM ROUND THE OLD MAN'S BACK, AND U BA OO IN "
      + "THE OFF-WHITE TAIKPON ON THE RIGHT, ON HIS FEET BUT LEANING ON HIM. ⚠️ YE AUNG'S FACE IS "
      + "TURNED TO THE OLD MAN AND BOTH FACES ARE CLEAR. Warm lantern light on both of them.",
    u: ["ရဲအောင်က သူ့လက်မောင်းတစ်ဖက်ကို ပခုံးပေါ်တင်လိုက်တယ်။",
      "“ရတယ်။ ငါ ကူမယ်…”"] },

  { t: "Running With Him", l: "ကုက္ကိုပင်", k: "behind", tm: "proc",
    hidden: true,
    w: [],
    g: "ကျွန်တော်တို့ ဦးဘဦးကို တွဲပြီး ပွဲလှည့်အဖွဲ့နောက် လိုက်ပြေးကြတယ်။ ဒါပေမယ့် ပွဲလှည့်အဖွဲ့က ပိုမြန်လာတယ်။",
    p: "Camera at standing height a little way back, three backs filling the lower frame as they "
      + "cross the open ground: a slate-grey shirt and a mid-grey zip jacket on either side of an "
      + "off-white taikpon jacket, the middle one carried between the other two. ⚠️ BEYOND THEM THE "
      + "PROCESSION IN OFF-WHITE IS WELL AHEAD AND THE GAP OF BARE EARTH BETWEEN IS WIDE. ⚠️ THE "
      + "TALL TIMBER MONASTERY DOORS STAND BEYOND THAT AT THE HEAD OF THEIR STEPS. Warm lantern "
      + "light ahead.",
    u: ["ကျွန်တော်တို့ ဦးဘဦးကို တွဲပြီး ပွဲလှည့်အဖွဲ့နောက် လိုက်ပြေးကြတယ်။",
      "ဒါပေမယ့် ပွဲလှည့်အဖွဲ့က ပိုမြန်လာတယ်။",
      "ဘုန်းကြီးကျောင်းတံခါးကို ရောက်တော့မယ်။"] },

  { t: "His Foot Slips", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "feet", tm: "proc",
    lines: true,
    w: [],
    g: "အဲဒီအချိန် ဦးဘဦးရဲ့ခြေထောက် ချော်သွားတယ်။ သူ လမ်းဘေးကို လဲကျသွားတယ်။",
    p: "Camera a few inches above the ground, holding one pair of feet in flat sandals and the "
      + "brown hem of a pasoe above them, the rest of the body out of frame. ⚠️ ONE FOOT IS FLAT "
      + "AND THE OTHER IS TURNED OVER ONTO ITS OUTER EDGE WITH THE SANDAL HALF OFF IT. ⚠️ THE DUST "
      + "ROUND THEM IS SCUFFED INTO TWO SHORT DRAG MARKS. ⚠️ A WHITE LINE RUNS ACROSS THE FRAME A "
      + "HAND'S WIDTH IN FRONT OF THEM AND THE EARTH BEYOND IT IS DARK. Lantern light raking low "
      + "across the ground.",
    u: ["အဲဒီအချိန် ဦးဘဦးရဲ့ခြေထောက် ချော်သွားတယ်။",
      "သူ လမ်းဘေးကို လဲကျသွားတယ်။",
      "အဖြူရောင်မျဉ်းကို ကျော်တော့မယ်။"] },

  { t: "Ye Aung Pushes Him Back", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "wide", tm: "proc",
    lines: true,
    w: ["ရဲအောင်", "ဦးဘဦး"],
    g: "ရဲအောင်က ချက်ချင်း သူ့ဆီ ခုန်ဝင်လိုက်တယ်။ ဦးဘဦးရဲ့ကိုယ်ကို အဖြူရောင်မျဉ်းအတွင်း ပြန်တွန်းပို့လိုက်တယ်။",
    p: "At chest height far enough back to hold the white line and the ground on both sides of it. "
      + "⚠️ U BA OO IN THE OFF-WHITE TAIKPON IS DOWN ON HIS SIDE ON THE ROAD SIDE OF THE LINE WITH "
      + "HIS ARMS OUT, AND YE AUNG IN THE MID-GREY ZIP JACKET IS LOW AND EXTENDED JUST BEYOND HIM "
      + "WITH HIS WEIGHT PAST THE LINE AND ONE ARM STILL OUT TOWARDS THE OLD MAN. ⚠️ BOTH ARE "
      + "COMPLETE AND CLEAR OF ONE ANOTHER. ⚠️ THE WHITE LINE RUNS BETWEEN THEM. Warm lantern light "
      + "on one side, dark on the other.",
    u: ["ကျွန်တော် လက်လှမ်းလိုက်ပေမယ့် မမီဘူး။",
      "ရဲအောင်က ချက်ချင်း သူ့ဆီ ခုန်ဝင်လိုက်တယ်။",
      "ဦးဘဦးရဲ့ကိုယ်ကို အဖြူရောင်မျဉ်းအတွင်း ပြန်တွန်းပို့လိုက်တယ်။"] },

  { t: "And Ends Up Outside", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "wide", tm: "moon",
    lines: true,
    w: ["ရဲအောင်"],
    g: "ဒါပေမယ့်— **ရဲအောင်ကိုယ်တိုင်က လမ်းအပြင်ဘက်ကို ရောက်သွားတယ်။**",
    p: "At chest height far enough back to hold the white line and the open dark ground beyond it. "
      + "⚠️ ONE MAN IN A PLAIN MID-GREY ZIP JACKET IS ON HIS HANDS AND KNEES ON THE DARK EARTH ON "
      + "THE FAR SIDE OF THE LINE, complete, alone, with clear empty ground all round him. ⚠️ THE "
      + "WHITE LINE RUNS ACROSS THE FRAME BETWEEN HIM AND THE LIT GROUND, WHOLE AND CLEAN. ⚠️ THE "
      + "LANTERNS AND THE LIT EARTH ARE BEHIND HIM AND NOTHING IS LIT WHERE HE IS. Cold blue-grey "
      + "moonlight on him, warm lantern colour behind.",
    u: ["ဒါပေမယ့်—",
      "ရဲအောင်ကိုယ်တိုင်က လမ်းအပြင်ဘက်ကို ရောက်သွားတယ်။"] },

  { t: "Everything Stops", l: "ကုက္ကိုပင်", k: "proc", tm: "proc",
    proc: true, hidden: true,
    w: ["ပွဲလှည့်သူ"],
    g: "**ဒုန်း!** — အိုးစည်သံတွေ ရပ်သွားတယ်။ ကျွန်တော် ကြက်သေသေသွားတယ်။",
    p: "At chest height facing the procession across the open ground, far enough back to hold the "
      + "front rank and the umbrellas above. ⚠️ EVERY FIGURE HAS STOPPED SQUARE AND STILL WITH ITS "
      + "HEAD BOWED AND ITS ARMS DOWN, ALL AT THE SAME ANGLE TO THE CAMERA. ⚠️ THE GOLD UMBRELLAS "
      + "ABOVE THEM ARE UPRIGHT AND LEVEL. ⚠️ THE GROUND IN FRONT OF THEM IS BARE AND EMPTY. Warm "
      + "uneven lantern light, deep shadow between the pools.",
    u: ["ဒုန်း!",
      "အိုးစည်သံတွေ ရပ်သွားတယ်။",
      "ကျွန်တော် ကြက်သေသေသွားတယ်။"] },

  { t: "Outside the White Line", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "feet", tm: "moon",
    lines: true,
    w: [],
    g: "ရဲအောင်က သူ့ခြေထောက်ကို ငုံ့ကြည့်လိုက်တယ်။ အဖြူရောင်မျဉ်းရဲ့ အပြင်ဘက်။",
    p: "Camera a few inches above the ground, holding one pair of black shoes and the dark trouser "
      + "hems above them, the rest of the body out of frame. ⚠️ BOTH SHOES ARE FLAT ON THE DARK "
      + "EARTH ON THE FAR SIDE OF A WHITE LINE THAT RUNS ACROSS THE FRAME BEHIND THEM. ⚠️ THE WHITE "
      + "POWDER OF THE LINE IS DRAGGED A LITTLE WHERE SOMETHING CROSSED IT. ⚠️ THE EARTH ROUND THE "
      + "SHOES IS SMOOTH. Cold blue-grey moonlight raking low across the ground, lantern colour far "
      + "behind the line.",
    u: ["ရဲအောင်က သူ့ခြေထောက်ကို ငုံ့ကြည့်လိုက်တယ်။",
      "အဖြူရောင်မျဉ်းရဲ့ အပြင်ဘက်။",
      "သူ့မျက်နှာမှာ ကြောက်လန့်မှု ပေါ်လာတယ်။"] },

  { t: "Give Me Your Hand", l: "ကုက္ကိုပင်", k: "two", tm: "proc",
    lines: true,
    w: ["သီဟ", "ရဲအောင်"],
    g: "“သီဟ…” — ကျွန်တော် သူ့ဆီ လက်လှမ်းလိုက်တယ်။ “လက်ပေး!”",
    p: "At chest height holding two men in profile with the white line on the ground between them, "
      + "both complete: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE ROAD SIDE WITH ONE ARM STRETCHED "
      + "OUT FULL LENGTH ACROSS THE LINE AND HIS HAND OPEN, AND YE AUNG IN THE MID-GREY ZIP JACKET "
      + "ON THE DARK SIDE, UPRIGHT ON HIS FEET WITH BOTH HIS OWN ARMS AT HIS SIDES. ⚠️ THEIR HANDS "
      + "ARE A CLEAR ARM'S LENGTH APART AND NEITHER IS TOUCHING THE OTHER. Warm light on one, cold "
      + "moonlight on the other.",
    u: ["“သီဟ…”",
      "ကျွန်တော် သူ့ဆီ လက်လှမ်းလိုက်တယ်။",
      "“လက်ပေး!”"] },

  { t: "Stay There", l: "ကုက္ကိုပင်", k: "face", tm: "moon",
    w: ["ရဲအောင်"],
    g: "ဒါပေမယ့် ရဲအောင်က ခေါင်းခါတယ်။ “မလာနဲ့…”",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HIS HEAD IS "
      + "TURNED A LITTLE TO ONE SIDE AND HELD THERE AND HIS EYES ARE OPEN AND LEVEL ON THE CAMERA. "
      + "⚠️ HIS MOUTH IS OPEN. ⚠️ HIS SHORT HAIR IS DISPLACED AND THERE IS PALE DUST ON ONE "
      + "SHOULDER OF THE GREY ZIP JACKET. ⚠️ THE SKIN OF HIS FACE IS SMOOTH AND EVEN AND WHOLE. ⚠️ "
      + "BEHIND HIM THE FRAME IS DARK GROUND AND BLACK SKY. Cold blue-grey moonlight, colour almost "
      + "gone.",
    u: ["ဒါပေမယ့် ရဲအောင်က ခေါင်းခါတယ်။",
      "“မလာနဲ့…”",
      "အဲဒီအချိန် ပွဲလှည့်အဖွဲ့ထဲက လူတွေက သူ့ဆီ လျှောက်လာနေကြပြီ။"] },

  { t: "I Got It Wrong All My Life", l: "ကုက္ကိုပင်", k: "face", tm: "moon",
    w: ["ရဲအောင်"],
    g: "“သီဟ… ငါ တစ်သက်လုံး အမှားတွေ လုပ်ခဲ့တယ်…”",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ HIS CHIN IS "
      + "LEVEL AND HIS EYES ARE OPEN AND STEADY AND HIS MOUTH IS OPEN A LITTLE. ⚠️ THE TIGHTNESS "
      + "HAS GONE OUT OF HIS JAW AND HIS BROW IS SMOOTH. ⚠️ HIS SHOULDERS ARE DOWN. ⚠️ THE SKIN OF "
      + "HIS FACE IS SMOOTH, EVEN AND WHOLE AND HAS LOST ITS COLOUR IN THE MOONLIGHT. ⚠️ BEHIND HIM "
      + "THE FRAME IS BLACK. Cold blue-grey moonlight from one side, hard shadow on the other.",
    u: ["ရဲအောင်က ကျွန်တော့်ကို စိုက်ကြည့်တယ်။",
      "ပြီးတော့ တိုးတိုးပြောတယ်။",
      "“သီဟ… ငါ တစ်သက်လုံး အမှားတွေ လုပ်ခဲ့တယ်…”"] },

  { t: "This Time I Saved Someone", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "two", tm: "moon",
    lines: true,
    w: ["ရဲအောင်", "ဦးဘဦး"],
    g: "သူ ဦးဘဦးကို လှမ်းကြည့်လိုက်တယ်။ **“ဒီတစ်ခါတော့ တစ်ယောက်ယောက်ကို ကယ်နိုင်ခဲ့တာပေါ့ကွာ…”**",
    p: "At chest height holding two men with the white line on the ground between them, both "
      + "complete: ⚠️ YE AUNG IN THE MID-GREY ZIP JACKET ON THE DARK SIDE OF THE LINE, UPRIGHT AND "
      + "SQUARE, HIS FACE TURNED ACROSS IT, AND U BA OO IN THE OFF-WHITE TAIKPON ON THE LIT SIDE, "
      + "SITTING UP ON THE EARTH WITH HIS FACE TURNED UP TOWARDS HIM. ⚠️ THE WHITE LINE RUNS "
      + "BETWEEN THEM, WHOLE AND CLEAN. ⚠️ NEITHER IS TOUCHING THE OTHER. Cold moonlight on one, "
      + "warm lantern light on the other.",
    u: ["“ဒါပေမယ့်…”",
      "သူ ဦးဘဦးကို လှမ်းကြည့်လိုက်တယ်။",
      "“ဒီတစ်ခါတော့ တစ်ယောက်ယောက်ကို ကယ်နိုင်ခဲ့တာပေါ့ကွာ…”"] },

  { t: "He Smiles", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "face", tm: "moon",
    w: ["ရဲအောင်"],
    g: "“ရဲအောင်…” — သူ ပြုံးလိုက်တယ်။",
    p: "Close on Ye Aung at eye height, head and shoulders, square to the camera. ⚠️ THE CORNERS "
      + "OF HIS MOUTH ARE TURNED UP AND HELD THERE AND THE LINES AT THE OUTER CORNERS OF HIS EYES "
      + "ARE DEEP. ⚠️ HIS EYES ARE OPEN AND STEADY AND ON THE CAMERA. ⚠️ HIS SKIN IS SMOOTH, EVEN "
      + "AND WHOLE AND HIS FACE IS COMPLETELY CALM. ⚠️ BEHIND HIM THE GROUND IS DARK AND SEVERAL "
      + "PALE SHAPES STAND WELL BACK AND OUT OF FOCUS. Cold blue-grey moonlight on his face.",
    u: ["ကျွန်တော့်ရင်ထဲ တစ်ခုခု တင်းကျပ်သွားတယ်။",
      "“ရဲအောင်…”",
      "သူ ပြုံးလိုက်တယ်။"] },

  { t: "The Ring Closes Again", l: "ကုက္ကိုပင်", k: "wide", tm: "moon",
    proc: true, loss: true,
    w: ["ပွဲလှည့်သူ"],
    g: "ပွဲလှည့်အဖွဲ့က သူ့ကို ဝိုင်းလိုက်ကြတယ်။ ကျွန်တော် သူ့နာမည်ကို အော်ခေါ်လိုက်တယ်။ “ရဲအောင်!”",
    p: "At chest height far enough back to hold the dark ground beyond the line. ⚠️ TWELVE FIGURES "
      + "IN OFF-WHITE FESTIVAL CLOTHES STAND SHOULDER TO SHOULDER IN A CLOSED RING ON THE DARK "
      + "EARTH WITH THEIR BACKS TO THE CAMERA AND THEIR HEADS BOWED, so that the ring is solid "
      + "white all the way round and whatever is inside it is out of sight. ⚠️ THE GROUND ROUND THE "
      + "RING IS SMOOTH AND EMPTY. ⚠️ THE WHITE LINE RUNS ACROSS THE FOREGROUND. Cold moonlight on "
      + "the white cloth.",
    u: ["ဒါပေမယ့် အဲဒီအချိန်မှာပဲ ပွဲလှည့်အဖွဲ့က သူ့ကို ဝိုင်းလိုက်ကြတယ်။",
      "ကျွန်တော် သူ့နာမည်ကို အော်ခေါ်လိုက်တယ်။",
      "“ရဲအောင်!”"] },

  { t: "Get Yourselves Home", c: [[1, "stinger"]], l: "ကုက္ကိုပင်", k: "thiha", tm: "moon",
    w: ["သီဟ"],
    g: "သူ့အသံ နောက်ဆုံးတစ်ခါ ထွက်လာတယ်။ **“မင်းတို့ အိမ်ပြန်ရောက်အောင် လုပ်ကြ…”**",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES "
      + "ARE OPEN AND WET AND FIXED ON SOMETHING PAST THE CAMERA AND HIS MOUTH IS CLOSED IN A FLAT "
      + "LINE. ⚠️ HIS JAW IS CLENCHED AND THE MUSCLE AT THE CORNER OF IT STANDS OUT. ⚠️ THE SMALL "
      + "PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ BEHIND HIM AND FAR OUT OF FOCUS, PALE "
      + "SHAPES ON DARK GROUND. Cold blue-grey moonlight on one side of his face, warm lantern "
      + "colour on the other.",
    u: ["သူ့အသံ နောက်ဆုံးတစ်ခါ ထွက်လာတယ်။",
      "“မင်းတို့ အိမ်ပြန်ရောက်အောင် လုပ်ကြ…”",
      "ပြီးတော့—"] },

  { t: "The Crowd Moves On", c: [[1, "bigstinger"]], l: "ကုက္ကိုပင်", k: "wide", tm: "moon",
    proc: true, loss: true,
    w: ["ပွဲလှည့်သူ"],
    g: "လူအုပ်ကြီး ပြန်ရွေ့သွားတဲ့အချိန်မှာ ရဲအောင် မရှိတော့ဘူး။ အခုတော့ လူခြောက်ယောက်ပဲ ကျန်တော့တယ်။",
    p: "At chest height far enough back to hold the same patch of dark ground beyond the line. ⚠️ "
      + "THE FIGURES IN OFF-WHITE HAVE SPREAD OUT INTO A LOOSE LINE FACING THE MONASTERY WITH WIDE "
      + "CLEAR GROUND BEHIND THEM. ⚠️ THE GROUND WHERE THE RING STOOD IS BARE DARK EARTH, SMOOTH, "
      + "EVEN AND COMPLETELY EMPTY, WITH NOTHING LYING ON IT AND NOTHING STANDING ON IT. ⚠️ THE "
      + "WHITE LINE RUNS ACROSS THE FOREGROUND WHOLE AND CLEAN. Cold moonlight, lantern colour far "
      + "behind.",
    u: ["သူ့အသံ ပျောက်သွားတယ်။",
      "လူအုပ်ကြီး ပြန်ရွေ့သွားတဲ့အချိန်မှာ ရဲအောင် မရှိတော့ဘူး။",
      "ကျွန်တော် အဲဒီနေရာမှာပဲ ရပ်နေမိတယ်။",
      "အခုတော့ လူခြောက်ယောက်ပဲ ကျန်တော့တယ်။"] },

  { t: "The Monastery Gate Opens", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "doors", tm: "proc",
    w: [],
    g: "အိုးစည်သံတွေ တဖြည်းဖြည်း တိုးသွားတယ်။ ဘုန်းကြီးကျောင်းတံခါးကြီး ပွင့်လာတယ်။",
    p: "At chest height square to the tall timber doors at the head of the monastery steps. ⚠️ "
      + "BOTH LEAVES STAND WIDE OPEN AND FLAT BACK AGAINST THE WALL, THEIR BLACK IRON STRAPS ORANGE "
      + "WITH RUST, AND THE OPENING BETWEEN THEM IS A TALL BLACK RECTANGLE WITH NOTHING VISIBLE "
      + "INSIDE IT. ⚠️ THE WORN TIMBER STEPS COME DOWN FROM THE THRESHOLD TO THE BARE EARTH. ⚠️ THE "
      + "CARVED BALUSTRADE RUNS ALONG THE VERANDAH ON BOTH SIDES. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE. Warm lantern light from behind the camera, black in the doorway.",
    u: ["အိုးစည်သံတွေ တဖြည်းဖြည်း တိုးသွားတယ်။",
      "ဘုန်းကြီးကျောင်းတံခါးကြီး ပွင့်လာတယ်။",
      "ပွဲလှည့်အဖွဲ့က အထဲကို ဝင်သွားကြတယ်။"] },

  { t: "Six Go In", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "behind", tm: "proc",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး"],
    g: "ပွဲလှည့်အဖွဲ့က အထဲကို ဝင်သွားကြတယ်။ ကျွန်တော်တို့ခြောက်ယောက်လည်း နောက်က လိုက်ဝင်ကြတယ်။",
    p: "Camera at standing height a little way back from the foot of the monastery steps, holding "
      + "six people from behind as they go up towards the open doors. ⚠️ ALL SIX ARE COMPLETE, "
      + "SEPARATE AND ON THE STEPS IN MODERN EVERYDAY BURMESE CLOTHES — a slate-grey shirt, a "
      + "teal-green blouse, an off-white taikpon jacket, a powder-blue blouse, a white collared "
      + "blouse and a mustard-yellow blouse. ⚠️ THERE ARE SIX PEOPLE IN THIS PICTURE. ⚠️ THE OPEN "
      + "DOORWAY ABOVE THEM IS BLACK. Warm lantern light from behind the camera.",
    u: ["ကျွန်တော်တို့ခြောက်ယောက်လည်း နောက်က လိုက်ဝင်ကြတယ်။",
      "နောက်ဆုံးလူ ဝင်ပြီးတာနဲ့—",
      "ဒုန်း!"] },

  { t: "The Gate Shuts", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "doors", tm: "lamp",
    w: [],
    g: "နောက်ဆုံးလူ ဝင်ပြီးတာနဲ့— **ဒုန်း!** — တံခါးကြီး ပြန်ပိတ်သွားတယ်။",
    p: "At chest height square to the tall timber doors, seen from inside the monastery now. ⚠️ "
      + "BOTH LEAVES ARE SHUT AND FLUSH AND THE BLACK IRON STRAPS AND STUDS RUN ACROSS THEM IN EVEN "
      + "ROWS. ⚠️ A HEAVY TIMBER BAR LIES ACROSS BOTH OF THEM IN ITS IRON BRACKETS. ⚠️ THE PLANKING "
      + "IS DARK WEATHERED TEAK AND THE FLOOR IN FRONT OF IT IS WORN BOARDS. ⚠️ THERE IS NOBODY IN "
      + "THE PICTURE. One clay oil lamp burns low off to one side, and everything past it is black.",
    u: ["တံခါးကြီး ပြန်ပိတ်သွားတယ်။",
      "အိုးစည်သံတွေ လုံးဝရပ်သွားတယ်။",
      "ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "Six Remain", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "high", tm: "lamp",
    count: true,
    w: [],
    g: "“စတုတ္ထပွဲ ပြီးဆုံးပါပြီ… အမှန်တရားသုံးခု ပြည့်စုံပါပြီ… ကျန်ရှိသူ ခြောက်ဦး…”",
    p: "Camera above head height looking down on worn teak boards inside the monastery. ⚠️ SIX "
      + "PEOPLE SIT ON THE FLOOR IN A LOOSE SCATTER, each one complete and separated from the "
      + "others by clear boards, all of them in modern everyday Burmese clothes and seen from "
      + "above. ⚠️ THE BOARDS ROUND AND BETWEEN THEM ARE BARE AND SWEPT. ⚠️ TWO CLAY OIL LAMPS BURN "
      + "ON THE FLOOR AT THE EDGE OF THE FRAME. ⚠️ THERE ARE SIX PEOPLE IN THIS PICTURE. Warm light "
      + "close in, black past the lamps.",
    u: ["“စတုတ္ထပွဲ ပြီးဆုံးပါပြီ…”",
      "“အမှန်တရားသုံးခု ပြည့်စုံပါပြီ…”",
      "“ကျန်ရှိသူ ခြောက်ဦး…”"] },

  { t: "Six Lost in One Night", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "group", tm: "lamp",
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး မြေပြင်ပေါ်မှာ ထိုင်ချလိုက်ကြတယ်။ တစ်ညတည်းမှာ လူခြောက်ယောက် ဆုံးရှုံးခဲ့ရပြီ။",
    p: "At chest height facing six people sitting on the worn teak boards inside the monastery, "
      + "all six complete and clear of one another: Thiha in slate-grey, Nanda in teal-green, U Ba "
      + "Oo in the off-white taikpon, Thazin in powder-blue, May Zin in the white blouse and "
      + "spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF THEM IS SITTING DOWN WITH THEIR "
      + "SHOULDERS LOW AND THEIR FACES ANGLED AT THE FLOOR. ⚠️ THERE ARE SIX PEOPLE IN THIS "
      + "PICTURE. Warm oil lamp light close in on all six faces equally, black above them.",
    u: ["ကျွန်တော်တို့အားလုံး မြေပြင်ပေါ်မှာ ထိုင်ချလိုက်ကြတယ်။",
      "တစ်ညတည်းမှာ လူခြောက်ယောက် ဆုံးရှုံးခဲ့ရပြီ။",
      "မင်းခန့်။"] },

  { t: "The Names", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "insert", tm: "lamp",
    w: [],
    g: "မင်းခန့်။ ဖြိုးဝေ။ ထွန်းမြတ်။",
    p: "Tight on one clay oil lamp cup standing on the worn teak boards, filling the frame, "
      + "shallow focus. ⚠️ THE CUP IS ROUGH UNGLAZED CLAY WITH A SHORT COTTON WICK OVER ITS RIM AND "
      + "A SMALL STEADY UPRIGHT ORANGE FLAME ON IT. ⚠️ THE OIL IN IT IS LOW AND THE INSIDE OF THE "
      + "RIM IS BLACKENED. ⚠️ THE BOARDS ROUND IT ARE DARK, WORN SMOOTH AND BARE. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE. Warm light from the flame itself, falling off to black within a "
      + "hand's width.",
    u: ["ဖြိုးဝေ။",
      "ထွန်းမြတ်။",
      "သက်မွန်။"] },

  { t: "Ko Han Zaw. Ye Aung.", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "insert", tm: "lamp",
    w: [],
    g: "သက်မွန်။ ကိုဟန်ဇော်။ ရဲအောင်။",
    p: "Tight on a second clay oil lamp cup standing alone on the worn teak boards, filling the "
      + "frame, shallow focus. ⚠️ THE CUP IS THE SAME ROUGH UNGLAZED CLAY WITH A SHORT WICK AND A "
      + "SMALL STEADY ORANGE FLAME. ⚠️ THE BOARD IT STANDS ON HAS A LONG DARK GRAIN RUNNING THROUGH "
      + "IT AND A PALE RING OF OLD SPILT OIL ROUND THE FOOT OF THE CUP. ⚠️ EVERYTHING PAST IT IS "
      + "BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm light from the flame, falling off hard.",
    u: ["ကိုဟန်ဇော်။",
      "ရဲအောင်။",
      "ကျွန်တော် စဉ်းစားနေမိတယ်။"] },

  { t: "When Does This End", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒီပွဲတွေ ဘယ်တော့မှ ပြီးမှာလဲ? ကျွန်တော်တို့ထဲက ဘယ်နှယောက်ပဲ အိမ်ပြန်နိုင်တော့မှာလဲ?",
    p: "Close on Thiha at his eye height, head and shoulders, sitting down and square to the "
      + "camera. ⚠️ HIS EYES ARE OPEN AND LEVEL AND FOCUSED ON NOTHING CLOSE BY AND HIS MOUTH IS "
      + "CLOSED. ⚠️ HIS SHOULDERS ARE LOW AND HIS HEAD IS A LITTLE FORWARD. ⚠️ THE SMALL PALE "
      + "HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP AND HIS SKIN IS SMOOTH AND EVEN. ⚠️ BEHIND HIM "
      + "THE HALL IS SOLID BLACK. Warm oil lamp light low from one side, falling off fast.",
    u: ["ဒီပွဲတွေ ဘယ်တော့မှ ပြီးမှာလဲ?",
      "ကျွန်တော်တို့ထဲက ဘယ်နှယောက်ပဲ အိမ်ပြန်နိုင်တော့မှာလဲ?"] },

  { t: "Nanda Sits Down Beside Him", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "အဲဒီအချိန် နန္ဒာက ကျွန်တော့်အနားကို လာထိုင်တယ်။ “သီဟ…”",
    p: "At chest height holding two people sitting side by side on the worn teak boards, both "
      + "complete and a little apart: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH HIS "
      + "FOREARMS ON HIS KNEES, AND NANDA IN THE DEEP TEAL-GREEN BLOUSE AND BLACK HTAMEIN ON THE "
      + "RIGHT, SEATED AND TURNED TOWARDS HIM. ⚠️ HER HAIR IS IN ITS LOW TIDY PONYTAIL AND THE "
      + "PLAIN METAL WATCH IS ON HER LEFT WRIST. ⚠️ BOTH FACES ARE CLEAR AND LIT THE SAME. ⚠️ ONE "
      + "OIL LAMP STANDS ON THE BOARDS BETWEEN THEM AND THE HALL BEHIND IS BLACK.",
    u: ["အဲဒီအချိန် နန္ဒာက ကျွန်တော့်အနားကို လာထိုင်တယ်။",
      "“သီဟ…”",
      "“ဟင်?”"] },

  { t: "What He Said About the Puppet", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ခုနက ဦးဘဦးပြောတဲ့စကားကို သတိထားမိလား?” — “ရုပ်သေးအကြောင်းလား?”",
    p: "At chest height holding the same two people seated on the boards, framed a little tighter. "
      + "⚠️ NANDA'S FACE IS TURNED FULL ON TO THIHA AND HER LIPS ARE PARTED, AND THIHA'S HEAD IS "
      + "TURNED TOWARDS HER WITH HIS EYES ON HER FACE. ⚠️ BOTH SETS OF SHOULDERS ARE LOW. ⚠️ HER "
      + "HANDS ARE FOLDED IN HER LAP AND HIS ARE LOOSE ON HIS KNEES. ⚠️ ONE OIL LAMP BURNS ON THE "
      + "BOARDS BESIDE THEM. Warm light close in on both faces, black everywhere past them.",
    u: ["“ခုနက ဦးဘဦးပြောတဲ့စကားကို သတိထားမိလား?”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။",
      "“ရုပ်သေးအကြောင်းလား?”"] },

  { t: "Another Use for It", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ဟုတ်တယ်…” — သူက တိုးတိုးပြောတယ်။ “ရုပ်သေးက လူတွေကို သတ်ဖို့ပဲ ရှိနေတာ မဟုတ်ဘူးထင်တယ်…”",
    p: "Close on Nanda at eye height, head and shoulders, square to the camera. ⚠️ SHE IS THE SLIM "
      + "COMPOSED WOMAN IN THE DEEP TEAL-GREEN LONG-SLEEVED BLOUSE WITH HER HAIR PULLED BACK INTO A "
      + "LOW TIDY PONYTAIL. ⚠️ HER EYES ARE OPEN AND STEADY AND LEVEL ON THE CAMERA AND HER LIPS "
      + "ARE PARTED. ⚠️ HER BROW IS DRAWN SLIGHTLY TOGETHER. ⚠️ HER SKIN IS WARM AND HER FACE IS "
      + "CALM AND COMPLETELY ORDINARY. ⚠️ BEHIND HER THE HALL IS BLACK. Warm oil lamp light low "
      + "from one side.",
    u: ["“ဟုတ်တယ်…”",
      "သူက တိုးတိုးပြောတယ်။",
      "“ရုပ်သေးက လူတွေကို သတ်ဖို့ပဲ ရှိနေတာ မဟုတ်ဘူးထင်တယ်…”"] },

  { t: "They Used It to Shut a Door", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ဘာလို့လဲ?” — “ဦးဘဦးပြောသလိုဆိုရင် အဲဒီရုပ်သေးကို တံခါးပိတ်ဖို့ သုံးခဲ့တာလေ…”",
    p: "Close on Nanda at eye height, head and shoulders, her face turned a little away from the "
      + "camera and her eyes angled past it. ⚠️ HER CHIN IS LEVEL AND HER MOUTH IS OPEN A LITTLE. "
      + "⚠️ A FEW SHORT HAIRS HAVE COME LOOSE AT HER TEMPLE. ⚠️ THE COLLAR OF THE TEAL-GREEN BLOUSE "
      + "IS BUTTONED AT HER THROAT. ⚠️ HER SKIN IS WARM AND SMOOTH AND HER FACE IS COMPLETELY "
      + "ORDINARY. ⚠️ BEHIND HER THE HALL IS BLACK. Warm oil lamp light from below and one side.",
    u: ["ကျွန်တော် သူ့ကို ကြည့်လိုက်တယ်။",
      "“ဘာလို့လဲ?”",
      "“ဦးဘဦးပြောသလိုဆိုရင် အဲဒီရုပ်သေးကို တံခါးပိတ်ဖို့ သုံးခဲ့တာလေ…”"] },

  { t: "He Thinks About It", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် စဉ်းစားလိုက်တယ်။ ဟုတ်တယ်။ ရုပ်သေးက ကျွန်တော်တို့ကို သေမင်းပွဲတွေ ကစားခိုင်းနေတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, sitting down and turned three "
      + "quarters to the camera. ⚠️ HIS EYES ARE OPEN AND ANGLED DOWN AT THE BOARDS AND HIS BROW IS "
      + "DRAWN TOGETHER. ⚠️ HIS MOUTH IS CLOSED AND ONE HAND IS UP AT THE EDGE OF THE FRAME WITH "
      + "THE KNUCKLES AGAINST HIS JAW. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS "
      + "SHARP. ⚠️ BEHIND HIM THE HALL IS SOLID BLACK. Warm oil lamp light low from one side, "
      + "falling off fast.",
    u: ["ကျွန်တော် စဉ်းစားလိုက်တယ်။",
      "ဟုတ်တယ်။",
      "ရုပ်သေးက ကျွန်တော်တို့ကို သေမင်းပွဲတွေ ကစားခိုင်းနေတယ်။"] },

  { t: "What Is It Really For", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ဒီရုပ်သေးရဲ့ ရည်ရွယ်ချက်က ကျွန်တော်တို့ထင်ထားသလို မဟုတ်ဘူးလား?",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera and lifted. ⚠️ "
      + "HIS EYES ARE WIDE OPEN AND LEVEL ON THE CAMERA AND HIS LIPS ARE PARTED. ⚠️ HIS BROW HAS "
      + "COME UP AND SMOOTHED OUT. ⚠️ ONE OIL LAMP FLAME SITS SMALL, BRIGHT AND OUT OF FOCUS BEHIND "
      + "HIS SHOULDER AND EVERYTHING ELSE BEHIND HIM IS BLACK. ⚠️ HIS SKIN IS SMOOTH AND EVEN. Warm "
      + "oil lamp light hard from one side, deep shadow down the other half of his face.",
    u: [{ text: "ဒါပေမယ့် လွန်ခဲ့တဲ့ ၂၀၀၈ ခုနှစ်တုန်းက ရွာသားတွေဟာ အဲဒီရုပ်သေးကို တံခါးပိတ်ဖို့ သုံးခဲ့ကြတယ်ဆိုရင်…", say: "ဒါပေမယ့် လွန်ခဲ့တဲ့ နှစ်ထောင့်ရှစ် ခုနှစ်တုန်းက ရွာသားတွေဟာ အဲဒီရုပ်သေးကို တံခါးပိတ်ဖို့ သုံးခဲ့ကြတယ်ဆိုရင်…" },
      "ဒီရုပ်သေးရဲ့ ရည်ရွယ်ချက်က ကျွန်တော်တို့ထင်ထားသလို မဟုတ်ဘူးလား?"] },

  { t: "Thiha, Said U Ba Oo", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "“သီဟ…” — ဦးဘဦးက ကျွန်တော့်ကို ခေါ်လိုက်တယ်။",
    p: "Close on U Ba Oo at eye height, head and shoulders, sitting down and square to the camera. "
      + "⚠️ HIS EYES ARE OPEN AND STEADY AND LEVEL ON THE CAMERA AND HIS MOUTH IS OPEN A LITTLE. ⚠️ "
      + "HIS WHITE HAIR IS COMBED BACK AND THE DEEP VERTICAL LINES RUN DOWN HIS LONG NARROW FACE. "
      + "⚠️ THE OFF-WHITE TAIKPON IS BUTTONED AT HIS THROAT AND DUSTY AT ONE SHOULDER. ⚠️ BEHIND "
      + "HIM THE HALL IS BLACK. Warm oil lamp light soft across his face.",
    u: ["အဲဒီအချိန်—",
      "“သီဟ…”",
      "ဦးဘဦးက ကျွန်တော့်ကို ခေါ်လိုက်တယ်။"] },

  { t: "Something to Show You", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "သူ့လက်ထဲမှာ ခုနက ဓာတ်ပုံဟောင်း ရှိနေတယ်။ “မင်းကို တစ်ခု ပြစရာရှိတယ်…”",
    p: "At chest height holding two men sitting on the worn teak boards facing each other, both "
      + "complete and close: ⚠️ U BA OO IN THE OFF-WHITE TAIKPON ON THE RIGHT WITH ONE SMALL OLD "
      + "COLOUR PRINT HELD FLAT IN BOTH HANDS IN HIS LAP, AND THIHA IN THE SLATE-GREY SHIRT ON THE "
      + "LEFT, SEATED AND TURNED TOWARDS HIM. ⚠️ BOTH FACES ARE CLEAR AND LIT THE SAME BY ONE OIL "
      + "LAMP ON THE BOARDS BETWEEN THEM. ⚠️ THE HALL BEHIND THEM IS BLACK.",
    u: ["ကျွန်တော် သူ့ဘက်ကို လှည့်ကြည့်လိုက်တယ်။",
      "သူ့လက်ထဲမှာ ခုနက ဓာတ်ပုံဟောင်း ရှိနေတယ်။",
      "“မင်းကို တစ်ခု ပြစရာရှိတယ်…”"] },

  { t: "Look at It Properly", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "hands", tm: "lamp",
    w: [],
    g: "ဦးဘဦးက ဓာတ်ပုံကို ကျွန်တော့်လက်ထဲ ထည့်ပေးတယ်။ “ဒီပုံကို သေချာကြည့်…”",
    p: "Camera close in on four hands over the worn teak boards, the rest of both bodies out of "
      + "frame. ⚠️ ONE PAIR OF OLD HANDS WITH RAISED VEINS AND LOOSE SKIN HOLDS A SMALL OLD COLOUR "
      + "PRINT FLAT AND LEVEL, AND A YOUNGER PAIR OF HANDS IS OPEN UNDERNEATH IT WITH THE PALMS UP "
      + "AND THE FINGERS FLAT. ⚠️ THE PRINT IS BETWEEN THE TWO PAIRS AND IS HELD BY BOTH. ⚠️ ALL "
      + "FOUR HANDS ARE WARM SKINNED AND ORDINARY AND THE SKIN ON THEM IS SMOOTH AND CONTINUOUS. "
      + "One oil lamp from the side.",
    u: ["ကျွန်တော် သူ့အနားကို သွားလိုက်တယ်။",
      "ဦးဘဦးက ဓာတ်ပုံကို ကျွန်တော့်လက်ထဲ ထည့်ပေးတယ်။",
      "“ဒီပုံကို သေချာကြည့်…”"] },

  { t: "The Festival Again", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "**၂၀၀၈ ခုနှစ်က ရှင်ပြုပွဲ။** ရွှေထီးတွေ။ ရွာသားတွေ။",
    p: "Camera straight down on the old print held open in two hands, the print filling the frame "
      + "and the fingertips at its edges. ⚠️ THE PICTURE ON IT IS THE SAME VILLAGE SHINPYU "
      + "PROCESSION IN FLAT OVERCAST DAYLIGHT: tall gold ceremonial umbrellas along a dirt street, "
      + "villagers standing about watching in the ordinary everyday Burmese clothes of the time, "
      + "timber houses behind them. ⚠️ THE COLOURS ARE WARM YELLOW-ORANGE AND LOW IN CONTRAST AND "
      + "THE WHOLE PICTURE IS SOFT AND GRAINY. Warm oil lamp light raking across the paper, one "
      + "corner of it catching the light.",
    u: ["ကျွန်တော် ဓာတ်ပုံကို ကြည့်လိုက်တယ်။",
      { text: "၂၀၀၈ ခုနှစ်က ရှင်ပြုပွဲ။", say: "နှစ်ထောင့်ရှစ် ခုနှစ်က ရှင်ပြုပွဲ။" },
      "ရွှေထီးတွေ။"] },

  { t: "He Points at the Bottom", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ဒါပေမယ့် ဦးဘဦးက ဓာတ်ပုံရဲ့ အောက်ခြေကို လက်ညှိုးထိုးပြတယ်။ “ဒီနေရာကို ကြည့်…”",
    p: "Camera straight down on the same print held flat, the print filling the frame. ⚠️ ONE OLD "
      + "FOREFINGER WITH A SHORT CLEAN NAIL COMES IN FROM THE EDGE OF THE FRAME AND ITS TIP RESTS "
      + "ON THE BOTTOM CORNER OF THE PICTURE, just clear of what is printed there. ⚠️ THE SKIN OF "
      + "THE FINGER IS LOOSE AND WARM AND ORDINARY. ⚠️ THE REST OF THE PRINT RUNS AWAY ABOVE IT, "
      + "SOFT, GRAINY AND YELLOW-ORANGE. Warm oil lamp light from one side, a long soft shadow off "
      + "the finger.",
    u: ["ရွာသားတွေ။",
      "ပြီးတော့ အနက်ရောင်ရုပ်သေးကို ကိုင်ထားတဲ့ ဦးဘဦး။",
      "ဒါပေမယ့် ဦးဘဦးက ဓာတ်ပုံရဲ့ အောက်ခြေကို လက်ညှိုးထိုးပြတယ်။"] },

  { t: "Two Children in the Corner", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["ဓာတ်ပုံဟောင်း"],
    g: "ဓာတ်ပုံရဲ့ထောင့်တစ်နေရာမှာ ကလေးနှစ်ယောက် ရပ်နေတယ်။",
    p: "Camera straight down on the same print, framed tight on its bottom corner so that part of "
      + "the picture fills most of the frame. ⚠️ TWO CHILDREN STAND SIDE BY SIDE AT THE EDGE OF THE "
      + "PHOTOGRAPHED CROWD ON THE DIRT STREET, both small in the picture and both complete. ⚠️ "
      + "THEY ARE IN ORDINARY EVERYDAY BURMESE CHILDREN'S CLOTHES OF THE TIME AND THEY ARE FACING "
      + "THE CAMERA THAT TOOK THE PHOTOGRAPH. ⚠️ THEY STAY SMALL, SOFT AND GRAINY the way faces are "
      + "in an old snapshot. Warm oil lamp light across the paper, the grain of the print sharp.",
    u: ["“ဒီနေရာကို ကြည့်…”",
      "ကျွန်တော် သေချာကြည့်လိုက်တယ်။",
      "ဓာတ်ပုံရဲ့ထောင့်တစ်နေရာမှာ ကလေးနှစ်ယောက် ရပ်နေတယ်။"] },

  { t: "A Boy and a Girl", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["သီဟငယ်", "မေခ"],
    g: "ယောက်ျားလေးတစ်ယောက်။ မိန်းကလေးတစ်ယောက်။ ယောက်ျားလေးက အသက်ဆယ်နှစ်လောက်။",
    p: "Camera straight down on the same print, framed tighter still on the two children so they "
      + "fill the middle of the frame. ⚠️ ON THE LEFT, A BURMESE BOY OF ABOUT TEN IN A PALE BLUE "
      + "SHORT-SLEEVED SHIRT AND DARK SHORTS, LEAN AND STANDING VERY UPRIGHT, HIS HAIR CUT SHORT "
      + "AND NEAT AND HIS FACE NARROW. ⚠️ ON THE RIGHT, A BURMESE GIRL OF ABOUT SIX IN A ROSE-PINK "
      + "TOP AND A SMALL PRINTED HTAMEIN, HER HAIR IN A SHORT FRINGE AND TWO SMALL BUNCHES, THANAKA "
      + "IN TWO ROUNDS ON HER CHEEKS. ⚠️ BOTH ARE WARM SKINNED AND ORDINARY AND BOTH STAY SOFT AND "
      + "GRAINY.",
    u: ["ယောက်ျားလေးတစ်ယောက်။",
      "မိန်းကလေးတစ်ယောက်။",
      "ယောက်ျားလေးက အသက်ဆယ်နှစ်လောက်။"] },

  { t: "He Holds It Closer", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် ဓာတ်ပုံကို မျက်နှာနား ကပ်ကြည့်လိုက်တယ်။ ရုတ်တရက် ကျွန်တော့်နှလုံးခုန်သံ ရပ်သွားသလိုပဲ။",
    p: "Close on Thiha at his eye height, head and shoulders, his face angled down towards "
      + "something held just below the frame and very close to him. ⚠️ HIS EYES ARE WIDE OPEN AND "
      + "LOW AND FIXED AND THE WHITES SHOW ABOVE THE IRISES. ⚠️ HIS MOUTH IS OPEN AND HIS JAW HAS "
      + "DROPPED. ⚠️ THE EDGE OF A SMALL PALE PRINT CATCHES THE LAMP AT THE VERY BOTTOM OF THE "
      + "FRAME. ⚠️ BEHIND HIM THE HALL IS BLACK. Warm oil lamp light up onto his face from below.",
    u: ["သူ့ဘေးမှာ မိန်းကလေးငယ်တစ်ယောက်။",
      "ကျွန်တော် ဓာတ်ပုံကို မျက်နှာနား ကပ်ကြည့်လိုက်တယ်။",
      "ရုတ်တရက် ကျွန်တော့်နှလုံးခုန်သံ ရပ်သွားသလိုပဲ။"] },

  { t: "That Boy Is Me", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["သီဟငယ်"],
    g: "ဓာတ်ပုံထဲက ယောက်ျားလေးဟာ ကျွန်တော်နဲ့ အရမ်းတူနေလို့။ ပြီးတော့ သူ့ဘေးက မိန်းကလေး…",
    p: "Camera straight down on the print, framed on the boy alone so his head and shoulders fill "
      + "the middle of the frame. ⚠️ HE IS A BURMESE BOY OF ABOUT TEN WITH A NARROW FACE, A "
      + "STRAIGHT NOSE AND SHORT NEAT COMBED HAIR, IN A PALE BLUE SHORT-SLEEVED SHIRT, looking "
      + "straight at the camera that took the photograph with a steady level expression. ⚠️ HIS "
      + "SKIN IS WARM AND HIS EYES ARE CLEAR. ⚠️ HIS FACE STAYS SOFT AND GRAINY AND THE PAPER "
      + "TEXTURE RUNS THROUGH IT. Warm oil lamp light across the print, the grain sharp.",
    u: ["ဘာလို့လဲဆိုတော့—",
      "ဓာတ်ပုံထဲက ယောက်ျားလေးဟာ ကျွန်တော်နဲ့ အရမ်းတူနေလို့။",
      "ပြီးတော့ သူ့ဘေးက မိန်းကလေး…"] },

  { t: "May Kha", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["မေခ"],
    g: "ကျွန်တော် မျက်လုံးပြူးသွားတယ်။ **မေခ။**",
    p: "Camera straight down on the print, framed on the girl alone so her head and shoulders fill "
      + "the middle of the frame. ⚠️ SHE IS A BURMESE GIRL OF ABOUT SIX WITH A ROUND OPEN FACE, HER "
      + "BLACK HAIR IN A SHORT STRAIGHT FRINGE AND TWO SMALL BUNCHES, THANAKA PAINTED IN TWO ROUND "
      + "PATCHES ON HER CHEEKS, IN A ROSE-PINK SHORT-SLEEVED TOP. ⚠️ HER EYES ARE CLEAR AND SHE IS "
      + "LOOKING STRAIGHT AT THE CAMERA THAT TOOK THE PHOTOGRAPH AND HER MOUTH IS OPEN IN A SMILE. "
      + "⚠️ HER SKIN IS WARM AND HER FACE STAYS SOFT AND GRAINY. Warm oil lamp light across the "
      + "print.",
    u: ["ကျွန်တော် မျက်လုံးပြူးသွားတယ်။",
      "မေခ။"] },

  { t: "My Little Sister", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်ညီမလေး။ လွန်ခဲ့တဲ့ရှစ်နှစ်က သေဆုံးသွားတဲ့ မေခ။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS EYES "
      + "ARE WIDE OPEN AND WET AND FIXED AND HIS MOUTH IS OPEN. ⚠️ THE SKIN OF HIS FACE HAS LOST "
      + "ITS COLOUR AND IS SMOOTH AND EVEN. ⚠️ HIS BROW IS DRAWN RIGHT UP IN THE MIDDLE AND THE "
      + "SKIN OF HIS FOREHEAD IS CREASED. ⚠️ BEHIND HIM THE HALL IS SOLID BLACK WITH ONE SMALL LAMP "
      + "FLAME SOFT AND OUT OF FOCUS. Warm oil lamp light up from below onto his face.",
    u: ["ကျွန်တော့်ညီမလေး။",
      "လွန်ခဲ့တဲ့ရှစ်နှစ်က သေဆုံးသွားတဲ့ မေခ။"] },

  { t: "His Hands Shake", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "hands", tm: "lamp",
    w: [],
    g: "ကျွန်တော့်လက်တွေ တုန်လာတယ်။ “ဒါ… ဒါ ဘယ်လိုဖြစ်နိုင်တာလဲ…”",
    p: "Camera close in on two hands over the worn teak boards, the rest of the body out of frame. "
      + "⚠️ BOTH HANDS ARE A YOUNG MAN'S HANDS AND THEY HOLD A SMALL OLD COLOUR PRINT FLAT BETWEEN "
      + "THE THUMBS AND FOREFINGERS, THE PAPER BENT A LITTLE WHERE THEY GRIP IT. ⚠️ THE TENDONS "
      + "STAND UP ACROSS THE BACKS OF BOTH HANDS AND THE KNUCKLES ARE PALE. ⚠️ THE SKIN IS WARM, "
      + "SMOOTH AND CONTINUOUS. ⚠️ THE PRINT IS SOFT AND YELLOW-ORANGE. One oil lamp from the side, "
      + "black past it.",
    u: ["ကျွန်တော့်လက်တွေ တုန်လာတယ်။",
      "“ဒါ… ဒါ ဘယ်လိုဖြစ်နိုင်တာလဲ…”",
      "ဦးဘဦးက ကျွန်တော့်ကို စိုက်ကြည့်နေတယ်။"] },

  { t: "These Children", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ဦးဘဦးက ကျွန်တော့်ကို စိုက်ကြည့်နေတယ်။ “ဦးလေး… ဒီကလေးတွေက…”",
    p: "At chest height holding two men sitting on the worn teak boards facing each other, both "
      + "complete and close: ⚠️ THIHA IN THE SLATE-GREY SHIRT ON THE LEFT WITH THE PRINT IN BOTH "
      + "HANDS AND HIS FACE LIFTED TO THE OLD MAN, AND U BA OO IN THE OFF-WHITE TAIKPON ON THE "
      + "RIGHT, SEATED AND SQUARE, HIS EYES LEVEL ON THIHA. ⚠️ BOTH FACES ARE CLEAR AND LIT THE "
      + "SAME BY ONE OIL LAMP ON THE BOARDS BETWEEN THEM. ⚠️ THE HALL BEHIND THEM IS BLACK.",
    u: ["ကျွန်တော် သူ့ကို မေးလိုက်တယ်။",
      "“ဦးလေး… ဒီကလေးတွေက…”",
      "ဦးဘဦးက ဖြည်းဖြည်း ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "That Boy Is You", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "**“ဟုတ်တယ် သီဟ…”** — **“ဒီပုံထဲက ယောက်ျားလေးက မင်းပဲ…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS CHIN IS "
      + "LOWERED AND HELD THERE AND HIS EYES ARE OPEN AND LEVEL ON THE CAMERA. ⚠️ HIS MOUTH IS "
      + "CLOSED AND THE CORNERS OF IT ARE DOWN. ⚠️ THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE FULL "
      + "OF SHADOW AND HIS WHITE HAIR IS COMBED BACK. ⚠️ HIS SKIN IS WARM, SMOOTH BETWEEN THE LINES "
      + "AND COMPLETELY ORDINARY. ⚠️ BEHIND HIM THE HALL IS BLACK. Warm oil lamp light soft across "
      + "his face.",
    u: ["“ဟုတ်တယ် သီဟ…”",
      "“ဒီပုံထဲက ယောက်ျားလေးက မင်းပဲ…”",
      "ကျွန်တော် မယုံနိုင်ဘူး။"] },

  { t: "It Isn't Possible", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် မယုံနိုင်ဘူး။ “မဖြစ်နိုင်ဘူး… ကျွန်တော် ဒီရွာကို တစ်ခါမှ မရောက်ဖူးဘူး!”",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ HIS MOUTH "
      + "IS WIDE OPEN AND HIS BROW IS DRAWN DOWN HARD AND THE CORDS STAND OUT IN HIS NECK. ⚠️ HIS "
      + "EYES ARE OPEN AND WET AND FIXED ON THE CAMERA. ⚠️ ONE HAND IS UP AT THE EDGE OF THE FRAME "
      + "HOLDING A SMALL PALE PRINT. ⚠️ HIS SKIN IS SMOOTH AND EVEN AND HIS FACE IS WHOLE. ⚠️ "
      + "BEHIND HIM THE HALL IS BLACK. Warm oil lamp light hard from one side, deep shadow on the "
      + "other.",
    u: ["“မဖြစ်နိုင်ဘူး…”",
      "“ကျွန်တော် ဒီရွာကို တစ်ခါမှ မရောက်ဖူးဘူး!”",
      "ဦးဘဦးက ခေါင်းခါတယ်။"] },

  { t: "You Have Forgotten", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ဦးဘဦးက ခေါင်းခါတယ်။ “မင်း မမှတ်မိတော့တာပါကွာ…”",
    p: "At chest height holding the same two men seated on the boards facing each other, both "
      + "complete. ⚠️ U BA OO'S HEAD IS TURNED A LITTLE TO ONE SIDE AND HIS EYES ARE ON THIHA, AND "
      + "THIHA IS LEANING IN TOWARDS HIM WITH HIS MOUTH OPEN AND HIS SHOULDERS UP. ⚠️ THE PRINT IS "
      + "FLAT IN THIHA'S HAND ON HIS KNEE. ⚠️ ONE OIL LAMP BURNS ON THE BOARDS BETWEEN THEM AND "
      + "BOTH FACES ARE LIT THE SAME. ⚠️ THE HALL BEHIND THEM IS BLACK.",
    u: ["“မင်း မမှတ်မိတော့တာပါကွာ…”",
      "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "“ဘာကို မမှတ်မိတာလဲ?”"] },

  { t: "What Happened in 2008", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "သူ့မျက်လုံးတွေမှာ မျက်ရည်တွေ ဝဲနေတယ်။ **“၂၀၀၈ ခုနှစ်က ဒီရွာမှာ ဖြစ်ခဲ့တဲ့ကိစ္စ…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ BOTH HIS EYES "
      + "ARE OPEN AND STANDING FULL OF WATER AND THE LOWER LIDS ARE BRIGHT WITH IT. ⚠️ HIS MOUTH IS "
      + "OPEN AND HIS CHIN IS UP. ⚠️ HIS EYES DO NOT LEAVE THE CAMERA. ⚠️ HIS WHITE HAIR IS COMBED "
      + "BACK AND THE SKIN OF HIS FACE IS WARM, SMOOTH BETWEEN THE DEEP LINES AND WHOLE. ⚠️ BEHIND "
      + "HIM THE HALL IS BLACK. Warm oil lamp light flat on his face, catching the water in both "
      + "eyes.",
    u: ["ဦးဘဦးက ကျွန်တော့်ကို ကြည့်တယ်။",
      "သူ့မျက်လုံးတွေမှာ မျက်ရည်တွေ ဝဲနေတယ်။",
      { text: "“၂၀၀၈ ခုနှစ်က ဒီရွာမှာ ဖြစ်ခဲ့တဲ့ကိစ္စ…”", say: "“နှစ်ထောင့်ရှစ် ခုနှစ်က ဒီရွာမှာ ဖြစ်ခဲ့တဲ့ကိစ္စ…”" }] },

  { t: "Holding Hands", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["သီဟငယ်", "မေခ"],
    g: "ဓာတ်ပုံထဲမှာ ကျွန်တော်နဲ့ မေခက လက်ချင်းတွဲထားကြတယ်။ ကျွန်တော်တို့နှစ်ယောက်လုံး ပြုံးနေကြတယ်။",
    p: "Camera straight down on the print, framed on the two children so they fill the middle of "
      + "the frame. ⚠️ THE BOY IN THE PALE BLUE SHIRT STANDS ON THE LEFT AND THE GIRL IN THE "
      + "ROSE-PINK TOP STANDS ON THE RIGHT AND THEIR NEAR HANDS ARE JOINED BETWEEN THEM, HIS "
      + "FINGERS CLOSED ROUND HERS. ⚠️ BOTH OF THEM ARE SMILING AT THE CAMERA THAT TOOK THE "
      + "PHOTOGRAPH WITH THEIR TEETH SHOWING. ⚠️ BOTH ARE WARM SKINNED AND ORDINARY AND BOTH STAY "
      + "SOFT AND GRAINY. Warm oil lamp light across the print.",
    u: ["“မင်းလည်း ပါခဲ့တယ် သီဟ…”",
      "ကျွန်တော် ဓာတ်ပုံကို ပြန်ကြည့်လိုက်တယ်။",
      "ဓာတ်ပုံထဲမှာ ကျွန်တော်နဲ့ မေခက လက်ချင်းတွဲထားကြတယ်။"] },

  { t: "A Red Thread on Her Wrist", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "print", tm: "lamp",
    photo: true,
    w: ["မေခ"],
    g: "မေခရဲ့လက်ကောက်ဝတ်မှာ အနီရောင်ကြိုးလေးတစ်ချောင်း ချည်ထားတယ်။",
    p: "Camera straight down on the print, framed very tight on the girl's near arm so her wrist "
      + "and the joined hands fill the frame. ⚠️ A SINGLE THIN RED COTTON THREAD IS TIED ROUND HER "
      + "WRIST WITH A SMALL KNOT AND TWO SHORT FRAYED ENDS HANGING FROM IT. ⚠️ IT IS THE ONLY "
      + "STRONG COLOUR ANYWHERE IN THE FADED YELLOW-ORANGE PICTURE. ⚠️ HER SKIN IS WARM AND SMOOTH "
      + "AND HER SMALL FINGERS ARE CLOSED ROUND THE BOY'S. ⚠️ THE PAPER GRAIN RUNS RIGHT THROUGH "
      + "IT. Warm oil lamp light raking across the print.",
    u: ["ကျွန်တော်တို့နှစ်ယောက်လုံး ပြုံးနေကြတယ်။",
      "ဒါပေမယ့် ထူးဆန်းတာတစ်ခု ရှိတယ်။",
      "မေခရဲ့လက်ကောက်ဝတ်မှာ အနီရောင်ကြိုးလေးတစ်ချောင်း ချည်ထားတယ်။"] },

  { t: "He Has Seen It Before", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် အဲဒီကြိုးကို မြင်ဖူးတယ်။ အရမ်းကို ရင်းနှီးနေတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, his face angled down and his eyes "
      + "low. ⚠️ HIS BROW IS DRAWN TOGETHER AND THE SKIN BETWEEN HIS EYEBROWS IS CREASED. ⚠️ HIS "
      + "MOUTH IS CLOSED AND HIS JAW IS LOOSE. ⚠️ HIS EYES ARE OPEN AND FIXED ON SOMETHING VERY "
      + "CLOSE BELOW THE FRAME. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS LEFT EYEBROW IS SHARP. ⚠️ "
      + "BEHIND HIM THE HALL IS BLACK. Warm oil lamp light up from below onto his face.",
    u: ["ကျွန်တော် အဲဒီကြိုးကို မြင်ဖူးတယ်။",
      "အရမ်းကို ရင်းနှီးနေတယ်။",
      "ဒါပေမယ့် ဘယ်မှာမြင်ခဲ့တာလဲဆိုတာ စဉ်းစားမရဘူး။"] },

  { t: "His Head Splits", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်ခေါင်းထဲ ရုတ်တရက် နာကျင်လာတယ်။ မျက်လုံးရှေ့မှာ ပုံရိပ်တွေ ပေါ်လာတယ်။",
    p: "Close on Thiha at his eye height, head and shoulders, square to the camera. ⚠️ BOTH HIS "
      + "EYES ARE SCREWED SHUT AND THE SKIN ROUND THEM IS CREASED AND HIS MOUTH IS OPEN. ⚠️ ONE "
      + "HAND IS UP AT THE SIDE OF HIS HEAD WITH THE FINGERS PUSHED INTO HIS HAIR AND THE HEEL OF "
      + "IT AGAINST HIS TEMPLE. ⚠️ HIS SKIN IS SMOOTH, EVEN AND WHOLE AND WET ALONG THE HAIRLINE. "
      + "⚠️ BEHIND HIM THE HALL IS BLACK. Warm oil lamp light hard from one side.",
    u: ["အဲဒီအချိန်မှာပဲ—",
      "ကျွန်တော့်ခေါင်းထဲ ရုတ်တရက် နာကျင်လာတယ်။",
      "မျက်လုံးရှေ့မှာ ပုံရိပ်တွေ ပေါ်လာတယ်။"] },

  { t: "Darkness, People Running", l: "ရွာတံခါးကြီး", k: "wide", tm: "night2008",
    past: true,
    w: [],
    g: "ညအမှောင်ကြီး။ လူတွေ အော်ပြေးနေကြတယ်။ ရွာတံခါးကြီး ပိတ်နေတယ်။",
    p: "At chest height far enough back to hold the bare ground in front of the great timber gate. "
      + "⚠️ TEN OR TWELVE VILLAGERS IN THE ORDINARY EVERYDAY BURMESE CLOTHES OF THE TIME ARE SPREAD "
      + "ACROSS THE GROUND, each one complete and separate, all of them turned towards the gate "
      + "with their mouths open and their arms raised. ⚠️ THE TWO MASSIVE TEAK LEAVES BEHIND THEM "
      + "ARE SHUT WITH THE TIMBER BAR ACROSS THEM. ⚠️ EVERY FACE IS WARM SKINNED AND COMPLETELY "
      + "ORDINARY. Warm oil lamp light low and uneven, deep black above.",
    u: ["ညအမှောင်ကြီး။",
      "လူတွေ အော်ပြေးနေကြတယ်။",
      "ရွာတံခါးကြီး ပိတ်နေတယ်။"] },

  { t: "A Small Hand", l: "ရွာတံခါးကြီး", k: "hands", tm: "night2008",
    past: true,
    w: [],
    g: "ကလေးမလေးတစ်ယောက် ကျွန်တော့်လက်ကို ဆွဲထားတယ်။ “အစ်ကို…”",
    p: "Camera close in on two hands at waist height, the rest of both bodies out of frame. ⚠️ A "
      + "SMALL CHILD'S HAND IS CLOSED ROUND TWO FINGERS OF A BOY'S LARGER HAND AND BOTH ARE WARM "
      + "SKINNED AND ORDINARY. ⚠️ A SINGLE THIN RED COTTON THREAD IS TIED ROUND THE CHILD'S WRIST "
      + "WITH A SMALL KNOT AND TWO SHORT FRAYED ENDS. ⚠️ THE SKIN ON BOTH HANDS IS SMOOTH, EVEN AND "
      + "CONTINUOUS. ⚠️ BEHIND THEM AND FAR OUT OF FOCUS, LAMP COLOUR AND DARK TIMBER. Warm uneven "
      + "lamplight from one side.",
    u: ["ပြီးတော့—",
      "ကလေးမလေးတစ်ယောက် ကျွန်တော့်လက်ကို ဆွဲထားတယ်။",
      "“အစ်ကို…”"] },

  { t: "May Kha", c: [[1, "bigstinger"]], l: "ရွာတံခါးကြီး", k: "face", tm: "night2008",
    past: true,
    w: ["မေခ"],
    g: "**မေခ။** သူက ငိုနေတယ်။",
    p: "Close on a small girl at her own eye height, head and shoulders, her face tilted up and "
      + "turned to one side towards somebody out of frame above her. ⚠️ SHE IS ABOUT SIX, IN A "
      + "ROSE-PINK SHORT-SLEEVED TOP, HER BLACK HAIR IN A SHORT STRAIGHT FRINGE AND TWO SMALL "
      + "BUNCHES, WITH THANAKA IN TWO ROUND PATCHES ON HER CHEEKS. ⚠️ HER EYES ARE OPEN AND WET AND "
      + "HER MOUTH IS OPEN AND HER CHEEKS ARE WET BELOW BOTH EYES. ⚠️ HER SKIN IS WARM AND SMOOTH "
      + "AND HER FACE IS WHOLE AND COMPLETELY ORDINARY. Warm uneven lamplight on her face, black "
      + "behind her.",
    u: ["မေခ။",
      "သူက ငိုနေတယ်။",
      "“အစ်ကို… သမီး ကြောက်တယ်…”"] },

  { t: "Her Hand Comes Loose", c: [[1, "stinger"]], l: "ရွာတံခါးကြီး", k: "hands", tm: "night2008",
    past: true,
    w: [],
    g: "ကျွန်တော် သူ့လက်ကို တင်းတင်းဆုပ်ထားတယ်။ ဒါပေမယ့် တစ်ယောက်ယောက်က ကျွန်တော့်ကို နောက်ကနေ ဆွဲခေါ်လိုက်တယ်။",
    p: "Camera close in on two hands at waist height, the rest of both bodies out of frame. ⚠️ THE "
      + "SMALL CHILD'S HAND AND THE BOY'S LARGER HAND ARE A FINGER'S WIDTH APART WITH CLEAR AIR "
      + "BETWEEN THEM, BOTH STILL OPEN AND BOTH REACHING ACROSS THE GAP. ⚠️ THE RED COTTON THREAD "
      + "IS ROUND THE CHILD'S WRIST. ⚠️ THE SKIN ON BOTH HANDS IS WARM, SMOOTH AND CONTINUOUS. ⚠️ "
      + "BEHIND THEM THE FRAME IS DARK AND SOFT. Warm uneven lamplight from one side, shallow focus "
      + "on both hands.",
    u: ["ကျွန်တော် သူ့လက်ကို တင်းတင်းဆုပ်ထားတယ်။",
      "ဒါပေမယ့် အဲဒီအချိန်မှာပဲ တစ်ယောက်ယောက်က ကျွန်တော့်ကို နောက်ကနေ ဆွဲခေါ်လိုက်တယ်။",
      "မေခရဲ့လက်ဟာ ကျွန်တော့်လက်ထဲကနေ လွတ်ထွက်သွားတယ်။"] },

  { t: "Don't Leave Me", c: [[1, "bigstinger"]], l: "ရွာတံခါးကြီး", k: "wide", tm: "night2008",
    past: true,
    w: ["မေခ"],
    g: "“အစ်ကို!” — သူ အော်နေတယ်။ **“အစ်ကို… သမီးကို မထားခဲ့နဲ့!”**",
    p: "At chest height far enough back to hold the bare ground in front of the shut timber gate. "
      + "⚠️ ONE SMALL GIRL OF ABOUT SIX IN A ROSE-PINK TOP AND A SMALL PRINTED HTAMEIN STANDS ALONE "
      + "IN THE MIDDLE OF THE FRAME, complete, with clear empty ground all round her and the shut "
      + "gate behind her. ⚠️ BOTH HER ARMS ARE OUT IN FRONT OF HER AND HER FACE IS TURNED UP AND "
      + "HER MOUTH IS OPEN. ⚠️ SHE IS WARM SKINNED AND ORDINARY AND STANDS SQUARELY ON BOTH FEET. "
      + "Warm uneven lamplight from one side, deep black above her.",
    u: ["“အစ်ကို!”",
      "သူ အော်နေတယ်။",
      "“အစ်ကို… သမီးကို မထားခဲ့နဲ့!”"] },

  { t: "The Pictures Go", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "ground", tm: "lamp",
    w: ["သီဟ"],
    g: "ပုံရိပ်အားလုံး ပျောက်သွားတယ်။ ကျွန်တော် ရုတ်တရက် မြေပြင်ပေါ် လဲကျသွားတယ်။",
    p: "Camera at knee height a little way back, holding one man down on the worn teak boards "
      + "inside the monastery. ⚠️ THIHA IN THE SLATE-GREY SHIRT IS ON HIS SIDE ON THE BOARDS WITH "
      + "ONE ARM FOLDED UNDER HIM AND THE OTHER OUT FLAT, HIS KNEES DRAWN UP. ⚠️ A SMALL OLD COLOUR "
      + "PRINT LIES FACE UP ON THE BOARDS A HAND'S WIDTH FROM HIS FINGERS. ⚠️ THE BOARDS ROUND HIM "
      + "ARE DARK, WORN SMOOTH AND OTHERWISE BARE. One oil lamp burns on the floor at the edge of "
      + "the frame.",
    u: ["ပြီးတော့—",
      "ပုံရိပ်အားလုံး ပျောက်သွားတယ်။",
      "ကျွန်တော် ရုတ်တရက် မြေပြင်ပေါ် လဲကျသွားတယ်။"] },

  { t: "Thiha! What Is It!", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်ဆီ ပြေးလာတယ်။ “သီဟ! ဘာဖြစ်တာလဲ!”",
    p: "At chest height holding two people low on the worn teak boards, both complete: ⚠️ THIHA IN "
      + "THE SLATE-GREY SHIRT LYING ON HIS SIDE ON THE BOARDS, AND NANDA IN THE DEEP TEAL-GREEN "
      + "BLOUSE KNEELING BESIDE HIM WITH ONE HAND ON HIS SHOULDER AND HER FACE TURNED DOWN TO HIS. "
      + "⚠️ HER MOUTH IS OPEN AND HER EYES ARE WIDE. ⚠️ HER HAIR IS IN ITS LOW TIDY PONYTAIL. ⚠️ "
      + "BOTH FACES ARE CLEAR AND LIT THE SAME BY ONE OIL LAMP ON THE BOARDS. The hall behind them "
      + "is black.",
    u: ["နန္ဒာက ကျွန်တော့်ဆီ ပြေးလာတယ်။",
      "“သီဟ! ဘာဖြစ်တာလဲ!”",
      "ကျွန်တော် အသက်ရှူသံတွေ မြန်နေတယ်။"] },

  { t: "Uncle", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ကျွန်တော် အသက်ရှူသံတွေ မြန်နေတယ်။ ဦးဘဦးကို မော့ကြည့်လိုက်တယ်။ “ဦးလေး…”",
    p: "At chest height holding two men on the worn teak boards, both complete: ⚠️ THIHA IN THE "
      + "SLATE-GREY SHIRT LOW IN THE FRAME, PROPPED ON ONE ELBOW WITH HIS FACE TURNED UP, AND U BA "
      + "OO IN THE OFF-WHITE TAIKPON SITTING ABOVE HIM AND SQUARE, LOOKING DOWN. ⚠️ THIHA'S MOUTH "
      + "IS OPEN AND HIS CHEST IS RAISED AND HIS HAIR IS DISPLACED. ⚠️ THE OLD MAN'S FACE IS STILL "
      + "AND HIS EYES ARE LEVEL. ⚠️ ONE OIL LAMP ON THE BOARDS LIGHTS BOTH FACES. The hall behind "
      + "them is black.",
    u: ["ဦးဘဦးကို မော့ကြည့်လိုက်တယ်။",
      "“ဦးလေး…”",
      "“ဟင်?”"] },

  { t: "Did I Leave Her Here", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "**“မေခကို ကျွန်တော် ဒီရွာမှာ ထားခဲ့တာလား?”** — ဦးဘဦးရဲ့မျက်နှာ ပျက်သွားတယ်။ သူ ဘာမှပြန်မဖြေဘူး။",
    p: "At chest height holding the same two men, framed tighter on both faces. ⚠️ THIHA'S FACE IS "
      + "TURNED UP AND HIS EYES ARE WIDE AND WET AND ON THE OLD MAN, AND HIS MOUTH IS OPEN. ⚠️ U BA "
      + "OO'S MOUTH IS CLOSED AND HIS EYES ARE OPEN AND STANDING FULL OF WATER AND ANGLED DOWN AT "
      + "THIHA. ⚠️ THE OLD MAN'S CHIN IS TREMBLING AND HIS BROW IS DRAWN UP IN THE MIDDLE. ⚠️ BOTH "
      + "FACES ARE WARM SKINNED, SMOOTH AND ORDINARY. One oil lamp on the boards lighting both "
      + "equally.",
    u: ["“မေခကို ကျွန်တော် ဒီရွာမှာ ထားခဲ့တာလား?”",
      "ဦးဘဦးရဲ့မျက်နှာ ပျက်သွားတယ်။",
      "သူ ဘာမှပြန်မဖြေဘူး။",
      "ဒါပေမယ့် သူ့မျက်လုံးထဲက မျက်ရည်တွေက ကျွန်တော့်မေးခွန်းကို အဖြေပေးနေသလိုပဲ။"] },

  { t: "A Bell Outside", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "doors", tm: "lamp",
    w: [],
    g: "ဘုန်းကြီးကျောင်းအပြင်ဘက်ကနေ ခေါင်းလောင်းသံကြီး မြည်လာတယ်။ **ဒုန်း!**",
    p: "At chest height square to the tall timber doors inside the monastery, the doors filling "
      + "the frame and shut with the heavy timber bar across them in its iron brackets. ⚠️ THE "
      + "PLANKING IS DARK WEATHERED TEAK AND THE BLACK IRON STRAPS AND STUDS RUN ACROSS IN EVEN "
      + "ROWS. ⚠️ A THIN LINE OF PALE LIGHT SHOWS ALONG THE BOTTOM EDGE OF BOTH LEAVES WHERE THEY "
      + "MEET THE FLOOR. ⚠️ THERE IS NOBODY IN THE PICTURE. One oil lamp low at the edge of the "
      + "frame, black past it.",
    u: ["အဲဒီအချိန်—",
      "ဘုန်းကြီးကျောင်းအပြင်ဘက်ကနေ ခေါင်းလောင်းသံကြီး မြည်လာတယ်။",
      "ဒုန်း!"] },

  { t: "Prepare for the Fifth Game", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ပဉ္စမပွဲအတွက် ပြင်ဆင်ကြပါ… ကျန်ရှိသူ ခြောက်ဦး…”",
    p: "Level with the black marionette on the worn teak boards, close enough that it fills most "
      + "of the frame, hanging from its wooden control bar with its strings taut. ⚠️ IT IS SQUARE "
      + "TO THE CAMERA AND ITS CARVED FACE IS LEVEL AND ITS ARMS HANG STRAIGHT DOWN AT ITS SIDES. "
      + "⚠️ THE TARNISHED SILVER THREAD AT THE HEMS OF ITS BLACKENED SILK COSTUME CATCHES THE LAMP "
      + "AND THE REST IS DEAD MATT BLACK. ⚠️ ITS FEET HANG CLEAR OF THE BOARDS. One oil lamp from "
      + "one side, black behind it.",
    u: ["ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။",
      "“ပဉ္စမပွဲအတွက် ပြင်ဆင်ကြပါ…”",
      "“ကျန်ရှိသူ ခြောက်ဦး…”"] },

  { t: "A Cup of Tea", l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ကျန်ရှိသော အကြွေး နှစ်ခု…” ပြီးတော့— **“လက်ဖက်တစ်ခွက်…”**",
    p: "Level with the black marionette, framed a little tighter so the carved head and shoulders "
      + "fill the frame. ⚠️ THE SMOOTH BLACK FACE IS TURNED A LITTLE TO ONE SIDE AND HELD THERE, "
      + "ITS TWO SHALLOW CARVED EYES PAINTED OVER IN THE SAME BLACK AND ITS CARVED MOUTH CLOSED AND "
      + "CALM. ⚠️ THE STIFF POINTED HEADDRESS AND THE SHORT CAPE ARE THE SAME DEAD BLACK. ⚠️ THE "
      + "FINE DARK CORDS RUN UP OUT OF THE TOP OF THE FRAME. ⚠️ ITS FACE DOES NOT CHANGE. Warm "
      + "light hard from one side.",
    u: ["“ကျန်ရှိသော အကြွေး နှစ်ခု…”",
      "ပြီးတော့—",
      "“လက်ဖက်တစ်ခွက်…”"] },

  { t: "The Teashop Lights Up", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "wide", tm: "lamp",
    w: [],
    g: "ဘုန်းကြီးကျောင်းဘေးက လက်ဖက်ရည်ဆိုင်ဟောင်းမှာ မီးတွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။ စားပွဲပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက်။",
    p: "At chest height from the doorway of the old teashop, far enough back to hold the whole "
      + "room. ⚠️ FOUR OR FIVE LOW WOODEN TABLES WITH SHORT PLASTIC STOOLS PUSHED IN STAND ON THE "
      + "FLOOR, the wood dark and ringed with old cup marks. ⚠️ GLASS CUPS STAND UPSIDE DOWN IN "
      + "ROWS ON A WOODEN RACK BEHIND THE COUNTER AND A BLACKENED KETTLE SITS ON A COLD CHARCOAL "
      + "STOVE. ⚠️ ONE OLD ROUND PENDULUM WALL CLOCK HANGS ON THE BACK WALL. ⚠️ TWO OIL LAMPS ARE "
      + "LIT. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဘုန်းကြီးကျောင်းဘေးက လက်ဖက်ရည်ဆိုင်ဟောင်းတစ်ဆိုင်မှာ မီးတွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။",
      "ဆိုင်အတွင်းက စားပွဲပေါ်မှာ လက်ဖက်ရည်ခြောက်ခွက်။"] },

  { t: "Six Cups and One Line", l: "လက်ဖက်ရည်ဆိုင်", k: "tea", tm: "lamp",
    w: ["လက်ဖက်ရည်ခွက်"],
    g: "အငွေ့တွေ ထွက်နေတယ်။ ပြီးတော့ လက်ဖက်ရည်ခွက်တွေဘေးမှာ စာတစ်ကြောင်း ရေးထားတယ်။",
    p: "At table height square to one low teashop table, holding the table top and what stands on "
      + "it. ⚠️ SIX SMALL THICK CLEAR-GLASS TEASHOP CUPS STAND ON IT IN TWO EVEN ROWS OF THREE, "
      + "each one holding milky orange-brown tea about two thirds full with a thin pale ring where "
      + "the condensed milk has not fully mixed. ⚠️ A THIN COLUMN OF STEAM STANDS ABOVE EACH CUP. "
      + "⚠️ EACH CUP HAS A SMALL WET RING UNDER IT ON THE DARK WOOD. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE. Warm oil lamp light low across the glass.",
    u: ["အငွေ့တွေ ထွက်နေတယ်။",
      "ပြီးတော့ လက်ဖက်ရည်ခွက်တွေဘေးမှာ စာတစ်ကြောင်း ရေးထားတယ်။"] },

  { t: "One of You Already Knows", c: [[1, "bigstinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "insert", tm: "lamp",
    w: [],
    g: "**“ခြောက်ယောက်ထဲက တစ်ယောက်က အစကတည်းက အမှန်တရားကို သိထားတယ်…”**",
    p: "Tight on the dark wood of the teashop table beside the cups, filling the frame, shallow "
      + "focus. ⚠️ ONE SHORT LINE OF BURMESE IS WRITTEN ON THE BARE WOOD IN WHITE CHALK, the "
      + "strokes thick and a little powdery at their edges. ⚠️ THE WRITING STAYS SOFT AND SLIGHTLY "
      + "OUT OF FOCUS AND READS AS A ROW OF PALE MARKS RATHER THAN AS LEGIBLE WORDS. ⚠️ THE BASE OF "
      + "ONE GLASS CUP AND ITS WET RING SIT AT THE EDGE OF THE FRAME. ⚠️ THE WOOD IS DARK, WORN AND "
      + "RINGED WITH OLD CUP MARKS. Warm oil lamp light raking low across the table top.",
    u: ["“ခြောက်ယောက်ထဲက တစ်ယောက်က အစကတည်းက အမှန်တရားကို သိထားတယ်…”",
      "ကျွန်တော် စာကိုကြည့်နေမိတယ်။"] },

  { t: "Trust Nobody", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "ဦးဘဦးက ကျွန်တော့်နားကို ကပ်ပြီး တိုးတိုးပြောလိုက်တယ်။ **“သီဟ… ဒီပွဲမှာ မင်း ဘယ်သူ့ကိုမှ မယုံနဲ့…”**",
    p: "At chest height holding two men close together in the teashop in profile, both complete: "
      + "⚠️ U BA OO IN THE OFF-WHITE TAIKPON WITH HIS FACE CLOSE TO THIHA'S EAR AND HIS LIPS "
      + "PARTED, AND THIHA IN THE SLATE-GREY SHIRT WITH HIS HEAD TURNED TOWARDS HIM AND HIS EYES ON "
      + "HIM. ⚠️ ONE HAND OF THE OLD MAN'S IS RAISED TO HIS OWN CHEST. ⚠️ BEHIND THEM AND OUT OF "
      + "FOCUS, LOW TABLES AND A WOODEN CUP RACK. Warm oil lamp light close in on both faces, black "
      + "past them.",
    u: ["အဲဒီအချိန် ဦးဘဦးက ကျွန်တော့်နားကို ကပ်ပြီး တိုးတိုးပြောလိုက်တယ်။",
      "“သီဟ… ဒီပွဲမှာ မင်း ဘယ်သူ့ကိုမှ မယုံနဲ့…”"] },

  { t: "And You, Uncle?", l: "လက်ဖက်ရည်ဆိုင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။ “ဦးလေးကရော?”",
    p: "Close on Thiha at his eye height, head and shoulders, his face turned to one side towards "
      + "somebody out of frame. ⚠️ HIS EYES ARE OPEN AND LEVEL AND HIS LIPS ARE PARTED. ⚠️ HIS BROW "
      + "IS DRAWN SLIGHTLY TOGETHER AND HIS JAW IS LOOSE. ⚠️ THE SMALL PALE HEALED SCAR ABOVE HIS "
      + "LEFT EYEBROW IS SHARP. ⚠️ ONE SHOULDER OF AN OFF-WHITE COLLARLESS JACKET SITS SOFT AND OUT "
      + "OF FOCUS AT THE EDGE OF THE FRAME. Warm oil lamp light low from one side.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ဦးလေးကရော?”"] },

  { t: "Me Least of All", c: [[1, "bigstinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "သူ ခဏတိတ်သွားတယ်။ ပြီးတော့ ဖြည်းဖြည်း ပြန်ဖြေတယ်။ **“ငါ့ကိုလည်း မယုံနဲ့…”**",
    p: "Close on U Ba Oo at eye height, head and shoulders, square to the camera. ⚠️ HIS EYES ARE "
      + "OPEN AND LEVEL AND ON THE CAMERA AND HIS MOUTH IS OPEN. ⚠️ HIS FACE IS COMPLETELY STILL "
      + "AND THE DEEP VERTICAL LINES DOWN HIS CHEEKS ARE FULL OF SHADOW. ⚠️ HIS WHITE HAIR IS "
      + "COMBED BACK AND HIS SKIN IS WARM, SMOOTH BETWEEN THE LINES AND COMPLETELY ORDINARY. ⚠️ "
      + "BEHIND HIM THE TEASHOP IS SOFT, DARK AND OUT OF FOCUS. Warm oil lamp light low from one "
      + "side, half his face in shadow.",
    u: ["သူ ခဏတိတ်သွားတယ်။",
      "ပြီးတော့ ဖြည်းဖြည်း ပြန်ဖြေတယ်။",
      "“ငါ့ကိုလည်း မယုံနဲ့…”"] },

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
 * ⚠️ THE MIST RIDES ON THE SHOT, NOT ON THE LOCATION.
 *
 * Episode 3 learned that a flag which has to be remembered a hundred times is
 * worth nothing, and hung its table dressing off the location instead. The
 * same reasoning puts CONT_PROC on `proc` and leaves CONT_HIDDEN on `hidden`:
 * the procession is in a frame whenever the shot says it is, but the band of
 * ground mist is only ever true of a frame that holds their legs, and claiming
 * it on a head-and-shoulders close would put a white bar across somebody's
 * chest.
 */
SCENES.forEach((s) => {
  s.cam = CAM4[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "proc"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.proc) cont += CONT_PROC;
  if (s.hidden) cont += CONT_HIDDEN;
  if (s.lines) cont += CONT_LINES;
  if (s.houses) cont += CONT_HOUSES;
  if (s.puppet) cont += CONT_PUPPET;
  if (s.ghost) cont += CONT_GHOST;
  if (s.past) cont += CONT_PAST;
  if (s.photo) cont += CONT_PHOTO;
  if (s.paper) cont += CONT_PAPER;
  if (s.count) cont += CONT_COUNT;
  if (s.loss) cont += CONT_LOSS;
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
 * ⚠️ SIX FACES AND A PLACE IS THE CEILING THE SERIES WORKS AT.
 *
 * Episodes 1 to 3 never attach more than six subjects plus a location, even on
 * a head count of twelve, because the staging time per shot is what a long run
 * actually costs. The prompt names everybody in frame by their own garment
 * colour; the chips only anchor the faces the generator would otherwise invent.
 */
SCENES.forEach((s, i) => {
  const n = new Set([...(s.w ?? []), ...(s.l ? [s.l] : [])]).size;
  if (n > 7) throw new Error(`shot ${i + 1} "${s.t}" attaches ${n} references`);
});

export { CONT, STYLE };
