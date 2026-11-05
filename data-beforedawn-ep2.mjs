/**
 * မိုးမလင်းခင် — BEFORE DAWN. SEASON 1, EPISODE 2: မျက်စိပိတ်တမ်း.
 *
 * Eleven are left. The puppet turns its head on the zayat platform and calls
 * the second game: one of them is blindfolded and sent into the bamboo grove
 * behind the village, and before the third bell they must find two people by
 * their right names and touch them. The two who are found pay. If the seeker
 * finds nobody, the seeker pays. It picks Ye Aung.
 *
 * The grove gives everybody the voice of somebody they have buried. Phyo Wai
 * answers his mother and that is how he is found. Thiha is called by his dead
 * sister May Kha — sweetly at first, and then by a child who is angry with him
 * for leaving her somewhere, which is not a thing the dead May Kha ever did.
 * Under a derelict stilt house Ko Han Zaw is called by his father, knocks a
 * plank, and with Ye Aung's hand a span from his foot he shouts Tun Myat's
 * name into the dark and runs.
 *
 * Nine come back to the zayat. Nanda has heard her mother too — and her mother
 * was not calling her, she was telling her to get out of the village and not
 * to trust one of them. Before she can say which one, the bell goes, the old
 * monastery lights itself up, and the eating hall doors open on a table laid
 * with ten plates for nine people. A stool draws back. The rice on the plate
 * in front of it goes down. And the voice that asks who killed it is the one
 * Thiha last heard in game one.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * ⚠️ IT IMPORTS THE SERIES REFS AND DEFINES NOTHING. Every face, prop and
 * location comes from refs-beforedawn.mjs. See that file's header — in
 * particular the rule that NO PLATE MAY CONTAIN THE SECRET. This is the
 * episode where the audience starts picking a suspect, so Ko Han Zaw is
 * photographed exactly as he was in episode 1: same light, same framing, same
 * ordinary face. What he does is the betrayal; how he is shot is not.
 *
 * SIX RULES THIS EPISODE IS BUILT ON.
 *
 * 1. ⚠️ THE VOICES ARE NEVER IN THE PICTURE. Every scare in this episode is
 *    somebody being called by their own dead — May Kha, Phyo Wai's mother, Ko
 *    Han Zaw's father. ⚠️ NOT ONE OF THEM IS EVER A FIGURE, A FACE, AN OUTLINE
 *    OR A SHAPE IN THE DARK. What the camera is given is the living person
 *    being called, and the black they are turned towards. The dark among the
 *    bamboo stays flat and featureless in every frame it appears in, and
 *    nothing in it ever resolves into anything at all. See CONT_DARK.
 *
 * 2. ⚠️ NOBODY DIES ON SCREEN. Two people are taken and both are shown as
 *    ABSENCE: one canvas shoe lying on bare earth, and an empty crawl space
 *    under a floor. No body, no injury, no mark on the ground. The last thing
 *    seen of each of them is a whole person standing at the edge of the black.
 *
 * 3. ⚠️ THE BLINDFOLD IS THE EPISODE'S CLOCK. Ye Aung's eyes are covered from
 *    shot 16 until it drops off him onto the ground in shot 74, and ⚠️ HE IS
 *    NEVER ONCE SHOWN LOOKING OVER OR UNDER OR THROUGH IT. The band is the
 *    series prop — coarse dark indigo cotton, frayed ends — and the rest of
 *    his face is clear, whole and perfectly ordinary. When it falls off him on
 *    its own, the game is over, and that is the only way the audience is told.
 *
 * 4. ⚠️ THE COUNT IS THE BODY COUNT. Eleven go into the grove and nine come
 *    out. Every shot that holds a group states how many people are in it, each
 *    one complete, separate and lit the same as everybody else — this is a
 *    cast of twelve in one location for six episodes and the moment two of
 *    them blur the series stops working. See CONT_COUNT.
 *
 * 5. ⚠️ THE PUPPET IS NEVER SHOWN MID-MOVEMENT. It is a carved wooden object
 *    in every frame; what is wrong is only ever where it is or how it is
 *    turned. It appears nine times in this episode and never once walks,
 *    reaches or leans. See CONT_PUPPET in the refs file.
 *
 * 6. ⚠️ MIN KHANT IS NOT A REFERENCE ON THIS BOARD. He died in episode 1, he
 *    is named three times here, and the last beat of the episode is his voice
 *    coming out of a stool with nobody on it. Give him a plate and sooner or
 *    later somebody puts him in the room. The eleven living, the puppet, two
 *    props and four locations — eighteen references, and that is the whole set.
 */
import { CAST as ALL_CAST, PROPS as ALL_PROPS, LOCS as ALL_LOCS, CAM, TIME as T,
  CONT as C, CONT_PUPPET, STYLE } from "./refs-beforedawn.mjs";

/**
 * ⚠️ SUBSET, NEVER REDESCRIBE. The series library is the only place a subject
 * is described; an episode only chooses which of them it needs. Picking by
 * name throws the moment a name drifts in the library, which is the whole
 * point of doing it this way rather than copying entries across.
 */
const pick = (all, names) => names.map((n) => {
  const r = all.find((x) => x.name === n);
  if (!r) throw new Error(`refs-beforedawn.mjs has no "${n}"`);
  return r;
});

export const CAST = pick(ALL_CAST, ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "သဇင်",
  "ထွန်းမြတ်", "ရဲအောင်", "ဖြိုးဝေ", "မေဇင်", "ဒေါ်ခင်မာ", "ရုပ်သေး"]);
export const PROPS = pick(ALL_PROPS, ["မျက်စိပိတ်ပဝါ", "ထမင်းပန်းကန်"]);
export const LOCS = pick(ALL_LOCS, ["ရွာလယ်ဇရပ်", "ဝါးတော", "ဘုန်းကြီးကျောင်းဟောင်း", "ဆွမ်းစားဆောင်"]);

/** The project title in the lab. */
export const TITLE = "မိုးမလင်းခင် — အပိုင်း ၂ · မျက်စိပိတ်တမ်း";

/** Episode-local camera keys the series grammar does not carry. */
const CAM2 = {
  ...CAM,
  grove: "AMONG THE BAMBOO. Camera at head height in among the standing culms, close enough that "
    + "the nearest stems cross the frame.",
  path: "ALONG THE PATH. Camera at chest height on the narrow earth path, looking down it.",
  under: "UNDER THE HOUSE. Camera at knee height in the crawl space below a timber floor, the "
    + "joists close overhead and the short posts running away on both sides.",
  blind: "CLOSE ON THE BLINDFOLD. Camera at eye height, head-and-shoulders crop, square to the "
    + "band of cloth across the eyes.",
  earth: "ON THE GROUND. Camera a few inches above the bare earth, level along it, holding the "
    + "patch of ground and whatever is lying on it.",
  pick: "AT THE PLATFORM EDGE. Camera at platform height from one side, the low carved stool near "
    + "the front of frame and one person standing on the ground below it further back, both "
    + "complete in frame.",
  door: "AT THE HALL DOORWAY. Camera at chest height outside the open doors, square to them, "
    + "holding the doorway and the room beyond it.",
  table: "ALONG THE TABLE. Camera at table height at one end of it, looking down its length.",
  seat: "ON ONE STOOL. Camera at table height square to a single wooden stool at the long table.",
};

/** Episode-local lighting the series grammar does not carry. */
const TIME = {
  ...T,
  canopy: "TIME: NIGHT UNDER A BAMBOO CANOPY. A thin broken wash of moonlight down through the "
    + "leaves in narrow pale patches on the earth, everything between them falling away to black. "
    + "Colour almost entirely gone.",
};

const CONT = C;

/**
 * ⚠️ THE GROVE IS ONE PLACE AND IT HAS TO STAY ONE PLACE.
 *
 * Fifty-odd shots happen in it across one night and the audience has to be
 * able to tell the near end from the far end. Everything in here is already in
 * the location plate; this restates it per shot so a path does not become a
 * clearing and two houses do not become a village.
 */
const CONT_GROVE =
  " ⚠️ THE GROVE IS THE SAME PLACE IN EVERY SHOT: tall close-packed bamboo culms leaning in over "
  + "one narrow earth path from both sides and closing it in overhead, black leaves above, two "
  + "grey shuttered timber houses standing back among the stems on short posts, and a ruined "
  + "brick well-head beside the path. ⚠️ THE GROUND IS BARE PACKED EARTH WITH LOOSE DRY BAMBOO "
  + "LEAF ACROSS IT. ⚠️ THE LIGHT FALLS OFF TO SOLID BLACK WITHIN A FEW METRES IN EVERY "
  + "DIRECTION.";

/**
 * ⚠️ THE DARK IS AN AREA OF THE PICTURE, NOT A CHARACTER.
 *
 * Everything that takes somebody in this episode happens inside black that the
 * camera never penetrates. The instant the generator puts a shape in there the
 * series has shown its monster in episode 2 and has nothing left. Whatever has
 * changed in these frames is the BAMBOO — how far it leans, how close it
 * stands — and the black behind it is just black.
 */
const CONT_DARK =
  " ⚠️ THE BLACK BETWEEN AND BEHIND THE BAMBOO IS FLAT, SOLID AND FEATURELESS, AND NOTHING IN "
  + "THAT BLACK RESOLVES INTO ANYTHING AT ALL. ⚠️ WHAT HAS CHANGED IN THIS FRAME IS THE BAMBOO "
  + "ITSELF — how far the culms lean and how close together they stand — and that is the only "
  + "thing in the picture that is out of the ordinary. ⚠️ EVERY PERSON IN FRAME IS WHOLE, "
  + "UPRIGHT AND COMPLETELY VISIBLE.";

const CONT_BLIND =
  " ⚠️ YE AUNG'S EYES ARE COVERED BY ONE BAND OF COARSE DARK INDIGO COTTON TIED ROUND HIS HEAD "
  + "AND KNOTTED AT THE BACK, the weave open and the cut ends frayed into loose threads. ⚠️ THE "
  + "BAND SITS FLAT AND TIGHT ACROSS BOTH EYES AND THE REST OF HIS FACE IS WHOLE, CLEAR AND "
  + "ORDINARY, with warm skin and good colour. ⚠️ HIS CHIN IS UP AND HIS HEAD IS CARRIED HIGH. "
  + "⚠️ THE PLAIN MID-GREY ZIP JACKET AND THE SHARPLY CUT HAIR ABOVE THE BAND ARE BOTH VISIBLE.";

const CONT_LOSS =
  " ⚠️ NOBODY DIES IN SHOT AND NO BODY IS EVER IN FRAME. A loss is shown by what is left behind "
  + "and by the space where somebody was: one canvas shoe on bare earth, a strip of cloth on the "
  + "ground, a gap in a line of people. ⚠️ EVERY SURFACE IN THIS FRAME IS CLEAN, DRY AND WHOLE, "
  + "AND EVERYBODY IN IT IS STANDING OR SEATED.";

/**
 * ⚠️ ELEVEN IN, NINE OUT — AND THE AUDIENCE COUNTS, NOT THE NARRATOR.
 *
 * Episode 1 counted pots. This one counts people, which is harder, because a
 * group of nine will collapse into a crowd the moment anybody overlaps
 * anybody. Every group shot states its own number and keeps each person
 * separated by clear space.
 */
const CONT_COUNT =
  " ⚠️ THIS SHOT IS A HEAD COUNT AND THE NUMBER IS THE WHOLE POINT OF IT. Every person in frame "
  + "is complete head to foot, separated from the others by clear space, unoccluded, facing a "
  + "different way, and lit exactly the same as everybody else. ⚠️ THE NUMBER OF PEOPLE "
  + "DESCRIBED ABOVE IS THE NUMBER OF PEOPLE IN THE PICTURE.";

const CONT_HALL =
  " ⚠️ THE EATING HALL IS THE SAME ROOM IN EVERY SHOT: one very long low teak table down the "
  + "middle with ten plain wooden stools set along it evenly spaced, dark worn teak planking on "
  + "the walls and floor, heavy beams and black above, shuttered openings closed along one side, "
  + "and oil lamps standing down the centre of the table that light the table and leave both ends "
  + "of the room black.";

const CONT_PLATES =
  " ⚠️ EVERY RICE PLATE IN THIS SHOT IS THE SAME OBJECT: old white enamel scratched and crazed "
  + "with age, a chipped dark-blue rim, a small rounded mound of plain white cooked rice on it "
  + "and a worn metal spoon lying beside the rice. ⚠️ THEY ARE IDENTICAL TO ONE ANOTHER AND "
  + "EVENLY SPACED DOWN THE TABLE, one in front of each stool.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "အဖွင့် · ဝါးတောထဲက အသံ",
  7: "အခန်း ၁ · ဒုတိယပွဲ",
  18: "အခန်း ၂ · ပထမခေါင်းလောင်း",
  23: "အခန်း ၃ · ဖြိုးဝေ",
  36: "အခန်း ၄ · ပြန်မထူးနဲ့",
  40: "အခန်း ၅ · မေခ",
  50: "အခန်း ၆ · နောက်တစ်ယောက်",
  56: "အခန်း ၇ · အိမ်အောက်မှာ",
  67: "အခန်း ၈ · သစ္စာဖောက်မှု",
  77: "အခန်း ၉ · ကိုးယောက်",
  83: "အခန်း ၁၀ · ဘယ်သူက အော်ခေါ်ခဲ့တာလဲ",
  92: "အခန်း ၁၁ · မယုံရမယ့်သူ",
  101: "နောက်ဆုံးအခန်း · ဆွမ်းတစ်ပွဲ",
};

/* ────────────────────────────────────────────────────────────────────────── */

export const SCENES = [

  /* ── အဖွင့် · ဝါးတောထဲက အသံ ────────────────────── */

  { t: "Elder Brother Thiha", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "⚠️ **“အစ်ကိုသီဟ…”** — ကျွန်တော့်ကို ခေါ်နေတဲ့သူက လွန်ခဲ့တဲ့ရှစ်နှစ်က သေသွားတဲ့ ညီမလေး မေခ။",
    p: "Close on Thiha standing on the bare earth in front of the zayat, head-and-shoulders, lit low "
      + "and warm from one side by the oil lamps along the platform edge. ⚠️ HIS HEAD IS TURNED HARD "
      + "AWAY FROM CAMERA OVER HIS OWN LEFT SHOULDER AND HIS EYES ARE WIDE AND FIXED ON SOMETHING "
      + "PAST THE EDGE OF FRAME. ⚠️ HIS MOUTH IS SHUT AND HIS JAW IS SET. ⚠️ THE SMALL PALE SCAR "
      + "ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt tucked into black trousers. Warm "
      + "orange raking across one cheek and solid black everywhere behind him.",
    u: ["“အစ်ကိုသီဟ…”",
      "အဲဒီအသံကို ကြားလိုက်ရတဲ့အချိန် ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
      "ဘာလို့လဲဆိုတော့ ကျွန်တော့်ကို ခေါ်နေတဲ့သူက လွန်ခဲ့တဲ့ရှစ်နှစ်က သေသွားတဲ့ ကျွန်တော့်ညီမလေး မေခ ဖြစ်နေလို့ပဲ။"] },

  { t: "The Grove Gives Back Nothing", l: "ဝါးတော", k: "behind", tm: "dark", grove: true,
    w: ["သီဟ"],
    g: "ကျွန်တော် အသံလာရာကို လှည့်ကြည့်လိုက်တယ်။ ဝါးတောထဲမှာ ဘာမှမမြင်ရဘူး။",
    p: "From behind Thiha at standing height a little way back, his head and one shoulder filling "
      + "the lower left of frame in silhouette against the mouth of the bamboo grove. ⚠️ THE NARROW "
      + "EARTH PATH RUNS AWAY FROM HIM BETWEEN THE CULMS AND GOES TO SOLID BLACK A COUPLE OF METRES "
      + "IN. ⚠️ THE NEAREST STEMS ARE SHARP AND PALE GREY-GREEN IN THE LAST OF THE VILLAGE LAMPLIGHT "
      + "AND EVERYTHING PAST THEM IS FLAT BLACK. ⚠️ THE PATH AND THE GROUND ON BOTH SIDES OF IT ARE "
      + "BARE, DRY AND EMPTY. ⚠️ HE HAS NOT MOVED.",
    u: ["“အစ်ကို… ဒီဘက်လာ…”",
      "ကျွန်တော် အသံလာရာကို လှည့်ကြည့်လိုက်တယ်။",
      "ဝါးတောထဲမှာ ဘာမှမမြင်ရဘူး။"] },

  { t: "One Step", l: "ရွာလယ်ဇရပ်", k: "feet", tm: "lamp",
    w: ["သီဟ"],
    g: "“အစ်ကို… သမီးကို မမှတ်မိတော့ဘူးလား?” — ကျွန်တော် ခြေတစ်လှမ်း လှမ်းလိုက်တယ်။",
    p: "A few inches above the packed earth in front of the zayat, level along the ground, holding "
      + "Thiha's two feet in dark trainers and the black trouser hems above them. ⚠️ ONE FOOT IS FLAT "
      + "ON THE GROUND AND THE OTHER IS HALF A PACE AHEAD OF IT WITH THE HEEL STILL LIFTED. ⚠️ A CLAY "
      + "OIL-LAMP CUP STANDS ON THE EARTH AT THE EDGE OF FRAME WITH A SMALL STEADY FLAME IN IT. ⚠️ "
      + "THE GROUND BEYOND THE FEET IS UNLIT AND GOES TO BLACK. ⚠️ THE EARTH IS BARE, DRY AND SMOOTH.",
    u: ["ဒါပေမယ့် အသံက ထပ်ထွက်လာတယ်။",
      "“အစ်ကို… သမီးကို မမှတ်မိတော့ဘူးလား?”",
      "ကျွန်တော် ခြေတစ်လှမ်း လှမ်းလိုက်တယ်။"] },

  { t: "Where Are You Going", l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“သီဟ… ဘယ်သွားမလို့လဲ?” — “ကျွန်တော့်ညီမလေးအသံ ကြားနေရတယ်…”",
    p: "Two shot at chest height on the lamplit ground in front of the zayat, Thiha at camera-left "
      + "turned away towards the dark and Nanda at camera-right facing him in profile. ⚠️ HER RIGHT "
      + "HAND IS CLOSED ROUND HIS LEFT WRIST AND HER ARM IS STRAIGHT. ⚠️ BOTH ARE COMPLETE IN FRAME, "
      + "SEPARATE AND LIT THE SAME. ⚠️ HIS FACE IS IN PROFILE AND STILL TURNED AWAY FROM HER; HER "
      + "FACE IS FULL ON HIM AND HER MOUTH IS OPEN. The deep teal blouse and the low tidy ponytail, "
      + "the slate-grey shirt. Warm low lamplight on both of them, black beyond.",
    u: ["အဲဒီအချိန် နန္ဒာက ကျွန်တော့်လက်ကို လှမ်းဆွဲတယ်။",
      "“သီဟ… ဘယ်သွားမလို့လဲ?”",
      "“ကျွန်တော့်ညီမလေး…”",
      "“ဘာ?”",
      "“ကျွန်တော့်ညီမလေးအသံ ကြားနေရတယ်…”"] },

  { t: "Nanda Turns to the Grove", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ကျွန်မတော့ ဘာမှမကြားဘူး…”",
    p: "Close on Nanda on the lamplit ground, head-and-shoulders, her face turned three-quarters "
      + "away from camera towards the black treeline at the edge of the village. ⚠️ HER EYES ARE OPEN "
      + "AND CARRIED ACROSS THE DARK AND HER BROWS ARE DRAWN IN. ⚠️ HER MOUTH IS SHUT. ⚠️ ONE HAND IS "
      + "RAISED TO HER OWN COLLAR AND THE PLAIN METAL WATCH ON THAT WRIST IS WORN WITH THE FACE ON "
      + "THE INSIDE OF THE ARM. The deep teal blouse, the low tidy ponytail with nothing loose at the "
      + "front. Warm orange on one cheek, black behind her.",
    u: ["နန္ဒာက ဝါးတောဘက်ကို လှည့်ကြည့်တယ်။", "“ကျွန်မတော့ ဘာမှမကြားဘူး…”"] },

  { t: "It Had Stopped", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် နောက်တစ်ခါ နားစွင့်လိုက်တယ်။ အသံမရှိတော့ဘူး။",
    p: "Close on Thiha, head-and-shoulders, his head tipped a little to one side and one ear carried "
      + "towards the dark. ⚠️ HIS EYES ARE UNFOCUSED AND HIS LIPS ARE PARTED. ⚠️ HIS SHOULDERS HAVE "
      + "DROPPED AND HIS HANDS ARE OUT OF FRAME. ⚠️ THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt. Warm lamplight raking across one side of his face, black "
      + "behind.",
    u: ["ကျွန်တော် နောက်တစ်ခါ နားစွင့်လိုက်တယ်။", "အသံမရှိတော့ဘူး။"] },

  /* ── အခန်း ၁ · ဒုတိယပွဲ ────────────────────────────── */

  { t: "The Second Game", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet:
    true,
    w: ["ရုပ်သေး"],
    g: "⚠️ **“ဒုတိယပွဲ…” “မျက်စိပိတ်တမ်း…”**",
    p: "The black marionette seated on the low carved stool on the zayat platform, close, lit from "
      + "below and one side by the oil lamps along the platform edge. ⚠️ ITS HEAD IS TURNED A QUARTER "
      + "OF A TURN TO ITS OWN LEFT TOWARDS THE DARK AT THE WEST EDGE OF THE VILLAGE AND THE REST OF "
      + "IT IS SQUARE TO CAMERA. ⚠️ ITS HANDS REST ON ITS OWN KNEES AND THE STRINGS RUN UP OUT OF "
      + "FRAME SLACK. ⚠️ THE CARVED FACE IS EXACTLY AS IT ALWAYS IS. ⚠️ THE PLANK FLOOR AROUND IT IS "
      + "BARE AND NOBODY ELSE IS IN THE PICTURE.",
    u: ["အဲဒီအချိန် ရွာလယ်ဇရပ်ပေါ်က ရုပ်သေးက ခေါင်းကို ဖြည်းဖြည်းချင်း လှည့်လာတယ်။",
      "“ဒုတိယပွဲ…”",
      "“မျက်စိပိတ်တမ်း…”"] },

  { t: "A Strip of Black Cloth", l: "ရွာလယ်ဇရပ်", k: "insert", tm: "lamp",
    w: ["မျက်စိပိတ်ပဝါ"],
    g: "ဇရပ်ရှေ့က မြေပြင်မှာ အနက်ရောင်ပိတ်စတစ်စ အလိုလို ပေါ်လာတယ်။",
    p: "Tight insert on the bare packed earth in front of the zayat platform, shallow focus, lit "
      + "warm from the lamps above and to one side. ⚠️ ONE LONG STRIP OF COARSE DARK INDIGO COTTON "
      + "LIES LOOSELY COILED ON THE GROUND, about a metre long and a hand wide, the weave open, the "
      + "dye faded along the folds and both cut ends frayed into loose threads. ⚠️ IT IS CLEAN, DRY "
      + "AND FLAT TO THE GROUND. ⚠️ THE EARTH UNDER AND AROUND IT IS SMOOTH AND BARE. The platform "
      + "edge and one lamp cup sit soft and out of focus behind it.",
    u: ["ဇရပ်ရှေ့က မြေပြင်မှာ အနက်ရောင်ပိတ်စတစ်စ အလိုလို ပေါ်လာတယ်။", "ရုပ်သေးက ဆက်ပြောတယ်။"] },

  { t: "One Seeks, Ten Hide", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "ဒေါ်ခင်မာ"],
    g: "“ဒီပွဲမှာ တစ်ယောက်က ရှာရမယ်။ ကျန်တဲ့ဆယ်ယောက်က ပုန်းရမယ်…”",
    p: "Six of the strangers standing spread across the bare earth in front of the zayat platform, "
      + "lit from one side by the oil lamps along its edge. ⚠️ ALL SIX ARE FACING THE PLATFORM AND "
      + "THEIR HEADS ARE UP. ⚠️ THEY STAND WELL APART WITH CLEAR GROUND BETWEEN EVERY PAIR AND NOT "
      + "ONE OF THEM OVERLAPS ANOTHER. ⚠️ EVERY FACE IS COMPLETE, VISIBLE AND LIT THE SAME. The "
      + "slate-grey shirt, the teal blouse, the blue-and-white checked shirt over a white vest, the "
      + "maroon blouse, the off-white taikpon, the mustard-yellow blouse. Warm low light on them, "
      + "black beyond.",
    u: ["“ဒီပွဲမှာ တစ်ယောက်က ရှာရမယ်။ ကျန်တဲ့ဆယ်ယောက်က ပုန်းရမယ်…”",
      "“ရှာတဲ့သူရဲ့ မျက်လုံးကို ပိတ်ထားမယ်…”"] },

  { t: "Before the Third Bell", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ခေါင်းလောင်း တတိယအကြိမ် မမြည်ခင် လူနှစ်ယောက်ကို နာမည်မှန်ခေါ်ပြီး လက်နဲ့ထိနိုင်ရင် ရှာသူ "
      + "လွတ်မြောက်မယ်…”",
    p: "The marionette on the carved stool, closer, lit from below by the lamps. ⚠️ IT IS IN EXACTLY "
      + "THE SAME POSTURE AS BEFORE AND IT IS NOT MID-ANYTHING: same angle, same hands on the knees, "
      + "same slack strings. ⚠️ THE CARVED BLACK FACE FILLS THE UPPER HALF OF FRAME, SMOOTH AND "
      + "WITHOUT EXPRESSION, with the stiff pointed headdress above it and the short cape at the "
      + "shoulders. ⚠️ THE TEAK POSTS AND PLANK FLOOR BEHIND IT ARE SHARP AND EVERYTHING FURTHER BACK "
      + "FALLS OFF TO BLACK.",
    u: ["“ခေါင်းလောင်း တတိယအကြိမ် မမြည်ခင် လူနှစ်ယောက်ကို နာမည်မှန်ခေါ်ပြီး လက်နဲ့ထိနိုင်ရင် ရှာသူ လွတ်မြောက်မယ်…”",
      "“တွေ့ခံရတဲ့သူနှစ်ယောက်ကတော့ အကြွေးဆပ်ရမယ်…”"] },

  { t: "Do Both of Them Die", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ကိုဟန်ဇော်"],
    g: "“နှစ်ယောက်လုံး သေရမှာလား?”",
    p: "Close on Ko Han Zaw on the lamplit ground, head-and-shoulders, square to camera and looking "
      + "a little up past it towards the platform. ⚠️ HIS MOUTH IS OPEN AND HIS BROWS ARE RAISED. ⚠️ "
      + "HIS CHIN IS PUSHED FORWARD AND HIS SHOULDERS ARE SQUARE. The blue-and-white checked shirt "
      + "worn open over a white vest, the short coarse stubble along the jaw and chin, the short hair "
      + "receding slightly at the temples. Warm orange up one side of a broad weathered face, black "
      + "behind him.",
    u: ["ကိုဟန်ဇော်က ချက်ချင်း မေးတယ်။", "“နှစ်ယောက်လုံး သေရမှာလား?”"] },

  { t: "Yes", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ဟုတ်တယ်…” — အားလုံး တိတ်သွားကြတယ်။",
    p: "The marionette seated on the stool seen past the out-of-focus shoulders of two people "
      + "standing on the ground below the platform, those shoulders dark at the near edges of frame. "
      + "⚠️ THE PUPPET IS SMALL, SHARP AND CENTRED, SQUARE TO CAMERA, ITS HEAD LEVEL. ⚠️ IT HAS NOT "
      + "MOVED AND IT IS NOT MID-ANYTHING. ⚠️ THE LAMPS ALONG THE PLATFORM EDGE STAND BETWEEN IT AND "
      + "CAMERA AND BURN WITH SMALL STEADY FLAMES. ⚠️ THE PLANK FLOOR AROUND IT IS BARE. Warm orange "
      + "on the planks, black above and behind.",
    u: ["ရုပ်သေးက ပြန်ဖြေတယ်။", "“ဟုတ်တယ်…”", "အားလုံး တိတ်သွားကြတယ်။"] },

  { t: "The Seeker Pays", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ဒါဆို ရှာတဲ့သူက နှစ်ယောက်မတွေ့ရင်ရော?” — “ရှာသူကိုယ်တိုင် အကြွေးဆပ်ရမယ်…”",
    p: "The marionette on the stool, close, ⚠️ ITS HEAD TIPPED A SMALL WAY OVER TOWARDS ONE SHOULDER "
      + "AND EVERYTHING ELSE ABOUT IT IDENTICAL TO THE FRAME BEFORE — the same hands on the knees, "
      + "the same slack strings, the same carved face. ⚠️ THE TILT OF THE HEAD IS THE ONLY THING IN "
      + "THE PICTURE THAT IS OUT OF THE ORDINARY. ⚠️ IT IS PLAINLY A CARVED WOODEN OBJECT SITTING ON "
      + "A WOODEN STOOL. Lamplight from below along the edge of the headdress, black above it.",
    u: ["“ဒါဆို ရှာတဲ့သူက နှစ်ယောက်မတွေ့ရင်ရော?”",
      "ရုပ်သေးက ခေါင်းလေး စောင်းလိုက်တယ်။",
      "“ရှာသူကိုယ်တိုင် အကြွေးဆပ်ရမယ်…”"] },

  { t: "Ye Aung", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "pick", tm: "lamp", puppet: true,
    w: ["ရဲအောင်", "ရုပ်သေး"],
    g: "“ဘယ်သူက ရှာရမှာလဲ?” — ⚠️ **“ရဲအောင်…”**",
    p: "The platform edge from one side at platform height, the low carved stool and the marionette "
      + "near the front of frame at camera-left, and Ye Aung standing on the bare earth below and "
      + "beyond it at camera-right, complete head to foot and square to the puppet. ⚠️ THE PUPPET'S "
      + "HEAD IS TURNED DIRECTLY AT HIM AND THE REST OF IT IS STILL SQUARE TO THE STOOL. ⚠️ HIS ARMS "
      + "ARE AT HIS SIDES AND HIS CHIN IS UP. ⚠️ THERE IS CLEAR GROUND BETWEEN THEM AND NOBODY ELSE "
      + "IN THE PICTURE. The plain mid-grey zip jacket, the sharply cut hair combed to one side. "
      + "Lamps along the platform edge between them, black beyond.",
    u: ["ရဲအောင်က ရှေ့ကိုထွက်လာတယ်။",
      "“ဘယ်သူက ရှာရမှာလဲ?”",
      "ရုပ်သေးက သူ့ကို တည့်တည့်ကြည့်ပြီး ပြောတယ်။",
      "“ရဲအောင်…”"] },

  { t: "Why Me", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ရဲအောင်"],
    g: "“ဘာလို့ ငါလဲ!” — “မင်းကို ရွေးပြီးပြီ…”",
    p: "Close on Ye Aung, head-and-shoulders, square to camera. ⚠️ HIS EYES ARE WIDE OPEN AND HIS "
      + "MOUTH IS OPEN WIDE. ⚠️ THE MUSCLES ALONG HIS JAW STAND OUT AND A CORD SHOWS IN HIS NECK. ⚠️ "
      + "HIS HAIR IS SHARPLY CUT AND COMBED NEATLY TO ONE SIDE AND HIS FACE IS CLEAN-SHAVEN AND "
      + "SQUARE. The plain mid-grey zip jacket over a dark T-shirt. Warm lamplight low on his face "
      + "from one side, black behind him.",
    u: ["ရဲအောင်ရဲ့မျက်နှာ ချက်ချင်း ပျက်သွားတယ်။", "“ဘာလို့ ငါလဲ!”", "“မင်းကို ရွေးပြီးပြီ…”"] },

  { t: "The Cloth Ties Itself", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "blind", tm: "lamp",
    blind: true,
    w: ["ရဲအောင်", "မျက်စိပိတ်ပဝါ"],
    g: "ပိတ်စက မြေပြင်ပေါ်ကနေ မြောက်တက်လာပြီး ရဲအောင့်မျက်လုံးကို တင်းတင်းစည်းလိုက်တယ်။ ဆွဲဖြုတ်လို့ "
      + "မရဘူး။",
    p: "Close on Ye Aung at eye height, head-and-shoulders, square to camera. ⚠️ BOTH OF HIS HANDS "
      + "ARE UP AT THE SIDES OF HIS HEAD WITH THE FINGERS HOOKED UNDER THE EDGE OF THE BAND AND "
      + "PULLING OUTWARD, THE TENDONS STANDING OUT ON THE BACKS OF THEM. ⚠️ THE BAND STAYS FLAT AND "
      + "TIGHT ACROSS BOTH EYES. ⚠️ HIS MOUTH IS OPEN AND HIS HEAD IS PULLED BACK ON HIS NECK. Warm "
      + "lamplight across the coarse indigo weave, black behind him.",
    u: ["အနက်ရောင်ပိတ်စက မြေပြင်ပေါ်ကနေ အလိုလိုမြောက်တက်လာပြီး ရဲအောင်ရဲ့မျက်လုံးကို တင်းတင်းကျပ်ကျပ် စည်းလိုက်တယ်။",
      "သူက ပိတ်စကို ဆွဲဖြုတ်ဖို့ ကြိုးစားတယ်။",
      "ဒါပေမယ့် မရဘူး။"] },

  { t: "The Voices You Know", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ဒီတောထဲမှာ မင်းတို့သိတဲ့သူတွေရဲ့အသံတွေကို ကြားရလိမ့်မယ်…” — ⚠️ **“အသံတိုင်းကို မယုံနဲ့…”**",
    p: "The marionette on the stool at platform height, the lamps along the edge burning low so that "
      + "only the lower half of it is lit and the headdress is lost in black above. ⚠️ IT IS SQUARE "
      + "TO CAMERA AGAIN AND ITS HEAD IS LEVEL. ⚠️ ITS HANDS ARE ON ITS KNEES AND THE STRINGS ARE "
      + "SLACK. ⚠️ THE CARVED FACE IS HALF IN WARM LIGHT AND HALF IN BLACK AND IS COMPLETELY WITHOUT "
      + "EXPRESSION. ⚠️ THE PLANK FLOOR IN FRONT OF IT IS BARE.",
    u: ["ရုပ်သေးက နောက်ဆုံးစကားတစ်ခွန်း ပြောတယ်။",
      "“ဒီတောထဲမှာ မင်းတို့သိတဲ့သူတွေရဲ့အသံတွေကို ကြားရလိမ့်မယ်…”",
      "“သတိထားကြ… အသံတိုင်းကို မယုံနဲ့…”"] },

  /* ── အခန်း ၂ · ပထမခေါင်းလောင်း ──────────────── */

  { t: "The First Bell", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "path", tm: "dark", grove: true,
    count: true,
    w: ["ဝါးတော"],
    g: "ဒုန်း! ပထမခေါင်းလောင်း မြည်သွားတယ်။ ကျွန်တော်တို့ဆယ်ယောက် ဝါးတောထဲကို ပြေးဝင်ခဲ့ကြတယ်။",
    p: "Along the narrow earth path at the mouth of the bamboo grove at chest height, looking down "
      + "it away from the village. ⚠️ THE CULMS LEAN IN FROM BOTH SIDES AND CLOSE THE PATH IN "
      + "OVERHEAD. ⚠️ FOUR SMALL FIGURES IN MODERN EVERYDAY BURMESE CLOTHES ARE SPREAD ALONG THE PATH "
      + "WELL AHEAD OF CAMERA, EACH ONE WHOLE, SEPARATE AND WITH CLEAR GROUND BETWEEN THEM, all four "
      + "walking away from camera. ⚠️ THE PATH BEYOND THEM GOES TO SOLID BLACK. The last of the "
      + "village lamplight is warm on the nearest stems and everything ahead of them is cold and "
      + "almost colourless.",
    u: ["ဒုန်း!",
      "ပထမခေါင်းလောင်း မြည်သွားတယ်။",
      "ကျွန်တော်တို့ဆယ်ယောက် ဝါးတောထဲကို ချက်ချင်း ပြေးဝင်ခဲ့ကြတယ်။"] },

  { t: "Wider Than We Expected", l: "ဝါးတော", k: "wide", tm: "canopy", grove: true,
    w: ["ဝါးတော"],
    g: "ဝါးတောဟာ ထင်ထားတာထက် အများကြီး ကျယ်တယ်။ လရောင်တောင် ကောင်းကောင်းမဝင်ဘူး။",
    p: "Wide at chest height deep in the bamboo grove, far enough back to hold a long run of it. ⚠️ "
      + "THE CULMS STAND VERY CLOSE TOGETHER AND GO BACK IN RANK AFTER RANK UNTIL THEY ARE BLACK. ⚠️ "
      + "A THIN BROKEN WASH OF MOONLIGHT COMES DOWN THROUGH THE LEAVES IN NARROW PALE PATCHES ON THE "
      + "BARE EARTH AND EVERYTHING BETWEEN THOSE PATCHES IS BLACK. ⚠️ ONE GREY SHUTTERED TIMBER HOUSE "
      + "STANDS BACK AMONG THE STEMS ON SHORT POSTS AT THE FAR LEFT. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE.",
    u: ["ရွာအနောက်ဘက်က ဝါးတောဟာ ကျွန်တော်တို့ ထင်ထားတာထက် အများကြီး ကျယ်တယ်။",
      "ဝါးပင်တွေက သိပ်သည်းနေပြီး လရောင်တောင် ကောင်းကောင်းမဝင်ဘူး။"] },

  { t: "Four of Us Together", l: "ဝါးတော", k: "group", tm: "canopy", grove: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "မေဇင်", "ဖြိုးဝေ"],
    g: "ကျွန်တော်နဲ့ နန္ဒာ၊ နောက်မှာ မေဇင်နဲ့ ဖြိုးဝေ။ ခဏကြာတော့ ဖြိုးဝေက ရပ်လိုက်တယ်။",
    p: "Four of the strangers on the narrow earth path among the bamboo, camera at chest height far "
      + "enough back to hold all four. ⚠️ THIHA AND NANDA ARE AHEAD ON THE PATH AND MAY ZIN AND PHYO "
      + "WAI ARE BEHIND THEM, ALL FOUR COMPLETE HEAD TO FOOT WITH CLEAR GROUND BETWEEN EVERY PAIR. ⚠️ "
      + "PHYO WAI HAS BOTH FEET TOGETHER AND FLAT AND THE OTHER THREE ARE MID-STRIDE. ⚠️ EVERY FACE "
      + "IS VISIBLE AND LIT THE SAME. The grey canvas backpack on both of Phyo Wai's shoulders, May "
      + "Zin's round thin-rimmed spectacles and crisp white blouse. Pale broken moonlight through the "
      + "leaves, black between the stems.",
    u: ["ကျွန်တော်နဲ့ နန္ဒာက အတူတူပြေးလာကြတယ်။",
      "နောက်မှာ မေဇင်နဲ့ ဖြိုးဝေတို့ ပါလာတယ်။",
      "ခဏကြာတော့ ဖြိုးဝေက ရပ်လိုက်တယ်။"] },

  { t: "I'll Hide Behind This One", l: "ဝါးတော", k: "face", tm: "canopy", grove: true,
    w: ["ဖြိုးဝေ"],
    g: "“အစ်ကိုတို့… ကျွန်တော် ဒီအပင်နောက်မှာ ပုန်းမယ်…” — “တစ်ယောက်တည်း နေမလို့လား?”",
    p: "Close on Phyo Wai beside a thick clump of bamboo on the path, head-and-shoulders, his face "
      + "turned back over his shoulder towards camera. ⚠️ HIS EYES ARE WIDE AND HIS MOUTH IS OPEN. ⚠️ "
      + "ONE HAND IS FLAT AGAINST A BAMBOO CULM BESIDE HIS HEAD. ⚠️ THE STRAP OF THE GREY CANVAS "
      + "BACKPACK CROSSES HIS SHOULDER. The plain ochre-brown T-shirt, the soft hair a little too "
      + "long over the forehead, a smooth round young face. A narrow patch of moonlight across one "
      + "cheek, black behind him.",
    u: ["“အစ်ကိုတို့… ကျွန်တော် ဒီအပင်နောက်မှာ ပုန်းမယ်…”",
      "“တစ်ယောက်တည်း နေမလို့လား?”",
      "ကျွန်တော် မေးလိုက်တယ်။",
      "သူ ခေါင်းညိတ်တယ်။"] },

  { t: "The Other Way", l: "ဝါးတော", k: "behind", tm: "canopy", grove: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“လူများရင် ပိုလွယ်လွယ်တွေ့နိုင်တယ်ဗျ…” — နန္ဒာနဲ့ကျွန်တော် တခြားဘက်ကို ဆက်ပြေးလာကြတယ်။",
    p: "From behind at standing height a little way back, Thiha's and Nanda's heads and shoulders "
      + "filling the lower frame, both of them walking away from camera down a side path among the "
      + "stems. ⚠️ BOTH ARE SEEN FROM BEHIND, BOTH ARE COMPLETE AND THERE IS CLEAR SPACE BETWEEN "
      + "THEM. ⚠️ THE PATH AHEAD NARROWS BETWEEN THE CULMS AND RUNS INTO BLACK. ⚠️ A THICK CLUMP OF "
      + "BAMBOO STANDS AT THE FAR LEFT OF FRAME WELL BEHIND THEM AND THE GROUND AROUND IT IS BARE. "
      + "Thin pale moonlight on their shoulders, black ahead of them.",
    u: ["“လူများရင် ပိုလွယ်လွယ်တွေ့နိုင်တယ်ဗျ…”",
      "ကျွန်တော်လည်း သူ့စကား မှန်တယ်ထင်လို့ ဘာမှမပြောတော့ဘူး။",
      "နန္ဒာနဲ့ ကျွန်တော်က တခြားဘက်ကို ဆက်ပြေးလာကြတယ်။"] },

  /* ── အခန်း ၃ · ဖြိုးဝေ ──────────────────────────────── */

  { t: "Phyo Wai", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "grove", tm: "dark", grove: true,
    w: ["ဝါးတော"],
    g: "⚠️ **“ဖြိုးဝေ…”** — ဝါးပင်တွေကြားကနေ မိန်းမတစ်ယောက်ရဲ့အသံ ကြားလိုက်ရတယ်။",
    p: "In among the standing bamboo at head height, close enough that the nearest culms cross the "
      + "frame top to bottom. ⚠️ THE STEMS ARE SHARP, DRY AND PALE GREY-GREEN WHERE THE MOONLIGHT "
      + "CATCHES THEM AND THE SPACES BETWEEN THEM ARE FLAT SOLID BLACK. ⚠️ THE BLACK IS EVEN AND "
      + "FEATURELESS ALL THE WAY ACROSS AND NOTHING IN IT RESOLVES INTO ANYTHING AT ALL. ⚠️ THE EARTH "
      + "AT THE FOOT OF THE STEMS IS BARE AND COVERED IN LOOSE DRY BAMBOO LEAF. ⚠️ THERE IS NOBODY IN "
      + "THE PICTURE.",
    u: ["အဲဒီအချိန်မှာပဲ—", "“ဖြိုးဝေ…”", "ဝါးပင်တွေကြားကနေ မိန်းမတစ်ယောက်ရဲ့အသံ ကြားလိုက်ရတယ်။"] },

  { t: "I Stopped", l: "ဝါးတော", k: "thiha", tm: "canopy",
    w: ["သီဟ"],
    g: "ကျွန်တော် ချက်ချင်း ရပ်လိုက်တယ်။ အသံက ဖြိုးဝေ ပုန်းနေတဲ့ဘက်က လာနေတာ။",
    p: "Close on Thiha on the side path, head-and-shoulders, caught with his weight still forward "
      + "and his head turned sharply back over his right shoulder. ⚠️ HIS EYES ARE WIDE AND FIXED "
      + "PAST THE EDGE OF FRAME AND HIS MOUTH IS SHUT. ⚠️ ONE SHOULDER IS LIFTED. ⚠️ THE SMALL PALE "
      + "SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. A narrow band of moonlight "
      + "across his eyes and black everywhere else.",
    u: ["ကျွန်တော် ချက်ချင်း ရပ်လိုက်တယ်။", "အသံက ဖြိုးဝေ ပုန်းနေတဲ့ဘက်က လာနေတာ။"] },

  { t: "Mother", l: "ဝါးတော", k: "face", tm: "dark", grove: true,
    w: ["ဖြိုးဝေ"],
    g: "“သား… ဖြိုးဝေ…” — ⚠️ **“အမေ?”**",
    p: "Close on Phyo Wai at the bamboo clump, head-and-shoulders, his face lifted and turned up "
      + "into the dark above and beyond the stems. ⚠️ HIS EYES ARE OPEN WIDE AND WET AND HIS MOUTH IS "
      + "HALF OPEN. ⚠️ HIS HANDS ARE OFF THE BAMBOO AND HE IS LEANING OUT FROM BEHIND IT. ⚠️ THE "
      + "SPACE HE IS FACING IS FLAT BLACK AND HOLDS NOTHING AT ALL. The ochre-brown T-shirt, the grey "
      + "canvas backpack still on both shoulders. One thin stripe of moonlight across his forehead.",
    u: ["“သား… ဖြိုးဝေ…”", "အဲဒီနောက် ဖြိုးဝေရဲ့အသံကို ကြားလိုက်ရတယ်။", "“အမေ?”"] },

  { t: "Do Not Answer", l: "ဝါးတော", k: "thiha", tm: "canopy",
    w: ["သီဟ"],
    g: "“ဖြိုးဝေ! ပြန်မထူးနဲ့!” — ကျွန်တော် အော်လိုက်ပေမယ့် နောက်ကျသွားပြီ။",
    p: "Close on Thiha, head-and-shoulders, his body already turning back the way he came. ⚠️ ONE "
      + "ARM IS UP AND STRAIGHT OUT OF FRAME WITH THE FINGERS SPREAD. ⚠️ HIS MOUTH IS WIDE OPEN AND "
      + "HIS EYES ARE SCREWED HALF SHUT. ⚠️ THE CORDS STAND OUT IN HIS NECK. The slate-grey shirt, "
      + "the small pale scar above the left eyebrow. Broken moonlight across his face, black behind "
      + "him.",
    u: ["ကျွန်တော် ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "“ဖြိုးဝေ! ပြန်မထူးနဲ့!”",
      "ကျွန်တော် အော်လိုက်ပေမယ့် နောက်ကျသွားပြီ။"] },

  { t: "Help Me", l: "ဝါးတော", k: "behind", tm: "canopy", grove: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "ဝါးတောထဲကနေ ဖြိုးဝေရဲ့ အော်သံကြီး ထွက်လာတယ် — “အစ်ကို! ကယ်ပါဦး!”",
    p: "From behind at standing height, Thiha's and Nanda's backs filling the lower frame, both of "
      + "them running away from camera back along the path between the culms. ⚠️ BOTH ARE MID-STRIDE "
      + "WITH ONE FOOT OFF THE GROUND AND BOTH ARE COMPLETE AND SEPARATE. ⚠️ THE PATH AHEAD OF THEM "
      + "RUNS INTO BLACK. ⚠️ LOOSE DRY BAMBOO LEAF IS KICKED UP BEHIND THEIR HEELS. Pale broken "
      + "moonlight on their shoulders, black beyond them.",
    u: ["ဝါးတောထဲကနေ ဖြိုးဝေရဲ့ အော်သံကြီး ထွက်လာတယ်။",
      "“အစ်ကို! ကယ်ပါဦး!”",
      "ကျွန်တော်နဲ့ နန္ဒာ အသံလာရာဘက်ကို ပြေးသွားကြတယ်။"] },

  { t: "Behind the Big Bamboo", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "two", tm: "dark", grove:
    true, blind: true,
    w: ["ဖြိုးဝေ", "ရဲအောင်"],
    g: "သူ့ရှေ့မှာ မျက်စိအနက်စည်းထားတဲ့ ရဲအောင်။ ရဲအောင်က ဖြိုးဝေရဲ့လက်ကို ဖမ်းထားတယ်။",
    p: "Two shot at chest height behind a thick clump of bamboo, Phyo Wai at camera-left down on the "
      + "bare earth with both heels pushing him backwards and both arms behind him, and Ye Aung at "
      + "camera-right standing over him. ⚠️ YE AUNG'S RIGHT HAND IS CLOSED ROUND PHYO WAI'S LEFT "
      + "WRIST. ⚠️ BOTH ARE COMPLETE IN FRAME AND LIT THE SAME. ⚠️ PHYO WAI'S FACE IS UP AND HIS "
      + "MOUTH IS OPEN; YE AUNG'S HEAD IS LEVEL AND SQUARE TO HIM. The grey canvas backpack, the "
      + "mid-grey zip jacket. A little pale moonlight through the leaves, black past the stems.",
    u: ["ဝါးပင်ကြီးတစ်ပင်နောက်မှာ ဖြိုးဝေကို တွေ့လိုက်ရတယ်။",
      "သူက မြေပြင်ပေါ်မှာ နောက်ဆုတ်နေတယ်။",
      "သူ့ရှေ့မှာ မျက်စိအနက်စည်းထားတဲ့ ရဲအောင်။",
      "ရဲအောင်က ဖြိုးဝေရဲ့လက်ကို ဖမ်းထားတယ်။"] },

  { t: "I Have Found You", l: "ဝါးတော", k: "blind", tm: "dark", blind: true,
    w: ["ရဲအောင်"],
    g: "ရဲအောင်က အသံတိုးတိုးနဲ့ ပြောလိုက်တယ် — “ငါ မင်းကိုတွေ့ပြီ…”",
    p: "Close on Ye Aung at eye height, head-and-shoulders, square to camera, the band of indigo "
      + "across both eyes filling the middle of the frame. ⚠️ HIS MOUTH IS BARELY OPEN AND THE REST "
      + "OF HIS FACE IS COMPLETELY STILL. ⚠️ HIS HEAD IS LEVEL AND HIS CHIN IS UP. ⚠️ THE COARSE "
      + "WEAVE OF THE BAND AND THE FRAYED ENDS HANGING AT THE SIDE OF HIS HEAD ARE SHARP. Thin cold "
      + "moonlight down one side of his face, solid black behind him.",
    u: ["“ဖြိုးဝေ…”", "ရဲအောင်က အသံတိုးတိုးနဲ့ ပြောလိုက်တယ်။", "“ငါ မင်းကိုတွေ့ပြီ…”"] },

  { t: "Let Go of Me", l: "ဝါးတော", k: "face", tm: "dark",
    w: ["ဖြိုးဝေ"],
    g: "“အစ်ကို… လွှတ်ပါဗျာ! ကျွန်တော် မသေချင်ဘူး!”",
    p: "Close on Phyo Wai down on the bare earth, head-and-shoulders, his head pulled back and his "
      + "chin up. ⚠️ HIS MOUTH IS WIDE OPEN AND HIS EYES ARE SCREWED SHUT WITH WET ON THE LASHES. ⚠️ "
      + "ONE ARM IS STRETCHED UP AND OUT OF FRAME AT FULL LENGTH AND THAT SHOULDER IS DRAGGED UP WITH "
      + "IT. ⚠️ A MAN'S HAND AND WRIST IN A MID-GREY SLEEVE ARE AT THE TOP EDGE OF FRAME CLOSED ROUND "
      + "HIS. The ochre-brown T-shirt, the smooth round young face. Thin moonlight across him, black "
      + "behind.",
    u: ["ဖြိုးဝေက အသည်းအသန် ရုန်းနေတယ်။",
      "“အစ်ကို… လွှတ်ပါဗျာ! ကျွန်တော် မသေချင်ဘူး!”",
      "ကျွန်တော် ရဲအောင့်ဆီ ပြေးဝင်မလို့ လုပ်လိုက်တယ်။"] },

  { t: "The Bamboo Leans In", c: [[1, "stinger"]], l: "ဝါးတော", k: "grove", tm: "dark", grove:
    true, dark: true,
    w: ["ဖြိုးဝေ"],
    g: "ဖြိုးဝေရဲ့နောက်က ဝါးပင်တွေဟာ အလိုလို ကွေးညွတ်လာတယ်။",
    p: "In among the bamboo at head height behind Phyo Wai, who is down on the bare earth at the "
      + "lower edge of frame, whole and lit. ⚠️ THE CULMS STANDING BEHIND HIM ARE BOWED INWARD OVER "
      + "HIM FROM BOTH SIDES AND FROM ABOVE, bent in long smooth curves with their tops out of frame, "
      + "where every other stem in the grove has stood straight all night. ⚠️ THE STEMS THEMSELVES "
      + "ARE SHARP, DRY AND WHOLE. ⚠️ THE SPACE BEHIND THEM IS FLAT BLACK. Thin moonlight along the "
      + "curved stems.",
    u: ["ဒါပေမယ့် အဲဒီအချိန်—",
      "ဖြိုးဝေရဲ့နောက်က ဝါးပင်တွေဟာ အလိုလို ကွေးညွတ်လာတယ်။",
      "ဝါးရင်းတွေကြားက အနက်ရောင်အရိပ်တစ်ခု ထွက်လာပြီး ဖြိုးဝေရဲ့ခန္ဓာကိုယ်ကို ပတ်ရစ်လိုက်တယ်။"] },

  { t: "Mother, He Said", l: "ဝါးတော", k: "grove", tm: "dark", grove: true, dark: true,
    w: ["ဖြိုးဝေ"],
    g: "သူ့အော်သံက တဖြည်းဖြည်း တိုးသွားတယ် — “အမေ…”",
    p: "In among the bamboo at head height, Phyo Wai at the far edge of the last moonlight, standing "
      + "up straight and whole with the bowed culms close around him on three sides. ⚠️ HE IS "
      + "COMPLETE HEAD TO FOOT, UPRIGHT, FACING AWAY FROM CAMERA, AND HIS ARMS ARE DOWN AT HIS SIDES. "
      + "⚠️ THE STEMS AROUND HIM STAND CLOSER TOGETHER THAN ANYWHERE ELSE IN THE PICTURE. ⚠️ THE AREA "
      + "BEYOND HIM IS FLAT BLACK EDGE TO EDGE. The grey canvas backpack on both shoulders, the "
      + "ochre-brown T-shirt. One last narrow patch of moonlight on his back.",
    u: ["သူ့အော်သံက တဖြည်းဖြည်း တိုးသွားတယ်။", "“အမေ…”", "ပြီးတော့—"] },

  { t: "One Canvas Shoe", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "earth", tm: "dark", grove: true,
    loss: true,
    w: ["ဝါးတော"],
    g: "ဖြိုးဝေ ပျောက်ကွယ်သွားတယ်။ သူပုန်းနေခဲ့တဲ့ မြေပြင်ပေါ်မှာ သူ့ဖိနပ်တစ်ဖက်ပဲ ကျန်ခဲ့တယ်။",
    p: "A few inches above the bare earth at the foot of the thick bamboo clump, level along the "
      + "ground. ⚠️ ONE CANVAS SHOE LIES ON ITS SIDE ON THE PACKED EARTH, laces still tied, the sole "
      + "worn smooth and pale dust in the canvas. ⚠️ THE GROUND AROUND IT IS SMOOTH PACKED EARTH WITH "
      + "LOOSE DRY BAMBOO LEAF ACROSS IT AND IS OTHERWISE BARE FROM EDGE TO EDGE. ⚠️ THE BASES OF THE "
      + "BAMBOO CULMS RISE BEHIND IT, STRAIGHT AND WHOLE. A thin patch of moonlight falls across the "
      + "shoe and the earth, black past it.",
    u: ["ဖြိုးဝေ ပျောက်ကွယ်သွားတယ်။",
      "သူပုန်းနေခဲ့တဲ့ မြေပြင်ပေါ်မှာ သူ့ဖိနပ်တစ်ဖက်ပဲ ကျန်ခဲ့တယ်။",
      "ကျွန်တော်နဲ့ နန္ဒာ ကြက်သေသေသွားကြတယ်။"] },

  { t: "He Turned His Head to Us", l: "ဝါးတော", k: "blind", tm: "dark", blind: true,
    w: ["ရဲအောင်"],
    g: "ရဲအောင်ကတော့ မျက်စိပိတ်စည်းထားလျက်နဲ့ ကျွန်တော်တို့ဘက်ကို ခေါင်းလှည့်လာတယ်။",
    p: "Close on Ye Aung at eye height, head-and-shoulders, his head turned round towards camera and "
      + "the band of indigo across both eyes square to the lens. ⚠️ HIS FACE IS LEVEL AND HIS MOUTH "
      + "IS SHUT. ⚠️ HIS SHOULDERS ARE STILL ANGLED AWAY, SO THE HEAD IS TURNED FURTHER ROUND THAN "
      + "THE BODY. ⚠️ THE FRAYED ENDS OF THE BAND HANG AT THE SIDE OF HIS HEAD. Thin cold moonlight "
      + "on the weave of the cloth, black behind him.",
    u: ["ရဲအောင်ကတော့ မျက်စိပိတ်စည်းထားလျက်နဲ့ ကျွန်တော်တို့ဘက်ကို ခေါင်းလှည့်လာတယ်။",
      "ကျွန်တော့်နားထဲမှာ ရုပ်သေးရဲ့စကားကို ပြန်ကြားလိုက်ရတယ်။",
      "“အသံတိုင်းကို မယုံနဲ့…”"] },

  { t: "He Did Not Follow", l: "ဝါးတော", k: "wide", tm: "dark", grove: true, blind: true, count:
    true,
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်"],
    g: "ကျွန်တော် နန္ဒာ့လက်ကို ဆွဲပြီး နောက်ပြန်ဆုတ်လာခဲ့တယ်။ ရဲအောင်ကတော့ မလိုက်ဘူး။",
    p: "Wide at chest height along the narrow earth path, three people in it. ⚠️ THIHA AND NANDA ARE "
      + "AT THE NEAR END OF THE PATH WITH THEIR BACKS HALF TO CAMERA, STEPPING BACKWARDS, HIS HAND "
      + "ROUND HER WRIST. ⚠️ YE AUNG IS STANDING ALONE AT THE FAR END BESIDE THE THICK CLUMP, SQUARE "
      + "ON, HIS ARMS AT HIS SIDES. ⚠️ ALL THREE ARE COMPLETE HEAD TO FOOT WITH A LONG RUN OF EMPTY "
      + "PATH BETWEEN THEM. ⚠️ THE GROUND BETWEEN THEM IS BARE. Thin broken moonlight down through "
      + "the leaves, black on both sides of the path.",
    u: ["ကျွန်တော် နန္ဒာ့လက်ကို ဆွဲပြီး နောက်ပြန်ဆုတ်လာခဲ့တယ်။",
      "ရဲအောင်ကတော့ ကျွန်တော်တို့နောက်ကို မလိုက်ဘူး။",
      "သူက ဖြိုးဝေ ပျောက်သွားတဲ့နေရာမှာပဲ ရပ်နေတယ်။"] },

  /* ── အခန်း ၄ · ပြန်မထူးနဲ့ ──────────────────────── */

  { t: "How Did He Find Him", l: "ဝါးတော", k: "two", tm: "dark",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ရဲအောင်က မျက်စိပိတ်ထားတာလေ… ဖြိုးဝေကို ဘယ်လိုရှာတွေ့သွားတာလဲ?”",
    p: "Two shot at chest height among the stems, Thiha and Nanda standing very close and facing "
      + "each other in profile. ⚠️ HER HEAD IS TURNED UP AND IN TOWARDS HIS EAR AND HER LIPS ARE "
      + "ROUNDED. ⚠️ HIS FACE IS STILL AND HIS EYES ARE CARRIED DOWN AND AWAY FROM HER. ⚠️ BOTH ARE "
      + "COMPLETE IN FRAME AND LIT THE SAME. The teal blouse and the low tidy ponytail, the "
      + "slate-grey shirt. A single narrow patch of moonlight across both their faces, black all "
      + "round them.",
    u: ["“သီဟ…”",
      "နန္ဒာက တိုးတိုးမေးတယ်။",
      "“ရဲအောင်က မျက်စိပိတ်ထားတာလေ… ဖြိုးဝေကို ဘယ်လိုရှာတွေ့သွားတာလဲ?”"] },

  { t: "He Answered Her", l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "ဖြိုးဝေကို သူ့အမေအသံက ခေါ်ခဲ့တယ်။ ဖြိုးဝေက ပြန်ထူးလိုက်တယ်။",
    p: "Close on Thiha among the stems, head-and-shoulders, his face square to camera and his eyes "
      + "carried down to the ground out of frame. ⚠️ HIS BROWS ARE PULLED TOGETHER AND HIS LIPS ARE "
      + "PRESSED FLAT. ⚠️ ONE HAND IS UP AT THE SIDE OF HIS OWN JAW. ⚠️ THE SMALL PALE SCAR ABOVE HIS "
      + "LEFT EYEBROW IS VISIBLE. The slate-grey shirt. A thin bar of moonlight across the lower half "
      + "of his face, black above and behind.",
    u: ["ကျွန်တော် ခဏစဉ်းစားလိုက်တယ်။",
      "ဖြိုးဝေကို သူ့အမေအသံက ခေါ်ခဲ့တယ်။",
      "ဖြိုးဝေက ပြန်ထူးလိုက်တယ်။",
      "အဲဒီနောက် ရဲအောင်က သူ့ဆီ တည့်တည့်ရောက်လာတာ။"] },

  { t: "Whoever Answers Is Found", c: [[1, "stinger"]], l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "ဒီတောထဲမှာ ကိုယ့်နာမည်ကို ခေါ်တဲ့အသံ ပြန်ထူးလိုက်တာနဲ့ ရှာသူက ကိုယ့်နေရာကို သိသွားတာလား?",
    p: "Close on Thiha, head-and-shoulders, his head coming up and his eyes opening wide and fixed "
      + "straight ahead past camera. ⚠️ HIS MOUTH IS OPEN A LITTLE AND HIS CHIN IS LIFTED. ⚠️ THE "
      + "HAND AT HIS JAW HAS DROPPED OUT OF FRAME. ⚠️ THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt. The thin bar of moonlight now across his eyes, black "
      + "everywhere else.",
    u: ["ဒါဆို…",
      "ဒီတောထဲမှာ ကိုယ့်နာမည်ကို ခေါ်တဲ့အသံ ပြန်ထူးလိုက်တာနဲ့ ရှာသူက ကိုယ့်နေရာကို သိသွားတာလား?",
      "ကျွန်တော် နန္ဒာ့ကို ချက်ချင်းပြောလိုက်တယ်။"] },

  { t: "Answer Nobody", l: "ဝါးတော", k: "behind", tm: "dark", grove: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“နန္ဒာ… ဘယ်သူပဲ ခေါ်ခေါ် ပြန်မထူးနဲ့။ ကျွန်တော်ခေါ်ရင်တောင် ပြန်မထူးနဲ့…”",
    p: "From behind at standing height, Thiha and Nanda crouched in against the back wall of a small "
      + "derelict timber hut among the stems, their backs and the backs of their heads filling the "
      + "lower frame. ⚠️ BOTH ARE COMPLETE AND SEPARATE AND BOTH ARE PRESSED TO THE GREY PLANKING. ⚠️ "
      + "THE PLANKS ARE SPLIT, WEATHERED AND WHOLE, WITH A SHUTTERED OPENING ABOVE THEM. ⚠️ THE "
      + "BAMBOO STANDS CLOSE ALL ROUND THE HUT AND THE GROUND IS BARE. A thin wash of moonlight on "
      + "the top of the planking, black below it.",
    u: ["“နန္ဒာ… ဘယ်သူပဲ ခေါ်ခေါ် ပြန်မထူးနဲ့။ ကျွန်တော်ခေါ်ရင်တောင် ပြန်မထူးနဲ့…”",
      "နန္ဒာ ခေါင်းညိတ်တယ်။",
      "ကျွန်တော်တို့ ဝါးတောထဲက တဲပျက်လေးတစ်လုံးနောက်မှာ ပုန်းနေလိုက်ကြတယ်။"] },

  /* ── အခန်း ၅ · မေခ ──────────────────────────────────────── */

  { t: "Thiha", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "grove", tm: "dark", grove: true,
    w: ["ဝါးတော"],
    g: "⚠️ **“သီဟ…”** — ဒီတစ်ခါ အသံက ကျွန်တော့်နောက်က လာနေတာ။",
    p: "In among the standing bamboo at head height behind the derelict hut, the nearest culms "
      + "crossing the frame top to bottom and the grey corner of the planking at the edge of frame. "
      + "⚠️ THE STEMS ARE SHARP AND PALE WHERE THE MOONLIGHT TOUCHES THEM AND THE SPACES BETWEEN THEM "
      + "ARE FLAT SOLID BLACK. ⚠️ NOTHING IN THAT BLACK RESOLVES INTO ANYTHING AT ALL. ⚠️ THE EARTH "
      + "AT THE FOOT OF THE STEMS IS BARE AND COVERED IN LOOSE DRY LEAF. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE.",
    u: ["အဲဒီအချိန်—", "“သီဟ…”", "ကျွန်တော့်နာမည်ကို တစ်ယောက်ယောက် ခေါ်နေတယ်။"] },

  { t: "Behind Me", l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "ကျွန်တော့်အသက်ရှူသံတွေ မြန်လာတယ်။",
    p: "Close on Thiha against the grey planking of the hut, head-and-shoulders, the back of his "
      + "head and one shoulder hard against the wood and his face turned up and across. ⚠️ HIS CHEST "
      + "IS HIGH AND HIS NOSTRILS ARE WIDE. ⚠️ HIS EYES ARE OPEN AND CARRIED ALL THE WAY TO ONE SIDE "
      + "WITHOUT HIS HEAD FOLLOWING THEM. ⚠️ HIS MOUTH IS SHUT HARD. The slate-grey shirt, the small "
      + "pale scar above the left eyebrow. A thin edge of moonlight down one side of his face, black "
      + "beyond.",
    u: ["ဒီတစ်ခါ အသံက ကျွန်တော့်နောက်က လာနေတာ။",
      "“အစ်ကိုသီဟ…”",
      "ကျွန်တော့်အသက်ရှူသံတွေ မြန်လာတယ်။"] },

  { t: "May Kha", c: [[1, "stinger"]], l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "မေခ။ ကျွန်တော့်ညီမလေးရဲ့ အသံ။ — “အစ်ကို… သမီးဒီမှာရှိတယ်…”",
    p: "Close on Thiha against the planking, head-and-shoulders, square to camera now. ⚠️ HIS EYES "
      + "ARE OPEN VERY WIDE AND WET ALONG THE LOWER LIDS AND HIS MOUTH HAS COME OPEN. ⚠️ HIS BROWS "
      + "ARE PULLED UP IN THE MIDDLE. ⚠️ ONE HAND IS FLAT AGAINST THE GREY PLANKS BESIDE HIM WITH THE "
      + "FINGERS SPREAD. The slate-grey shirt, the small pale scar above the left eyebrow. A narrow "
      + "patch of cold moonlight across his eyes, black all round.",
    u: ["မေခ။", "ကျွန်တော့်ညီမလေးရဲ့ အသံ။", "“အစ်ကို… သမီးဒီမှာရှိတယ်…”"] },

  { t: "May Kha Is Dead", l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "မဟုတ်ဘူး။ ဒါ မေခမဟုတ်နိုင်ဘူး။ မေခ သေပြီးပြီ။",
    p: "Close on Thiha against the planking, head-and-shoulders, his eyes shut tight and his head "
      + "tipped back against the wood. ⚠️ THE SKIN IS CREASED AT THE OUTER CORNERS OF BOTH CLOSED "
      + "EYES AND HIS JAW IS CLENCHED. ⚠️ HIS MOUTH IS A FLAT LINE. ⚠️ THE SMALL PALE SCAR ABOVE HIS "
      + "LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Cold moonlight across the upper half of his "
      + "face, black below it.",
    u: ["ကျွန်တော် မျက်လုံးမှိတ်လိုက်တယ်။",
      "မဟုတ်ဘူး။",
      "ဒါ မေခမဟုတ်နိုင်ဘူး။",
      "မေခ သေပြီးပြီ။"] },

  { t: "Turn and Look at Me", l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "“အစ်ကို… သမီးကို တစ်ခါလောက် လှည့်ကြည့်ပါဦး…” — ကျွန်တော့်မျက်လုံးထဲ မျက်ရည်တွေ ဝဲလာတယ်။",
    p: "Close on Thiha, head-and-shoulders, eyes still shut and the lashes wet and stuck together. "
      + "⚠️ ONE LINE OF WET RUNS DOWN FROM THE CORNER OF HIS CLOSED RIGHT EYE AND ALONG HIS CHEEK. ⚠️ "
      + "HIS CHIN IS TREMBLING AND HIS LIPS ARE PRESSED IN. ⚠️ HIS HEAD HAS NOT TURNED. The "
      + "slate-grey shirt. Cold moonlight catching the wet on his cheek, black behind him.",
    u: ["ဒါပေမယ့် အသံက ဆက်ပြောနေတယ်။",
      "“အစ်ကို… သမီးကို တစ်ခါလောက် လှည့်ကြည့်ပါဦး…”",
      "ကျွန်တော့်မျက်လုံးထဲ မျက်ရည်တွေ ဝဲလာတယ်။"] },

  { t: "She Shook Her Head", l: "ဝါးတော", k: "hands", tm: "dark",
    w: ["သီဟ", "နန္ဒာ"],
    g: "နန္ဒာက ကျွန်တော့်လက်ကို တင်းတင်းဆုပ်ထားတယ်။ သူက ပါးစပ်မလှုပ်ဘဲ ခေါင်းခါပြတယ်။",
    p: "Close in on two hands against the grey planking of the hut, the rest of both bodies out of "
      + "frame. ⚠️ A WOMAN'S HAND IS CLOSED HARD ROUND A MAN'S HAND, HER KNUCKLES PALE AND HER "
      + "FINGERS DUG IN BETWEEN HIS. ⚠️ A PLAIN METAL WRISTWATCH IS ON HER LEFT WRIST WITH THE FACE "
      + "TURNED TO THE INSIDE OF THE ARM. ⚠️ THE WEATHERED SPLIT PLANKING BEHIND THEM IS SHARP AND "
      + "WHOLE. A narrow patch of moonlight across both hands, black past the edges of it.",
    u: ["နန္ဒာက ကျွန်တော့်လက်ကို တင်းတင်းဆုပ်ထားတယ်။",
      "သူက ပါးစပ်မလှုပ်ဘဲ ခေါင်းခါပြတယ်။",
      "မလှည့်နဲ့ဆိုတဲ့သဘော။",
      "ကျွန်တော် သည်းခံနေလိုက်တယ်။"] },

  { t: "The Voice Changed", c: [[1, "stinger"]], l: "ဝါးတော", k: "grove", tm: "dark", grove: true,
    w: ["ဝါးတော"],
    g: "မေခရဲ့အသံက ရုတ်တရက် ပြောင်းသွားတယ်။ စိတ်ဆိုးနေတဲ့ ကလေးတစ်ယောက်ရဲ့အသံ။",
    p: "In among the bamboo at head height just beyond the corner of the hut, the grey planking hard "
      + "at the left edge of frame and the stems standing close across the rest of it. ⚠️ THE NEAREST "
      + "CULMS ARE SHARP AND PALE AND EVERY SPACE BETWEEN THEM IS FLAT SOLID BLACK. ⚠️ THE BLACK IS "
      + "EVEN FROM EDGE TO EDGE AND NOTHING IN IT RESOLVES INTO ANYTHING AT ALL. ⚠️ THE EARTH IS BARE "
      + "AND THE LOOSE DRY LEAF ON IT IS UNDISTURBED. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["အဲဒီအချိန်မှာပဲ မေခရဲ့အသံက ရုတ်တရက် ပြောင်းသွားတယ်။",
      "အစောက ချိုချိုသာသာခေါ်နေတဲ့အသံ မဟုတ်တော့ဘူး။",
      "စိတ်ဆိုးနေတဲ့ ကလေးတစ်ယောက်ရဲ့အသံ။"] },

  { t: "You Left Me Before", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "⚠️ **“အစ်ကိုက အရင်တုန်းကလည်း သမီးကို ဒီလိုပဲ ထားခဲ့တာမဟုတ်လား!”** — ကျွန်တော် "
      + "လှည့်ကြည့်မိလိုက်တယ်။",
    p: "Close on Thiha, head-and-shoulders, his head whipped round over his shoulder towards the "
      + "corner of the hut and his eyes wide open. ⚠️ THE WHITES SHOW ALL ROUND BOTH IRISES AND HIS "
      + "MOUTH IS OPEN. ⚠️ HIS HAND HAS COME OFF THE PLANKING AND IS HALF RAISED. ⚠️ THE SMALL PALE "
      + "SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. A hard edge of cold moonlight "
      + "across one side of his face, solid black on the other.",
    u: ["“အစ်ကိုက အရင်တုန်းကလည်း သမီးကို ဒီလိုပဲ ထားခဲ့တာမဟုတ်လား!”",
      "ကျွန်တော် လန့်ပြီး နောက်ကို လှည့်ကြည့်မိလိုက်တယ်။"] },

  { t: "Nobody Was There", l: "ဝါးတော", k: "wide", tm: "dark", grove: true,
    w: ["ဝါးတော"],
    g: "ဒါပေမယ့်— ဘယ်သူမှ မရှိဘူး။",
    p: "Wide at chest height looking past the corner of the derelict hut along the bare earth behind "
      + "it, far enough back to hold the whole run of ground. ⚠️ THE GROUND IS EMPTY PACKED EARTH "
      + "WITH LOOSE DRY BAMBOO LEAF ON IT FROM EDGE TO EDGE. ⚠️ THE BAMBOO STANDS STRAIGHT ON BOTH "
      + "SIDES AND THE SPACE BETWEEN THE STEMS IS FLAT BLACK. ⚠️ THE GREY PLANKING OF THE HUT FILLS "
      + "THE LEFT OF FRAME, SPLIT, WEATHERED AND WHOLE. ⚠️ THERE IS NOBODY IN THE PICTURE. A thin "
      + "broken wash of moonlight on the earth.",
    u: ["ဒါပေမယ့်—", "ဘယ်သူမှ မရှိဘူး။", "အဲဒီအချိန် တောထဲမှာ ခေါင်းလောင်းသံကြီး မြည်လာတယ်။"] },

  { t: "The Second Bell", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "high", tm: "moon",
    w: ["ဝါးတော"],
    g: "ဒုန်း! ဒုတိယခေါင်းလောင်း။",
    p: "High above the bamboo grove looking down across the tops of it, the canopy filling the frame "
      + "as a mass of black leaf. ⚠️ COLD BLUE-GREY MOONLIGHT LIES ALONG THE UPPER SURFACE OF THE "
      + "LEAVES AND EVERYTHING BELOW THEM IS BLACK. ⚠️ THE LINE OF THE NARROW PATH SHOWS AS A THIN "
      + "DARKER SEAM RUNNING THROUGH THE CANOPY. ⚠️ THE ROOF RIDGES OF TWO SMALL TIMBER HOUSES BREAK "
      + "THE SURFACE OF THE LEAVES WELL APART FROM EACH OTHER. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဒုန်း!", "ဒုတိယခေါင်းလောင်း။"] },

  /* ── အခန်း ၆ · နောက်တစ်ယောက် ──────────────────── */

  { t: "Only One More", l: "ဝါးတော", k: "wide", tm: "dark", grove: true, blind: true,
    w: ["ရဲအောင်"],
    g: "“နောက်တစ်ယောက်ပဲ လိုတော့တယ်…” — သူ့အသံက နီးလာတယ်။",
    p: "Wide at chest height down the length of the path, Ye Aung standing a long way off between "
      + "the culms, small in frame and complete head to foot, square on to camera. ⚠️ HIS ARMS ARE AT "
      + "HIS SIDES AND HIS HEAD IS LEVEL. ⚠️ THE PATH BETWEEN HIM AND CAMERA IS EMPTY PACKED EARTH. "
      + "⚠️ THE STEMS CLOSE IN FROM BOTH SIDES BETWEEN HIM AND THE LENS. A single patch of moonlight "
      + "falls where he is standing and the path in front of him is black.",
    u: ["ခေါင်းလောင်းမြည်ပြီးတာနဲ့ ရဲအောင်ရဲ့အသံကို အဝေးကနေ ကြားလိုက်ရတယ်။",
      "“နောက်တစ်ယောက်ပဲ လိုတော့တယ်…”",
      "သူ့အသံက နီးလာတယ်။"] },

  { t: "Come Out", l: "ဝါးတော", k: "two", tm: "dark",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ဘယ်သူလဲ… ထွက်လာခဲ့!” — ကျွန်တော်နဲ့ နန္ဒာ အသက်တောင် မရှူရဲတော့ဘူး။",
    p: "Two shot at chest height, Thiha and Nanda flat against the grey planking of the hut in "
      + "profile, shoulder to shoulder and both facing along the wall away from camera. ⚠️ BOTH ARE "
      + "COMPLETE IN FRAME, SEPARATE AND LIT THE SAME. ⚠️ BOTH SETS OF SHOULDERS ARE DRAWN UP AND "
      + "BOTH MOUTHS ARE SHUT. ⚠️ HER EYES ARE CARRIED ALL THE WAY TO THE SIDE AND HIS ARE SHUT. The "
      + "teal blouse, the slate-grey shirt. A thin seam of moonlight along the top of the planking, "
      + "black below.",
    u: ["“ဘယ်သူလဲ… ထွက်လာခဲ့!”", "ကျွန်တော်နဲ့ နန္ဒာ အသက်တောင် မရှူရဲတော့ဘူး။"] },

  { t: "He Walked Past the Hut", c: [[1, "stinger"]], l: "ဝါးတော", k: "behind", tm: "dark", blind:
    true,
    w: ["သီဟ", "ရဲအောင်"],
    g: "ရဲအောင်က တဲပျက်ဘေးကနေ ဖြည်းဖြည်းချင်း ဖြတ်လျှောက်သွားတယ်။ မျက်စိပိတ်ထားပေမယ့် "
      + "နားစွင့်နေသလိုပဲ။",
    p: "From behind at standing height, the back of Thiha's head and one shoulder filling the lower "
      + "right of frame, out of focus and dark. ⚠️ BEYOND HIM AND SHARP, YE AUNG IS CROSSING THE OPEN "
      + "GROUND PAST THE CORNER OF THE HUT IN PROFILE, COMPLETE HEAD TO FOOT, WITH ONE HAND HELD OUT "
      + "TO THE GREY PLANKING BESIDE HIM. ⚠️ HIS HEAD IS TURNED TOWARDS THE WALL AND THE BAND OF "
      + "INDIGO IS ACROSS HIS EYES. ⚠️ THE GROUND BETWEEN THEM IS BARE. Cold moonlight across his "
      + "jacket, black past him.",
    u: ["ရဲအောင်က တဲပျက်ဘေးကနေ ဖြည်းဖြည်းချင်း ဖြတ်လျှောက်သွားတယ်။",
      "မျက်စိပိတ်ထားပေမယ့် တစ်ခုခုကို နားစွင့်နေသလိုပဲ။",
      "သူ့ခြေသံ ပျောက်သွားတဲ့အထိ ကျွန်တော်တို့ ငြိမ်နေခဲ့ကြတယ်။"] },

  { t: "If We Stay Quiet", l: "ဝါးတော", k: "two", tm: "dark",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“သီဟ… ကျွန်မတို့ အသံမထွက်ရင် သူရှာမတွေ့နိုင်ဘူးထင်တယ်…”",
    p: "Two shot at chest height against the planking, Nanda's head turned in close to Thiha's ear "
      + "and her lips rounded, Thiha square to camera with his eyes forward. ⚠️ BOTH ARE COMPLETE IN "
      + "FRAME, SEPARATE AND LIT THE SAME. ⚠️ HIS CHIN IS COMING DOWN IN A SMALL NOD. ⚠️ HER HAND IS "
      + "STILL CLOSED ROUND HIS. The teal blouse and the low tidy ponytail, the slate-grey shirt. A "
      + "narrow patch of moonlight across both faces, black all round them.",
    u: ["အဲဒီအချိန် နန္ဒာက ကျွန်တော့်နားကို ကပ်ပြီး တိုးတိုးပြောတယ်။",
      "“သီဟ… ကျွန်မတို့ အသံမထွက်ရင် သူရှာမတွေ့နိုင်ဘူးထင်တယ်…”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "His Mother's, My Sister's", l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "ဖြိုးဝေကို ခေါ်ခဲ့တဲ့ အသံက သူ့အမေအသံ။ ကျွန်တော့်ကို ခေါ်တဲ့ အသံက မေခရဲ့အသံ။",
    p: "Close on Thiha against the planking, head-and-shoulders, his face square to camera and his "
      + "eyes open and fixed on the ground out of frame. ⚠️ HIS BROWS ARE DRAWN TOGETHER AND A LINE "
      + "STANDS BETWEEN THEM. ⚠️ HIS MOUTH IS SHUT AND HIS JAW IS LOOSE. ⚠️ THE SMALL PALE SCAR ABOVE "
      + "HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. A thin bar of cold moonlight across his "
      + "eyes, black below it.",
    u: ["ဒါပေမယ့် တစ်ခုတော့ စိတ်ထဲမှာ မရှင်းဘူး။",
      "ဖြိုးဝေကို ခေါ်ခဲ့တဲ့ အသံက သူ့အမေအသံ။",
      "ကျွန်တော့်ကို ခေါ်တဲ့ အသံက မေခရဲ့အသံ။"] },

  { t: "How Does It Know Our Dead", c: [[1, "stinger"]], l: "ဝါးတော", k: "thiha", tm: "dark",
    w: ["သီဟ"],
    g: "ဒီတောထဲက အသံတွေက လူတစ်ယောက်ချင်းစီရဲ့ အတိတ်ကို ဘယ်လိုသိနေတာလဲ? မေခက ဘာလို့ အရင်တုန်းက "
      + "ထားခဲ့တယ်လို့ ပြောသွားတာလဲ?",
    p: "Close on Thiha, head-and-shoulders, his eyes carried hard to one side and his head still "
      + "square to camera. ⚠️ HIS BROWS ARE LOW AND PULLED IN AND HIS LIPS ARE PARTED. ⚠️ ONE HAND "
      + "HAS COME UP TO THE SIDE OF HIS OWN JAW AGAIN WITH THE FINGERS CURLED. ⚠️ THE SMALL PALE SCAR "
      + "ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Cold moonlight down one side of his "
      + "face, solid black on the other.",
    u: ["ဒါဆို ဒီတောထဲက အသံတွေက လူတစ်ယောက်ချင်းစီရဲ့ အတိတ်ကို ဘယ်လိုသိနေတာလဲ?",
      "ပြီးတော့…",
      "မေခက ကျွန်တော့်ကို ဘာလို့ အရင်တုန်းက ထားခဲ့တယ်လို့ ပြောသွားတာလဲ?"] },

  /* ── အခန်း ၇ · အိမ်အောက်မှာ ────────────────────── */

  { t: "The Other Side of the Grove", l: "ဝါးတော", k: "wide", tm: "canopy", grove: true,
    w: ["ဝါးတော"],
    g: "ဝါးတောရဲ့ တခြားတစ်ဖက်မှာတော့ ကိုဟန်ဇော်နဲ့ ကိုထွန်းမြတ် သစ်သားအိမ်ပျက်အောက်မှာ ပုန်းနေကြတယ်။",
    p: "Wide at chest height among the stems, holding one grey shuttered timber house standing back "
      + "on short posts with the dark open crawl space under its floor. ⚠️ THE PLANKING IS SPLIT, "
      + "WEATHERED AND WHOLE AND THE SHUTTERS ARE CLOSED. ⚠️ THE SPACE UNDER THE FLOOR IS A LOW BLACK "
      + "BAND BETWEEN THE EARTH AND THE JOISTS, WITH THE SHORT POSTS RUNNING BACK INTO IT. ⚠️ THE "
      + "BAMBOO STANDS CLOSE ON BOTH SIDES OF THE HOUSE AND THE GROUND IN FRONT OF IT IS BARE. ⚠️ "
      + "THERE IS NOBODY IN THE PICTURE. Pale broken moonlight on the roof and the ground.",
    u: ["အဲဒီအချိန် ဝါးတောရဲ့ တခြားတစ်ဖက်မှာတော့ ကိုဟန်ဇော်နဲ့ ကိုထွန်းမြတ်တို့ နှစ်ယောက် ပုန်းနေကြတယ်။",
      "သူတို့က သစ်သားအိမ်ပျက်တစ်လုံးရဲ့ အောက်မှာ ဝင်နေကြတာ။",
      "ကိုထွန်းမြတ်က အပြင်ကို ချောင်းကြည့်ပြီး တိုးတိုးပြောတယ်။"] },

  { t: "Stay Still and We're Fine", l: "ဝါးတော", k: "under", tm: "dark",
    w: ["ထွန်းမြတ်", "ကိုဟန်ဇော်"],
    g: "“ရဲအောင် ဟိုဘက်သွားပြီထင်တယ်…” — “အေး… ငြိမ်ငြိမ်နေရင် ရမယ်…”",
    p: "At knee height in the crawl space under the timber floor, the joists close overhead and the "
      + "short posts running away on both sides. ⚠️ TUN MYAT IS AT CAMERA-LEFT ON HIS SIDE ON THE "
      + "EARTH LOOKING OUT PAST THE EDGE OF THE FLOOR, AND KO HAN ZAW IS AT CAMERA-RIGHT SITTING WITH "
      + "HIS BACK AGAINST A POST. ⚠️ BOTH ARE COMPLETE IN FRAME, SEPARATE AND LIT THE SAME. ⚠️ THE "
      + "EARTH UNDER THEM IS DRY AND BARE. The dark olive-green work shirt with the sleeves rolled "
      + "above the elbow, the blue-and-white checked shirt. A low band of pale moonlight comes in "
      + "under the floor edge and the back of the space is black.",
    u: ["“ရဲအောင် ဟိုဘက်သွားပြီထင်တယ်…”",
      "ကိုဟန်ဇော်က ခေါင်းညိတ်တယ်။",
      "“အေး… ငြိမ်ငြိမ်နေရင် ရမယ်…”"] },

  { t: "Han Zaw", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "under", tm: "dark", dark: true,
    w: ["ဝါးတော"],
    g: "⚠️ **“ဟန်ဇော်…”** — အိမ်အောက်က အမှောင်ထဲကနေ ထွက်လာတဲ့ အသံ။",
    p: "At knee height in the crawl space, looking along it towards the far end away from the floor "
      + "edge. ⚠️ THE JOISTS AND THE SHORT POSTS ARE SHARP IN THE NEAR HALF OF FRAME AND THE FAR HALF "
      + "IS FLAT SOLID BLACK FROM EDGE TO EDGE. ⚠️ NOTHING IN THAT BLACK RESOLVES INTO ANYTHING AT "
      + "ALL. ⚠️ THE EARTH ALONG THE FLOOR OF THE SPACE IS DRY, SMOOTH AND BARE. ⚠️ THERE IS NOBODY "
      + "IN THE PICTURE. The last of the moonlight dies out a metre in.",
    u: ["အဲဒီအချိန်မှာပဲ အိမ်အောက်က အမှောင်ထဲကနေ အသံတစ်သံ ထွက်လာတယ်။",
      "“ဟန်ဇော်…”",
      "ကိုဟန်ဇော် တစ်ကိုယ်လုံး တုန်သွားတယ်။"] },

  { t: "His Father's", l: "ဝါးတော", k: "face", tm: "dark",
    w: ["ကိုဟန်ဇော်"],
    g: "အသံက သူ့အဖေရဲ့အသံ။ လွန်ခဲ့တဲ့ နှစ်များစွာက သေဆုံးခဲ့တဲ့ သူ့အဖေ။",
    p: "Close on Ko Han Zaw under the floor joists, head-and-shoulders, his head turned towards the "
      + "black end of the crawl space and tipped back against the post. ⚠️ HIS EYES ARE WIDE OPEN AND "
      + "THE WHITES SHOW UNDER THE IRISES. ⚠️ HIS MOUTH IS OPEN AND HIS CHIN IS SHAKING. ⚠️ A JOIST "
      + "CROSSES THE FRAME JUST ABOVE HIS HEAD. The short coarse stubble along the jaw, the "
      + "blue-and-white checked shirt over a white vest. A thin bar of pale moonlight across his "
      + "eyes, black everywhere else.",
    u: ["အသံက သူ့အဖေရဲ့အသံ။",
      "လွန်ခဲ့တဲ့ နှစ်များစွာက သေဆုံးခဲ့တဲ့ သူ့အဖေ။",
      "“သား… အဖေ ဒီမှာ…”"] },

  { t: "A Hand Over His Mouth", l: "ဝါးတော", k: "hands", tm: "dark",
    w: ["ထွန်းမြတ်", "ကိုဟန်ဇော်"],
    g: "ကိုထွန်းမြတ်က သူ့ပါးစပ်ကို လက်နဲ့ အုပ်ပေးလိုက်တယ် — “မထူးနဲ့!”",
    p: "Close in under the floor joists on one broad scarred hand clamped flat across a man's mouth "
      + "and jaw, the rest of both bodies out of frame. ⚠️ THE HAND IS WIDE, THICK-FINGERED AND "
      + "SCARRED ACROSS THE KNUCKLES AND THE ARM BEHIND IT IS IN A DARK OLIVE-GREEN SLEEVE ROLLED "
      + "ABOVE THE ELBOW. ⚠️ THE EYES ABOVE THE HAND ARE OPEN VERY WIDE AND CARRIED TO ONE SIDE. ⚠️ "
      + "THE SHORT COARSE STUBBLE SHOWS BELOW THE FINGERS. A low band of pale moonlight across both "
      + "of them, black behind.",
    u: ["ကိုဟန်ဇော်က မျက်လုံးပြူးသွားတယ်။",
      "ကိုထွန်းမြတ်က သူ့ပါးစပ်ကို လက်နဲ့ အုပ်ပေးလိုက်တယ်။",
      "“မထူးနဲ့!”",
      "ကိုဟန်ဇော် ခေါင်းညိတ်တယ်။"] },

  { t: "Something Moved in the Dark", c: [[1, "stinger"]], l: "ဝါးတော", k: "under", tm: "dark",
    dark: true,
    w: ["ဝါးတော"],
    g: "“ဟန်ဇော်… အဖေ့ကို မေ့သွားပြီလား…” — အိမ်အောက်က အမှောင်ထဲမှာ အရိပ်တစ်ခု ရွေ့လာတယ်။",
    p: "At knee height in the crawl space looking along it at the black far end, the same framing as "
      + "before. ⚠️ TWO OF THE SHORT TIMBER POSTS THAT WERE UPRIGHT ARE NOW LEANING IN TOWARDS EACH "
      + "OTHER AND THE GAP BETWEEN THEM IS NARROWER. ⚠️ EVERYTHING BEYOND THEM IS FLAT SOLID BLACK "
      + "AND NOTHING IN THAT BLACK RESOLVES INTO ANYTHING AT ALL. ⚠️ THE EARTH ALONG THE SPACE IS DRY "
      + "AND BARE. ⚠️ THERE IS NOBODY IN THE PICTURE. The moonlight reaches no further in than the "
      + "nearest post.",
    u: ["ဒါပေမယ့် အသံက ပိုနီးလာတယ်။",
      "“ဟန်ဇော်… အဖေ့ကို မေ့သွားပြီလား…”",
      "အဲဒီအချိန် သစ်သားအိမ်အောက်က အမှောင်ထဲမှာ အရိပ်တစ်ခု ရွေ့လာတယ်။"] },

  { t: "The Plank", c: [[1, "stinger"]], l: "ဝါးတော", k: "earth", tm: "dark",
    w: ["ကိုဟန်ဇော်"],
    g: "သူ့ခြေထောက်က သစ်သားပြားတစ်ချပ်ကို တိုက်မိသွားတယ်။ ဂျွတ်! အသံကြီး ထွက်သွားတယ်။",
    p: "A few inches above the dry earth under the floor, level along the ground. ⚠️ ONE MAN'S "
      + "RUBBER SLIPPER AND THE HEM OF A DARK NAVY PASOE ARE AT THE LEFT OF FRAME, THE FOOT PRESSED "
      + "AGAINST THE END OF A LOOSE GREY TIMBER PLANK. ⚠️ THE PLANK IS LIFTED CLEAR OF THE EARTH AT "
      + "THAT END AND RESTING ON ITS OTHER END, THE WOOD SPLIT ALONG THE GRAIN AND WHOLE. ⚠️ DRY DUST "
      + "IS ACROSS THE EARTH AROUND IT. A low band of pale moonlight along the ground, black beyond "
      + "it.",
    u: ["ကိုဟန်ဇော် လန့်ပြီး နောက်ဆုတ်လိုက်တယ်။",
      "သူ့ခြေထောက်က သစ်သားပြားတစ်ချပ်ကို တိုက်မိသွားတယ်။",
      "ဂျွတ်!",
      "အသံကြီး ထွက်သွားတယ်။"] },

  { t: "Footsteps Outside", l: "ဝါးတော", k: "feet", tm: "dark", blind: true,
    w: ["ရဲအောင်"],
    g: "အပြင်ဘက်ကနေ ခြေသံတစ်ခု ကြားလိုက်ရတယ်။ ရဲအောင်။ သူတို့ဘက်ကို လျှောက်လာနေပြီ။",
    p: "A few inches above the earth outside the house, level along the ground, seen out from under "
      + "the edge of the floor with the dark underside of the joists across the top of frame. ⚠️ ONE "
      + "PAIR OF BLACK SHOES AND THE HEMS OF DARK TROUSERS ARE WALKING TOWARDS CAMERA ACROSS THE BARE "
      + "EARTH, one foot flat and the other mid-step. ⚠️ THE GROUND BETWEEN THE SHOES AND CAMERA IS "
      + "SMOOTH AND BARE. ⚠️ THE BASES OF THE BAMBOO CULMS RISE BEHIND THE SHOES. Cold moonlight "
      + "across the open ground, black under the floor.",
    u: ["အဲဒီအချိန်မှာပဲ အပြင်ဘက်ကနေ ခြေသံတစ်ခု ကြားလိုက်ရတယ်။",
      "ရဲအောင်။",
      "သူတို့ဘက်ကို လျှောက်လာနေပြီ။"] },

  { t: "Not a Word", l: "ဝါးတော", k: "two", tm: "dark",
    w: ["ထွန်းမြတ်", "ကိုဟန်ဇော်"],
    g: "ကိုထွန်းမြတ်က လက်ညှိုးကို ပါးစပ်ပေါ်တင်ပြတယ်။ အသံမထွက်နဲ့။",
    p: "Two shot at knee height under the floor joists, Tun Myat at camera-left and Ko Han Zaw at "
      + "camera-right, facing each other in profile. ⚠️ TUN MYAT HAS ONE THICK FOREFINGER HELD "
      + "UPRIGHT AGAINST HIS OWN LIPS AND HIS EYES ARE FIXED ON THE OTHER MAN. ⚠️ KO HAN ZAW'S EYES "
      + "ARE WIDE AND HIS MOUTH IS SHUT HARD. ⚠️ BOTH ARE COMPLETE IN FRAME, SEPARATE AND LIT THE "
      + "SAME. The dark olive-green work shirt, the blue-and-white checked shirt. A low band of pale "
      + "moonlight across both faces, black behind them.",
    u: ["ကိုဟန်ဇော်က ကိုထွန်းမြတ်ကို ကြောက်လန့်တကြား ကြည့်လိုက်တယ်။",
      "ကိုထွန်းမြတ်က လက်ညှိုးကို ပါးစပ်ပေါ်တင်ပြတယ်။",
      "အသံမထွက်နဲ့။"] },

  { t: "I Know Someone Is Here", l: "ဝါးတော", k: "wide", tm: "dark", blind: true,
    w: ["ရဲအောင်"],
    g: "“ဒီနားမှာ လူရှိတယ်ဆိုတာ ငါသိတယ်…”",
    p: "Wide at chest height in front of the derelict timber house, Ye Aung standing alone on the "
      + "bare earth a few paces from it, complete head to foot and in profile to camera. ⚠️ HIS HEAD "
      + "IS TIPPED DOWN TOWARDS THE DARK BAND UNDER THE FLOOR AND THE BAND OF INDIGO IS ACROSS HIS "
      + "EYES. ⚠️ HIS ARMS ARE A LITTLE AWAY FROM HIS SIDES AND HIS FINGERS ARE SPREAD. ⚠️ THE GROUND "
      + "BETWEEN HIM AND THE HOUSE IS BARE. ⚠️ THE CRAWL SPACE BEHIND HIM IS FLAT BLACK. Cold "
      + "moonlight on his jacket and the roof above him.",
    u: ["ရဲအောင်က အိမ်ရှေ့မှာ ရပ်လိုက်တယ်။",
      "“ဒီနားမှာ လူရှိတယ်ဆိုတာ ငါသိတယ်…”",
      "ကိုဟန်ဇော် အသက်ရှူတောင် မရှူရဲတော့ဘူး။"] },

  { t: "A Span Away", c: [[1, "stinger"]], l: "ဝါးတော", k: "hands", tm: "dark", blind: true,
    w: ["ရဲအောင်", "ကိုဟန်ဇော်"],
    g: "ရဲအောင်က အိမ်အောက်ကို လက်နဲ့ စမ်းကြည့်တယ်။ နောက်ထပ် လက်တစ်ထွာလောက်ဆို သူ့ကို ထိတော့မယ်။",
    p: "Close in on the dry earth under the edge of the floor, one man's hand flat on the ground "
      + "with the fingers spread wide and the arm in a mid-grey sleeve coming in from the right of "
      + "frame. ⚠️ A RUBBER SLIPPER AND A BARE FOOT ARE AT THE LEFT OF FRAME ABOUT A HAND'S WIDTH "
      + "FROM THE NEAREST FINGERTIP. ⚠️ THE EARTH BETWEEN THEM IS SMOOTH, DRY AND BARE. ⚠️ THE "
      + "UNDERSIDE OF THE JOISTS CROSSES THE TOP OF FRAME. A low band of pale moonlight across the "
      + "ground, black past both of them.",
    u: ["ရဲအောင်က အိမ်အောက်ကို လက်နဲ့ စမ်းကြည့်တယ်။",
      "သူ့လက်က ကိုဟန်ဇော်ရဲ့ခြေထောက်နားကို ရောက်လာတယ်။",
      "နောက်ထပ် လက်တစ်ထွာလောက်ဆို သူ့ကို ထိတော့မယ်။",
      "အဲဒီအချိန်—"] },

  /* ── အခန်း ၈ · သစ္စာဖောက်မှု ──────────────────── */

  { t: "Tun Myat, Run That Way", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "under", tm: "dark",
    w: ["ကိုဟန်ဇော်", "ထွန်းမြတ်"],
    g: "⚠️ **“ထွန်းမြတ်! ဟိုဘက်ကို ပြေး!”** — ကိုထွန်းမြတ် လန့်သွားတယ်။",
    p: "At knee height in the crawl space under the floor, Ko Han Zaw at camera-left with his whole "
      + "body twisted round and one arm thrown out straight past camera to the right, the forefinger "
      + "extended. ⚠️ HIS MOUTH IS WIDE OPEN AND HIS EYES ARE SHUT. ⚠️ TUN MYAT IS AT CAMERA-RIGHT "
      + "WITH HIS HEAD SNAPPED ROUND TOWARDS HIM AND HIS MOUTH OPEN. ⚠️ BOTH ARE COMPLETE IN FRAME, "
      + "SEPARATE AND LIT THE SAME. The blue-and-white checked shirt, the dark olive-green work "
      + "shirt. A low band of pale moonlight across them, black behind.",
    u: ["ကိုဟန်ဇော်က ရုတ်တရက် အနောက်ဘက်ကို လက်ညှိုးထိုးပြီး အော်လိုက်တယ်။",
      "“ထွန်းမြတ်! ဟိုဘက်ကို ပြေး!”",
      "ကိုထွန်းမြတ် လန့်သွားတယ်။"] },

  { t: "Tun Myat", l: "ဝါးတော", k: "blind", tm: "dark", blind: true,
    w: ["ရဲအောင်"],
    g: "“ဟာ… မင်းဘာလို့ ငါ့နာမည်ကို…” — ⚠️ **“ထွန်းမြတ်…”**",
    p: "Close on Ye Aung at eye height, head-and-shoulders, his head turned hard to his own right "
      + "and the band of indigo across his eyes carried round with it. ⚠️ HIS MOUTH IS HALF OPEN AND "
      + "THE REST OF HIS FACE IS STILL. ⚠️ HIS CHIN IS UP AND THE CORDS SHOW IN THE SIDE OF HIS NECK. "
      + "⚠️ THE FRAYED ENDS OF THE BAND SWING OUT FROM THE SIDE OF HIS HEAD. The plain mid-grey zip "
      + "jacket. Cold moonlight hard across the indigo weave, solid black behind him.",
    u: ["“ဟာ… မင်းဘာလို့ ငါ့နာမည်ကို…”",
      "စကားမဆုံးခင်မှာပဲ ရဲအောင်က သူ့ဘက်ကို ချက်ချင်း လှည့်သွားတယ်။",
      "“ထွန်းမြတ်…”"] },

  { t: "Found", c: [[1, "stinger"]], l: "ဝါးတော", k: "hands", tm: "dark", blind: true,
    w: ["ရဲအောင်", "ထွန်းမြတ်"],
    g: "ရဲအောင်က သူ့လက်ကို ဖမ်းမိသွားတယ် — “တွေ့ပြီ!”",
    p: "Close in under the floor edge on two hands, the rest of both bodies out of frame. ⚠️ A HAND "
      + "IN A MID-GREY SLEEVE IS CLOSED RIGHT ROUND A THICK SCARRED WRIST IN A DARK OLIVE-GREEN "
      + "SLEEVE ROLLED ABOVE THE ELBOW. ⚠️ THE GRIPPED ARM IS PULLING BACK AND THE TENDONS STAND OUT "
      + "ALONG BOTH FOREARMS. ⚠️ THE DRY EARTH UNDER THEM IS SMOOTH AND BARE. A low band of pale "
      + "moonlight across both arms, black past them.",
    u: ["ကိုထွန်းမြတ် အိမ်အောက်ကနေ ပြေးထွက်ဖို့ ကြိုးစားတယ်။",
      "ဒါပေမယ့် ရဲအောင်က သူ့လက်ကို ဖမ်းမိသွားတယ်။",
      "“တွေ့ပြီ!”"] },

  { t: "Han Zaw, Help Me", l: "ဝါးတော", k: "under", tm: "dark", blind: true,
    w: ["ထွန်းမြတ်", "ရဲအောင်"],
    g: "“ဟန်ဇော်! ကယ်ဦး!” — ကိုဟန်ဇော်ကတော့ အိမ်အောက်ကနေ ထွက်ပြေးသွားပြီ။",
    p: "At knee height in the crawl space, Tun Myat at camera-left braced back on his heels against "
      + "the earth with his free arm up, and Ye Aung at camera-right kneeling at the open edge of the "
      + "floor with both arms in. ⚠️ BOTH ARE COMPLETE IN FRAME, SEPARATE AND LIT THE SAME. ⚠️ TUN "
      + "MYAT'S HEAD IS TURNED AWAY FROM YE AUNG TOWARDS THE EMPTY FAR END OF THE SPACE AND HIS MOUTH "
      + "IS WIDE OPEN. ⚠️ THE EARTH BEHIND HIM IS BARE. A low band of pale moonlight under the floor "
      + "edge, black at both ends.",
    u: ["ကိုထွန်းမြတ်က အသည်းအသန် ရုန်းတယ်။",
      "“ဟန်ဇော်! ကယ်ဦး!”",
      "ကိုဟန်ဇော်ကတော့ အိမ်အောက်ကနေ ထွက်ပြေးသွားပြီ။"] },

  { t: "He Did Not Look Back", l: "ဝါးတော", k: "behind", tm: "dark", grove: true,
    w: ["ကိုဟန်ဇော်"],
    g: "သူ နောက်ကိုတောင် လှည့်မကြည့်ဘူး။",
    p: "From behind at standing height, Ko Han Zaw running away from camera between the bamboo "
      + "stems, his back and the back of his head filling the middle of frame. ⚠️ HE IS COMPLETE HEAD "
      + "TO FOOT, MID-STRIDE, WITH BOTH ARMS DRIVING AND HIS HEAD SQUARE TO THE PATH AHEAD OF HIM. ⚠️ "
      + "THE DARK NAVY PASOE IS HITCHED UP AT ONE SIDE AND ONE SLIPPER IS OFF THE GROUND. ⚠️ THE "
      + "GROUND BEHIND HIM IS BARE AND THE DERELICT HOUSE IS SMALL AND SHARP AT THE FAR EDGE OF "
      + "FRAME. Thin broken moonlight on his shoulders, black ahead.",
    u: ["သူ နောက်ကိုတောင် လှည့်မကြည့်ဘူး။",
      "ကိုထွန်းမြတ်က ရဲအောင့်ကို တွန်းထုတ်ဖို့ ကြိုးစားတယ်။",
      "ဒါပေမယ့် သူ့ခြေထောက်အောက်က မြေပြင်မှာ အနက်ရောင်အရိပ်တွေ ပေါ်လာတယ်။"] },

  { t: "The Stems Close Round Him", c: [[1, "stinger"]], l: "ဝါးတော", k: "grove", tm: "dark",
    grove: true, dark: true,
    w: ["ထွန်းမြတ်"],
    g: "ဝါးရင်းတွေက အလိုလို ရွေ့လာပြီး သူ့ကို ဝိုင်းပတ်လိုက်ကြတယ်။",
    p: "In among the bamboo at head height at the corner of the derelict house, Tun Myat standing "
      + "whole and upright in the middle of frame with his back to camera. ⚠️ THE CULMS AROUND HIM "
      + "ARE BOWED INWARD FROM EVERY SIDE IN LONG SMOOTH CURVES AND STAND CLOSER TOGETHER THAN "
      + "ANYWHERE ELSE IN THE PICTURE. ⚠️ THE STEMS THEMSELVES ARE DRY, SHARP AND WHOLE. ⚠️ THE SPACE "
      + "BEYOND THEM IS FLAT BLACK. The dark olive-green work shirt, the broad shoulders. A narrow "
      + "patch of moonlight on his back.",
    u: ["ဝါးရင်းတွေက အလိုလို ရွေ့လာပြီး သူ့ကို ဝိုင်းပတ်လိုက်ကြတယ်။",
      "“ဟန်ဇော်!”",
      "သူ နောက်ဆုံးတစ်ခါ အော်လိုက်တယ်။"] },

  { t: "I Trusted You", l: "ဝါးတော", k: "face", tm: "dark", dark: true,
    w: ["ထွန်းမြတ်"],
    g: "⚠️ **“ငါ မင်းကို ယုံခဲ့တာကွ!”** — ပြီးတော့ သူ့အသံ ပျောက်သွားတယ်။",
    p: "Close on Tun Myat at the edge of the last moonlight, head-and-shoulders, his face turned "
      + "back over his shoulder towards camera. ⚠️ HIS MOUTH IS WIDE OPEN AND HIS EYES ARE OPEN AND "
      + "FIXED. ⚠️ HIS JAW IS SQUARE AND HEAVY AND HIS HAIR IS CROPPED VERY SHORT. ⚠️ ONE BOWED "
      + "BAMBOO CULM CROSSES THE FRAME BEHIND HIM. The dark olive-green work shirt with the sleeve "
      + "rolled above the elbow. A narrow band of cold moonlight across his face, solid black beyond "
      + "him.",
    u: ["“ငါ မင်းကို ယုံခဲ့တာကွ!”", "ပြီးတော့—", "သူ့အသံ ပျောက်သွားတယ်။"] },

  { t: "The Blindfold Falls", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "earth", tm: "dark", loss:
    true,
    w: ["မျက်စိပိတ်ပဝါ", "ရဲအောင်"],
    g: "ရဲအောင်က ပိတ်စကို ဆွဲဖြုတ်လိုက်တယ်။ ဒီတစ်ခါတော့ ပိတ်စက အလိုလို ပြေကျသွားတယ်။",
    p: "A few inches above the dry earth under the floor edge, level along the ground. ⚠️ THE LONG "
      + "STRIP OF COARSE DARK INDIGO COTTON LIES SLACK AND LOOSELY FOLDED ON THE PACKED EARTH, the "
      + "weave open and both cut ends frayed. ⚠️ TWO KNEES IN DARK TROUSERS ARE ON THE GROUND JUST "
      + "BEHIND IT AND NOTHING ELSE OF THE BODY IS IN FRAME. ⚠️ THE EARTH AROUND THE CLOTH IS SMOOTH, "
      + "DRY AND BARE. ⚠️ THE CLOTH IS CLEAN AND WHOLE. A low band of pale moonlight across the "
      + "ground, black past it.",
    u: ["သစ်သားအိမ်အောက်မှာ တိတ်ဆိတ်သွားတယ်။",
      "ရဲအောင်က သူ့မျက်လုံးက ပိတ်စကို ဆွဲဖြုတ်လိုက်တယ်။",
      "ဒီတစ်ခါတော့ ပိတ်စက အလိုလို ပြေကျသွားတယ်။"] },

  { t: "On His Knees", l: "ဝါးတော", k: "face", tm: "dark",
    w: ["ရဲအောင်"],
    g: "သူ မြေပြင်ပေါ်ကို ဒူးထောက်ကျသွားတယ်။ အသက်ပြင်းပြင်းရှူနေတယ်။",
    p: "Close on Ye Aung down on both knees on the bare earth, head-and-shoulders, square to camera "
      + "with his head hanging forward. ⚠️ BOTH OF HIS EYES ARE OPEN FOR THE FIRST TIME AND THEY ARE "
      + "CLEAR AND FIXED ON THE GROUND OUT OF FRAME. ⚠️ A BAND OF PALER SKIN RUNS ACROSS HIS FACE "
      + "WHERE THE CLOTH SAT. ⚠️ HIS MOUTH IS OPEN AND HIS CHEST IS HIGH. The plain mid-grey zip "
      + "jacket, the sharply cut hair now out of place on one side. Cold moonlight across the top of "
      + "his head, black behind him.",
    u: ["သူ မြေပြင်ပေါ်ကို ဒူးထောက်ကျသွားတယ်။", "အသက်ပြင်းပြင်းရှူနေတယ်။", "အဲဒီအချိန်မှာပဲ—"] },

  { t: "The Third Bell", c: [[1, "bigstinger"]], l: "ဝါးတော", k: "high", tm: "moon",
    w: ["ဝါးတော"],
    g: "ဒုန်း! တတိယခေါင်းလောင်း မြည်သွားတယ်။",
    p: "High above the bamboo grove looking down across the tops of it, the canopy filling the frame "
      + "as a mass of black leaf. ⚠️ COLD BLUE-GREY MOONLIGHT LIES ALONG THE UPPER SURFACE OF THE "
      + "LEAVES AND EVERYTHING BELOW THEM IS BLACK. ⚠️ THE THIN DARKER SEAM OF THE PATH RUNS THROUGH "
      + "THE CANOPY FROM ONE EDGE OF FRAME TO THE OTHER. ⚠️ FAR OFF AT THE TOP OF FRAME A SMALL "
      + "CLUSTER OF WARM ORANGE LAMP POINTS MARKS THE VILLAGE. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဒုန်း!", "တတိယခေါင်းလောင်း မြည်သွားတယ်။"] },

  /* ── အခန်း ၉ · ကိုးယောက် ──────────────────────────── */

  { t: "The Second Game Is Over", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“ဒုတိယပွဲ ပြီးဆုံးပါပြီ…” — ရုပ်သေးရဲ့အသံက တစ်ရွာလုံးကို ပျံ့နှံ့သွားတယ်။",
    p: "The marionette seated on the low carved stool on the zayat platform, close, lit from below "
      + "by the oil lamps along the platform edge. ⚠️ IT IS SQUARE TO CAMERA, ITS HEAD LEVEL, ITS "
      + "HANDS ON ITS OWN KNEES AND THE STRINGS SLACK ABOVE IT. ⚠️ IT IS IN EXACTLY THE POSTURE IT "
      + "HELD AT THE START OF THE NIGHT AND IT IS NOT MID-ANYTHING. ⚠️ THE PLANK FLOOR AROUND IT IS "
      + "BARE AND NOBODY ELSE IS IN THE PICTURE. Warm orange on the planks, black above and behind.",
    u: ["“ဒုတိယပွဲ ပြီးဆုံးပါပြီ…”", "ရုပ်သေးရဲ့အသံက တစ်ရွာလုံးကို ပျံ့နှံ့သွားတယ်။"] },

  { t: "Four Debts Remain", l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး"],
    g: "“အကြွေးနှစ်ခု ဆပ်ပြီးပြီ…” — ⚠️ **“ကျန်ရှိသော အကြွေး… လေးခု…”**",
    p: "The marionette on the stool, closer, the carved black face filling the upper half of frame "
      + "and lit hard from below by one lamp. ⚠️ THE FACE IS SMOOTH, BLACK AND WITHOUT EXPRESSION, "
      + "the closed carved mouth and the two shallow painted-over eyes plain in the light. ⚠️ THE "
      + "STIFF POINTED HEADDRESS RISES INTO BLACK ABOVE IT. ⚠️ IT HAS NOT MOVED. ⚠️ THE TEAK POSTS "
      + "BEHIND IT ARE SHARP AND EVERYTHING FURTHER BACK IS BLACK.",
    u: ["“အကြွေးနှစ်ခု ဆပ်ပြီးပြီ…”", "“ကျန်ရှိသော အကြွေး… လေးခု…”"] },

  { t: "They Came Back One by One", l: "ရွာလယ်ဇရပ်", k: "wide", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "ရွာလယ်ဇရပ်ကို ပြန်ရောက်တော့ လူတွေ တစ်ယောက်ပြီးတစ်ယောက် ပြန်ရောက်လာကြတယ်။",
    p: "Wide at chest height across the bare earth in front of the zayat, the platform and its lamps "
      + "at the back of frame. ⚠️ THIHA AND NANDA ARE WALKING IN FROM THE DARK AT THE LEFT EDGE OF "
      + "FRAME, BOTH COMPLETE AND SEPARATE. ⚠️ THE LAMPLIT GROUND IN FRONT OF THE PLATFORM IS "
      + "OTHERWISE EMPTY AND BARE. ⚠️ THE BLACK TREELINE RUNS ACROSS THE BACK OF THE OPEN GROUND ON "
      + "BOTH SIDES OF THE PAVILION. The oil lamps along the platform edge burn with small steady "
      + "flames, warm orange falling off fast into black.",
    u: ["ကျွန်တော်နဲ့ နန္ဒာ တဲပျက်နောက်ကနေ ထွက်လာကြတယ်။",
      "ရွာလယ်ဇရပ်ကို ပြန်ရောက်တော့ လူတွေ တစ်ယောက်ပြီးတစ်ယောက် ပြန်ရောက်လာကြတယ်။",
      "ကျွန်တော် လူရေတွက်လိုက်တယ်။"] },

  { t: "I Counted Them", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "ရဲအောင်", "သဇင်", "မေဇင်"],
    g: "ကျွန်တော် လူရေတွက်လိုက်တယ်။ ကိုဟန်ဇော်။ သက်မွန်။ ဦးဘဦး။ ရဲအောင်။ သဇင်။ မေဇင်။",
    p: "Six of the strangers standing spread across the lamplit earth in front of the zayat "
      + "platform, camera at chest height far enough back to hold all six. ⚠️ THEY ARE STANDING WELL "
      + "APART IN A LOOSE LINE WITH CLEAR GROUND BETWEEN EVERY PAIR AND NOT ONE OF THEM OVERLAPS "
      + "ANOTHER. ⚠️ EVERY FACE IS COMPLETE, VISIBLE AND LIT THE SAME, AND EVERY ONE OF THEM IS "
      + "FACING A DIFFERENT WAY. The blue-and-white checked shirt, the maroon blouse, the off-white "
      + "taikpon, the mid-grey zip jacket, the powder-blue blouse, the crisp white blouse and the "
      + "round spectacles. Warm low lamplight on them, black beyond.",
    u: ["ကိုဟန်ဇော်။", "သက်မွန်။", "ဦးဘဦး။", "ရဲအောင်။", "သဇင်။", "မေဇင်။"] },

  { t: "Nine", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["ဒေါ်ခင်မာ", "နန္ဒာ", "သီဟ"],
    g: "ဒေါ်ခင်မာ။ နန္ဒာ။ ပြီးတော့ ကျွန်တော်။ — ⚠️ **ကိုးယောက်။**",
    p: "Three of the strangers standing on the lamplit earth in front of the zayat, camera at chest "
      + "height. ⚠️ ALL THREE ARE COMPLETE HEAD TO FOOT, WELL APART, WITH CLEAR GROUND BETWEEN THEM "
      + "AND NOT ONE OF THEM OVERLAPPING ANOTHER. ⚠️ EVERY FACE IS VISIBLE AND LIT THE SAME. The "
      + "mustard-yellow blouse and floral htamein with thanaka in two broad rounds, the deep teal "
      + "blouse and low tidy ponytail, the slate-grey shirt. ⚠️ THE GROUND BEHIND THEM IS BARE. Warm "
      + "lamplight low across the earth, black past them.",
    u: ["ဒေါ်ခင်မာ။", "နန္ဒာ။", "ပြီးတော့ ကျွန်တော်။", "ကိုးယောက်။"] },

  { t: "Two Spaces", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "high", tm: "lamp", loss: true,
    count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ရဲအောင်"],
    g: "⚠️ **ဖြိုးဝေနဲ့ ကိုထွန်းမြတ် မရှိတော့ဘူး။**",
    p: "High angle above head height looking down across the lamplit ground in front of the zayat. "
      + "⚠️ FOUR PEOPLE STAND SPREAD ACROSS IT IN A WIDE BROKEN RING, EACH ONE COMPLETE, SEPARATE AND "
      + "LIT THE SAME. ⚠️ THERE ARE TWO LONG EMPTY STRETCHES OF BARE EARTH IN THAT RING WHERE THE "
      + "SPACING BREAKS, much wider than the gaps between anybody else. ⚠️ THE EARTH IN THOSE TWO "
      + "STRETCHES IS SMOOTH, DRY AND BARE. The oil lamps are set around the edge of the ground and "
      + "the light falls off to black outside it.",
    u: ["ဖြိုးဝေနဲ့ ကိုထွန်းမြတ် မရှိတော့ဘူး။"] },

  /* ── အခန်း ၁၀ · ဘယ်သူက အော်ခေါ်ခဲ့တာလဲ ──── */

  { t: "Where Is Tun Myat", l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "ကိုဟန်ဇော်"],
    g: "“ကိုထွန်းမြတ် ဘယ်မှာလဲ?” — သူ မျက်နှာလွှဲသွားတယ်။ “ငါ… မသိဘူး…”",
    p: "Two shot at chest height on the lamplit ground, Thiha at camera-left square to Ko Han Zaw "
      + "and Ko Han Zaw at camera-right turned a quarter away. ⚠️ THIHA'S FACE IS FULL ON HIM; KO HAN "
      + "ZAW'S FACE IS TURNED OFF TO THE SIDE AND HIS EYES ARE DOWN. ⚠️ BOTH ARE COMPLETE IN FRAME, "
      + "SEPARATE AND LIT THE SAME. ⚠️ THERE IS CLEAR LAMPLIT GROUND BETWEEN THEM. The slate-grey "
      + "shirt, the blue-and-white checked shirt over a white vest. Warm low light on both faces, "
      + "black beyond them.",
    u: ["ကျွန်တော် ကိုဟန်ဇော်ကို လှမ်းမေးလိုက်တယ်။",
      "“ကိုထွန်းမြတ် ဘယ်မှာလဲ?”",
      "သူ မျက်နှာလွှဲသွားတယ်။",
      "“ငါ… မသိဘူး…”"] },

  { t: "He Did Not Answer", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ကိုဟန်ဇော်"],
    g: "“အစ်ကိုတို့ အတူပုန်းနေတာ မဟုတ်ဘူးလား?” — သူ ပြန်မဖြေဘူး။",
    p: "Close on Ko Han Zaw on the lamplit ground, head-and-shoulders, his head turned away from "
      + "camera and his eyes carried down to the earth. ⚠️ HIS MOUTH IS SHUT AND HIS JAW IS WORKING. "
      + "⚠️ HIS SHOULDERS ARE ROUNDED FORWARD. ⚠️ THE SHORT COARSE STUBBLE ALONG THE JAW AND CHIN IS "
      + "SHARP IN THE LAMPLIGHT. The blue-and-white checked shirt worn open over a white vest. Warm "
      + "orange up one side of a broad weathered face, black behind him.",
    u: ["“အစ်ကိုတို့ အတူပုန်းနေတာ မဟုတ်ဘူးလား?”",
      "သူ ပြန်မဖြေဘူး။",
      "အဲဒီအချိန် ရဲအောင်က ဝင်ပြောတယ်။"] },

  { t: "I Found Tun Myat", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ရဲအောင်"],
    g: "“ထွန်းမြတ်ကို ငါတွေ့ခဲ့တယ်…” — “အဲဒါဆို သူ့ကို အစ်ကိုသတ်လိုက်တာပေါ့?”",
    p: "Close on Ye Aung on the lamplit ground, head-and-shoulders, square to camera and looking "
      + "straight past it. ⚠️ THE FOLDED STRIP OF COARSE DARK INDIGO COTTON IS HELD IN ONE FIST AT "
      + "THE LOWER EDGE OF FRAME. ⚠️ HIS EYES ARE OPEN AND STEADY AND HIS MOUTH IS A FLAT LINE. ⚠️ A "
      + "FAINT BAND OF PALER SKIN STILL CROSSES HIS FACE WHERE THE CLOTH SAT. The plain mid-grey zip "
      + "jacket. Warm lamplight low across his face, black behind him.",
    u: ["“ထွန်းမြတ်ကို ငါတွေ့ခဲ့တယ်…”",
      "ကျွန်တော် သူ့ကို လှည့်ကြည့်တယ်။",
      "“အဲဒါဆို သူ့ကို အစ်ကိုသတ်လိုက်တာပေါ့?”"] },

  { t: "If I Found Nobody I Die", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ရဲအောင်"],
    g: "“ငါ မသတ်ချင်ဘူး။ ဒါပေမယ့် ငါမတွေ့ရင် ငါသေရမှာ…”",
    p: "Close on Ye Aung, head-and-shoulders, square to camera. ⚠️ THE MUSCLE ALONG HIS JAW IS "
      + "STANDING OUT AND HIS LIPS ARE PRESSED HARD TOGETHER. ⚠️ HIS EYES ARE OPEN AND WET ALONG THE "
      + "LOWER LIDS AND HIS BROWS ARE LOW. ⚠️ HIS CHIN IS UP. The plain mid-grey zip jacket over a "
      + "dark T-shirt, the sharply cut hair. Warm lamplight on one side of his face, black on the "
      + "other.",
    u: ["ရဲအောင်ရဲ့မျက်နှာ တင်းမာသွားတယ်။",
      "“ငါ မသတ်ချင်ဘူး။ ဒါပေမယ့် ငါမတွေ့ရင် ငါသေရမှာ…”",
      "“ဒါဆို ကိုထွန်းမြတ် ဘယ်မှာပုန်းနေတယ်ဆိုတာ ဘယ်လိုသိတာလဲ?”"] },

  { t: "Han Zaw Shouted His Name", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["ရဲအောင်", "ကိုဟန်ဇော်"],
    g: "⚠️ **“ဟန်ဇော် သူ့နာမည်ကို အော်ခေါ်လိုက်တာ…”**",
    p: "Two shot at chest height on the lamplit ground, Ye Aung at camera-left with his head turned "
      + "fully onto Ko Han Zaw, and Ko Han Zaw at camera-right in three-quarter profile. ⚠️ YE AUNG'S "
      + "EYES ARE FIXED ON HIM AND HIS ARM IS DOWN WITH THE FOLDED INDIGO CLOTH IN THE FIST. ⚠️ KO "
      + "HAN ZAW'S HEAD IS COMING ROUND AND HIS EYES ARE WIDE. ⚠️ BOTH ARE COMPLETE IN FRAME, "
      + "SEPARATE AND LIT THE SAME. The mid-grey zip jacket, the blue-and-white checked shirt. Warm "
      + "low lamplight, black beyond them.",
    u: ["ရဲအောင်က ခဏတိတ်သွားတယ်။",
      "ပြီးတော့ ကိုဟန်ဇော်ဘက်ကို လှည့်ကြည့်တယ်။",
      "“ဟန်ဇော် သူ့နာမည်ကို အော်ခေါ်လိုက်တာ…”"] },

  { t: "I Panicked", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "သဇင်", "ဒေါ်ခင်မာ"],
    g: "အားလုံး ကိုဟန်ဇော်ကို လှည့်ကြည့်လိုက်ကြတယ် — “ငါ… ငါလန့်ပြီး ခေါ်မိတာပါကွာ!”",
    p: "Five of the strangers on the lamplit ground in front of the zayat, camera at chest height "
      + "far enough back to hold all five. ⚠️ KO HAN ZAW IS IN THE MIDDLE OF FRAME WITH BOTH PALMS "
      + "TURNED OUT AND HIS MOUTH WIDE OPEN. ⚠️ THE OTHER FOUR ARE SPREAD AROUND HIM WITH CLEAR "
      + "GROUND BETWEEN EVERY PAIR AND EVERY ONE OF THEM HAS THEIR FACE TURNED ONTO HIM. ⚠️ EVERY "
      + "FACE IS COMPLETE, VISIBLE AND LIT THE SAME. The blue-and-white checked shirt, the maroon "
      + "blouse, the off-white taikpon, the powder-blue blouse, the mustard-yellow blouse. Warm low "
      + "light, black beyond.",
    u: ["အားလုံး ကိုဟန်ဇော်ကို လှည့်ကြည့်လိုက်ကြတယ်။",
      "ကိုဟန်ဇော်က ချက်ချင်း ပြန်ပြောတယ်။",
      "“ငါ… ငါလန့်ပြီး ခေါ်မိတာပါကွာ!”"] },

  { t: "Strangers Since Yesterday", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "မနေ့ကမှ သိခဲ့တဲ့ လူစိမ်းတွေ။ အခုတော့ အသက်ရှင်ဖို့အတွက် သစ္စာဖောက်နေကြပြီ။",
    p: "Close on Thiha on the lamplit ground, head-and-shoulders, his face half across the scene "
      + "past camera and lit low and warm from one side. ⚠️ HIS EYES ARE OPEN AND CARRIED ACROSS THE "
      + "GROUND AND HIS MOUTH IS SHUT. ⚠️ HIS BROWS ARE DRAWN IN. ⚠️ THE SMALL PALE SCAR ABOVE HIS "
      + "LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Out-of-focus shapes of other people far "
      + "behind him, none of them resolving into a face.",
    u: ["ရဲအောင်က ဘာမှဆက်မပြောဘူး။",
      "ကျွန်တော် ကိုဟန်ဇော်ကို စိုက်ကြည့်နေမိတယ်။",
      "မနေ့ကမှ သိခဲ့တဲ့ လူစိမ်းတွေ။"] },

  { t: "His Hands Were Shaking", l: "ရွာလယ်ဇရပ်", k: "hands", tm: "lamp",
    w: ["ကိုဟန်ဇော်"],
    g: "ကိုဟန်ဇော်ရဲ့လက်တွေ တုန်နေတယ်။",
    p: "Close in on two broad weathered hands held low in front of a blue-and-white checked shirt "
      + "and a white vest, the face and the rest of the body out of frame. ⚠️ THE FINGERS ARE HALF "
      + "CURLED AND SPREAD AND THE TENDONS STAND OUT ACROSS THE BACKS OF BOTH HANDS. ⚠️ THE SKIN IS "
      + "WEATHERED AND THE NAILS ARE SHORT AND BLUNT. ⚠️ THE CHECKED COTTON BEHIND THEM IS SHARP. "
      + "Warm lamplight low across the knuckles, black past the edge of the shirt.",
    u: ["အခုတော့ တစ်ယောက်နဲ့တစ်ယောက် အသက်ရှင်ဖို့အတွက် သစ္စာဖောက်နေကြပြီ။",
      "ဒါပေမယ့် ကျွန်တော် သတိထားမိတဲ့ အရာတစ်ခု ရှိတယ်။",
      "ကိုဟန်ဇော်ရဲ့လက်တွေ တုန်နေတယ်။"] },

  { t: "Or Did He Choose", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ကိုဟန်ဇော်"],
    g: "သူ တကယ်ပဲ မတော်တဆ ခေါ်မိခဲ့တာလား? ဒါမှမဟုတ် ကိုယ့်အသက်ကို ကယ်ဖို့ တမင်ထိုးကျွေးခဲ့တာလား?",
    p: "Close on Ko Han Zaw, head-and-shoulders, square to camera with his eyes carried all the way "
      + "to one side and his head still. ⚠️ HIS MOUTH IS SHUT AND THE CORNERS ARE PULLED DOWN. ⚠️ "
      + "THERE IS WET ALONG THE LOWER LID OF THE EYE NEAREST CAMERA. ⚠️ THE SHORT COARSE STUBBLE AND "
      + "THE RECEDING HAIR AT THE TEMPLES ARE SHARP. The blue-and-white checked shirt over a white "
      + "vest. Warm lamplight up one side of a broad ordinary face, black behind him.",
    u: ["သူ့မျက်လုံးတွေကလည်း ရဲအောင့်ကို ရှောင်နေတယ်။",
      "သူ တကယ်ပဲ မတော်တဆ ခေါ်မိခဲ့တာလား?",
      "ဒါမှမဟုတ်…",
      "ကိုယ့်အသက်ကို ကယ်ဖို့ ကိုထွန်းမြတ်ကို တမင်ထိုးကျွေးခဲ့တာလား?"] },

  /* ── အခန်း ၁၁ · မယုံရမယ့်သူ ────────────────────── */

  { t: "Three Lost That Night", l: "ရွာလယ်ဇရပ်", k: "high", tm: "lamp", loss: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "ဦးဘဦး", "သဇင်"],
    g: "အဲဒီညမှာ ကျွန်တော်တို့ သုံးယောက် ဆုံးရှုံးခဲ့ရပြီ။ မင်းခန့်။ ဖြိုးဝေ။ ကိုထွန်းမြတ်။",
    p: "High angle above head height looking down across the lamplit ground in front of the zayat. "
      + "⚠️ FOUR PEOPLE ARE SITTING AND STANDING WELL APART ACROSS IT, EACH ONE COMPLETE, SEPARATE "
      + "AND LIT THE SAME, AND EACH ONE FACING A DIFFERENT WAY. ⚠️ THE GROUND BETWEEN THEM IS WIDE, "
      + "SMOOTH, BARE EARTH. ⚠️ THE OIL LAMPS ARE SET AROUND THE EDGE OF THE GROUND AND THE RAISED "
      + "PLANK PLATFORM RUNS ACROSS THE TOP OF FRAME. The warm light falls off to black outside the "
      + "ring of lamps.",
    u: ["အဲဒီညမှာ ကျွန်တော်တို့ သုံးယောက် ဆုံးရှုံးခဲ့ရပြီ။",
      "မင်းခန့်။",
      "ဖြိုးဝေ။",
      "ကိုထွန်းမြတ်။"] },

  { t: "We All Wanted to Go Home", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["သက်မွန်", "ဦးဘဦး", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "ကျွန်တော်တို့အားလုံး အိမ်ပြန်ချင်ကြတယ်။ ဒါပေမယ့် ဒီရွာက ကျွန်တော်တို့ကို တဖြည်းဖြည်း "
      + "ပြောင်းလဲနေပြီ။",
    p: "Five of the strangers along the edge of the raised plank platform, camera at chest height "
      + "far enough back to hold all five. ⚠️ EACH ONE IS SITTING ALONE ON THE PLANKS WITH A CLEAR "
      + "RUN OF EMPTY PLATFORM BETWEEN THEM AND THE NEXT PERSON. ⚠️ NOT ONE OF THEM IS FACING ANOTHER "
      + "AND EVERY FACE IS COMPLETE, VISIBLE AND LIT THE SAME. ⚠️ THEIR HANDS ARE IN THEIR OWN LAPS. "
      + "The maroon blouse, the off-white taikpon, the powder-blue blouse, the crisp white blouse and "
      + "round spectacles, the mustard-yellow blouse. Oil lamps burning along the platform edge in "
      + "front of them, black behind.",
    u: ["ကျွန်တော်တို့အားလုံး အိမ်ပြန်ချင်ကြတယ်။",
      "ဒါပေမယ့် ဒီရွာက ကျွန်တော်တို့ကို တဖြည်းဖြည်း ပြောင်းလဲနေပြီ။",
      "အရင်ကဆိုရင် လူတစ်ယောက်သေသွားရင် အားလုံး ဝမ်းနည်းကြမှာပဲ။"] },

  { t: "Who Is Next", l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "အခုတော့ လူတစ်ယောက်သေသွားတိုင်း နောက်တစ်ယောက် ဘယ်သူဖြစ်မလဲဆိုတာပဲ စဉ်းစားနေကြတော့တယ်။",
    p: "Two shot at chest height at the edge of the zayat platform, Thiha sitting with his back "
      + "against a heavy square teak post at camera-left and Nanda standing at camera-right having "
      + "come in to the post. ⚠️ BOTH ARE COMPLETE IN FRAME, SEPARATE AND LIT THE SAME. ⚠️ HIS HEAD "
      + "IS BACK AGAINST THE POST AND HIS EYES ARE OPEN AND CARRIED UP AND AWAY. ⚠️ HER HEAD IS "
      + "TURNED DOWN ONTO HIM. The slate-grey shirt, the deep teal blouse. Warm lamplight along the "
      + "post and the planks, black above.",
    u: ["အခုတော့ လူတစ်ယောက်သေသွားတိုင်း…",
      "နောက်တစ်ယောက် ဘယ်သူဖြစ်မလဲဆိုတာပဲ စဉ်းစားနေကြတော့တယ်။",
      "ကျွန်တော် အဲဒီအတွေးနဲ့ ဇရပ်တိုင်ကို မှီထိုင်နေတုန်း နန္ဒာက ကျွန်တော့်အနားကို လာတယ်။"] },

  { t: "I Want to Tell You Something", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“သီဟ… ကျွန်မ တစ်ခု ပြောချင်တယ်…” — “ခုနက ဝါးတောထဲမှာ ကျွန်မအမေရဲ့အသံကိုလည်း ကြားခဲ့တယ်…”",
    p: "Two shot at chest height on the platform edge, Nanda now sitting down beside Thiha against "
      + "the same teak post, both in profile and facing each other. ⚠️ BOTH ARE COMPLETE IN FRAME, "
      + "SEPARATE AND LIT THE SAME. ⚠️ HER HANDS ARE FLAT ON HER OWN KNEES AND HER HEAD IS DOWN. ⚠️ "
      + "HIS HEAD HAS COME OFF THE POST AND IS TURNED ONTO HER. The deep teal blouse and the low tidy "
      + "ponytail, the slate-grey shirt. Oil lamps burning close along the platform edge in front of "
      + "them, black past the post.",
    u: ["“သီဟ… ကျွန်မ တစ်ခု ပြောချင်တယ်…”",
      "“ဘာလဲ?”",
      "“ခုနက ဝါးတောထဲမှာ ကျွန်မအမေရဲ့အသံကိုလည်း ကြားခဲ့တယ်…”"] },

  { t: "Your Mother Too", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ခင်ဗျားအမေကလည်း ဆုံးသွားပြီလား?” — နန္ဒာ ခေါင်းညိတ်တယ်။",
    p: "Close on Nanda on the platform edge, head-and-shoulders, her face three-quarters to camera "
      + "and her chin coming down in a small nod. ⚠️ HER EYES ARE OPEN AND CARRIED DOWN AND AWAY AND "
      + "HER MOUTH IS SHUT. ⚠️ THE PLAIN METAL WATCH IS ON HER RAISED LEFT WRIST WITH THE FACE TO THE "
      + "INSIDE OF THE ARM. ⚠️ HER HAIR IS STILL PULLED BACK INTO THE LOW TIDY PONYTAIL. The deep "
      + "teal blouse. Warm lamplight low on her face from below, black behind her.",
    u: ["ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။",
      "“ခင်ဗျားအမေကလည်း ဆုံးသွားပြီလား?”",
      "နန္ဒာ ခေါင်းညိတ်တယ်။"] },

  { t: "But I Stayed Quiet", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["နန္ဒာ"],
    g: "“ဒါပေမယ့် ကျွန်မအသံမထွက်ခဲ့ဘူး…” — သူ ခဏရပ်တယ်။",
    p: "Close on Nanda, head-and-shoulders, square to camera now with her eyes down on her own hands "
      + "out of frame. ⚠️ HER LIPS ARE PRESSED TOGETHER AND HER JAW IS SET. ⚠️ THERE IS WET ALONG "
      + "BOTH LOWER LIDS AND NEITHER EYE HAS SPILLED. ⚠️ HER SHOULDERS ARE SQUARE AND STILL. The deep "
      + "teal long-sleeved blouse, the low tidy ponytail with nothing loose at the front. Warm "
      + "lamplight up from the platform lamps onto her face, black behind her.",
    u: ["“ဟုတ်တယ်…”",
      "“ဒါပေမယ့် ကျွန်မအသံမထွက်ခဲ့ဘူး…”",
      "သူ ခဏရပ်တယ်။",
      "ပြီးတော့ တိုးတိုးပြောတယ်။"] },

  { t: "She Was Not Calling Me", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "နန္ဒာ"],
    g: "“ထူးဆန်းတာက ကျွန်မအမေက ကျွန်မကို ခေါ်နေတာ မဟုတ်ဘူး…” — “သူက ဒီရွာကနေ မြန်မြန်ထွက်သွားဖို့ "
      + "သတိပေးနေတာ…”",
    p: "Two shot at chest height on the platform edge, Nanda and Thiha close together in profile and "
      + "facing each other. ⚠️ HER FACE IS FULL ON HIS AND HER EYES ARE WIDE OPEN AND STEADY. ⚠️ HIS "
      + "HEAD HAS COME FORWARD OFF THE POST AND HIS BROWS ARE PULLED IN. ⚠️ BOTH ARE COMPLETE IN "
      + "FRAME, SEPARATE AND LIT THE SAME. ⚠️ ONE OF HER HANDS IS FLAT ON THE PLANKS BETWEEN THEM. "
      + "The deep teal blouse, the slate-grey shirt. Warm lamplight on both faces from below, black "
      + "past the post.",
    u: ["“ထူးဆန်းတာက ကျွန်မအမေက ကျွန်မကို ခေါ်နေတာ မဟုတ်ဘူး…”",
      "“ဒါဆို?”",
      "နန္ဒာက ကျွန်တော့်မျက်နှာကို ကြည့်တယ်။",
      "“သူက ကျွန်မကို ဒီရွာကနေ မြန်မြန်ထွက်သွားဖို့ သတိပေးနေတာ…”"] },

  { t: "Warned About What", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ် — “ဘာလို့လဲ?”",
    p: "Close on Thiha on the platform edge, head-and-shoulders, his face turned onto her out of "
      + "frame and his brows pulled hard together. ⚠️ A DEEP LINE STANDS BETWEEN HIS BROWS AND HIS "
      + "EYES ARE NARROWED. ⚠️ HIS MOUTH IS SHUT AND HIS HEAD IS TIPPED FORWARD. ⚠️ THE SMALL PALE "
      + "SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Warm lamplight raking up his "
      + "face from the lamps on the planks, black behind him.",
    u: ["ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။", "“ဘာလို့လဲ?”", "နန္ဒာက အသံတိုးတိုးနဲ့ ပြန်ဖြေတယ်။"] },

  { t: "Do Not Trust One of Them", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "⚠️ **“မင်းတို့ထဲက တစ်ယောက်ကို မယုံနဲ့လို့ ပြောသွားတယ်…”** — “ဘယ်သူ့ကိုလဲ?”",
    p: "Close on Thiha, head-and-shoulders, square to camera with his eyes wide open and fixed "
      + "straight past the lens. ⚠️ HIS FACE IS COMPLETELY STILL AND HIS LIPS ARE PARTED. ⚠️ HIS "
      + "SHOULDERS ARE RIGID AND HIS CHIN IS LEVEL. ⚠️ THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt. Warm lamplight low from one side with the other half of his "
      + "face in black, and solid black behind him.",
    u: ["“မင်းတို့ထဲက တစ်ယောက်ကို မယုံနဲ့လို့ ပြောသွားတယ်…”",
      "ကျွန်တော့်ရင်ထဲ အေးခနဲဖြစ်သွားတယ်။",
      "“ဘယ်သူ့ကိုလဲ?”"] },

  /* ── နောက်ဆုံးအခန်း · ဆွမ်းတစ်ပွဲ ────────── */

  { t: "The Bell Again", l: "ရွာလယ်ဇရပ်", k: "wide", tm: "lamp", count: true,
    w: ["သီဟ", "နန္ဒာ", "ရဲအောင်", "ဒေါ်ခင်မာ"],
    g: "နန္ဒာက ပြန်ဖြေမလို့လုပ်တုန်း— ဒုန်း! ခေါင်းလောင်းသံကြီး ထွက်လာတယ်။",
    p: "Wide at chest height across the lamplit ground in front of the zayat. ⚠️ FOUR PEOPLE ARE "
      + "SPREAD ACROSS IT, EACH COMPLETE, SEPARATE AND LIT THE SAME, AND ALL FOUR HAVE THEIR HEADS "
      + "TURNED THE SAME WAY TOWARDS THE LEFT EDGE OF FRAME. ⚠️ TWO OF THEM ARE HALF RISEN FROM THE "
      + "PLATFORM EDGE. ⚠️ THE FLAMES IN THE CLAY LAMP CUPS ALONG THE PLATFORM ARE LEANING OVER "
      + "TOGETHER IN ONE DIRECTION. ⚠️ THE GROUND BETWEEN THE PEOPLE IS BARE. Warm orange close in, "
      + "black beyond the lamps.",
    u: ["နန္ဒာက ပြန်ဖြေမလို့လုပ်တုန်း—", "ဒုန်း!", "ခေါင်းလောင်းသံကြီး ထွက်လာတယ်။"] },

  { t: "The Old Monastery Lights Up", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k:
    "wide", tm: "lamp",
    w: ["ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "ဇရပ်ရဲ့ အနောက်ဘက်က ဘုန်းကြီးကျောင်းဟောင်းဆီက မီးရောင်တွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။",
    p: "Wide at chest height across open dark ground towards the old wooden monastery, far enough "
      + "back to hold the whole building. ⚠️ THE LONG TEAK HALL STANDS ON ITS POSTS WITH ITS TIERED "
      + "ROOFS RISING BEHIND ONE ANOTHER AGAINST A BLACK SKY. ⚠️ A ROW OF SMALL WARM ORANGE LAMP "
      + "POINTS IS LIT ALONG THE VERANDAH RAIL, MORE OF THEM BURNING AT THE NEAR END THAN AT THE FAR "
      + "END, WHICH IS STILL DARK. ⚠️ THE GROUND BETWEEN CAMERA AND THE STEPS IS BARE PACKED EARTH. "
      + "⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ရွာလယ်ဇရပ်ရဲ့ အနောက်ဘက်မှာရှိတဲ့ ဘုန်းကြီးကျောင်းဟောင်းဆီက မီးရောင်တွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။",
      "ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "Prepare for the Third Game", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp",
    puppet: true,
    w: ["ရုပ်သေး"],
    g: "“တတိယပွဲအတွက် ပြင်ဆင်ကြပါ…” — ⚠️ **“ဆွမ်းတစ်ပွဲ…”**",
    p: "The marionette on the low carved stool on the zayat platform, close, lit from below by the "
      + "lamps along the edge. ⚠️ ITS WHOLE BODY IS NOW TURNED ON THE STOOL TO FACE THE SAME "
      + "DIRECTION AS THE PEOPLE, AWAY FROM THE OPEN GROUND AND TOWARDS THE LEFT EDGE OF FRAME. ⚠️ "
      + "ITS HANDS ARE STILL ON ITS OWN KNEES AND THE STRINGS ARE STILL SLACK. ⚠️ THE CARVED FACE IS "
      + "IN PROFILE AND UNCHANGED. ⚠️ THE PLANK FLOOR AROUND IT IS BARE.",
    u: ["“တတိယပွဲအတွက် ပြင်ဆင်ကြပါ…”",
      "“ဆွမ်းတစ်ပွဲ…”",
      "ကျွန်တော်တို့အားလုံး ဘုန်းကြီးကျောင်းဘက်ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "The Hall Doors Open", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "door", tm: "lamp",
    hall: true,
    w: ["ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "ကျောင်းဟောင်းရဲ့ ဆွမ်းစားဆောင်တံခါးကြီးက ဖြည်းဖြည်းချင်း ပွင့်လာတယ်။ အထဲမှာ "
      + "သစ်သားစားပွဲရှည်ကြီးတစ်လုံး။",
    p: "At chest height outside the eating hall of the old monastery, square to the tall timber "
      + "doors, which stand wide open. ⚠️ THE DOORWAY IS A BRIGHT WARM RECTANGLE IN A BLACK TEAK WALL "
      + "AND THE VERY LONG LOW TABLE RUNS STRAIGHT AWAY FROM CAMERA DOWN THE MIDDLE OF THE ROOM "
      + "BEYOND IT. ⚠️ OIL LAMPS STAND DOWN THE CENTRE OF THE TABLE AND LIGHT THE TABLE ONLY. ⚠️ THE "
      + "BOARDS OF THE DOORS ARE GREY, SPLIT AND WHOLE, THEIR IRON STRAPS ORANGE WITH RUST. ⚠️ THERE "
      + "IS NOBODY IN THE PICTURE.",
    u: ["ကျောင်းဟောင်းရဲ့ ဆွမ်းစားဆောင်တံခါးကြီးက ဖြည်းဖြည်းချင်း ပွင့်လာတယ်။",
      "အထဲမှာ သစ်သားစားပွဲရှည်ကြီးတစ်လုံး။",
      "စားပွဲပေါ်မှာ ထမင်းပန်းကန်တွေ။"] },

  { t: "Plates on the Table", l: "ဆွမ်းစားဆောင်", k: "table", tm: "lamp", hall: true, plates: true,
    w: ["ထမင်းပန်းကန်"],
    g: "စားပွဲပေါ်မှာ ထမင်းပန်းကန်တွေ။ တစ်လုံး။ နှစ်လုံး။ သုံးလုံး။",
    p: "At table height at one end of the very long low teak table, looking down its length. ⚠️ "
      + "WHITE ENAMEL RICE PLATES ARE SET DOWN THE TABLE IN A SINGLE EVENLY SPACED LINE RUNNING AWAY "
      + "FROM CAMERA, ONE IN FRONT OF EACH PLAIN WOODEN STOOL. ⚠️ EVERY PLATE CARRIES A SMALL ROUNDED "
      + "MOUND OF PLAIN WHITE COOKED RICE AND A WORN METAL SPOON BESIDE IT. ⚠️ THE OIL LAMPS STAND "
      + "BETWEEN THEM DOWN THE CENTRE LINE OF THE TABLE. ⚠️ EVERY STOOL IS EMPTY AND THERE IS NOBODY "
      + "IN THE PICTURE. Warm light on the table top, black above and to both sides.",
    u: ["တစ်လုံး။", "နှစ်လုံး။", "သုံးလုံး။", "ကျွန်တော် ရေတွက်ကြည့်လိုက်တယ်။"] },

  { t: "Ten Plates", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "table", tm: "lamp", hall: true,
    plates: true,
    w: ["ထမင်းပန်းကန်"],
    g: "ကျွန်တော် ရေတွက်ကြည့်လိုက်တယ်။ ⚠️ **ဆယ်ပန်းကန်။** ဒါပေမယ့် ကျွန်တော်တို့မှာ လူကိုးယောက်ပဲ "
      + "ကျန်တော့တာ။",
    p: "At table height a little higher and further back at the same end of the long table, holding "
      + "its whole length. ⚠️ TEN WHITE ENAMEL RICE PLATES ARE SET ALONG IT IN ONE EVENLY SPACED LINE "
      + "AND TEN PLAIN WOODEN STOOLS STAND AT THEM, ONE PER PLATE, ALL OF THEM EMPTY. ⚠️ THE SPACING "
      + "IS REGULAR FROM ONE END OF THE TABLE TO THE OTHER AND EVERY PLATE AND STOOL IS CLEARLY "
      + "SEPARATE FROM ITS NEIGHBOURS. ⚠️ THE OIL LAMPS RUN DOWN THE CENTRE BETWEEN THE PLATES. ⚠️ "
      + "THERE IS NOBODY IN THE PICTURE. Warm light on the table, black past its edges.",
    u: ["ဆယ်ပန်းကန်။", "ဒါပေမယ့်—", "ကျွန်တော်တို့မှာ လူကိုးယောက်ပဲ ကျန်တော့တာ။"] },

  { t: "One Plate Too Many", l: "ဆွမ်းစားဆောင်", k: "two", tm: "lamp", hall: true,
    w: ["သီဟ", "နန္ဒာ"],
    g: "“သီဟ… ပန်းကန်တစ်လုံး ပိုနေတာလား?” — ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။",
    p: "Two shot at chest height in the open doorway of the hall, Thiha and Nanda standing side by "
      + "side just inside it and facing down the room, both seen three-quarters from the front. ⚠️ "
      + "BOTH ARE COMPLETE IN FRAME, SEPARATE AND LIT THE SAME. ⚠️ HER FACE IS TURNED UP ONTO HIM AND "
      + "HIS CHIN IS COMING DOWN IN A SMALL NOD. ⚠️ THE LIT TABLE RUNS AWAY BEHIND THEM, SOFT AND OUT "
      + "OF FOCUS. The deep teal blouse, the slate-grey shirt. Warm lamplight from the table up onto "
      + "their faces, black above them.",
    u: ["နန္ဒာက ကျွန်တော့်ကို ကြည့်ပြီး မေးတယ်။",
      "“သီဟ… ပန်းကန်တစ်လုံး ပိုနေတာလား?”",
      "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "A Stool Draws Back", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "lamp",
    hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "လွတ်နေတဲ့ထိုင်ခုံတစ်လုံးက အလိုလို နောက်ကို ရွေ့သွားတယ်။ တစ်ယောက်ယောက် ဝင်ထိုင်လိုက်သလိုပဲ။",
    p: "At table height square to one plain wooden stool at the long table. ⚠️ THIS STOOL STANDS "
      + "WELL BACK FROM THE TABLE EDGE WITH A CLEAR GAP OF BARE FLOOR BETWEEN IT AND THE TABLE, WHERE "
      + "EVERY OTHER STOOL IN FRAME IS PUSHED IN TIGHT. ⚠️ TWO PALE DRAG MARKS RUN BACK ACROSS THE "
      + "DUST OF THE DARK TEAK FLOOR FROM THE TABLE TO ITS FEET. ⚠️ THE SEAT OF THE STOOL IS BARE AND "
      + "THE FLOOR AROUND IT IS BARE. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm lamplight from the "
      + "table across the seat, black behind it.",
    u: ["အဲဒီအချိန်—",
      "လွတ်နေတဲ့ထိုင်ခုံတစ်လုံးက အလိုလို နောက်ကို ရွေ့သွားတယ်။",
      "တစ်ယောက်ယောက် ဝင်ထိုင်လိုက်သလိုပဲ။"] },

  { t: "The Rice Goes Down", l: "ဆွမ်းစားဆောင်", k: "insert", tm: "lamp", plates: true,
    w: ["ထမင်းပန်းကန်"],
    g: "အဲဒီထိုင်ခုံရှေ့က ထမင်းပန်းကန်ထဲမှာ ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားတယ်။",
    p: "Tight insert straight down onto one white enamel rice plate on the teak table, shallow "
      + "focus, lit warm from a lamp just out of frame. ⚠️ THE MOUND OF PLAIN WHITE RICE ON IT IS "
      + "MUCH SMALLER THAN A FULL SERVING AND ITS SIDE IS SCOOPED AWAY IN A CLEAN CURVED HOLLOW. ⚠️ "
      + "THE WORN METAL SPOON LIES BESIDE IT, DRY AND CLEAN. ⚠️ THE ENAMEL IS SCRATCHED AND CRAZED "
      + "WITH TWO SMALL BLACK CHIPS AT THE DARK-BLUE RIM. ⚠️ THE TABLE AROUND THE PLATE IS BARE. Warm "
      + "light across the rice, black past the edge of the table.",
    u: ["ပြီးတော့…",
      "အဲဒီထိုင်ခုံရှေ့က ထမင်းပန်းကန်ထဲမှာ ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားတယ်။",
      "ကျွန်တော်တို့အားလုံး ကြက်သေသေသွားကြတယ်။"] },

  { t: "Who Killed Me", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "lamp", loss:
    true, hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "လွတ်နေတဲ့ထိုင်ခုံကနေ အသံတစ်သံ ထွက်လာတယ် — ⚠️ **“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ?”**",
    p: "At table height square to the drawn-back wooden stool, closer now, the lit table edge and "
      + "the plate running out of focus behind it. ⚠️ THE SEAT OF THE STOOL IS BARE WORN TEAK AND THE "
      + "FLOOR UNDER AND AROUND IT IS BARE. ⚠️ IT STANDS CLEAR OF THE TABLE WITH THE TWO DRAG MARKS "
      + "BEHIND ITS FEET. ⚠️ THE HALL BEYOND IT IS BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE AND "
      + "NOTHING IS RESTING ON THE STOOL. Warm lamplight falls across one edge of the seat and "
      + "everything past it goes to black.",
    u: ["အဲဒီအချိန် လွတ်နေတဲ့ထိုင်ခုံကနေ အသံတစ်သံ ထွက်လာတယ်။",
      "“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ?”",
      "ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။"] },

  { t: "I Knew That Voice", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။ အဲဒီအသံ… ကျွန်တော် သိတယ်။",
    p: "Close on Thiha in the hall doorway, head-and-shoulders, square to camera and lit from below "
      + "and in front by the lamps on the table. ⚠️ HIS EYES ARE OPEN VERY WIDE AND FIXED ON ONE "
      + "POINT PAST THE LENS AND HIS MOUTH IS OPEN. ⚠️ HIS FACE HAS GONE PALE IN THE WARM LIGHT. ⚠️ "
      + "THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. The black of "
      + "the doorway behind his head and shoulders.",
    u: ["အဲဒီအသံ…", "ကျွန်တော် သိတယ်။"] },

  { t: "Min Khant", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "lamp", loss: true,
    hall: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "⚠️ **မင်းခန့်ရဲ့အသံ။** — အဲဒီအသံကို ကျွန်တော် ပထမပွဲမှာ နောက်ဆုံးကြားခဲ့ရတာ။",
    p: "At table height square to the drawn-back stool and the white enamel plate on the table in "
      + "front of it, both sharp and held together in one frame. ⚠️ THE SEAT OF THE STOOL IS BARE AND "
      + "THE RICE ON THE PLATE IS A LOW SCOOPED-OUT MOUND WITH THE SPOON LYING DRY BESIDE IT. ⚠️ ONE "
      + "OIL LAMP BURNS ON THE TABLE BETWEEN THEM WITH A SMALL STEADY FLAME. ⚠️ THE FLOOR, THE SEAT "
      + "AND THE TABLE TOP ARE ALL CLEAN, DRY AND BARE. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm light "
      + "close in on the plate and the seat, solid black everywhere beyond them.",
    u: ["ဘာလို့လဲဆိုတော့ အဲဒီအသံကို ကျွန်တော် ပထမပွဲမှာ နောက်ဆုံးကြားခဲ့ရတာ။", "မင်းခန့်ရဲ့အသံ။"] },

];

/**
 * Burmese units under about fourteen characters come back from TTS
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
  s.cam = CAM2[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "lamp"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.grove) cont += CONT_GROVE;
  if (s.dark) cont += CONT_DARK;
  if (s.blind) cont += CONT_BLIND;
  if (s.puppet) cont += CONT_PUPPET;
  if (s.loss) cont += CONT_LOSS;
  if (s.count) cont += CONT_COUNT;
  if (s.hall) cont += CONT_HALL;
  if (s.plates) cont += CONT_PLATES;
  s.cont = cont;
  s.style = STYLE;
});

export { CONT, STYLE };
