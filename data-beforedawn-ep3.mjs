/**
 * မိုးမလင်းခင် — BEFORE DAWN. SEASON 1, EPISODE 3: ဆွမ်းတစ်ပွဲ.
 *
 * Nine are left. The monastery doors shut on them in the eating hall and the
 * third game is a trial: a table laid for ten, one stool nobody will sit on,
 * and thirty minutes to name whoever kicked Min Khant's pot over in game one.
 * Name the right person and that person pays. Name the wrong one and somebody
 * who voted wrong pays instead. Abstaining counts as voting wrong.
 *
 * They suspect Ye Aung, because he fought over a pot in game one and handed
 * two people to the grove in game two. They suspect Ko Han Zaw, because he
 * shouted Tun Myat's name into the dark to save himself. Both of them are
 * capable of it and neither of them did it. What breaks the game is the old
 * man at the end of the table who said he saw nothing: ⚠️ U BA OO SAW THET
 * MON DO IT AND KEPT QUIET BECAUSE SHE HAS A CHILD AT HOME.
 *
 * She found a note in her pot. Break the red one's pot or you will not see
 * your son again. She did it, she votes for herself, and she goes — a shadow
 * off the floor, a body gone like smoke, one silver bangle left on the stool.
 *
 * ⚠️ AND THEN THE EPISODE TAKES IT ALL BACK. The puppet tells Thiha it did not
 * write that note. Somebody inside the games is playing a second game on top
 * of this one, and nobody alive knows who. Eight people walk out of the
 * monastery, drums start up across the village, the procession ground lights
 * itself, and U Ba Oo says he has seen this festival before — in 2008, on the
 * day everybody in this village disappeared.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * ⚠️ IT IMPORTS THE SERIES REFS AND DEFINES NOTHING. Every face, prop and
 * location comes from refs-beforedawn.mjs. See that file's header — in
 * particular the rule that NO PLATE MAY CONTAIN THE SECRET. This is the
 * episode that teaches the audience to suspect people, so U Ba Oo, who lied
 * for eleven hours, is photographed exactly as he was in episodes 1 and 2:
 * same light, same framing, same quiet ordinary old face. What he did is the
 * story; how he is lit is not.
 *
 * SEVEN RULES THIS EPISODE IS BUILT ON.
 *
 * 1. ⚠️ THE TENTH GUEST IS NEVER IN THE PICTURE. Min Khant died in game one
 *    and he is at this table for the whole episode: a stool drawn back, a
 *    plate going down, a voice. ⚠️ HE IS NEVER A FIGURE, A FACE, AN OUTLINE,
 *    A HAND OR A SHAPE, AND NOTHING IS EVER SEATED ON THAT STOOL. The instant
 *    the generator puts something there the show has nothing left. See
 *    CONT_SEAT. He is also NOT a reference on this board, for the same reason
 *    Phyo Wai and Tun Myat are not: give him a plate and sooner or later
 *    somebody puts him in the room.
 *
 * 2. ⚠️ THE PLATE IS THE CLOCK. The rice in front of the empty stool is a full
 *    mound when the hall doors shut and nearly bare by the time the vote is
 *    called. It goes down in one direction across the episode and the audience
 *    is never told it is happening. Each plate shot states how much is left.
 *
 * 3. ⚠️ THE KICK IS NEVER SHOWN IN THIS EPISODE. Episode 1 already has those
 *    two frames — a plain dark shoe and a trouser hem beside the pot, chosen
 *    so it could be anybody — and ⚠️ THET MON WEARS A HTAMEIN AND FLAT
 *    SANDALS. A flashback here would contradict a picture that already exists
 *    and is already cut. The reveal is carried entirely on two faces: the old
 *    man saying it and the woman hearing it. The script asks for nothing else
 *    and nothing else happens.
 *
 * 4. ⚠️ NOBODY DIES ON SCREEN. Thet Mon is shown as ABSENCE, in this order and
 *    no other: her shadow gone from the planks, the air where she was, one
 *    plain silver bangle lying on the seat of a stool. No body, no injury, no
 *    mark on the floor. See CONT_LOSS.
 *
 * 5. ⚠️ THE COUNT IS THE BODY COUNT. Nine sit down and eight walk out, at a
 *    table with ten stools and ten plates. Every group shot states its own
 *    number and keeps each person complete, separate and lit the same as
 *    everybody else. See CONT_COUNT.
 *
 * 6. ⚠️ THE PUPPET IS NEVER SHOWN MID-MOVEMENT. It is a carved wooden object
 *    in every frame; what is wrong is only ever where it is or how it is
 *    turned. It bows its head in the last act — so the frame holds the head
 *    ALREADY DOWN, as a position, never as a movement. See CONT_PUPPET.
 *
 * 7. ⚠️ SIX FACES ATTACHED, NINE FACES IN THE PICTURE. Episodes 1 and 2 never
 *    attach more than six people plus a location to one shot — not even on a
 *    head count of twelve — and this board holds to that. The prompt still
 *    names every person in frame by their own garment colour, which is what
 *    tells the generator who the unattached ones are; the chips are there to
 *    anchor the faces it would otherwise invent. Which six are chosen rotates,
 *    so the quieter half of the cast is anchored somewhere too.
 *
 * 8. ⚠️ THE NOTE NEVER SPELLS. Two lines of Burmese decide who dies, and the
 *    generator renders Burmese as something that is not Burmese. The paper is
 *    soft marks in every frame and the narration reads it aloud. See
 *    CONT_NOTE, and the plate in refs-beforedawn.mjs.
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

/**
 * Nine living, and the puppet. ⚠️ မင်းခန့်, ဖြိုးဝေ and ထွန်းမြတ် are dead and
 * are NOT on this board — they are named eleven times between them and that is
 * all they are.
 */
export const CAST = pick(ALL_CAST, ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "သဇင်",
  "ရဲအောင်", "မေဇင်", "ဒေါ်ခင်မာ", "ရုပ်သေး"]);
export const PROPS = pick(ALL_PROPS, ["ထမင်းပန်းကန်", "စာရွက်", "ထန်းရွက်မဲ"]);
export const LOCS = pick(ALL_LOCS, ["ဆွမ်းစားဆောင်", "ဘုန်းကြီးကျောင်းဟောင်း", "ရွာလယ်ဇရပ်", "ရွာပွဲခင်း"]);

/**
 * ⚠️ THE BROKEN POT IS NOT ATTACHED ANYWHERE, AND THAT IS DELIBERATE.
 *
 * The series plate for မြေအိုး says the pot is whole and unbroken, because in
 * episode 1 it had to be. Shot 73 looks through a shutter at what is left of
 * Min Khant's pot at the foot of the zayat post. Attaching a plate that
 * insists the thing is undamaged to the one frame that needs it in pieces
 * fights itself, so that shot carries the clay in its own words and nothing
 * else on this board needs a pot at all.
 */

/** The project title in the lab. */
export const TITLE = "မိုးမလင်းခင် — အပိုင်း ၃ · ဆွမ်းတစ်ပွဲ";

/** Episode-local camera keys the series grammar does not carry. */
const CAM3 = {
  ...CAM,
  table: "ALONG THE TABLE. Camera at table height at one end of it, looking down its length.",
  across: "ACROSS THE TABLE. Camera at table height on one side of it, holding the people seated "
    + "along the far side, each one complete and clear of the others.",
  seat: "ON ONE STOOL. Camera at table height square to a single wooden stool at the long table.",
  plate: "ON ONE PLATE. Camera straight down on a single rice plate on the table top, the plate "
    + "filling most of the frame.",
  doors: "ON THE HALL DOORS. Camera at chest height inside the hall, square to the tall timber "
    + "doors at the end of it.",
  shutter: "AT THE SHUTTER. Camera at chest height square to one opened shutter in the hall wall, "
    + "holding the opening and the night outside it.",
  end: "AT THE END OF THE TABLE. Camera at table height from one side, holding the person seated "
    + "at the far end with the table running away in front of them.",
  paper: "ON THE PAPER. Camera straight down on a sheet of paper held open in two hands, the "
    + "paper filling the frame and the fingertips at its edges.",
  floor: "ON THE FLOOR. Camera at floor height a little way back, holding one person sitting down "
    + "on the bare planks.",
  bowl: "ON THE BOWL. Camera at table height square to a brass bowl standing on the table top.",
  road: "ALONG THE VILLAGE ROAD. Camera at chest height in the middle of the earth road, looking "
    + "down its length into the village.",
};

/** Episode-local lighting the series grammar does not carry. */
const TIME = {
  ...T,
  table: "TIME: NIGHT, LAMPS DOWN THE TABLE ONLY. A line of small steady orange flames standing "
    + "along the middle of the table, warm light on the table top and on the faces above it "
    + "falling away hard, and both ends of the room solid black. No electric light anywhere.",
};

const CONT = C;

/**
 * ⚠️ THE EATING HALL IS ONE ROOM AND IT HAS TO STAY ONE ROOM.
 *
 * A hundred-odd shots happen at one table in one night. Everything in here is
 * already in the location plate; this restates it per shot so the hall does
 * not grow a second table, lose a stool, or find a window where the shutters
 * are supposed to be closed.
 */
const CONT_HALL =
  " ⚠️ THE EATING HALL IS THE SAME ROOM IN EVERY SHOT: one very long low teak table down the "
  + "middle with ten plain wooden stools set along it evenly spaced, dark worn teak planking on "
  + "the walls and floor, heavy beams and black above, shuttered openings closed along one side, "
  + "and oil lamps standing down the centre of the table that light the table and leave both ends "
  + "of the room black. ⚠️ THE TALL TIMBER DOORS AT THE END OF THE HALL ARE SHUT.";

const CONT_PLATES =
  " ⚠️ EVERY RICE PLATE IN THIS SHOT IS THE SAME OBJECT: old white enamel scratched and crazed "
  + "with age, a chipped dark-blue rim, a mound of plain white cooked rice on it and a worn metal "
  + "spoon lying beside the rice. ⚠️ THEY ARE IDENTICAL TO ONE ANOTHER AND EVENLY SPACED DOWN THE "
  + "TABLE, one in front of each stool.";

/**
 * ⚠️ THE HALL IS A ROOM WITH PEOPLE IN IT, AND IT HAS TO BE SAID EVERY TIME.
 *
 * Nothing in the location plate or in CONT_HALL says anybody is sitting at the
 * table — both describe furniture. So on a close or a two shot the generator
 * had a long table, ten stools, and no reason to put anyone on the other eight,
 * and the per-shot lines finished the job by ending on "the room behind both of
 * them is black". Thirty shots came back as two men alone in an empty hall.
 *
 * ⚠️ IT IS WRITTEN AS A CONDITIONAL SO IT IS SAFE ON THE EMPTY SHOTS. "Anybody
 * seated at the table who is not the subject" says nothing at all about a frame
 * that holds the shut doors or the tenth stool, where THERE IS NOBODY IN THE
 * PICTURE is the point. A flat "ten people are in this room" would have fought
 * those, and would also have resurrected the dead as the night went on.
 *
 * ⚠️ THE FIRST VERSION SAID THE OTHERS SAT "BEHIND AND BESIDE" THE SUBJECT, AND
 * THAT BUILT A SECOND TABLE. On a two shot taken across this table there is no
 * "behind" that is still on it, so Flow resolved the instruction the only way
 * it could: another table further down the hall, with strangers at it in
 * village clothes. Six shots came back that way. Direction has to be given
 * along the one table — further along it, left and right, running away to the
 * far end — and the room is told in the same breath that it holds exactly one.
 */
const CONT_ROOM =
  " ⚠️ THERE IS EXACTLY ONE TABLE IN THIS ROOM, AND EVERY PERSON, PLATE AND LAMP IN THE "
  + "FRAME BELONGS TO IT. ⚠️ EVERY OTHER PERSON SEATED AT THAT TABLE IS FURTHER ALONG THAT "
  + "SAME TABLE, TO THE LEFT AND RIGHT OF WHOEVER THIS SHOT IS ON AND RUNNING AWAY TOWARDS THE "
  + "FAR END OF IT, THEIR SHOULDERS AND LOWERED FACES DIM AND SOFT-FOCUSED AT THE EDGE OF THE "
  + "LAMPLIGHT, AND THEY WEAR THE SAME MODERN EVERYDAY BURMESE CLOTHES AS THE REST OF THE GROUP. "
  + "⚠️ THE FLOOR BEYOND THE FAR END OF THAT TABLE IS BARE TEAK AND THE AIR ABOVE IT IS "
  + "BLACK. ⚠️ THE BLACK IN THIS HALL BELONGS TO THE CEILING, THE TWO END WALLS AND THE "
  + "CORNERS, AND THE LENGTH OF THE TABLE STAYS LIT ALL THE WAY DOWN.";

/**
 * ⚠️ THE TENTH PLACE IS AN EMPTY PLACE AND THE CAMERA NEVER FINDS ANYBODY IN IT.
 *
 * This is the whole horror of the episode and it is one frame away from being
 * ruined. What has changed is only ever the furniture and the food: a stool
 * standing further back than it was, rice lower on a plate than it was. The
 * air above that stool is ordinary air.
 */
const CONT_SEAT =
  " ⚠️ THE TENTH STOOL IS DRAWN BACK FROM THE TABLE AND ITS SEAT IS BARE, CLEAN AND COMPLETELY "
  + "EMPTY. ⚠️ NOTHING IS SITTING ON IT, STANDING BEHIND IT OR LEANING OVER IT, AND THE AIR ABOVE "
  + "IT IS PLAIN EMPTY AIR THAT RESOLVES INTO NOTHING AT ALL. ⚠️ WHAT IS OUT OF THE ORDINARY IN "
  + "THIS FRAME IS ONLY THE FURNITURE AND THE FOOD — where the stool stands, and how much rice is "
  + "left on the plate in front of it. ⚠️ NO SHADOW, OUTLINE, REFLECTION OR DISTURBANCE OF ANY "
  + "KIND BELONGS TO THAT PLACE AT THE TABLE.";

/**
 * ⚠️ NINE IN, EIGHT OUT — AND THE AUDIENCE COUNTS, NOT THE NARRATOR.
 *
 * Ten stools, ten plates, nine people. The gap is the point, so a group shot
 * that blurs two people into one destroys the only arithmetic the episode has.
 */
const CONT_COUNT =
  " ⚠️ THIS SHOT IS A HEAD COUNT AND THE NUMBER IS THE WHOLE POINT OF IT. Every person in frame "
  + "is complete, separated from the others by clear space, unoccluded, and lit exactly the same "
  + "as everybody else. ⚠️ THE NUMBER OF PEOPLE DESCRIBED ABOVE IS THE NUMBER OF PEOPLE IN THE "
  + "PICTURE.";

const CONT_LOSS =
  " ⚠️ NOBODY DIES IN SHOT AND NO BODY IS EVER IN FRAME. A loss is shown by what is left behind "
  + "and by the space where somebody was: a bare stool, a bangle on a seat, a gap at a table. ⚠️ "
  + "EVERY SURFACE IN THIS FRAME IS CLEAN, DRY AND WHOLE, AND EVERYBODY IN IT IS STANDING OR "
  + "SEATED AND COMPLETE.";

/**
 * ⚠️ THE PAPER IS THE SEASON'S HOOK AND IT MUST NOT BE READABLE.
 *
 * Two lines decide who dies. The generator cannot write Burmese and will put
 * something that is not Burmese in the middle of the most important insert in
 * the episode, where the audience will freeze-frame it.
 */
const CONT_NOTE =
  " ⚠️ THE WRITING ON THE PAPER STAYS SOFT, SLIGHTLY OUT OF FOCUS AND PARTLY SHADOWED, READING AS "
  + "TWO SHORT LINES OF DARK MARKS RATHER THAN AS LEGIBLE WORDS. ⚠️ THE SHEET IS THE SAME SMALL "
  + "SQUARE OF THIN WHITE PAPER IN EVERY SHOT, FURRED ALONG TWO CREASES AND GRUBBY AT ONE CORNER.";

/**
 * ⚠️ THE PROCESSION GROUND IS DRESSED AND DESERTED, AND THAT IS THE LAST IMAGE
 * OF THE EPISODE. Anybody standing under those umbrellas spends episode 4.
 */
const CONT_FEST =
  " ⚠️ THE PROCESSION GROUND IS FULLY DRESSED AND COMPLETELY EMPTY: gold ceremonial umbrellas "
  + "standing in two rows, strings of coloured paper lanterns lit overhead, red and gold bunting "
  + "tied along the bamboo poles, a circle of drums standing unattended. ⚠️ THERE IS NOT ONE "
  + "PERSON ANYWHERE ALONG IT AND NOTHING IS MOVING IN IT.";

/** Act headings, keyed by the shot number the act opens on. */
export const ACT = {
  1: "အဖွင့် · လွတ်နေတဲ့ထိုင်ခုံ",
  9: "အခန်း ၁ · တတိယပွဲ",
  18: "အခန်း ၂ · မြင်ခဲ့တာကို ပြောကြမယ်",
  30: "အခန်း ၃ · နန္ဒာ့အမှတ်တရ",
  39: "အခန်း ၄ · ဘာမှမမြင်ဘူး",
  43: "အခန်း ၅ · ထမင်းတွေ လျော့သွားတယ်",
  49: "အခန်း ၆ · လက်ညှိုးထိုး",
  54: "အခန်း ၇ · ပြတင်းပေါက်",
  61: "အခန်း ၈ · ဇရပ်တိုင်နားမှာ",
  66: "အခန်း ၉ · ငါ မြင်ခဲ့တယ်",
  84: "အခန်း ၁၀ · စာရွက်",
  93: "အခန်း ၁၁ · မဲ",
  105: "အခန်း ၁၂ · ငွေလက်ကောက်",
  113: "နောက်ဆုံးအခန်း · အဲဒီစာကို ငါ မပေးခဲ့ဘူး",
};

/* ────────────────────────────────────────────────────────────────────────── */

export const SCENES = [

  /* ── အဖွင့် · လွတ်နေတဲ့ထိုင်ခုံ ──────────────────── */

  { t: "Who Killed Me", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "⚠️ **“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ?”** — အသံက လွတ်နေတဲ့ ထိုင်ခုံတစ်လုံးဆီက ထွက်လာတာ။",
    p: "At table height square to the tenth stool and the white enamel plate on the table in front "
      + "of it, both sharp and held together in one frame. ⚠️ THE STOOL STANDS DRAWN BACK FROM THE "
      + "TABLE AND ITS SEAT IS BARE. ⚠️ THE PLATE CARRIES A FULL ROUNDED MOUND OF WHITE RICE WITH A "
      + "WORN METAL SPOON LYING BESIDE IT. ⚠️ ONE OIL LAMP BURNS ON THE TABLE BETWEEN THEM WITH A "
      + "SMALL STEADY FLAME. ⚠️ THE SEAT, THE TABLE TOP AND THE FLOOR AROUND THEM ARE CLEAN, DRY "
      + "AND BARE. ⚠️ THERE IS NOBODY IN THE PICTURE. Warm light close in on the plate and the "
      + "seat, solid black everywhere past them.",
    u: ["“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ?”",
      "ဒီအသံကြားလိုက်တဲ့အချိန်မှာ ကျွန်တော်တို့ကိုးယောက်လုံး ကြက်သေသေသွားကြတယ်။",
      "ဘာလို့လဲဆိုတော့ အသံက လွတ်နေတဲ့ ထိုင်ခုံတစ်လုံးဆီက ထွက်လာတာ။"] },

  { t: "Nine Who Knew the Voice", l: "ဆွမ်းစားဆောင်", k: "group", tm: "table",
    hall: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "ရဲအောင်"],
    g: "ပထမပွဲမှာ သေသွားတဲ့ မင်းခန့်ရဲ့အသံ။ အဲဒီအသံကို ကျွန်တော်တို့အားလုံး မှတ်မိနေကြတယ်။",
    p: "⚠️ NINE PEOPLE STANDING JUST INSIDE THE HALL DOORS IN A LOOSE CLUSTER, held at chest "
      + "height from in front, all nine complete and clear of one another: Thiha in the slate-grey "
      + "shirt, Nanda in teal-green, Ko Han Zaw in the checked shirt, Thet Mon in maroon-red, U Ba "
      + "Oo in the off-white taikpon, Thazin in powder-blue, Ye Aung in the grey zip jacket, May "
      + "Zin in the white blouse and spectacles, Daw Khin Ma in mustard-yellow. ⚠️ EVERY ONE OF "
      + "THEM HAS STOPPED WHERE THEY STAND AND IS FACING THE SAME WAY, DEEPER INTO THE ROOM. ⚠️ "
      + "THEIR FACES ARE LIT IDENTICALLY BY THE LAMPS DOWN THE TABLE BEYOND THEM. ⚠️ NOBODY IS "
      + "TOUCHING ANYBODY.",
    u: ["ပြီးတော့ အဲဒီအသံကို ကျွန်တော်တို့အားလုံး မှတ်မိနေကြတယ်။",
      "ပထမပွဲမှာ သေသွားတဲ့ မင်းခန့်ရဲ့အသံ။"] },

  { t: "Louder This Time", l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, seat: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ!”** — ထိုင်ခုံပေါ်မှာ ဘယ်သူမှမရှိဘူး။",
    p: "At table height square to the same tenth stool, a little closer than before. ⚠️ THE STOOL "
      + "HAS COME FURTHER BACK FROM THE TABLE THAN IT WAS AND STANDS SQUARE ON THE PLANKS. ⚠️ ITS "
      + "SEAT IS BARE WORN TEAK WITH THE GRAIN AND THE LAMP SHINE ACROSS IT CLEARLY VISIBLE. ⚠️ "
      + "THE EDGE OF THE TABLE AND ONE LAMP FLAME SIT AT THE TOP OF FRAME. ⚠️ THE AIR ABOVE AND "
      + "BEHIND THE STOOL IS PLAIN BLACK. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["“ငါ့ကို ဘယ်သူသတ်ခဲ့တာလဲ!”", "ဒီတစ်ခါ အသံက ပိုကျယ်လာတယ်။",
      "ထိုင်ခုံပေါ်မှာ ဘယ်သူမှမရှိဘူး။"] },

  { t: "The Rice Is Going Down", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "plate", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ထမင်းပန်းကန်", "ဆွမ်းစားဆောင်"],
    g: "⚠️ **ရှေ့ကထမင်းပန်းကန်ထဲမှာ တစ်ယောက်ယောက် စားနေသလို ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားတယ်။**",
    p: "Straight down on the white enamel plate in front of the empty stool, the plate filling most "
      + "of the frame on dark worn teak. ⚠️ THE MOUND OF WHITE RICE HAS BEEN SCOOPED LOW ON ONE "
      + "SIDE AND A SHALLOW HOLLOW IS OPEN IN IT, the grains at its edge dry and separate. ⚠️ THE "
      + "WORN METAL SPOON LIES BESIDE THE RICE WHERE IT WAS LAID, CLEAN AND DRY. ⚠️ THE BLUE RIM "
      + "IS CHIPPED AND THE ENAMEL CRAZED. ⚠️ LAMPLIGHT FALLS ACROSS THE PLATE FROM ONE SIDE. ⚠️ "
      + "NO HAND IS IN FRAME AND THERE IS NOBODY IN THE PICTURE.",
    u: ["ဒါပေမယ့် ရှေ့ကထမင်းပန်းကန်ထဲမှာ တစ်ယောက်ယောက် စားနေသလို ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားတယ်။",
      "သက်မွန်က ကြောက်လန့်ပြီး နောက်ဆုတ်လိုက်တယ်။", "“အမလေး… သရဲ!”"] },

  { t: "The Doors Shut Themselves", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "doors",
    tm: "table", hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **ဒုန်း!** — ဘုန်းကြီးကျောင်းဟောင်းရဲ့ တံခါးကြီးက အလိုလို ပိတ်သွားတယ်။",
    p: "At chest height inside the hall, square to the tall timber doors at the end of it. ⚠️ BOTH "
      + "LEAVES ARE SHUT HARD AGAINST ONE ANOTHER AND THE JOIN BETWEEN THEM IS A SINGLE BLACK "
      + "LINE. ⚠️ THE DARK IRON STRAPS AND STUDS ACROSS THEM ARE ORANGE WITH RUST. ⚠️ LOOSE DUST "
      + "HANGS IN THE AIR IN FRONT OF THE DOORS AND CATCHES THE LAMPLIGHT. ⚠️ THE TEAK PLANKING OF "
      + "THE WALLS RUNS AWAY INTO BLACK ON BOTH SIDES. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["အဲဒီအချိန်မှာပဲ ဘုန်းကြီးကျောင်းဟောင်းရဲ့ တံခါးကြီးက အလိုလို ပိတ်သွားတယ်။", "ဒုန်း!",
      "ကျွန်တော်တို့အားလုံး တံခါးဆီ ပြေးသွားကြတယ်။"] },

  { t: "However Hard They Pushed", l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table", hall: true,
    w: ["သီဟ", "ရဲအောင်", "ကိုဟန်ဇော်", "ဆွမ်းစားဆောင်"],
    g: "ဘယ်လောက်တွန်းတွန်း ဖွင့်လို့မရဘူး။",
    p: "Close in on the shut timber doors at the height of a man's shoulder, holding the hands "
      + "against them and nothing above the elbows. ⚠️ SIX HANDS ARE FLAT AND SPREAD ON THE DARK "
      + "TEAK AT DIFFERENT HEIGHTS — the arms of the grey zip jacket, the blue-and-white checked "
      + "shirt and the slate-grey shirt coming into frame from the left. ⚠️ THE KNUCKLES ARE PALE "
      + "WHERE THEY PRESS. ⚠️ THE TIMBER UNDER THEM IS DRY, GREY AND UNMOVED. ⚠️ ONE IRON STRAP "
      + "CROSSES THE FRAME BESIDE THEM. Warm lamplight raking from behind the camera.",
    u: ["ဒါပေမယ့် ဘယ်လောက်တွန်းတွန်း ဖွင့်လို့မရဘူး။",
      "ပြီးတော့ အပြင်ဘက်ကနေ အနက်ရောင်ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။"] },

  { t: "A Bowl of Alms Food", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet",
    tm: "moon", puppet: true,
    w: ["ရုပ်သေး", "ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "⚠️ **“တတိယပွဲ… ဆွမ်းတစ်ပွဲ…”** — ကျွန်တော်တို့ လူကိုးယောက် ပိတ်မိနေကြပြီ။",
    p: "Level with the black marionette on the bare packed earth at the foot of the monastery "
      + "steps, close enough that it fills most of the frame. ⚠️ IT HANGS STRAIGHT DOWN FROM ITS "
      + "WOODEN CONTROL BAR WITH ITS STRINGS TAUT AND ITS CARVED FEET JUST CLEAR OF THE GROUND, "
      + "⚠️ TURNED SQUARELY TO FACE THE SHUT DOORS AT THE HEAD OF THE STEPS BEHIND IT. ⚠️ THE "
      + "WORN TIMBER STEPS AND THE CARVED BALUSTRADE RISE OUT OF FOCUS BEHIND IT. ⚠️ COLD "
      + "BLUE-GREY MOONLIGHT PICKS OUT THE CARVED SHOULDER JOINTS AND THE TARNISHED SILVER THREAD "
      + "AT THE HEMS. ⚠️ THE GROUND AROUND IT IS BARE AND EMPTY.",
    u: ["“တတိယပွဲ…”", "“ဆွမ်းတစ်ပွဲ…”",
      "ကျွန်တော်တို့ လူကိုးယောက် ဘုန်းကြီးကျောင်းဟောင်းရဲ့ ဆွမ်းစားဆောင်ထဲမှာ ပိတ်မိနေကြပြီ။"] },

  { t: "Ten Stools and Ten Plates", l: "ဆွမ်းစားဆောင်", k: "table", tm: "table",
    hall: true, plates: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "ထိုင်ခုံဆယ်လုံး။ ထမင်းပန်းကန်ဆယ်ပန်းကန်။",
    p: "At table height at one end of the long teak table, looking straight down its length. ⚠️ TEN "
      + "PLAIN WOODEN STOOLS ARE SET ALONG IT, EVENLY SPACED, AND TEN WHITE ENAMEL PLATES STAND ON "
      + "THE TABLE TOP, ONE IN FRONT OF EACH STOOL. ⚠️ A LINE OF CLAY OIL LAMPS RUNS DOWN THE "
      + "MIDDLE OF THE TABLE BETWEEN THE PLATES WITH SMALL STEADY FLAMES. ⚠️ THE TABLE TOP IS DARK "
      + "WORN TEAK, DRY AND BARE BETWEEN THE PLATES. ⚠️ THE FAR END OF THE ROOM IS SOLID BLACK. ⚠️ "
      + "THERE IS NOBODY IN THE PICTURE.",
    u: ["အခန်းအလယ်မှာ သစ်သားစားပွဲရှည်ကြီးတစ်လုံးရှိတယ်။", "ထိုင်ခုံဆယ်လုံး။",
      "ထမင်းပန်းကန်ဆယ်ပန်းကန်။"] },

  /* ── အခန်း ၁ · တတိယပွဲ ──────────────────────────── */

  { t: "One of You Is a Killer", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet",
    tm: "moon", puppet: true,
    w: ["ရုပ်သေး", "ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "⚠️ **“မင်းတို့ကြားမှာ လူသတ်သမားတစ်ယောက် ရှိနေတယ်…”**",
    p: "Level with the black marionette at the foot of the steps, closer than before so that the "
      + "carved head and shoulders and the stiff pointed headdress fill the upper frame. ⚠️ IT "
      + "HANGS STRAIGHT ON ITS STRINGS AND ITS SMOOTH BLACK FACE IS TURNED SQUARE TO CAMERA. ⚠️ "
      + "THE TWO SHALLOW CARVED EYES ARE PAINTED OVER IN THE SAME DEAD BLACK AS THE REST OF THE "
      + "CARVING AND THE CLOSED MOUTH IS CALM. ⚠️ THE SHOULDER AND ELBOW JOINTS ARE PLAINLY "
      + "VISIBLE CARVED WOOD. ⚠️ THE MONASTERY WALL BEHIND IT IS OUT OF FOCUS AND NEARLY BLACK. "
      + "Cold moonlight along one side of the carving.",
    u: ["ရုပ်သေးက ဆက်ပြောတယ်။", "“ဒီပွဲမှာ အားလုံး စားပွဲမှာ ထိုင်ရမယ်…”",
      "“မင်းတို့ကြားမှာ လူသတ်သမားတစ်ယောက် ရှိနေတယ်…”"] },

  { t: "Something Dropped in My Chest", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
    p: "Close on Thiha standing inside the hall doors, head-and-shoulders, lit from below and in "
      + "front by the lamps down the table past him. ⚠️ HIS CHIN IS UP AND HIS EYES ARE FIXED ON "
      + "A POINT ABOVE AND PAST THE LENS, THE WAY A MAN LISTENS TO SOMETHING OUTSIDE A BUILDING. "
      + "⚠️ HIS MOUTH IS SHUT AND HIS JAW IS SET. ⚠️ THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt tucked into black trousers. Warm orange on one cheek and "
      + "solid black behind his head.",
    u: ["ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။", "ရုပ်သေးက ဆက်ပြောတယ်။",
      "“ပထမပွဲမှာ မင်းခန့်ရဲ့မြေအိုးကို တမင်ခွဲခဲ့တဲ့သူ…”"] },

  { t: "Find That Person", l: "ဆွမ်းစားဆောင်", k: "group", tm: "table", hall: true, count: true,
    w: ["သီဟ", "ရဲအောင်", "ကိုဟန်ဇော်", "သဇင်", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "⚠️ **“အဲဒီလူကို ရှာပါ…”**",
    p: "⚠️ NINE PEOPLE STANDING IN A LOOSE LINE WITH THEIR BACKS TO THE SHUT DOORS, held at chest "
      + "height from in front, all nine complete and separated by clear space. ⚠️ EVERY ONE OF "
      + "THEM IS STILL AND FACING CAMERA, AND SEVERAL HAVE TURNED THEIR HEADS A LITTLE TOWARDS THE "
      + "PERSON BESIDE THEM. ⚠️ THE MODERN CLOTHES ARE EXACTLY AS DESCRIBED AND EACH COLOUR "
      + "BELONGS TO ONE PERSON. ⚠️ THE LAMPS ON THE TABLE BEHIND THE CAMERA LIGHT ALL NINE FACES "
      + "THE SAME. ⚠️ THE DOORS BEHIND THEM ARE SHUT AND THE CORNERS OF THE ROOM ARE BLACK.",
    u: ["“အဲဒီလူကို ရှာပါ…”", "ကျွန်တော် ရဲအောင်ဘက်ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "Ye Aung's Face", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ရဲအောင်"],
    g: "သူက မျက်နှာတင်းမာနေတယ်။",
    p: "Close on Ye Aung standing in the hall, head-and-shoulders, square to camera and lit from "
      + "below by the lamps on the table. ⚠️ HIS JAW IS CLENCHED AND THE MUSCLE AT THE CORNER OF "
      + "IT STANDS OUT. ⚠️ HIS EYES ARE DIRECTLY ON THE LENS AND HIS MOUTH IS A FLAT LINE. ⚠️ HIS "
      + "SHORT SHARPLY CUT HAIR IS COMBED NEATLY TO ONE SIDE AND THE PLAIN MID-GREY ZIP JACKET IS "
      + "ZIPPED OVER THE DARK T-SHIRT. ⚠️ HIS FACE HAS GOOD COLOUR AND IS COMPLETELY ORDINARY. "
      + "Black behind his head and shoulders.",
    u: ["သူက မျက်နှာတင်းမာနေတယ်။", "ပြီးတော့ ကိုဟန်ဇော်ကို ကြည့်လိုက်တယ်။"] },

  { t: "Ko Han Zaw Looked Away", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ကိုဟန်ဇော်"],
    g: "သူကလည်း မျက်နှာလွှဲထားတယ်။",
    p: "Close on Ko Han Zaw standing in the hall, head-and-shoulders, lit from below by the lamps. "
      + "⚠️ HIS HEAD IS TURNED AWAY FROM CAMERA TO HIS OWN RIGHT AND HIS EYES ARE DOWN AND OFF TO "
      + "THE SIDE, holding on nothing. ⚠️ THE SHORT COARSE STUBBLE ALONG HIS JAW AND CHIN IS "
      + "CLEARLY VISIBLE IN THE LOW LIGHT. ⚠️ THE BLUE-AND-WHITE CHECKED SHIRT IS OPEN OVER THE "
      + "WHITE VEST. ⚠️ HIS BROAD WEATHERED FACE IS ORDINARY AND HIS COLOUR IS GOOD. Warm light on "
      + "one side of it, black behind him.",
    u: ["သူကလည်း မျက်နှာလွှဲထားတယ်။", "ရုပ်သေးက နောက်ဆုံးစည်းကမ်းတွေကို ကြေညာတယ်။"] },

  { t: "Thirty Minutes", c: [[1, "stinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet", tm: "moon",
    puppet: true,
    w: ["ရုပ်သေး", "ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "⚠️ **“မင်းတို့မှာ အချိန် မိနစ်သုံးဆယ်ရှိမယ်…”**",
    p: "Level with the black marionette on the bare earth in front of the monastery steps, holding "
      + "it whole from the control bar down to its feet. ⚠️ IT HANGS STRAIGHT AND STILL ON ITS "
      + "STRINGS AND IS TURNED A QUARTER AWAY FROM THE DOORS, SQUARE TO THE OPEN GROUND. ⚠️ THE "
      + "MINISTER'S COSTUME OF VERY DARK BLACKENED SILK AND THE SHORT CAPE HANG CLOSED AND FLAT. "
      + "⚠️ THE MONASTERY RISES BEHIND IT AS A DARK SHAPE WITH THREE TIERED ROOFS AGAINST A BLACK "
      + "SKY. ⚠️ THE EARTH AROUND IT IS BARE, DRY AND EMPTY. Cold moonlight only.",
    u: ["“မင်းတို့မှာ အချိန် မိနစ်သုံးဆယ်ရှိမယ်…”",
      "“အချိန်ပြည့်ရင် လူတိုင်း တရားခံနာမည်ကို ရေးပြီး မဲပေးရမယ်…”"] },

  { t: "If the Name Is Right", l: "ဆွမ်းစားဆောင်", k: "group", tm: "table", hall: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "သက်မွန်", "ဦးဘဦး", "မေဇင်", "ဒေါ်ခင်မာ"],
    g: "“မဲအများဆုံးရတဲ့နာမည် မှန်ရင် တရားခံက အသက်ပေးရမယ်…” — “မှားရင်တော့…”",
    p: "⚠️ NINE PEOPLE STANDING IN THE HALL IN A LOOSE HALF CIRCLE, held at chest height from the "
      + "table side, all nine complete and clear of one another. ⚠️ EVERY FACE IS TURNED TOWARDS "
      + "THE SHUT DOORS AT THE FAR SIDE OF FRAME AND EVERY MOUTH IS CLOSED. ⚠️ TWO OF THEM HAVE "
      + "THEIR ARMS FOLDED AND THE REST HAVE THEIR HANDS AT THEIR SIDES. ⚠️ THE LINE OF LAMPS ON "
      + "THE TABLE RUNS ACROSS THE BOTTOM OF FRAME IN FRONT OF THEM AND LIGHTS ALL NINE FACES FROM "
      + "BELOW IN THE SAME WAY. ⚠️ THE CEILING ABOVE THEM IS BLACK.",
    u: ["“မဲအများဆုံးရတဲ့နာမည် မှန်ရင် တရားခံက အသက်ပေးရမယ်…”", "“မှားရင်တော့…”",
      "ရုပ်သေးက ခဏရပ်လိုက်တယ်။"] },

  { t: "Abstaining Counts as Wrong", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["မေဇင်"],
    g: "⚠️ **“မဲမပေးသူကိုလည်း မှားယွင်းမဲပေးသူအဖြစ် သတ်မှတ်မယ်…”**",
    p: "Close on May Zin standing in the hall, head-and-shoulders, square to camera and lit from "
      + "below by the lamps on the table. ⚠️ HER CHIN IS SLIGHTLY DOWN AND HER EYES ARE RAISED "
      + "PAST THE LENS, HELD STEADILY ON SOMETHING SHE IS LISTENING TO. ⚠️ THE ROUND THIN-RIMMED "
      + "SPECTACLES CATCH TWO SMALL FLAMES FROM THE LAMPS AND HER EYES ARE CLEAR BEHIND THE "
      + "LENSES. ⚠️ HER SHOULDER-LENGTH HAIR IS HELD BACK BEHIND ONE EAR WITH A SMALL DARK CLIP. "
      + "⚠️ THE CRISP WHITE COLLARED BLOUSE IS TUCKED INTO THE DARK GREY HTAMEIN. Black behind "
      + "her.",
    u: ["“မှားယွင်းမဲပေးခဲ့သူတွေထဲက တစ်ယောက် အသက်ပေးရမယ်…”", "အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
      "“မဲမပေးသူကိုလည်း မှားယွင်းမဲပေးသူအဖြစ် သတ်မှတ်မယ်…”"] },

  { t: "A Debt of Its Own Kind", c: [[1, "bigstinger"]], l: "ဘုန်းကြီးကျောင်းဟောင်း", k: "puppet",
    tm: "moon", puppet: true,
    w: ["ရုပ်သေး", "ဘုန်းကြီးကျောင်းဟောင်း"],
    g: "⚠️ **“အမှန်တရားကို မသိဘဲ လူတစ်ယောက်ကို အပြစ်တင်တာလည်း အကြွေးတစ်မျိုးပဲ…”**",
    p: "Level with the black marionette on the bare earth, close in on the carved head and the "
      + "upper body. ⚠️ IT HANGS STRAIGHT ON ITS STRINGS WITH ITS FACE TURNED SQUARE TO CAMERA "
      + "AND ITS CARVED HANDS HANGING AT ITS SIDES. ⚠️ THE SMOOTH BLACK FACE IS EXACTLY AS IT HAS "
      + "ALWAYS BEEN: A CALM CLOSED MOUTH AND TWO SHALLOW CARVED EYES PAINTED OVER IN THE SAME "
      + "BLACK. ⚠️ FINE DARK CORDS RUN UP OUT OF THE TOP OF FRAME FROM THE SHOULDERS AND THE "
      + "WRISTS. ⚠️ DUST SITS IN THE CARVED FOLDS OF THE CAPE. Cold moonlight raking across the "
      + "wood, black behind it.",
    u: ["ပြီးတော့—", "“သတိထားကြ…”",
      "“အမှန်တရားကို မသိဘဲ လူတစ်ယောက်ကို အပြစ်တင်တာလည်း အကြွေးတစ်မျိုးပဲ…”"] },

  /* ── အခန်း ၂ · မြင်ခဲ့တာကို ပြောကြမယ် ─────────────── */

  { t: "Nine Sat Down", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "high", tm: "table",
    hall: true, plates: true, count: true, seat: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "သက်မွန်", "ဦးဘဦး", "ရဲအောင်"],
    g: "ခေါင်းလောင်းသံတစ်ချက် မြည်လာတယ်။ တတိယပွဲ စတင်သွားပြီ။",
    p: "From above head height looking down across the long table. ⚠️ NINE PEOPLE ARE SEATED "
      + "ALONG THAT SAME TABLE ON NINE OF THE TEN STOOLS, EACH ONE ALONE ON A STOOL WITH A "
      + "PLATE IN FRONT OF THEM, every one of them complete and separated from the next by "
      + "clear space. ⚠️ THE TENTH STOOL STANDS DRAWN BACK AND EMPTY WITH ITS PLATE ON THE "
      + "TABLE IN FRONT OF IT. ⚠️ THE LAMPS RUN DOWN THE CENTRE OF THE TABLE BETWEEN THE TWO "
      + "ROWS OF PLATES. ⚠️ EVERY HEAD IS UP AND NOBODY IS EATING. ⚠️ THE FLOOR AND THE ENDS "
      + "OF THE ROOM ARE BLACK.",
    u: ["ခေါင်းလောင်းသံတစ်ချက် မြည်လာတယ်။", "တတိယပွဲ စတင်သွားပြီ။",
      "ကျွန်တော်တို့အားလုံး စားပွဲမှာ ထိုင်လိုက်ကြတယ်။"] },

  { t: "Nobody Would Take It", l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "လွတ်နေတဲ့ထိုင်ခုံကိုတော့ ဘယ်သူမှ မထိုင်ရဲဘူး။",
    p: "At table height square to the tenth stool, with the two occupied stools on either side of "
      + "it cut by the edges of frame so that only a shoulder and a sleeve of each is in shot. ⚠️ "
      + "THE MIDDLE STOOL STANDS BACK FROM THE TABLE WITH ITS SEAT BARE AND THE PLATE IN FRONT OF "
      + "IT UNTOUCHED AT THE EDGE OF THE LAMPLIGHT. ⚠️ THE TWO PEOPLE ON EITHER SIDE HAVE LEANED "
      + "AWAY FROM IT AND THERE IS A WIDE CLEAR GAP OF BARE TEAK ON BOTH SIDES OF THE EMPTY SEAT. "
      + "⚠️ THE AIR ABOVE THE STOOL IS PLAIN AND EMPTY. Warm light on the table, black beyond it.",
    u: ["လွတ်နေတဲ့ထိုင်ခုံကိုတော့ ဘယ်သူမှ မထိုင်ရဲဘူး။", "မင်းခန့်ရဲ့အသံက အဲဒီထိုင်ခုံဆီက ထွက်လာခဲ့တာ။",
      "ဒါပေမယ့် အခုတော့ အသံမကြားရတော့ဘူး။"] },

  { t: "We Have No Time", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ရဲအောင်"],
    g: "“အချိန်မရှိဘူး။ ငါတို့ မြင်ခဲ့တာတွေကို အရင်ပြောကြမယ်…”",
    p: "Close on Ye Aung seated at the long table, head-and-shoulders, lit from below by the lamps "
      + "along the table in front of him. ⚠️ HE IS LEANING FORWARD WITH HIS FOREARMS ON THE TABLE "
      + "EDGE AT THE BOTTOM OF FRAME AND HIS HEAD IS UP. ⚠️ HIS MOUTH IS OPEN ON A WORD AND HIS "
      + "EYES ARE MOVING ACROSS SOMETHING PAST THE LENS. ⚠️ THE GREY ZIP JACKET AND THE SHARPLY "
      + "CUT HAIR. ⚠️ ONE LAMP FLAME STANDS IN THE LOWER FRAME IN FRONT OF HIM AND THE WALL BEHIND "
      + "HIM IS SOLID BLACK.",
    u: ["ရဲအောင်က စကားစပြောတယ်။", "“အချိန်မရှိဘူး။ ငါတို့ မြင်ခဲ့တာတွေကို အရင်ပြောကြမယ်…”",
      "ကျွန်တော် ချက်ချင်း ဝင်ပြောလိုက်တယ်။"] },

  { t: "Somebody Kicked It", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "⚠️ **“မင်းခန့်ရဲ့အိုးကို တစ်ယောက်ယောက်က ခြေထောက်နဲ့ ကန်လိုက်တာ ကျွန်တော်မြင်ခဲ့တယ်…”**",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit warm from below by the lamps. "
      + "⚠️ HE IS SITTING UP STRAIGHT AND SPEAKING, HIS MOUTH OPEN AND HIS EYES ON SOMEBODY ACROSS "
      + "THE TABLE JUST PAST THE LENS. ⚠️ ONE HAND IS FLAT ON THE TABLE EDGE AT THE BOTTOM OF "
      + "FRAME. ⚠️ THE SMALL PALE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. "
      + "⚠️ A SOFT ORANGE LAMP FLAME SITS OUT OF FOCUS IN THE LOWER CORNER AND THE ROOM BEHIND HIM "
      + "IS BLACK.",
    u: ["“မင်းခန့်ရဲ့အိုးကို တစ်ယောက်ယောက်က ခြေထောက်နဲ့ ကန်လိုက်တာ ကျွန်တော်မြင်ခဲ့တယ်…”",
      "အားလုံး ကျွန်တော့်ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "Who", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["နန္ဒာ"],
    g: "“ဘယ်သူလဲ?” — နန္ဒာက မေးတယ်။",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below by the lamps. ⚠️ HER "
      + "HEAD IS TURNED A LITTLE TO ONE SIDE AND HER EYES ARE STEADY ON SOMEBODY ACROSS THE TABLE "
      + "PAST THE LENS. ⚠️ HER MOUTH IS OPEN ON A SHORT QUESTION. ⚠️ HER HAIR IS PULLED BACK INTO "
      + "THE LOW TIDY PONYTAIL WITH NOTHING LOOSE AT THE FRONT AND THE PLAIN METAL WRISTWATCH IS "
      + "ON HER LEFT WRIST, FACE INWARDS, where her hand rests on the table edge. ⚠️ THE DEEP "
      + "TEAL-GREEN BLOUSE. Black behind her shoulders.",
    u: ["“ဘယ်သူလဲ?”", "နန္ဒာက မေးတယ်။", "ကျွန်တော် ခေါင်းခါလိုက်တယ်။"] },

  { t: "Only the Foot", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“ခြေထောက်ကိုပဲ မြင်လိုက်တာ။ လူကိုတော့ မမြင်လိုက်ရဘူး…”",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit from below. ⚠️ HIS HEAD IS "
      + "TURNED SLIGHTLY DOWN AND AWAY AND HIS EYES ARE LOWERED TO THE TABLE TOP OUT OF FRAME. ⚠️ "
      + "HIS MOUTH IS OPEN AND HIS BROWS ARE DRAWN IN. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt. ⚠️ WARM LIGHT COMES UP ONTO HIS FACE FROM THE LAMPS BELOW "
      + "FRAME AND THE ROOM BEHIND HIM IS BLACK.",
    u: ["“ခြေထောက်ကိုပဲ မြင်လိုက်တာ။ လူကိုတော့ မမြင်လိုက်ရဘူး…”",
      "ကိုဟန်ဇော်က ချက်ချင်း ရဲအောင်ဘက်ကို လှည့်ကြည့်တယ်။"] },

  { t: "You Were By the Pots", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["ကိုဟန်ဇော်", "ရဲအောင်", "သီဟ", "နန္ဒာ", "ဦးဘဦး"],
    g: "“အဲဒီအချိန်မှာ မင်းက အိုးတွေနားမှာ ရှိနေတာမဟုတ်လား?”",
    p: "Two shot at table height across the long table, holding Ko Han Zaw on one side and "
      + "Ye Aung on the other, both seated, both in profile and facing each other. ⚠️ BOTH ARE "
      + "COMPLETE IN FRAME AND BOTH FACES ARE LIT IDENTICALLY FROM BELOW BY THE LINE OF LAMPS "
      + "BETWEEN THEM. ⚠️ KO HAN ZAW HAS TURNED HIS WHOLE UPPER BODY TOWARDS THE OTHER MAN AND "
      + "HIS MOUTH IS OPEN. ⚠️ YE AUNG'S BROWS ARE DRAWN DOWN AND HIS MOUTH IS SHUT. ⚠️ A "
      + "WHITE ENAMEL PLATE OF RICE WITH A SPOON BESIDE IT STANDS ON THE TABLE IN FRONT OF "
      + "EACH OF THEM. ⚠️ THE ONE LONG TABLE CONTINUES PAST BOTH OF THEM AND THIHA, NANDA AND "
      + "U BA OO ARE SEATED IN THEIR OWN PLACES ALONG THAT SAME TABLE BEHIND THEM, DIM AND "
      + "SOFT-FOCUSED IN THE FALLING LAMPLIGHT.",
    u: ["“အဲဒီအချိန်မှာ မင်းက အိုးတွေနားမှာ ရှိနေတာမဟုတ်လား?”", "ရဲအောင်က မျက်မှောင်ကြုတ်လိုက်တယ်။",
      "“ဘာဆိုလိုတာလဲ?”"] },

  { t: "He Was Stopping You", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ကိုဟန်ဇော်"],
    g: "“မင်းက ဒေါ်ခင်မာ့အိုးကို လုနေတဲ့သူလေ။ မင်းခန့်ကလည်း မင်းကို တားနေတာ…”",
    p: "Close on Ko Han Zaw seated at the table, head-and-shoulders, lit hard from below by "
      + "the lamps. ⚠️ HE IS LEANING IN OVER THE TABLE EDGE AND HIS CHIN IS PUSHED FORWARD. ⚠️ "
      + "HIS MOUTH IS WIDE OPEN AND HIS EYES ARE FIXED ON SOMEBODY ACROSS THE TABLE PAST THE "
      + "LENS. ⚠️ THE STUBBLE ALONG HIS JAW AND THE OPEN BLUE-AND-WHITE CHECKED SHIRT OVER THE "
      + "WHITE VEST. ⚠️ ONE LAMP FLAME BURNS BRIGHT AND OUT OF FOCUS IN THE LOWER FRAME BESIDE "
      + "THE WHITE RIM OF HIS OWN PLATE OF RICE. ⚠️ BEHIND HIM THE ONE LONG TABLE CONTINUES "
      + "WITH ITS LINE OF RICE PLATES AND LAMPS RUNNING AWAY OUT OF FOCUS, AND THE ROOM BEYOND "
      + "IT IS BLACK.",
    u: ["“မင်းက ဒေါ်ခင်မာ့အိုးကို လုနေတဲ့သူလေ။ မင်းခန့်ကလည်း မင်းကို တားနေတာ…”",
      "ရဲအောင်က စားပွဲကို လက်နဲ့ရိုက်လိုက်တယ်။"] },

  { t: "A Hand Flat on the Teak", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table",
    hall: true,
    w: ["ရဲအောင်", "ဆွမ်းစားဆောင်"],
    g: "⚠️ **“ငါ ဒေါ်ခင်မာ့အိုးကို လုခဲ့တာ မှန်တယ်။ ဒါပေမယ့် မင်းခန့်ရဲ့အိုးကို ငါမကန်ခဲ့ဘူး!”**",
    p: "Close in and low across the table top, holding one open hand struck flat down on the "
      + "dark worn teak with the grey jacket cuff at the wrist, and nothing above the elbow in "
      + "frame. ⚠️ THE FINGERS ARE SPREAD AND THE PALM IS PRESSED HARD ONTO THE WOOD. ⚠️ A "
      + "CLAY OIL LAMP STANDS A HAND'S WIDTH AWAY AND ITS FLAME IS LEANING OVER FROM THE "
      + "MOVEMENT OF THE AIR. ⚠️ A WHITE ENAMEL PLATE OF RICE WITH A SPOON ACROSS IT SITS "
      + "BEHIND THE HAND AT THE EDGE OF FRAME. ⚠️ THE TABLE TOP AND THE HAND ARE BOTH CLEAN, "
      + "DRY AND WHOLE. Warm raking light, and the line of rice plates and lamps runs away out "
      + "of focus down the table beyond, with the seated others dim above it.",
    u: ["“ငါ ဒေါ်ခင်မာ့အိုးကို လုခဲ့တာ မှန်တယ်။ ဒါပေမယ့် မင်းခန့်ရဲ့အိုးကို ငါမကန်ခဲ့ဘူး!”",
      "ကိုဟန်ဇော်က ပြန်ပြောတယ်။", "“အဲဒါကို ဘယ်သူယုံမှာလဲ!”"] },

  { t: "Both of Them on Their Feet", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["ရဲအောင်", "ကိုဟန်ဇော်", "သီဟ", "နန္ဒာ", "သက်မွန်"],
    g: "နှစ်ယောက်သား ထရပ်လိုက်ကြတယ်။",
    p: "Two shot at chest height across the long table, holding Ye Aung on one side and Ko "
      + "Han Zaw on the other, ⚠️ BOTH NOW STANDING UPRIGHT BEHIND THEIR OWN STOOLS WITH THE "
      + "TABLE AND THE LINE OF LAMPS BETWEEN THEM. ⚠️ BOTH ARE COMPLETE IN FRAME, BOTH ARE "
      + "FACING EACH OTHER AND BOTH MOUTHS ARE OPEN. ⚠️ BOTH STOOLS HAVE BEEN PUSHED BACK AND "
      + "STAND CLEAR OF THE TABLE BEHIND THEM. ⚠️ THEIR FACES ARE LIT IDENTICALLY FROM BELOW. "
      + "⚠️ NEITHER OF THEM IS TOUCHING THE OTHER. ⚠️ THEIR TWO PLATES OF RICE STAND UNTOUCHED "
      + "ON THE TABLE BELOW THEM. ⚠️ ABOVE THEM THE ROOM GOES BLACK, AND BEHIND THEM THE ONE "
      + "LONG TABLE CONTINUES WITH THIHA, NANDA AND THET MON STILL SEATED IN THEIR OWN PLACES "
      + "ALONG THAT SAME TABLE, DIM AND SOFT-FOCUSED.",
    u: ["“မင်းကရော ဘာလို့ ငါ့ကိုပဲ စွပ်စွဲနေတာလဲ!”", "နှစ်ယောက်သား ထရပ်လိုက်ကြတယ်။",
      "ကျွန်တော် ချက်ချင်း ဝင်တားလိုက်တယ်။"] },

  { t: "We Are Only Spending the Clock", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“တော်ကြပါတော့! အချင်းချင်း ရန်ဖြစ်နေရင် အချိန်ပဲကုန်မယ်!”",
    p: "Close on Thiha standing at the table, head-and-shoulders, lit from below by the lamps. ⚠️ "
      + "HIS HEAD IS TURNED TO ONE SIDE AND HIS MOUTH IS WIDE OPEN ON A SHOUT. ⚠️ ONE OPEN PALM IS "
      + "RAISED INTO THE BOTTOM OF FRAME WITH THE FINGERS SPREAD. ⚠️ HIS EYES ARE HARD AND FIXED "
      + "OFF TO THE SIDE PAST THE EDGE OF FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. "
      + "The slate-grey shirt. Warm light up one side of his face, black behind him.",
    u: ["“တော်ကြပါတော့! အချင်းချင်း ရန်ဖြစ်နေရင် အချိန်ပဲကုန်မယ်!”",
      "ဒါပေမယ့် ကျွန်တော်ကိုယ်တိုင်လည်း ရဲအောင်ကို သံသယဝင်နေမိတယ်။"] },

  { t: "Three Deaths Lead Back to Him", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ရဲအောင်"],
    g: "လူသုံးယောက်ရဲ့သေဆုံးမှုနဲ့ သူက ဆက်စပ်နေတယ်။",
    p: "Close on Ye Aung standing behind his stool at the table, head-and-shoulders, seen "
      + "along the length of the table so that two lamp flames sit out of focus in the near "
      + "frame between camera and him. ⚠️ HE IS SQUARE TO CAMERA WITH HIS HEAD UP AND HIS "
      + "MOUTH SHUT. ⚠️ HIS EYES ARE STEADY AND LOOKING STRAIGHT BACK DOWN THE TABLE. ⚠️ THE "
      + "GREY ZIP JACKET AND THE NEATLY COMBED HAIR. ⚠️ HIS FACE IS LIT FROM BELOW IN EXACTLY "
      + "THE SAME WARM ORANGE AS EVERY OTHER FACE IN THIS ROOM. ⚠️ THE LINE OF RICE PLATES AND "
      + "LAMPS RUNS AWAY DOWN THE TABLE BETWEEN CAMERA AND HIM AND THE ROOM BEYOND IT IS BLACK.",
    u: ["ဘာလို့လဲဆိုတော့ ပထမပွဲတုန်းက ဒေါ်ခင်မာ့အိုးကို အတင်းဆွဲပြီး ခွဲဖို့ ကြိုးစားခဲ့တာ သူပဲ။",
      "ပြီးတော့ ဒုတိယပွဲမှာလည်း ဖြိုးဝေနဲ့ ကိုထွန်းမြတ်ကို သူကိုယ်တိုင် ဖမ်းခဲ့တာ။",
      "လူသုံးယောက်ရဲ့သေဆုံးမှုနဲ့ သူက ဆက်စပ်နေတယ်။"] },

  /* ── အခန်း ၃ · နန္ဒာ့အမှတ်တရ ────────────────────── */

  { t: "Is That the Same Thing", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "အဲဒါနဲ့ပဲ သူက မင်းခန့်ကို သတ်ခဲ့သူလို့ သတ်မှတ်လို့ရမလား?",
    p: "Close on Thiha seated again at the table, head-and-shoulders, lit from below. ⚠️ HIS EYES "
      + "ARE OPEN AND UNFOCUSED, HELD ON NOTHING IN PARTICULAR BESIDE THE LENS. ⚠️ HIS MOUTH IS "
      + "SHUT AND HIS BROWS ARE DRAWN SLIGHTLY TOGETHER. ⚠️ ONE HAND RESTS CURLED ON THE TABLE "
      + "EDGE IN THE BOTTOM OF FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The "
      + "slate-grey shirt. Warm light low on his face, black behind.",
    u: ["ဒါပေမယ့်…", "အဲဒါနဲ့ပဲ သူက မင်းခန့်ကို သတ်ခဲ့သူလို့ သတ်မှတ်လို့ရမလား?",
      "အဲဒီအချိန် နန္ဒာက တိုးတိုးပြောတယ်။"] },

  { t: "I Remember Something", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["နန္ဒာ"],
    g: "“ပထမပွဲမှာ မင်းခန့်ရဲ့အိုး မကွဲခင်… ကျွန်မ သက်မွန်အစ်မကို မြင်ခဲ့တယ်…”",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below by the lamps. ⚠️ SHE "
      + "IS LOOKING DOWN AND SLIGHTLY TO ONE SIDE AT THE TABLE TOP OUT OF FRAME AND HER MOUTH IS "
      + "OPEN ON A QUIET SENTENCE. ⚠️ HER BROWS ARE DRAWN IN THE WAY SOMEBODY FROWNS WHILE "
      + "REMEMBERING. ⚠️ THE LOW TIDY PONYTAIL AND THE DEEP TEAL-GREEN BLOUSE. ⚠️ ONE LAMP FLAME "
      + "STANDS OUT OF FOCUS AT THE EDGE OF FRAME IN FRONT OF HER. Black behind her shoulders.",
    u: ["“ကျွန်မ တစ်ခုသတိရတယ်…”", "အားလုံး သူ့ဘက်ကို လှည့်ကြည့်ကြတယ်။",
      "“ပထမပွဲမှာ မင်းခန့်ရဲ့အိုး မကွဲခင်… ကျွန်မ သက်မွန်အစ်မကို မြင်ခဲ့တယ်…”"] },

  { t: "Me", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ကျွန်မကို?”**",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below by the lamps. ⚠️ "
      + "HER HEAD HAS COME UP SHARPLY AND SHE IS LOOKING STRAIGHT ACROSS THE TABLE PAST THE LENS. "
      + "⚠️ HER EYES ARE WIDE AND HER MOUTH IS OPEN ON TWO WORDS. ⚠️ HER HAIR IS COILED UP INTO THE "
      + "ROUND KNOT AT THE BACK OF HER HEAD AND THE TWO SOFT PATCHES OF THANAKA ARE ON HER CHEEKS. "
      + "⚠️ THE DARK MAROON-RED BLOUSE. ⚠️ WARM ORANGE COMES UP ONTO HER FACE FROM BELOW AND THE "
      + "ROOM BEHIND HER IS BLACK.",
    u: ["သက်မွန်က ချက်ချင်း ခေါင်းမော့လာတယ်။", "“ကျွန်မကို?”", "နန္ဒာက ခေါင်းညိတ်တယ်။"] },

  { t: "Towards the Zayat Post", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["နန္ဒာ", "သက်မွန်", "သီဟ", "ဦးဘဦး", "ကိုဟန်ဇော်"],
    g: "“ဟုတ်တယ်။ အစ်မက ဇရပ်တိုင်ဘက်ကို လျှောက်သွားနေခဲ့တာ…”",
    p: "Two shot at table height across the long table, holding Nanda on one side and Thet "
      + "Mon on the other, both seated, both in profile and facing each other across the "
      + "lamps. ⚠️ BOTH ARE COMPLETE IN FRAME AND BOTH FACES ARE LIT IDENTICALLY FROM BELOW. "
      + "⚠️ NANDA'S MOUTH IS OPEN AND HER EYES ARE STEADY. ⚠️ THET MON'S CHIN HAS DROPPED AND "
      + "HER MOUTH IS SLIGHTLY OPEN. ⚠️ TWO WHITE ENAMEL PLATES OF RICE AND THREE LAMP FLAMES "
      + "STAND ON THE TABLE BETWEEN THEM. ⚠️ THE ONE LONG TABLE CONTINUES PAST BOTH OF THEM "
      + "AND THIHA, U BA OO AND KO HAN ZAW ARE SEATED IN THEIR OWN PLACES ALONG THAT SAME "
      + "TABLE BEHIND THEM, DIM AND SOFT-FOCUSED.",
    u: ["“ဟုတ်တယ်။ အစ်မက ဇရပ်တိုင်ဘက်ကို လျှောက်သွားနေခဲ့တာ…”", "သက်မွန်ရဲ့မျက်နှာ ပျက်သွားတယ်။",
      "“ကျွန်မက ဒေါ်ခင်မာကို ကူညီဖို့ သွားတာပါ!”"] },

  { t: "I Am Not Saying You Did Anything", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["နန္ဒာ"],
    g: "“ကျွန်မလည်း အစ်မက တစ်ခုခုလုပ်ခဲ့တယ်လို့ မပြောပါဘူး…”",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below. ⚠️ HER HEAD IS "
      + "TILTED SLIGHTLY AND HER EYES ARE SOFT AND HELD ON SOMEBODY ACROSS THE TABLE PAST THE "
      + "LENS. ⚠️ ONE OPEN HAND HAS COME UP INTO THE BOTTOM OF FRAME, PALM OUT AND LOW, THE "
      + "WRISTWATCH VISIBLE ON THE INSIDE OF HER WRIST. ⚠️ HER MOUTH IS OPEN ON A QUIET SENTENCE. "
      + "⚠️ THE TEAL-GREEN BLOUSE AND THE LOW PONYTAIL. Warm light from the lamps below, black "
      + "behind.",
    u: ["နန္ဒာက ပြန်ပြောတယ်။", "“ကျွန်မလည်း အစ်မက တစ်ခုခုလုပ်ခဲ့တယ်လို့ မပြောပါဘူး…”",
      "ဒါပေမယ့် သက်မွန်က စိတ်လှုပ်ရှားနေတယ်။"] },

  { t: "How Could Anybody Remember", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“ဘယ်သူ ဘယ်မှာရှိလဲဆိုတာ ဘယ်လိုမှတ်မိမှာလဲ!” — သူ့မျက်နှာမှာ ချွေးတွေ ပြန်နေတယ်။",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit hard from below by the "
      + "lamps. ⚠️ SHE IS LEANING FORWARD AND HER MOUTH IS WIDE OPEN AND SQUARE. ⚠️ A FILM "
      + "OF SWEAT STANDS ON HER FOREHEAD AND ALONG HER TEMPLES AND CATCHES THE LAMPLIGHT. ⚠️ HER "
      + "EYES ARE WIDE AND MOVING. ⚠️ LOOSE STRANDS HAVE COME DOWN FROM THE ROUND KNOT OF HER "
      + "HAIR. ⚠️ THE THANAKA PATCHES AND THE MAROON-RED BLOUSE. Warm orange up her face, black "
      + "behind her.",
    u: ["“အဲဒီအချိန်မှာ အားလုံး ရုန်းရင်းဆန်ခတ် ဖြစ်နေတာလေ။ ဘယ်သူ ဘယ်မှာရှိလဲဆိုတာ ဘယ်လိုမှတ်မိမှာလဲ!”",
      "ကျွန်တော် သက်မွန်ကို ကြည့်လိုက်တယ်။", "သူ့မျက်နှာမှာ ချွေးတွေ ပြန်နေတယ်။"] },

  { t: "Her Hands in Her Lap", l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "လက်နှစ်ဖက်ကိုလည်း ပေါင်ပေါ်မှာ တင်းတင်းဆုပ်ထားတယ်။",
    p: "Close in and above on two hands held together in a lap over a brown acheik-patterned "
      + "htamein, the rest of the body out of frame. ⚠️ BOTH HANDS ARE SHUT INTO FISTS WITH ONE "
      + "GRIPPING THE OTHER AND THE KNUCKLES PALE WHERE THEY PRESS. ⚠️ ONE PLAIN SILVER BANGLE "
      + "SITS ON THE RIGHT WRIST. ⚠️ THE CUFFS OF A DARK MAROON-RED LONG-SLEEVED BLOUSE COME DOWN "
      + "TO THE WRISTS. ⚠️ THE EDGE OF A WOODEN STOOL AND A STRIP OF DARK TEAK FLOOR SHOW BELOW. "
      + "⚠️ THE SKIN IS WARM AND WHOLE. Low warm light from one side, deep shadow in the lap.",
    u: ["လက်နှစ်ဖက်ကိုလည်း ပေါင်ပေါ်မှာ တင်းတင်းဆုပ်ထားတယ်။", "သူ အရမ်းကြောက်နေတယ်။",
      "ဒါပေမယ့် အခုအခြေအနေမှာ ကြောက်နေတာကပဲ အပြစ်ရှိတယ်ဆိုတဲ့ သက်သေမဟုတ်ဘူး။"] },

  { t: "Who Else Was There", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["နန္ဒာ"],
    g: "“ရဲအောင်၊ မင်းခန့်၊ ဒေါ်ခင်မာ… ပြီးတော့ သက်မွန်အစ်မ…”",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below. ⚠️ SHE IS LOOKING "
      + "SLIGHTLY UPWARD AND OFF TO ONE SIDE PAST THE LENS AND HER MOUTH IS OPEN. ⚠️ ONE HAND IS "
      + "RAISED INTO THE LOWER FRAME WITH TWO FINGERS EXTENDED, COUNTING. ⚠️ HER BROWS ARE DRAWN "
      + "IN AND HER EYES ARE STILL. ⚠️ THE LOW PONYTAIL, THE WRISTWATCH, THE TEAL-GREEN BLOUSE. "
      + "⚠️ ONE LAMP FLAME SITS OUT OF FOCUS IN THE LOWER CORNER. Black behind her.",
    u: ["ကျွန်တော် နန္ဒာ့ကို မေးလိုက်တယ်။", "“အဲဒီအချိန်မှာ တခြားဘယ်သူတွေရှိသေးလဲ?”",
      "“ရဲအောင်၊ မင်းခန့်၊ ဒေါ်ခင်မာ… ပြီးတော့ သက်မွန်အစ်မ…”"] },

  { t: "U Ba Oo As Well, I Think", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["နန္ဒာ"],
    g: "⚠️ **“ဦးဘဦးလည်း ရှိတယ်ထင်တယ်…”**",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below. ⚠️ HER EYES HAVE "
      + "COME BACK DOWN AND ARE NOW LOOKING STRAIGHT ALONG THE TABLE TOWARDS THE FAR END, PAST THE "
      + "EDGE OF FRAME. ⚠️ HER MOUTH IS HALF OPEN AND HER HEAD HAS STOPPED MOVING. ⚠️ ONE HAND "
      + "RESTS FLAT ON THE TABLE EDGE IN THE BOTTOM OF FRAME. ⚠️ THE TEAL-GREEN BLOUSE AND THE LOW "
      + "PONYTAIL. ⚠️ WARM LAMPLIGHT FROM BELOW AND BLACK BEHIND HER.",
    u: ["နန္ဒာ ခဏစဉ်းစားလိုက်တယ်။", "“ဦးဘဦးလည်း ရှိတယ်ထင်တယ်…”",
      "အားလုံး ဦးဘဦးဘက်ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  /* ── အခန်း ၄ · ဘာမှမမြင်ဘူး ─────────────────────── */

  { t: "The Old Man at the End", l: "ဆွမ်းစားဆောင်", k: "end", tm: "table",
    hall: true, plates: true,
    w: ["ဦးဘဦး", "သီဟ", "နန္ဒာ", "သက်မွန်"],
    g: "ဦးဘဦးက စားပွဲအဆုံးမှာ ခေါင်းငုံ့ပြီး ထိုင်နေတယ်။",
    p: "At table height from one side, holding U Ba Oo seated alone on the last stool at the "
      + "far end of the long table, the table top running away in front of him towards camera "
      + "with its line of rice plates, spoons and lamps along it and Thiha, Nanda and Thet Mon "
      + "seated in their own places down both sides, dim and soft-focused. ⚠️ HIS HEAD IS "
      + "BOWED AND HIS EYES ARE DOWN ON THE WHITE ENAMEL PLATE OF RICE IN FRONT OF HIM. ⚠️ "
      + "BOTH HANDS REST ON THE TABLE ON EITHER SIDE OF THE PLATE. ⚠️ HIS FULL WHITE HAIR IS "
      + "COMBED BACK AND THE OFF-WHITE TAIKPON JACKET IS BUTTONED. ⚠️ ONE LAMP BURNS ON THE "
      + "TABLE A LITTLE WAY IN FRONT OF HIM AND LIGHTS HIM FROM BELOW. ⚠️ THE WALL AND THE END "
      + "OF THE ROOM BEHIND HIM ARE SOLID BLACK.",
    u: ["ဦးဘဦးက စားပွဲအဆုံးမှာ ခေါင်းငုံ့ပြီး ထိုင်နေတယ်။", "သူ့ရှေ့က ထမင်းပန်းကန်ကိုပဲ စိုက်ကြည့်နေတယ်။",
      "ကျွန်တော် မေးလိုက်တယ်။"] },

  { t: "What Did You See, Uncle", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“ဦးလေး… အဲဒီအချိန်မှာ ဘာတွေမြင်ခဲ့လဲ?”",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit from below. ⚠️ HIS HEAD "
      + "IS TURNED TO LOOK STRAIGHT ALONG THE TABLE TOWARDS THE FAR END, OFF TO ONE SIDE OF "
      + "THE LENS. ⚠️ HIS MOUTH IS OPEN ON A QUESTION AND HIS EYES ARE PATIENT AND STEADY. ⚠️ "
      + "THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ A ROW OF SMALL "
      + "LAMP FLAMES AND THE WHITE RIMS OF THE RICE PLATES RUN OUT OF FOCUS ALONG THE BOTTOM "
      + "OF FRAME BESIDE HIM. ⚠️ BEHIND HIM THE ONE LONG TABLE CONTINUES WITH ITS LINE OF RICE "
      + "PLATES AND LAMPS RUNNING AWAY OUT OF FOCUS, AND THE ROOM BEYOND IT IS BLACK.",
    u: ["“ဦးလေး… အဲဒီအချိန်မှာ ဘာတွေမြင်ခဲ့လဲ?”", "သူက ခေါင်းမော့လာတယ်။"] },

  { t: "I Saw Nothing", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ဦးဘဦး"],
    g: "“ငါ… ဘာမှမမြင်ဘူး…” — ဒါပေမယ့် သူ့အသံက တုန်နေတယ်။",
    p: "Close on U Ba Oo seated at the end of the table, head-and-shoulders, lit from below by the "
      + "lamp in front of him. ⚠️ HIS HEAD HAS COME UP AND HE IS LOOKING STRAIGHT DOWN THE TABLE "
      + "PAST THE LENS. ⚠️ HIS MOUTH IS OPEN AND HIS LOWER LIP IS LOOSE. ⚠️ HIS EYES ARE CLEAR AND "
      + "STEADY BUT HIS CHIN IS NOT QUITE STILL. ⚠️ THE DEEP VERTICAL LINES DOWN HIS LONG NARROW "
      + "FACE AND THE FULL WHITE HAIR COMBED BACK. ⚠️ THE BUTTONED OFF-WHITE TAIKPON JACKET. Warm "
      + "orange up into his face, black behind his head.",
    u: ["“ငါ… ဘာမှမမြင်ဘူး…”", "ဒါပေမယ့် သူ့အသံက တုန်နေတယ်။"] },

  { t: "He Knows Something", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "ဦးဘဦးက တစ်ခုခု သိနေသလိုပဲ။",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit from below. ⚠️ HIS HEAD IS "
      + "STILL TURNED TOWARDS THE FAR END OF THE TABLE AND HIS EYES ARE NARROWED SLIGHTLY AND "
      + "FIXED. ⚠️ HIS MOUTH IS SHUT AND HIS JAW IS SET. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS "
      + "VISIBLE. The slate-grey shirt. ⚠️ THE NEAREST LAMP FLAME IS LARGE AND OUT OF FOCUS IN THE "
      + "LOWER CORNER OF FRAME. ⚠️ THE ROOM BEHIND HIM IS SOLID BLACK.",
    u: ["ကျွန်တော် တစ်ခုခု ထူးဆန်းနေတယ်လို့ ခံစားလိုက်ရတယ်။", "ဦးဘဦးက တစ်ခုခု သိနေသလိုပဲ။"] },

  /* ── အခန်း ၅ · ထမင်းတွေ လျော့သွားတယ် ────────────── */

  { t: "Jwut Jwut", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "⚠️ **ဂျွတ်… ဂျွတ်…** — ထူးဆန်းတဲ့အသံတစ်သံ ကြားလိုက်ရတယ်။",
    p: "At table height square to the tenth stool and the plate in front of it. ⚠️ THE STOOL HAS "
      + "COME FORWARD AGAIN AND NOW STANDS PUSHED RIGHT IN TIGHT AGAINST THE TABLE EDGE. ⚠️ ITS "
      + "SEAT IS BARE AND THE WORN TEAK OF IT CATCHES THE LAMPLIGHT. ⚠️ TWO SHORT PALE SCRAPE "
      + "MARKS SHOW ON THE DARK FLOOR PLANKS BEHIND ITS BACK LEGS WHERE THE WOOD HAS DRAGGED. ⚠️ "
      + "THE PLATE ON THE TABLE ABOVE IT IS IN FRAME AT THE TOP. ⚠️ THE AIR ABOVE AND AROUND THE "
      + "STOOL IS PLAIN AND EMPTY. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["အဲဒီအချိန်—", "ဂျွတ်… ဂျွတ်…", "ထူးဆန်းတဲ့အသံတစ်သံ ကြားလိုက်ရတယ်။",
      "အားလုံး လွတ်နေတဲ့ထိုင်ခုံဘက်ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "Lower Than It Was", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "plate", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ထမင်းပန်းကန်", "ဆွမ်းစားဆောင်"],
    g: "⚠️ **ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားနေတယ်။ တစ်ယောက်ယောက် စားနေသလိုပဲ။**",
    p: "Straight down on the same white enamel plate in front of the empty stool, filling most of "
      + "the frame on the dark teak. ⚠️ THE RICE IS DOWN TO A LOW BROKEN RIDGE ACROSS ONE SIDE OF "
      + "THE PLATE AND HALF THE ENAMEL BASE IS NOW SHOWING, pale and crazed, with a few loose "
      + "grains scattered on the bare part. ⚠️ THE WORN METAL SPOON LIES EXACTLY WHERE IT WAS "
      + "LAID, CLEAN AND DRY. ⚠️ THE CHIPPED DARK-BLUE RIM RUNS ROUND THE EDGE. ⚠️ LAMPLIGHT "
      + "ACROSS THE PLATE FROM ONE SIDE. ⚠️ NO HAND AND NOBODY IS IN FRAME.",
    u: ["မင်းခန့်ရဲ့ထမင်းပန်းကန်ထဲမှာ ထမင်းတွေ တဖြည်းဖြည်း လျော့သွားနေတယ်။",
      "တစ်ယောက်ယောက် စားနေသလိုပဲ။", "ပြီးတော့ ထိုင်ခုံဆီက အသံတစ်သံ ထွက်လာတယ်။"] },

  { t: "He Is Sitting at This Table", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat",
    tm: "table", hall: true, seat: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **“ငါ့ကို သတ်ခဲ့တဲ့သူ… ဒီစားပွဲမှာ ထိုင်နေတယ်…”**",
    p: "At table height square to the tenth stool, held very close so the bare seat fills "
      + "the lower half of frame and the edge of the table, the white enamel plate of rice "
      + "standing at that place and one lamp flame cross the top. ⚠️ THE SEAT IS WORN TEAK, "
      + "DRY AND COMPLETELY BARE, AND THE GRAIN RUNS ACROSS IT CLEARLY. ⚠️ THE LAMP FLAME "
      + "ABOVE IT BURNS SMALL AND PERFECTLY STEADY. ⚠️ THE SPACE DIRECTLY ABOVE THE SEAT IS "
      + "ORDINARY LAMPLIT AIR AND THE BLACK BEYOND IT IS FLAT AND FEATURELESS. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE AND NOTHING IS CASTING A SHADOW ONTO THAT SEAT.",
    u: ["“ငါ့ကို သတ်ခဲ့တဲ့သူ…”", "ကျွန်တော်တို့ အသက်ရှူတောင် မရှူရဲတော့ဘူး။",
      "“ဒီစားပွဲမှာ ထိုင်နေတယ်…”"] },

  { t: "Nine Who Did Not Breathe", l: "ဆွမ်းစားဆောင်", k: "across", tm: "table",
    hall: true, count: true,
    w: ["သက်မွန်", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်"],
    g: "သက်မွန်က ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။",
    p: "At table height from one side of the long table, holding ⚠️ FIVE PEOPLE SEATED ALONG "
      + "THE FAR SIDE OF IT, each one complete, separated by clear space and unoccluded: Thet "
      + "Mon in maroon-red, Nanda in teal-green, U Ba Oo in the off-white taikpon, Thazin in "
      + "powder-blue, May Zin in the white blouse and spectacles. ⚠️ EVERY ONE OF THEM IS "
      + "TURNED TOWARDS THE SAME POINT OFF TO ONE SIDE OF FRAME AND EVERY FACE IS STILL. ⚠️ "
      + "THET MON HAS ONE HAND PRESSED FLAT OVER HER OWN MOUTH. ⚠️ A WHITE ENAMEL PLATE OF "
      + "RICE STANDS ON THE TABLE IN FRONT OF EACH OF THE FIVE. ⚠️ THE LINE OF LAMPS RUNS "
      + "ALONG THE BOTTOM OF FRAME AND LIGHTS ALL FIVE FACES IDENTICALLY FROM BELOW.",
    u: ["သက်မွန်က ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။", "ရုပ်သေးရဲ့အသံ ထပ်ထွက်လာတယ်။"] },

  { t: "Ten Minutes Remain", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "doors", tm: "table",
    hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **“အချိန် ဆယ်မိနစ် ကျန်ရှိပါသည်…”**",
    p: "At chest height inside the hall, square to the tall shut timber doors at the end of "
      + "it, further back than before so that the last two stools and the end of the table "
      + "come into the bottom of frame with their two white plates of rice and one lamp still "
      + "standing on it. ⚠️ BOTH DOOR LEAVES ARE SHUT AND THE IRON BAR BRACKETS ACROSS THEM "
      + "ARE ORANGE WITH RUST. ⚠️ THE LAMPLIGHT FROM THE TABLE REACHES ONLY THE LOWER PART OF "
      + "THE DOORS AND THE REST OF THEM GOES UP INTO BLACK. ⚠️ THE TEAK FLOOR IN FRONT OF THEM "
      + "IS BARE AND DRY. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["“အချိန် ဆယ်မိနစ် ကျန်ရှိပါသည်…”", "အားလုံး ထိတ်လန့်သွားကြတယ်။",
      "ဆယ်မိနစ်ပဲ ကျန်တော့တယ်။"] },

  { t: "And Still No Name", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "တရားခံကို အခုထိ မသိသေးဘူး။",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit from below. ⚠️ HIS EYES ARE "
      + "MOVING ACROSS THE FACES OPPOSITE HIM, OFF TO ONE SIDE OF THE LENS, AND HIS HEAD IS "
      + "TURNING SLIGHTLY WITH THEM. ⚠️ HIS MOUTH IS SHUT AND HIS BROWS ARE DRAWN DOWN. ⚠️ THE "
      + "SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Warm orange low on his "
      + "face, black behind his head and shoulders.",
    u: ["တရားခံကို အခုထိ မသိသေးဘူး။",
      "အဲဒီအချိန်မှာ ကိုဟန်ဇော်က ရဲအောင်ကို လက်ညှိုးထိုးလိုက်တယ်။"] },

  /* ── အခန်း ၆ · လက်ညှိုးထိုး ──────────────────────── */

  { t: "I Say It Is Ye Aung", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["ကိုဟန်ဇော်"],
    g: "⚠️ **“ငါတော့ ရဲအောင်ပဲလို့ ထင်တယ်!”**",
    p: "Close on Ko Han Zaw seated at the table, head-and-shoulders, lit hard from below by the "
      + "lamps. ⚠️ ONE ARM IS RAISED ACROSS THE LOWER FRAME WITH THE INDEX FINGER EXTENDED AND "
      + "POINTING OFF TO ONE SIDE PAST THE EDGE OF FRAME. ⚠️ HIS HEAD IS TURNED THE SAME WAY AND "
      + "HIS MOUTH IS WIDE OPEN. ⚠️ THE STUBBLE ALONG HIS JAW AND THE OPEN CHECKED SHIRT OVER THE "
      + "WHITE VEST. ⚠️ HIS FACE IS LIT IN THE SAME WARM ORANGE AS EVERY OTHER FACE AT THIS TABLE. "
      + "Black behind him.",
    u: ["“ငါတော့ ရဲအောင်ပဲလို့ ထင်တယ်!”", "ရဲအောင်က ချက်ချင်း ထရပ်လိုက်တယ်။",
      "“မင်းက ငါ့ကို တမင်စွပ်စွဲနေတာပဲ!”"] },

  { t: "Everybody Saw You", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["ရဲအောင်", "ကိုဟန်ဇော်", "သီဟ", "နန္ဒာ", "ဦးဘဦး"],
    g: "“မင်းကရော ဒုတိယပွဲမှာ ထွန်းမြတ်ကို ငါ့ဆီ ထိုးကျွေးခဲ့တာ မဟုတ်ဘူးလား!”",
    p: "Two shot at chest height across the long table, Ye Aung standing on one side and Ko "
      + "Han Zaw seated on the other, both complete in frame and facing each other over the "
      + "lamps. ⚠️ YE AUNG IS UPRIGHT WITH BOTH HANDS ON THE TABLE EDGE AND HIS MOUTH WIDE "
      + "OPEN. ⚠️ KO HAN ZAW HAS LEANED BACK ON HIS STOOL WITH HIS CHIN DOWN AND HIS MOUTH "
      + "SHUT. ⚠️ BOTH FACES ARE LIT IDENTICALLY FROM BELOW BY THE SAME ROW OF FLAMES. ⚠️ TWO "
      + "WHITE ENAMEL PLATES OF RICE STAND ON THE TABLE BETWEEN THEM. ⚠️ THE ONE LONG TABLE "
      + "CONTINUES PAST BOTH OF THEM AND THIHA, NANDA AND U BA OO ARE SEATED IN THEIR OWN "
      + "PLACES ALONG THAT SAME TABLE BEHIND THEM, DIM AND SOFT-FOCUSED.",
    u: ["“မင်း ပထမပွဲမှာ လူသတ်ဖို့ ကြိုးစားခဲ့တာ အားလုံးမြင်တယ်!”",
      "“မင်းကရော ဒုတိယပွဲမှာ ထွန်းမြတ်ကို ငါ့ဆီ ထိုးကျွေးခဲ့တာ မဟုတ်ဘူးလား!”"] },

  { t: "Nothing Left to Say", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ကိုဟန်ဇော်"],
    g: "ဒီတစ်ခါတော့ သူ့မှာ ပြန်ပြောစရာ မရှိတော့ဘူး။",
    p: "Close on Ko Han Zaw seated at the table, head-and-shoulders, lit from below. ⚠️ HIS MOUTH "
      + "IS SHUT AND PRESSED THIN AND HIS EYES ARE DOWN ON THE TABLE TOP OUT OF FRAME. ⚠️ HIS HEAD "
      + "HAS DROPPED AND HIS SHOULDERS HAVE COME DOWN. ⚠️ THE STUBBLE ALONG HIS JAW IS CLEAR IN "
      + "THE LOW LIGHT AND HIS WEATHERED FACE IS ORDINARY AND WARM IN COLOUR. ⚠️ THE OPEN CHECKED "
      + "SHIRT AND THE WHITE VEST. ⚠️ ONE LAMP FLAME SITS OUT OF FOCUS IN THE LOWER FRAME. Black "
      + "behind him.",
    u: ["ကိုဟန်ဇော် တိတ်သွားတယ်။", "ဒီတစ်ခါတော့ သူ့မှာ ပြန်ပြောစရာ မရှိတော့ဘူး။",
      "ကျွန်တော် ရဲအောင်ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "He Was Right", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "ကိုဟန်ဇော်ကလည်း တခြားသူကို သတ်နိုင်တဲ့လူပဲ။",
    p: "Close on Thiha seated at the table, head-and-shoulders, lit from below. ⚠️ HIS HEAD IS "
      + "TURNED PART WAY ACROSS FRAME AND HIS EYES ARE HALF LOWERED. ⚠️ HIS "
      + "MOUTH IS SHUT AND HIS FACE IS STILL. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. ⚠️ "
      + "ONE HAND IS ON THE TABLE EDGE AT THE BOTTOM OF FRAME WITH THE FINGERS LOOSE. The "
      + "slate-grey shirt. Warm orange from the lamps below, black behind.",
    u: ["သူ့စကားက မှန်တယ်။", "ကိုဟန်ဇော်က ဒုတိယပွဲမှာ ထွန်းမြတ်ရဲ့နာမည်ကို တမင်အော်ခေါ်ခဲ့တာ။",
      "ကိုဟန်ဇော်ကလည်း တခြားသူကို သတ်နိုင်တဲ့လူပဲ။"] },

  { t: "Or Neither of Them", l: "ဆွမ်းစားဆောင်", k: "across", tm: "table",
    hall: true, count: true,
    w: ["ရဲအောင်", "ကိုဟန်ဇော်", "ဒေါ်ခင်မာ", "သဇင်"],
    g: "ကျွန်တော်တို့ သံသယဝင်နေတဲ့သူ နှစ်ယောက်လုံး မဟုတ်ဘူးလား?",
    p: "At table height from one side, holding ⚠️ FOUR PEOPLE SEATED ALONG THE FAR SIDE OF THE "
      + "TABLE, each one complete, separated by clear space and unoccluded: Ye Aung in the grey zip "
      + "jacket, Ko Han Zaw in the checked shirt, Daw Khin Ma in mustard-yellow, Thazin in "
      + "powder-blue. ⚠️ ALL FOUR ARE FACING FORWARD AND ALL FOUR MOUTHS ARE SHUT. ⚠️ NO TWO OF "
      + "THEM ARE LOOKING IN THE SAME DIRECTION. ⚠️ FOUR WHITE ENAMEL PLATES STAND ON THE TABLE IN "
      + "FRONT OF THEM. ⚠️ THE LINE OF LAMPS ALONG THE BOTTOM OF FRAME LIGHTS ALL FOUR FACES THE "
      + "SAME WAY. ⚠️ BLACK BEHIND ALL OF THEM.",
    u: ["ဒါပေမယ့် ဒီနှစ်ယောက်ထဲက ဘယ်သူက မင်းခန့်ရဲ့အိုးကို ကန်ခဲ့တာလဲ?", "ဒါမှမဟုတ်…",
      "ကျွန်တော်တို့ သံသယဝင်နေတဲ့သူ နှစ်ယောက်လုံး မဟုတ်ဘူးလား?"] },

  /* ── အခန်း ၇ · ပြတင်းပေါက် ───────────────────────── */

  { t: "I Want to Look at Something", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“ကျွန်တော် တစ်ခု သွားကြည့်ချင်တယ်…”",
    p: "Close on Thiha now standing beside the table, head-and-shoulders, lit from below by "
      + "the lamps. ⚠️ HE IS UPRIGHT AND HIS HEAD IS UP, AND HIS EYES ARE LOOKING PAST THE "
      + "CAMERA TOWARDS SOMETHING AT THE FAR END OF THE ROOM. ⚠️ HIS MOUTH IS OPEN ON A "
      + "SENTENCE. ⚠️ THE BARE TOP OF HIS OWN STOOL AND HIS OWN PLATE OF RICE ON THE TABLE ARE "
      + "JUST VISIBLE BESIDE HIS HIP AT THE EDGE OF FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW "
      + "IS VISIBLE. The slate-grey shirt tucked into black trousers. ⚠️ BEHIND HIM THE ONE "
      + "LONG TABLE CONTINUES WITH ITS LINE OF RICE PLATES AND LAMPS RUNNING AWAY OUT OF "
      + "FOCUS, AND THE ROOM BEYOND IT IS BLACK.",
    u: ["အဲဒီအချိန်မှာ ကျွန်တော် ထိုင်ခုံကနေ ထလိုက်တယ်။", "“ကျွန်တော် တစ်ခု သွားကြည့်ချင်တယ်…”",
      "နန္ဒာက မေးတယ်။", "“ဘာကိုလဲ?”"] },

  { t: "Where the Pot Broke", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["သီဟ", "ရဲအောင်", "နန္ဒာ", "သက်မွန်", "ဦးဘဦး"],
    g: "“ပထမပွဲမှာ မင်းခန့်ရဲ့အိုး ကွဲသွားတဲ့နေရာ…”",
    p: "Two shot at chest height beside the long table, Thiha standing on one side of frame "
      + "and Ye Aung seated on the other, both complete and both lit from below by the lamps "
      + "on the table between them. ⚠️ THIHA IS FACING AWAY DOWN THE ROOM WITH HIS HEAD TURNED "
      + "BACK OVER HIS SHOULDER. ⚠️ YE AUNG HAS TURNED ON HIS STOOL AND IS LOOKING OFF TOWARDS "
      + "THE SHUT DOORS AT THE EDGE OF FRAME. ⚠️ BOTH MOUTHS ARE OPEN. ⚠️ THE TABLE, THE WHITE "
      + "PLATES OF RICE AND THE LAMPS RUN ACROSS THE LOWER FRAME BETWEEN THEM. ⚠️ ABOVE THEM "
      + "THE ROOM GOES BLACK, AND BEHIND THEM NANDA, THET MON AND U BA OO ARE STILL SEATED IN "
      + "THEIR OWN PLACES ALONG THAT SAME TABLE, DIM AND SOFT-FOCUSED.",
    u: ["“ပထမပွဲမှာ မင်းခန့်ရဲ့အိုး ကွဲသွားတဲ့နေရာ…”", "ရဲအောင်က တံခါးဘက်ကို ကြည့်တယ်။",
      "“တံခါးပိတ်ထားတယ်လေ…”"] },

  { t: "It Did Not Open", l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table", hall: true,
    w: ["သီဟ", "ဆွမ်းစားဆောင်"],
    g: "ကျွန်တော် တံခါးကို တွန်းကြည့်လိုက်တယ်။ မပွင့်ဘူး။",
    p: "Close in on the shut timber doors at shoulder height, holding two hands pressed flat "
      + "against them and the slate-grey sleeves coming into frame, nothing above the elbows. ⚠️ "
      + "THE ARMS ARE STRAIGHT AND LOCKED AND THE FINGERS ARE SPREAD WIDE ON THE DARK TEAK. ⚠️ THE "
      + "LINE WHERE THE TWO LEAVES MEET RUNS DOWN THE FRAME BETWEEN THE HANDS AND IS TIGHT SHUT. "
      + "⚠️ AN IRON STRAP AND TWO ROUND STUDS CROSS THE WOOD BESIDE THEM, ORANGE WITH RUST. ⚠️ THE "
      + "TIMBER IS DRY, GREY AND UNMOVED. Warm light raking from behind camera, black at the edges.",
    u: ["ကျွန်တော် တံခါးကို တွန်းကြည့်လိုက်တယ်။", "မပွင့်ဘူး။"] },

  { t: "A Shutter Opens by Itself", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "shutter",
    tm: "table", hall: true,
    w: ["ဆွမ်းစားဆောင်", "ရွာလယ်ဇရပ်"],
    g: "⚠️ **ပြတင်းပေါက်တစ်ခု အလိုလို ပွင့်သွားတယ်။** — အပြင်ဘက်မှာ ဇရပ်ကြီးကို မြင်ရတယ်။",
    p: "At chest height square to one shuttered opening in the hall wall. ⚠️ THE TIMBER SHUTTER "
      + "STANDS WIDE OPEN AGAINST THE PLANKING BESIDE IT AND THE OPENING IS CLEAR. ⚠️ THROUGH IT, "
      + "A LONG WAY OFF ACROSS DARK OPEN GROUND, THE OPEN-SIDED TIMBER ZAYAT STANDS WITH SMALL "
      + "ORANGE OIL-LAMP FLAMES ALONG THE EDGE OF ITS RAISED PLATFORM AND THE HUGE BANYAN BESIDE "
      + "IT. ⚠️ THE SHUTTERS ON EITHER SIDE OF THIS ONE ARE STILL CLOSED. ⚠️ THE WALL AROUND THE "
      + "OPENING IS DARK WEATHERED TEAK PLANKING. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဒါပေမယ့် အဲဒီအချိန်မှာပဲ ဆွမ်းစားဆောင်ရဲ့ ပြတင်းပေါက်တစ်ခု အလိုလို ပွင့်သွားတယ်။",
      "အပြင်ဘက်မှာ ဇရပ်ကြီးကို မြင်ရတယ်။", "ကျွန်တော် ပြတင်းပေါက်နားကို သွားပြီး ကြည့်လိုက်တယ်။"] },

  { t: "What Is Left of It", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "insert", tm: "lamp",
    w: ["ရွာလယ်ဇရပ်"],
    g: "⚠️ **မင်းခန့်ရဲ့မြေအိုးကွဲတွေက အခုထိ ဇရပ်တိုင်နားမှာ ရှိနေတုန်း။**",
    p: "Tight and low at the foot of one heavy square teak zayat post, lit warm from one side by "
      + "the oil lamps along the platform edge above. ⚠️ A SCATTER OF CURVED RED-BROWN UNGLAZED "
      + "EARTHENWARE PIECES LIES ON THE PACKED EARTH AGAINST THE BASE OF THE POST, the largest of "
      + "them the size of a hand and still carrying the faint horizontal throwing rings of a pot's "
      + "belly. ⚠️ THE CLAY IS DRY AND MATT AND PALE DUST LIES IN THE GRAIN OF IT. ⚠️ THE EARTH "
      + "AROUND THE PIECES IS BARE, DRY AND SMOOTH. ⚠️ THE LIGHT FALLS OFF TO BLACK A METRE OUT. "
      + "⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["မင်းခန့်ရဲ့မြေအိုးကွဲတွေက အခုထိ ဇရပ်တိုင်နားမှာ ရှိနေတုန်း။",
      "အဲဒီအချိန် ကျွန်တော် တစ်ခု သတိရသွားတယ်။",
      "ပထမပွဲတုန်းက မင်းခန့်ရဲ့အိုးဟာ ဇရပ်တိုင်ဘေးမှာ ချထားတာ။"] },

  { t: "One Foot, Beside It", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "အိုးကွဲသွားတဲ့အချိန် ကျွန်တော် မြင်လိုက်တာ ခြေထောက်တစ်ဖက်။",
    p: "Close on Thiha standing at the open shutter, head-and-shoulders, turned three quarters to "
      + "camera with the opening behind his shoulder and the distant zayat lamps small and out of "
      + "focus beyond it. ⚠️ HIS EYES ARE OPEN AND UNFOCUSED AND HIS HEAD IS PERFECTLY STILL. ⚠️ "
      + "HIS MOUTH IS SHUT. ⚠️ THE COOL NIGHT FROM THE OPENING LIGHTS ONE SIDE OF HIS FACE AND THE "
      + "WARM LAMPS OF THE HALL LIGHT THE OTHER. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. "
      + "The slate-grey shirt.",
    u: ["အိုးကွဲသွားတဲ့အချိန် ကျွန်တော် မြင်လိုက်တာ ခြေထောက်တစ်ဖက်။",
      "ဒါပေမယ့် အဲဒီခြေထောက်ကို အိုးဘေးမှာ မြင်ခဲ့ရတာ…"] },

  { t: "Both His Hands Were Full", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ရဲအောင်"],
    g: "ရဲအောင်ရဲ့ လက်နှစ်ဖက်လုံး အလုပ်ရှုပ်နေခဲ့တာ။ ဒါဆို အိုးကိုကန်ခဲ့တာ…",
    p: "Close on Ye Aung seated at the table seen from a little way off down the room, "
      + "head-and-shoulders, two lamp flames large and out of focus between camera and him. ⚠️ HE "
      + "IS SITTING SQUARE AND STILL WITH HIS HANDS OUT OF FRAME BELOW AND HIS HEAD UP. ⚠️ HIS "
      + "EYES ARE LOOKING STRAIGHT BACK TOWARDS CAMERA AND HIS MOUTH IS SHUT. ⚠️ THE GREY ZIP "
      + "JACKET AND THE SHARPLY CUT HAIR. ⚠️ HIS FACE IS LIT FROM BELOW IN THE SAME WARM ORANGE AS "
      + "EVERY OTHER FACE AT THIS TABLE. ⚠️ BLACK BEHIND HIM.",
    u: ["ရဲအောင်က အဲဒီအချိန် ဒေါ်ခင်မာ့အိုးကို ဆွဲနေခဲ့တာ။", "သူ့လက်နှစ်ဖက်လုံး အလုပ်ရှုပ်နေခဲ့တာ။",
      "ဒါဆို အိုးကိုကန်ခဲ့တာ…"] },

  /* ── အခန်း ၈ · ဇရပ်တိုင်နားမှာ ───────────────────── */

  { t: "Where Did You See Her", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“နန္ဒာ… အဲဒီအချိန် သက်မွန်အစ်မကို ဘယ်နေရာမှာ တွေ့ခဲ့တာလဲ?”",
    p: "Close on Thiha turning back from the open shutter, head-and-shoulders, the dark rectangle "
      + "of the opening out of focus behind his shoulder. ⚠️ HIS HEAD HAS COME ROUND TOWARDS THE "
      + "TABLE AND HIS EYES ARE SHARP AND FIXED ON SOMEBODY PAST THE LENS. ⚠️ HIS MOUTH IS OPEN ON "
      + "A QUESTION. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ WARM "
      + "LAMPLIGHT ON THE FRONT OF HIS FACE AND COLD NIGHT ON THE EDGE OF HIS CHEEK FROM THE "
      + "OPENING BEHIND HIM.",
    u: ["ကျွန်တော် ပြတင်းပေါက်ကနေ လှည့်လာလိုက်တယ်။",
      "“နန္ဒာ… အဲဒီအချိန် သက်မွန်အစ်မကို ဘယ်နေရာမှာ တွေ့ခဲ့တာလဲ?”"] },

  { t: "Beside the Zayat Post", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["နန္ဒာ"],
    g: "⚠️ **“ဇရပ်တိုင်နားမှာ…”**",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below. ⚠️ HER EYES ARE "
      + "LOWERED AND HER CHIN IS SLIGHTLY DOWN AND SHE IS SPEAKING WITHOUT LOOKING UP. ⚠️ HER "
      + "MOUTH IS OPEN ON A SHORT ANSWER. ⚠️ HER SHOULDERS HAVE DRAWN IN. ⚠️ THE LOW TIDY "
      + "PONYTAIL, THE WRISTWATCH FACE INWARDS ON HER LEFT WRIST, THE DEEP TEAL-GREEN BLOUSE. ⚠️ "
      + "ONE LAMP FLAME BURNS OUT OF FOCUS IN THE LOWER FRAME. Black behind her shoulders.",
    u: ["နန္ဒာက ဖြည်းဖြည်း ပြန်ဖြေတယ်။", "“ဇရပ်တိုင်နားမှာ…”", "သက်မွန်က ချက်ချင်း ဝင်ပြောတယ်။"] },

  { t: "I Did Not Do It", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ကျွန်မ မလုပ်ခဲ့ဘူး!”** — သူ့အသံက တော်တော်ကျယ်သွားတယ်။",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit hard from below by the "
      + "lamps. ⚠️ SHE HAS COME FORWARD OFF THE STOOL AND HER MOUTH IS WIDE OPEN ON A SHOUT. ⚠️ "
      + "HER EYES ARE WIDE AND FIXED STRAIGHT AHEAD PAST THE LENS. ⚠️ THE CORDS STAND OUT IN HER "
      + "NECK. ⚠️ SWEAT IS BRIGHT ALONG HER HAIRLINE AND LOOSE STRANDS HANG FROM THE ROUND KNOT. "
      + "⚠️ THE THANAKA PATCHES AND THE DARK MAROON-RED BLOUSE. Warm orange up her face, black "
      + "behind her.",
    u: ["“ကျွန်မ မလုပ်ခဲ့ဘူး!”", "သူ့အသံက တော်တော်ကျယ်သွားတယ်။",
      "အားလုံး သူ့ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "I Have Not Asked Anything Yet", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“အစ်မ… ကျွန်တော် ဘာမှမမေးရသေးဘူးလေ…”",
    p: "Close on Thiha standing beside the table, head-and-shoulders, lit from below by the lamps. "
      + "⚠️ HIS FACE IS COMPLETELY STILL AND HIS EYES ARE LEVEL AND HELD ON SOMEBODY PAST THE "
      + "LENS. ⚠️ HIS MOUTH IS OPEN ON A QUIET SENTENCE AND HIS BROWS ARE FLAT. ⚠️ THE SCAR ABOVE "
      + "HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ THE EDGE OF THE TABLE AND TWO LAMP "
      + "FLAMES SIT OUT OF FOCUS ACROSS THE BOTTOM OF FRAME. Black behind him.",
    u: ["ကျွန်တော်လည်း သူ့ကို ကြည့်လိုက်တယ်။", "“အစ်မ… ကျွန်တော် ဘာမှမမေးရသေးဘူးလေ…”"] },

  { t: "She Went Quiet", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "သူ့မျက်လုံးတွေမှာ မျက်ရည်တွေ ဝဲလာတယ်။",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below. ⚠️ HER MOUTH HAS "
      + "SHUT AND HER LIPS ARE PRESSED TOGETHER. ⚠️ HER EYES ARE OPEN AND BRIGHT AND WET ALONG THE "
      + "LOWER LIDS, AND SHE IS NOT BLINKING. ⚠️ SHE HAS SETTLED BACK ONTO THE STOOL AND HER "
      + "SHOULDERS HAVE DROPPED. ⚠️ THE ROUND KNOT OF HAIR, THE THANAKA, THE MAROON-RED BLOUSE. "
      + "⚠️ WARM ORANGE FROM THE LAMPS BELOW ACROSS HER FACE AND BLACK BEHIND HER.",
    u: ["သက်မွန် တိတ်သွားတယ်။", "သူ့မျက်လုံးတွေမှာ မျက်ရည်တွေ ဝဲလာတယ်။"] },

  /* ── အခန်း ၉ · ငါ မြင်ခဲ့တယ် ─────────────────────── */

  { t: "The Old Man Stands Up", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "end", tm: "table",
    hall: true, plates: true,
    w: ["ဦးဘဦး", "သီဟ", "နန္ဒာ", "သက်မွန်"],
    g: "⚠️ **“တော်ကြပါတော့ကွာ…”**",
    p: "At table height from one side, holding U Ba Oo at the far end of the long table, ⚠️ "
      + "NOW STANDING UPRIGHT BEHIND HIS STOOL WITH THE TABLE RUNNING AWAY IN FRONT OF HIM "
      + "TOWARDS CAMERA, ITS LINE OF RICE PLATES, SPOONS AND LAMPS ALONG IT AND THIHA, NANDA "
      + "AND THET MON SEATED IN THEIR OWN PLACES DOWN BOTH SIDES, DIM AND SOFT-FOCUSED. ⚠️ HIS "
      + "STOOL HAS BEEN PUSHED BACK AND STANDS CLEAR BEHIND HIM. ⚠️ BOTH HIS HANDS ARE ON THE "
      + "TABLE EDGE AND HIS HEAD IS UP. ⚠️ HIS MOUTH IS OPEN. ⚠️ THE FULL WHITE HAIR, THE LONG "
      + "LINED FACE, THE BUTTONED OFF-WHITE TAIKPON OVER THE BROWN PASOE. ⚠️ THE ROW OF LAMPS "
      + "DOWN THE TABLE LIGHTS HIM FROM BELOW AND THE END OF THE ROOM BEHIND HIM IS BLACK.",
    u: ["အဲဒီအချိန် ဦးဘဦးက ရုတ်တရက် ထရပ်လိုက်တယ်။", "“တော်ကြပါတော့ကွာ…”",
      "ကျွန်တော် သူ့ကို လှည့်ကြည့်လိုက်တယ်။"] },

  { t: "He Was Looking at Her", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["ဦးဘဦး", "သက်မွန်", "သီဟ", "နန္ဒာ", "ရဲအောင်"],
    g: "ဦးဘဦးက သက်မွန်ကို ကြည့်နေတယ်။",
    p: "Two shot at table height along one side of the table, U Ba Oo standing at the far "
      + "end in the back of frame and Thet Mon seated nearer the camera, ⚠️ BOTH COMPLETE IN "
      + "FRAME AND BOTH SEPARATED BY A CLEAR RUN OF LAMPLIT TABLE BETWEEN THEM. ⚠️ U BA OO'S "
      + "HEAD IS TURNED DOWN THE TABLE AND HIS EYES ARE ON HER. ⚠️ THET MON IS FACING FORWARD "
      + "AND HAS NOT SEEN HIM LOOK. ⚠️ BOTH FACES ARE LIT FROM BELOW BY THE SAME ROW OF "
      + "FLAMES, HERS BRIGHTER BECAUSE SHE IS NEARER. ⚠️ THE RICE PLATES AND LAMPS STAND ALONG "
      + "THE TABLE BETWEEN THEM AND THIHA, NANDA AND YE AUNG ARE SEATED IN THEIR OWN PLACES "
      + "DOWN BOTH SIDES OF IT, DIM AND SOFT-FOCUSED, WITH THE WALLS BEYOND THEM BLACK.",
    u: ["ဦးဘဦးက သက်မွန်ကို ကြည့်နေတယ်။", "ပြီးတော့ ကျွန်တော်တို့ဘက်ကို လှည့်လာတယ်။"] },

  { t: "Do You Want the Truth", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ဦးဘဦး"],
    g: "“မင်းတို့ အမှန်တရားကို သိချင်ကြတာလား?”",
    p: "Close on U Ba Oo standing at the end of the table, head-and-shoulders, lit from below by "
      + "the lamp in front of him. ⚠️ HE IS SQUARE TO CAMERA AND HIS EYES ARE DIRECTLY ON THE "
      + "LENS. ⚠️ HIS MOUTH IS OPEN ON A QUESTION AND HIS CHIN IS UP. ⚠️ THE DEEP VERTICAL LINES "
      + "DOWN HIS CHEEKS ARE SHARP IN THE LOW LIGHT AND HIS WHITE HAIR IS LIT ALONG ITS EDGE. ⚠️ "
      + "THE COLLARLESS OFF-WHITE TAIKPON IS BUTTONED TO THE THROAT. ⚠️ HIS FACE IS QUIET, "
      + "WATCHFUL AND COMPLETELY ORDINARY. Black behind him.",
    u: ["“မင်းတို့ အမှန်တရားကို သိချင်ကြတာလား?”", "အားလုံး တိတ်ဆိတ်သွားကြတယ်။",
      "ဦးဘဦးက အသက်ပြင်းပြင်း ရှူလိုက်တယ်။"] },

  { t: "I Saw", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ဦးဘဦး"],
    g: "⚠️ **“ငါ မြင်ခဲ့တယ်…”**",
    p: "Close on U Ba Oo standing at the end of the table, head-and-shoulders, held closer than "
      + "before and lit from below. ⚠️ HIS EYES ARE WIDE OPEN AND WET ALONG THE LOWER LIDS AND "
      + "FIXED STRAIGHT DOWN THE TABLE PAST THE LENS. ⚠️ HIS MOUTH IS OPEN ON THREE WORDS. ⚠️ HIS "
      + "CHEST HAS RISEN AND HIS SHOULDERS ARE BACK. ⚠️ THE WHITE HAIR, THE LONG LINED FACE, THE "
      + "BUTTONED TAIKPON. ⚠️ THE WARM ORANGE OF THE LAMP BELOW COMES UP HARD UNDER HIS CHIN AND "
      + "BROWS AND THE ROOM BEHIND HIM IS SOLID BLACK.",
    u: ["“ငါ မြင်ခဲ့တယ်…”", "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။",
      "“ဘာကို မြင်ခဲ့တာလဲ ဦးလေး?”"] },

  { t: "The One Who Kicked It", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["ဦးဘဦး"],
    g: "“မင်းခန့်ရဲ့အိုးကို ကန်လိုက်တဲ့သူ…”",
    p: "Close on U Ba Oo at the end of the table, head-and-shoulders, lit from below. ⚠️ HIS MOUTH "
      + "IS OPEN AND HIS EYES HAVE MOVED OFF THE LENS AND GONE TO ONE SIDE, TOWARDS SOMEBODY "
      + "SEATED ALONG THE TABLE PAST THE EDGE OF FRAME. ⚠️ HIS HEAD HAS BARELY TURNED WITH THEM. "
      + "⚠️ THE LINES DOWN HIS CHEEKS AND THE WHITE HAIR. ⚠️ THE BUTTONED OFF-WHITE TAIKPON. ⚠️ "
      + "WARM LIGHT FROM THE LAMP BELOW AND BLACK BEHIND HIM.",
    u: ["“မင်းခန့်ရဲ့အိုးကို ကန်လိုက်တဲ့သူ…”", "သက်မွန်က ရုတ်တရက် ထိုင်ခုံကနေ ထလာတယ်။",
      "“ဦးလေး!”"] },

  { t: "Forgive Me, Daughter", l: "ဆွမ်းစားဆောင်", k: "two", tm: "table", hall: true,
    w: ["ဦးဘဦး", "သက်မွန်", "သီဟ", "နန္ဒာ", "ရဲအောင်"],
    g: "“တောင်းပန်ပါတယ် သမီးရယ်…”",
    p: "Two shot at chest height along the table, U Ba Oo standing at the far end and Thet "
      + "Mon now standing too further down the same side, ⚠️ BOTH COMPLETE IN FRAME, BOTH "
      + "UPRIGHT AND SEPARATED BY A LONG CLEAR RUN OF LAMPLIT TABLE. ⚠️ THEY ARE FACING EACH "
      + "OTHER ALONG IT. ⚠️ U BA OO'S MOUTH IS OPEN AND HIS HEAD IS SLIGHTLY BOWED. ⚠️ THET "
      + "MON'S HANDS ARE DOWN AT HER SIDES AND HER MOUTH IS SHUT. ⚠️ BOTH FACES ARE LIT "
      + "IDENTICALLY FROM BELOW BY THE ROW OF FLAMES BETWEEN THEM. ⚠️ THE RICE PLATES AND "
      + "LAMPS STAND ALONG THE TABLE BETWEEN THEM AND THIHA, NANDA AND YE AUNG ARE SEATED IN "
      + "THEIR OWN PLACES DOWN BOTH SIDES OF IT, DIM AND SOFT-FOCUSED. Black above both of "
      + "them.",
    u: ["ဦးဘဦးက သူ့ကို လှည့်ကြည့်တယ်။", "“တောင်းပန်ပါတယ် သမီးရယ်…”",
      "ပြီးတော့ ကျွန်တော်တို့ဘက်ကို လှည့်လာတယ်။"] },

  { t: "It Was Thet Mon", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "across", tm: "table",
    hall: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ရဲအောင်", "ဒေါ်ခင်မာ"],
    g: "⚠️ **“မင်းခန့်ရဲ့အိုးကို ကန်လိုက်တာ… သက်မွန်ပဲ…”** — အားလုံး ကြက်သေသေသွားကြတယ်။",
    p: "At table height from one side, holding ⚠️ FIVE PEOPLE ALONG THE FAR SIDE OF THE "
      + "TABLE, each one complete, separated by clear space and unoccluded: Thiha standing in "
      + "slate-grey, Nanda seated in teal-green, Ko Han Zaw seated in the checked shirt, Ye "
      + "Aung seated in the grey jacket, Daw Khin Ma seated in mustard-yellow. ⚠️ ALL FIVE "
      + "HAVE TURNED THEIR HEADS TOWARDS THE FAR END OF THE TABLE AND ALL FIVE ARE MOTIONLESS. "
      + "⚠️ EVERY MOUTH IS OPEN A LITTLE. ⚠️ THE ROW OF LAMPS AND THE WHITE RICE PLATES ALONG "
      + "THE BOTTOM OF FRAME LIGHT ALL FIVE FACES THE SAME WAY. ⚠️ BEHIND ALL FIVE THE DARK "
      + "TEAK WALL OF THE HALL RISES INTO BLACK.",
    u: ["“မင်းခန့်ရဲ့အိုးကို ကန်လိုက်တာ… သက်မွန်ပဲ…”", "အားလုံး ကြက်သေသေသွားကြတယ်။"] },

  { t: "A Hand Over Her Mouth", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["နန္ဒာ"],
    g: "နန္ဒာက ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။",
    p: "Close on Nanda seated at the table, head-and-shoulders, lit from below. ⚠️ ONE OPEN HAND IS "
      + "PRESSED FLAT ACROSS HER OWN MOUTH AND CHIN WITH THE FINGERS TOGETHER. ⚠️ HER EYES ARE "
      + "WIDE ABOVE IT AND FIXED ON ONE POINT OFF TO THE SIDE OF FRAME. ⚠️ THE PLAIN METAL "
      + "WRISTWATCH IS VISIBLE ON THE INSIDE OF THAT WRIST. ⚠️ THE LOW TIDY PONYTAIL AND THE DEEP "
      + "TEAL-GREEN BLOUSE. ⚠️ WARM ORANGE UP INTO HER FACE FROM THE LAMPS AND BLACK BEHIND HER "
      + "SHOULDERS.",
    u: ["နန္ဒာက ပါးစပ်ကို လက်နဲ့အုပ်လိုက်တယ်။", "ကိုဟန်ဇော်က မယုံနိုင်သလို ကြည့်နေတယ်။",
      "ကျွန်တော်လည်း သက်မွန်ကို စိုက်ကြည့်နေမိတယ်။"] },

  { t: "No", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“မဟုတ်ဘူး…”**",
    p: "Close on Thet Mon standing at the table, head-and-shoulders, lit from below by the lamps. "
      + "⚠️ HER HEAD IS TURNED A LITTLE TO ONE SIDE AND HER EYES ARE WIDE AND UNFOCUSED. ⚠️ HER "
      + "MOUTH IS OPEN ON ONE WORD. ⚠️ TWO BRIGHT WET LINES RUN DOWN HER CHEEKS THROUGH THE "
      + "THANAKA. ⚠️ LOOSE STRANDS OF HAIR HANG FROM THE ROUND KNOT AGAINST HER NECK. ⚠️ THE DARK "
      + "MAROON-RED BLOUSE. ⚠️ WARM ORANGE UP HER FACE FROM BELOW AND BLACK BEHIND HER.",
    u: ["သက်မွန်က ခေါင်းခါတယ်။", "“မဟုတ်ဘူး…”", "သူ့မျက်လုံးထဲက မျက်ရည်တွေ စီးကျလာတယ်။"] },

  { t: "I, I", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“ကျွန်မ… ကျွန်မ…” — သူ စကားကို ဆက်မပြောနိုင်တော့ဘူး။",
    p: "Close on Thet Mon standing at the table, head-and-shoulders, held closer and lit from "
      + "below. ⚠️ HER MOUTH IS OPEN AND HER JAW IS LOOSE AND NOTHING IS COMING OUT OF IT. ⚠️ HER "
      + "EYES ARE SHUT HARD AND THE LASHES ARE WET. ⚠️ HER WHOLE FACE IS WET THROUGH THE THANAKA "
      + "PATCHES. ⚠️ ONE SHOULDER HAS COME UP. ⚠️ THE ROUND KNOT OF HAIR AND THE MAROON-RED "
      + "BLOUSE. ⚠️ THE LAMPS BELOW LIGHT HER FROM UNDERNEATH AND THE ROOM BEHIND IS BLACK.",
    u: ["“ကျွန်မ… ကျွန်မ…”", "သူ စကားကို ဆက်မပြောနိုင်တော့ဘူး။", "ဦးဘဦးက ဆက်ပြောတယ်။"] },

  { t: "She Walked Over to the Pot", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ဦးဘဦး"],
    g: "“ပထမပွဲမှာ… သက်မွန်က အိုးနားကို လျှောက်သွားတယ်… ငါက အနောက်ဘက်မှာ ရပ်နေတာ…”",
    p: "Close on U Ba Oo standing at the end of the table, head-and-shoulders, lit from below. ⚠️ "
      + "HIS EYES ARE OPEN AND LOOKING AT NOTHING IN PARTICULAR BESIDE THE LENS, THE WAY A MAN "
      + "SPEAKS WHILE SEEING SOMETHING ELSE. ⚠️ HIS MOUTH IS OPEN AND MOVING THROUGH A LONG "
      + "SENTENCE. ⚠️ ONE HAND HAS COME UP INTO THE LOWER FRAME, PALM DOWN AND FLAT. ⚠️ THE WHITE "
      + "HAIR AND THE LINED FACE. ⚠️ THE BUTTONED OFF-WHITE TAIKPON. Warm light from the lamp "
      + "below, black behind.",
    u: ["“ပထမပွဲမှာ ရဲအောင်နဲ့ မင်းခန့် ရုန်းရင်းဆန်ခတ်ဖြစ်နေတုန်း သက်မွန်က အိုးနားကို လျှောက်သွားတယ်…”",
      "“ငါက အနောက်ဘက်မှာ ရပ်နေတာ…”"] },

  { t: "I Saw Her Do It", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["ဦးဘဦး"],
    g: "⚠️ **“သူ ခြေထောက်နဲ့ အိုးကို ကန်လိုက်တာ ငါမြင်ခဲ့တယ်…”**",
    p: "Close on U Ba Oo at the end of the table, head-and-shoulders, lit from below. ⚠️ HIS EYES "
      + "HAVE COME BACK AND ARE NOW DIRECTLY ON THE LENS, STEADY AND OPEN. ⚠️ HIS MOUTH IS OPEN "
      + "AND HIS CHIN IS UP. ⚠️ HIS FACE IS SET AND THE LINES DOWN HIS CHEEKS ARE DEEP IN THE LOW "
      + "LIGHT. ⚠️ THE FULL WHITE HAIR COMBED BACK AND THE COLLARLESS OFF-WHITE TAIKPON. ⚠️ THE "
      + "LAMP BELOW HIM THROWS THE LIGHT UP UNDER HIS BROWS AND THE END OF THE ROOM BEHIND HIM IS "
      + "SOLID BLACK.",
    u: ["“သူ ခြေထောက်နဲ့ အိုးကို ကန်လိုက်တာ ငါမြင်ခဲ့တယ်…”", "ကျွန်တော် ချက်ချင်း မေးလိုက်တယ်။",
      "“ဒါဆို ဘာလို့ အစောက ဘာမှမမြင်ဘူးလို့ ပြောတာလဲ!”"] },

  { t: "Because She Has a Child", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true,
    w: ["ဦးဘဦး"],
    g: "⚠️ **“သူ့မှာ ကလေးရှိတယ်လို့ သိနေလို့ပါကွာ…”**",
    p: "Close on U Ba Oo at the end of the table, head-and-shoulders, lit from below. ⚠️ THE WHITES "
      + "OF HIS EYES HAVE GONE RED AND BOTH LOWER LIDS ARE WET AND SHINING. ⚠️ HIS MOUTH IS OPEN "
      + "AND THE CORNERS OF IT ARE PULLED DOWN. ⚠️ HIS CHIN IS NOT STILL. ⚠️ THE LONG LINED FACE "
      + "AND THE WHITE HAIR. ⚠️ THE BUTTONED TAIKPON COLLAR AT HIS THROAT. ⚠️ WARM ORANGE COMING "
      + "UP INTO HIS FACE FROM THE LAMP AND BLACK BEHIND HIM.",
    u: ["ဦးဘဦးရဲ့ မျက်လုံးတွေ နီလာတယ်။", "“သူ့မှာ ကလေးရှိတယ်လို့ သိနေလို့ပါကွာ…”",
      "သူ အသံတုန်တုန်နဲ့ ဆက်ပြောတယ်။"] },

  { t: "I Did Not Want Her Dead Either", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["ဦးဘဦး"],
    g: "“ငါလည်း သူ့ကို သေစေချင်တာ မဟုတ်ဘူး…”",
    p: "Close on U Ba Oo at the end of the table, head-and-shoulders, lit from below. ⚠️ HIS HEAD "
      + "HAS DROPPED AND HIS EYES ARE DOWN ON THE TABLE TOP OUT OF FRAME. ⚠️ HIS MOUTH IS OPEN ON "
      + "A QUIET SENTENCE. ⚠️ ONE WET LINE RUNS DOWN THROUGH THE DEEP LINE OF HIS CHEEK. ⚠️ THE "
      + "WHITE HAIR FALLS FORWARD A LITTLE FROM THE CROWN. ⚠️ THE OFF-WHITE TAIKPON. ⚠️ THE LAMP "
      + "BELOW LIGHTS THE TOP OF HIS CHEEKS AND LEAVES HIS EYES IN SHADOW. Black behind.",
    u: ["“ငါလည်း သူ့ကို သေစေချင်တာ မဟုတ်ဘူး…”", "သက်မွန်က မြေပြင်ပေါ် ထိုင်ချလိုက်တယ်။"] },

  { t: "On the Planks", l: "ဆွမ်းစားဆောင်", k: "floor", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "သက်မွန်က မြေပြင်ပေါ် ထိုင်ချလိုက်တယ်။ သူ့လက်တွေ တုန်နေတယ်။",
    p: "At floor height a little way back, holding Thet Mon sitting down on the bare teak planks "
      + "beside her own stool, complete in frame. ⚠️ SHE IS SITTING ON THE FLOOR WITH HER LEGS "
      + "FOLDED TO ONE SIDE UNDER THE BROWN ACHEIK HTAMEIN AND ONE HAND FLAT ON THE PLANKS BESIDE "
      + "HER. ⚠️ HER HEAD IS DOWN AND HER OTHER HAND IS AT HER FACE. ⚠️ THE LEGS OF THE STOOL AND "
      + "THE UNDERSIDE OF THE TABLE RISE BEHIND HER. ⚠️ THE FLOOR AROUND HER IS DARK, DRY, BARE "
      + "AND WHOLE. ⚠️ THE LAMPLIGHT FROM THE TABLE ABOVE REACHES HER SHOULDERS AND LEAVES THE "
      + "FLOOR BEYOND HER BLACK.",
    u: ["သူ့လက်တွေ တုန်နေတယ်။", "ကျွန်တော် သူ့အနားကို လျှောက်သွားတယ်။",
      "“အစ်မ… တကယ်ပဲ အစ်မလုပ်ခဲ့တာလား?”"] },

  { t: "She Nodded", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ဟုတ်တယ်…”** — ကျွန်တော့်ရင်ထဲ တစ်ခုခု ကျိုးသွားသလို ခံစားလိုက်ရတယ်။",
    p: "Close on Thet Mon sitting on the floor, head-and-shoulders, the camera low and level with "
      + "her face. ⚠️ HER HEAD IS TIPPED FORWARD AND HER CHIN IS DOWN AGAINST HER CHEST. ⚠️ HER "
      + "EYES ARE OPEN AND LOWERED AND HER MOUTH IS OPEN ON TWO WORDS. ⚠️ HER WHOLE FACE IS WET "
      + "AND THE THANAKA HAS RUN IN TWO PALE STREAKS. ⚠️ THE ROUND KNOT OF HAIR HAS COME HALF "
      + "DOWN. ⚠️ THE DARK MAROON-RED BLOUSE. ⚠️ THE LAMPLIGHT FROM THE TABLE ABOVE FALLS ON THE "
      + "TOP OF HER HEAD AND HER CHEEKBONES AND THE FLOOR BEHIND HER IS BLACK.",
    u: ["သက်မွန်က မျက်ရည်တွေနဲ့ ခေါင်းညိတ်လိုက်တယ်။", "“ဟုတ်တယ်…”",
      "ကျွန်တော့်ရင်ထဲ တစ်ခုခု ကျိုးသွားသလို ခံစားလိုက်ရတယ်။"] },

  { t: "Why", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“ဘာလို့လဲ အစ်မ…”",
    p: "Close on Thiha crouched down on his heels beside the table, head-and-shoulders, the "
      + "camera low and level with him. ⚠️ HIS FACE IS TURNED DOWN AND TO ONE SIDE TOWARDS "
      + "SOMEBODY ON THE FLOOR PAST THE EDGE OF FRAME. ⚠️ HIS MOUTH IS OPEN AND HIS BROWS ARE "
      + "PULLED TOGETHER. ⚠️ ONE FOREARM RESTS ACROSS HIS KNEE AT THE BOTTOM OF FRAME. ⚠️ THE "
      + "SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ THE LAMPLIGHT COMES "
      + "DOWN FROM THE TABLE ABOVE AND BEHIND HIM, AND THE STOOL LEGS AND THE FEET AND LOWER "
      + "LEGS OF THE OTHERS STILL SEATED AT THAT TABLE STAND DIM BEHIND HIM WITH THE FLOOR "
      + "BEYOND THEM BLACK.",
    u: ["“ဘာလို့လဲ အစ်မ…”", "သက်မွန်က သူ့မျက်နှာကို လက်နဲ့အုပ်ထားတယ်။",
      "“ကျွန်မ မလုပ်ချင်ခဲ့ပါဘူး…”"] },

  { t: "Then Why Did You", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "“ဒါဆို ဘာလို့လုပ်ခဲ့တာလဲ!” — ကျွန်တော့်အသံက အလိုလို ကျယ်သွားတယ်။",
    p: "Close on Thiha crouched beside the table, head-and-shoulders, the camera low. ⚠️ HIS "
      + "MOUTH IS WIDE OPEN ON A SHOUT AND HIS EYES ARE HARD AND FIXED DOWN AND TO ONE SIDE. "
      + "⚠️ THE CORDS STAND OUT IN HIS NECK. ⚠️ ONE HAND HAS COME UP OPEN INTO THE LOWER "
      + "FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ "
      + "LAMPLIGHT FROM ABOVE AND BEHIND HIM, AND THE STOOL LEGS AND THE FEET OF THE OTHERS "
      + "STILL SEATED AT THE TABLE DIM ACROSS THE REST OF FRAME.",
    u: ["“ဒါဆို ဘာလို့လုပ်ခဲ့တာလဲ!”", "ကျွန်တော့်အသံက အလိုလို ကျယ်သွားတယ်။"] },

  /* ── အခန်း ၁၀ · စာရွက် ──────────────────────────── */

  { t: "From Her Blouse Pocket", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table",
    hall: true, note: true,
    w: ["သက်မွန်", "စာရွက်"],
    g: "⚠️ **“ပထမပွဲ စပြီး မကြာခင်မှာ ကျွန်မအိုးထဲက ဒီစာကို တွေ့ခဲ့တာ…”**",
    p: "Close in on two hands held out over the dark teak floor planks, the maroon-red cuffs at the "
      + "wrists and the plain silver bangle on the right one, nothing above the elbows in frame. "
      + "⚠️ ONE HAND IS HOLDING OUT A SMALL SQUARE OF THIN WHITE PAPER FOLDED INTO QUARTERS, "
      + "PINCHED BETWEEN FINGER AND THUMB. ⚠️ THE PAPER IS FURRED ALONG ITS CREASES AND GRUBBY AT "
      + "ONE CORNER. ⚠️ THE FINGERS ARE TREMBLING AND THE SKIN IS WARM AND WHOLE. ⚠️ THE FLOOR "
      + "BELOW IS DARK, DRY AND BARE. Warm lamplight down from above, black at the edges.",
    u: ["သက်မွန်က သူ့အင်္ကျီအိတ်ထဲက စာရွက်ခေါက်သေးသေးလေးတစ်ရွက် ထုတ်ပြတယ်။",
      "“ပထမပွဲ စပြီး မကြာခင်မှာ ကျွန်မအိုးထဲက ဒီစာကို တွေ့ခဲ့တာ…”",
      "ကျွန်တော် စာရွက်ကို ယူဖတ်လိုက်တယ်။"] },

  { t: "Break the Red One's Pot", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "paper",
    tm: "table", hall: true, note: true,
    w: ["စာရွက်", "သီဟ"],
    g: "⚠️ **“အနီရောင်အင်္ကျီဝတ်ထားသူ၏အိုးကို ခွဲပါ။ မခွဲလျှင် သင့်သားကို နောက်တစ်ကြိမ် မြင်ခွင့်မရတော့ပါ။”**",
    p: "Straight down on the small square of thin white paper now opened out flat and held in two "
      + "hands, the paper filling the frame and the fingertips of both hands at its edges. ⚠️ THE "
      + "TWO FOLD CREASES STAND UP ACROSS IT AS SOFT RIDGES AND THE PAPER IS FURRED ALONG THEM. "
      + "⚠️ TWO SHORT LINES OF SMALL DARK HANDWRITING RUN ACROSS THE MIDDLE OF THE SHEET, SOFT AND "
      + "SLIGHTLY OUT OF FOCUS. ⚠️ ONE CORNER IS GRUBBY AND THE REST OF THE SHEET IS PLAIN WHITE "
      + "PAPER. ⚠️ THE SLATE-GREY CUFFS ARE AT THE EDGE OF FRAME. ⚠️ WARM LAMPLIGHT FROM ONE SIDE "
      + "AND A SOFT SHADOW IN THE CREASES.",
    u: ["စာရွက်ပေါ်မှာ—", "“အနီရောင်အင်္ကျီဝတ်ထားသူ၏အိုးကို ခွဲပါ။”",
      "“မခွဲလျှင် သင့်သားကို နောက်တစ်ကြိမ် မြင်ခွင့်မရတော့ပါ။”"] },

  { t: "The Red Jacket", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table",
    hall: true,
    w: ["သီဟ"],
    g: "⚠️ **အနီရောင်အင်္ကျီ… မင်းခန့်။**",
    p: "Close on Thiha crouched beside the table with the opened paper held low out of frame, "
      + "head-and-shoulders, the camera level with him. ⚠️ HIS EYES ARE OPEN VERY WIDE AND FIXED "
      + "STRAIGHT AHEAD PAST THE LENS. ⚠️ HIS MOUTH IS OPEN AND HIS JAW HAS DROPPED. ⚠️ HIS FACE "
      + "HAS GONE PALE IN THE WARM LIGHT. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The "
      + "slate-grey shirt. ⚠️ LAMPLIGHT COMES DOWN FROM THE TABLE ABOVE ONTO HIS FOREHEAD AND "
      + "CHEEKS AND THE ROOM BEHIND HIM IS SOLID BLACK.",
    u: ["ကျွန်တော် မျက်လုံးပြူးသွားတယ်။", "အနီရောင်အင်္ကျီ…", "မင်းခန့်။",
      "သူက အနီရောင်ဂျာကင် ဝတ်ထားတာ။"] },

  { t: "He Is Alone at Home", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“ကျွန်မသားက အိမ်မှာ တစ်ယောက်တည်းကျန်ခဲ့တာ…”",
    p: "Close on Thet Mon sitting on the floor, head-and-shoulders, the camera low and level. ⚠️ "
      + "HER HEAD HAS COME UP AND SHE IS LOOKING STRAIGHT AT SOMEBODY BESIDE THE LENS. ⚠️ HER "
      + "MOUTH IS OPEN AND MOVING AND HER EYES ARE STREAMING. ⚠️ THE THANAKA HAS RUN THROUGH ON "
      + "BOTH CHEEKS. ⚠️ ONE HAND IS AT HER OWN COLLARBONE. ⚠️ THE ROUND KNOT OF HAIR HALF DOWN "
      + "AND THE MAROON-RED BLOUSE. ⚠️ WARM LIGHT FROM THE TABLE ABOVE AND BLACK BEHIND HER.",
    u: ["သက်မွန်က မျက်ရည်တွေနဲ့ ပြောတယ်။", "“ကျွန်မသားက အိမ်မှာ တစ်ယောက်တည်းကျန်ခဲ့တာ…”",
      "“ကျွန်မ ဒီရွာကနေ ပြန်မရောက်ရင် သူ့ကို ဘယ်သူစောင့်ရှောက်မှာလဲ…”"] },

  { t: "I Did Not Believe It", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“အိုးကွဲရင် တကယ်သေမယ်ဆိုတာ ကျွန်မ မယုံခဲ့ဘူး…”",
    p: "Close on Thet Mon sitting on the floor, head-and-shoulders, the camera low. ⚠️ HER EYES ARE "
      + "LOWERED AND OFF TO ONE SIDE AND HER MOUTH IS OPEN ON A SLOW SENTENCE. ⚠️ HER SHOULDERS "
      + "HAVE ROUNDED AND HER HEAD IS TIPPED. ⚠️ THE WET STREAKS DOWN HER FACE HAVE DRIED TO PALE "
      + "LINES THROUGH THE THANAKA. ⚠️ THE MAROON-RED BLOUSE AND THE LOOSE KNOT OF HAIR. ⚠️ THE "
      + "LAMPLIGHT FROM ABOVE PICKS OUT HER CHEEKBONE AND THE BRIDGE OF HER NOSE. Black behind.",
    u: ["သူ ခဏရပ်တယ်။", "“အိုးကွဲရင် တကယ်သေမယ်ဆိုတာ ကျွန်မ မယုံခဲ့ဘူး…”",
      "“ဒါပေမယ့် အားလုံးသေရမယ်လို့ ပြောလာတဲ့အချိန်မှာ… ကျွန်မ ကြောက်သွားတယ်…”"] },

  { t: "He Put It Down by the Post", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "floor",
    tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ကျွန်မ… ကျွန်မ အဲဒီအိုးကို ကန်လိုက်မိတယ်…”**",
    p: "At floor height a little way back, holding Thet Mon sitting on the bare teak planks "
      + "beside her stool, complete in frame and small against the dark of the room. ⚠️ SHE IS "
      + "FOLDED FORWARD OVER HER OWN KNEES WITH BOTH ARMS WRAPPED AROUND THEM AND HER HEAD "
      + "DOWN. ⚠️ THE BROWN ACHEIK HTAMEIN IS SPREAD ON THE FLOOR AROUND HER. ⚠️ THE LEGS OF "
      + "THE TABLE AND THE STOOLS AND THE FEET OF THE OTHERS STILL SEATED AT IT STAND BEHIND "
      + "HER. ⚠️ THE PLANKS AROUND HER ARE DARK, DRY, BARE AND WHOLE. ⚠️ ONE WARM POOL OF "
      + "LAMPLIGHT FROM THE TABLE REACHES HER AND THE FLOOR BEYOND IT IS DIM, WITH BLACK "
      + "FURTHER OUT.",
    u: ["သူ ငိုနေတယ်။",
      "“မင်းခန့်က ဒေါ်ခင်မာ့ကို ကူညီဖို့ ပြေးသွားတော့ သူ့အိုးကို ဇရပ်တိုင်နားမှာ ချထားခဲ့တယ်…”",
      "“ကျွန်မ… ကျွန်မ အဲဒီအိုးကို ကန်လိုက်မိတယ်…”"] },

  { t: "She Killed to Save Her Son", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "သူ့သားကို ကယ်ဖို့ လူတစ်ယောက်ကို သတ်လိုက်တယ်။",
    p: "Close on Thet Mon sitting on the floor, head-and-shoulders, the camera low and level with "
      + "her. ⚠️ HER MOUTH HAS CLOSED AND HER FACE IS COMPLETELY STILL. ⚠️ HER EYES ARE OPEN AND "
      + "LOOKING AT NOTHING, AND THEY ARE NOT MOVING. ⚠️ THE DRIED PALE STREAKS THROUGH THE "
      + "THANAKA. ⚠️ THE LOOSE KNOT OF HAIR AND THE MAROON-RED BLOUSE. ⚠️ THE LAMPLIGHT FROM THE "
      + "TABLE ABOVE FALLS ON THE TOP OF HER CHEEKS AND LEAVES HER EYES IN SHADOW. ⚠️ BLACK "
      + "BEHIND HER.",
    u: ["သူ့အသံ ပျောက်သွားတယ်။", "ကျွန်တော် ဘာမှပြန်မပြောနိုင်ဘူး။",
      "သူ့သားကို ကယ်ဖို့ လူတစ်ယောက်ကို သတ်လိုက်တယ်။"] },

  { t: "He Had a Mother Too", l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, plates: true, seat: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "ဒါပေမယ့် မင်းခန့်မှာလည်း အမေရှိတယ်။ သူလည်း အိမ်ပြန်ချင်ခဲ့တာပဲ။",
    p: "At table height square to the tenth stool and the plate in front of it, the light "
      + "low. ⚠️ THE STOOL STANDS WHERE IT WAS LAST SEEN, PUSHED IN AGAINST THE TABLE WITH ITS "
      + "SEAT BARE. ⚠️ THE RICE ON THE PLATE IS DOWN TO A THIN SCATTER OF GRAINS ACROSS ONE "
      + "SIDE OF THE ENAMEL AND THE SPOON LIES DRY BESIDE IT. ⚠️ ONE LAMP BURNS BESIDE THE "
      + "PLATE WITH A SMALL STEADY FLAME AND THE NEXT PLATES ALONG THE TABLE STAND OUT OF "
      + "FOCUS BEYOND IT, STILL HOLDING THEIR RICE. ⚠️ THE SEAT, THE TABLE TOP AND THE FLOOR "
      + "BELOW ARE CLEAN, DRY AND BARE. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ဒါပေမယ့် မင်းခန့်မှာလည်း အမေရှိတယ်။", "သူလည်း အိမ်ပြန်ချင်ခဲ့တာပဲ။"] },

  { t: "Is There a Right to That", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "ကိုယ့်မိသားစုကို ကယ်ချင်တယ်ဆိုတဲ့ အကြောင်းပြချက်နဲ့ တခြားမိသားစုတစ်ခုကို ဖျက်ဆီးခွင့်ရှိသလား?",
    p: "Close on Thiha crouched beside the table, head-and-shoulders, the camera level with "
      + "him. ⚠️ HIS EYES ARE DOWN AND HIS FACE IS LOOSE AND UNGUARDED. ⚠️ HIS MOUTH IS SHUT. "
      + "⚠️ ONE HAND IS AT THE SIDE OF HIS OWN HEAD WITH THE FINGERS IN HIS HAIR AT THE BOTTOM "
      + "OF FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ THE "
      + "WARM LIGHT FROM THE TABLE ABOVE COMES DOWN ON HIS HEAD AND SHOULDERS, AND THE STOOL "
      + "LEGS AND THE FEET OF THE OTHERS STILL SEATED AT THAT TABLE ARE DIM AROUND HIM.",
    u: ["ကိုယ့်မိသားစုကို ကယ်ချင်တယ်ဆိုတဲ့ အကြောင်းပြချက်နဲ့ တခြားမိသားစုတစ်ခုကို ဖျက်ဆီးခွင့်ရှိသလား?",
      "ကျွန်တော် အဖြေမရှာနိုင်ခဲ့ဘူး။"] },

  /* ── အခန်း ၁၁ · မဲ ──────────────────────────────── */

  { t: "Time Is Up", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "doors", tm: "table",
    hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **ဒုန်း!** — “အချိန်ပြည့်ပါပြီ…”",
    p: "At chest height inside the hall, square to the tall shut timber doors. ⚠️ BOTH "
      + "LEAVES ARE SHUT AND THE IRON ACROSS THEM IS ORANGE WITH RUST. ⚠️ A FINE FALL OF PALE "
      + "DUST IS COMING DOWN THROUGH THE LAMPLIGHT IN FRONT OF THEM FROM THE BEAMS ABOVE. ⚠️ "
      + "THE TEAK FLOOR IN FRONT OF THE DOORS IS BARE AND DRY, AND THE END OF THE LONG TABLE "
      + "WITH ITS LAST RICE PLATES AND LAMPS COMES INTO THE BOTTOM OF FRAME. ⚠️ THE WALLS ON "
      + "BOTH SIDES RUN AWAY INTO BLACK AND THE CEILING ABOVE IS LOST. ⚠️ THERE IS NOBODY IN "
      + "THE PICTURE.",
    u: ["ဒုန်း!", "ခေါင်းလောင်းသံ ထွက်လာတယ်။", "ရုပ်သေးက ပြောတယ်။", "“အချိန်ပြည့်ပါပြီ…”"] },

  { t: "Nine Leaves and Charcoal", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "insert",
    tm: "table", hall: true,
    w: ["ထန်းရွက်မဲ", "ဆွမ်းစားဆောင်"],
    g: "⚠️ **“တရားခံ၏နာမည်ကို ရေးပါ…”**",
    p: "Close in and slightly above on the middle of the long teak table. ⚠️ NINE SHORT STRIPS OF "
      + "DRIED PALM LEAF LIE IN A LOOSE ROW ACROSS THE DARK WOOD, PALE HONEY-BROWN, DRY AND "
      + "SLIGHTLY CURLED AT THE ENDS, ALL THE SAME LENGTH. ⚠️ FOUR SHORT STICKS OF BLACK CHARCOAL "
      + "LIE BESIDE THEM, MATT AND POWDERY. ⚠️ THE FACE OF EVERY LEAF IS PLAIN AND EVEN. ⚠️ ONE "
      + "CLAY OIL LAMP STANDS BEYOND THEM WITH A SMALL STEADY FLAME AND LIGHTS THEM FROM ONE SIDE. "
      + "⚠️ THE TABLE TOP AROUND THEM IS BARE. ⚠️ NO HAND IS IN FRAME.",
    u: ["စားပွဲပေါ်မှာ ထန်းရွက်သေးသေး ကိုးရွက် အလိုလို ပေါ်လာတယ်။", "ဘေးမှာ မီးသွေးခဲတွေ။",
      "“တရားခံ၏နာမည်ကို ရေးပါ…”"] },

  { t: "Nobody Moved", l: "ဆွမ်းစားဆောင်", k: "across", tm: "table",
    hall: true, count: true,
    w: ["သက်မွန်", "နန္ဒာ", "ဦးဘဦး", "သဇင်", "မေဇင်"],
    g: "အားလုံး တိတ်ဆိတ်နေကြတယ်။",
    p: "At table height from one side, holding ⚠️ FIVE PEOPLE ALONG THE FAR SIDE OF THE TABLE, "
      + "each one complete, separated by clear space and unoccluded: Thet Mon now back on her "
      + "stool in maroon-red, Nanda in teal-green, U Ba Oo standing in the off-white taikpon, "
      + "Thazin in powder-blue, May Zin in the white blouse and spectacles. ⚠️ EVERY ONE OF THEM "
      + "IS LOOKING DOWN AT THE TABLE TOP IN FRONT OF THEM AND EVERY MOUTH IS SHUT. ⚠️ THE ROW OF "
      + "PALM LEAVES LIES ON THE TABLE ALONG THE BOTTOM OF FRAME. ⚠️ THE LAMPS LIGHT ALL FIVE "
      + "FACES IDENTICALLY FROM BELOW. ⚠️ BLACK BEHIND ALL OF THEM.",
    u: ["အားလုံး တိတ်ဆိတ်နေကြတယ်။", "သက်မွန်က ငိုနေတုန်းပဲ။", "နန္ဒာက မျက်ရည်ဝဲနေတယ်။"] },

  { t: "A Child Is Waiting at Home", l: "ဆွမ်းစားဆောင်", k: "thiha", tm: "table", hall: true,
    w: ["သီဟ"],
    g: "သူ့မှာ ကလေးရှိတယ်။ သူ့ကလေးက အိမ်မှာ စောင့်နေတယ်။",
    p: "Close on Thiha seated at the table again, head-and-shoulders, lit from below by the "
      + "lamps. ⚠️ HIS HEAD IS TURNED ALONG THE TABLE AND HIS EYES ARE HELD STEADILY ON "
      + "SOMEBODY PAST THE EDGE OF FRAME. ⚠️ HIS MOUTH IS SHUT AND HIS FACE IS STILL. ⚠️ ONE "
      + "SHORT STICK OF BLACK CHARCOAL IS HELD LOOSELY IN THE FINGERS OF ONE HAND AT THE "
      + "BOTTOM OF FRAME. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. "
      + "Warm orange low on his face, and behind him the one long table continues with its "
      + "line of rice plates and lamps running away out of focus, and the room beyond it is "
      + "black.",
    u: ["ကျွန်တော် သက်မွန်ကို ကြည့်လိုက်တယ်။", "သူ့မှာ ကလေးရှိတယ်။",
      "သူ့ကလေးက အိမ်မှာ စောင့်နေတယ်။"] },

  { t: "Write My Name", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ကျွန်မနာမည်ကိုပဲ ရေးကြပါ…”**",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below by the "
      + "lamps. ⚠️ HER HEAD IS UP AND HER EYES ARE OPEN AND LEVEL AND LOOKING STRAIGHT ALONG "
      + "THE TABLE PAST THE LENS. ⚠️ HER MOUTH IS OPEN ON A SENTENCE AND HER FACE HAS GONE "
      + "CALM. ⚠️ THE DRIED PALE STREAKS STILL RUN THROUGH THE THANAKA ON BOTH CHEEKS. ⚠️ THE "
      + "LOOSE KNOT OF HAIR AND THE DARK MAROON-RED BLOUSE. ⚠️ WARM ORANGE UP INTO HER FACE, "
      + "AND BEHIND HER THE ONE LONG TABLE CONTINUES WITH ITS LINE OF RICE PLATES AND LAMPS "
      + "RUNNING AWAY OUT OF FOCUS, AND THE ROOM BEYOND IT IS BLACK.",
    u: ["အဲဒီအချိန် သက်မွန်က ရုတ်တရက် ပြောလိုက်တယ်။", "“ကျွန်မနာမည်ကိုပဲ ရေးကြပါ…”",
      "အားလုံး သူ့ကို လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "I Did It", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“ကျွန်မကြောင့် တခြားတစ်ယောက် မသေစေချင်တော့ဘူး…”",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below. ⚠️ ONE HAND IS "
      + "AT HER OWN CHEEK WIPING ACROSS IT WITH THE BACK OF THE FINGERS. ⚠️ HER EYES ARE OPEN AND "
      + "CLEAR AND SHE IS LOOKING STRAIGHT AHEAD. ⚠️ HER MOUTH IS OPEN ON A STEADY SENTENCE. ⚠️ "
      + "THE PLAIN SILVER BANGLE SHOWS ON HER RAISED WRIST. ⚠️ THE THANAKA, THE LOOSE KNOT OF "
      + "HAIR, THE MAROON-RED BLOUSE. ⚠️ WARM LAMPLIGHT FROM BELOW AND BLACK BEHIND HER.",
    u: ["“ကျွန်မလုပ်ခဲ့တာပါ…”", "သူ မျက်ရည်တွေကို သုတ်လိုက်တယ်။",
      "“ကျွန်မကြောင့် တခြားတစ်ယောက် မသေစေချင်တော့ဘူး…”"] },

  { t: "The Charcoal in My Hand", l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table",
    hall: true,
    w: ["သီဟ", "ထန်းရွက်မဲ"],
    g: "ကျွန်တော့်လက်ထဲက မီးသွေးခဲကို ကြည့်လိုက်တယ်။",
    p: "Close in and above on one open hand resting on the dark teak table top with a slate-grey "
      + "shirt cuff at the wrist, nothing above the elbow in frame. ⚠️ A SHORT STICK OF BLACK "
      + "CHARCOAL LIES ACROSS THE OPEN PALM, MATT AND POWDERY, WITH A FAINT BLACK SMEAR ON THE "
      + "FINGERTIPS BESIDE IT. ⚠️ ONE STRIP OF PALE HONEY-BROWN PALM LEAF LIES ON THE TABLE BESIDE "
      + "THE HAND, PLAIN AND EVEN. ⚠️ A LAMP FLAME BURNS OUT OF FOCUS BEYOND THEM. ⚠️ THE SKIN AND "
      + "THE TABLE TOP ARE CLEAN, DRY AND WHOLE. Warm raking light, black beyond.",
    u: ["ကျွန်တော့်လက်ထဲက မီးသွေးခဲကို ကြည့်လိုက်တယ်။", "နောက်ဆုံးမှာတော့—"] },

  { t: "A Name on the Leaf", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "insert", tm: "table",
    hall: true, note: true,
    w: ["ထန်းရွက်မဲ", "ဆွမ်းစားဆောင်"],
    g: "⚠️ **ထန်းရွက်ပေါ်မှာ နာမည်တစ်ခု ရေးလိုက်တယ် — “သက်မွန်”**",
    p: "Straight down and close on one strip of dried palm leaf lying alone on the dark teak table "
      + "top, the leaf filling most of the frame. ⚠️ A SHORT LINE OF BLACK CHARCOAL MARKS HAS BEEN "
      + "DRAWN ACROSS THE MIDDLE OF IT, SOFT, SLIGHTLY SMUDGED AND PARTLY RUBBED INTO THE GRAIN, "
      + "READING AS MARKS RATHER THAN AS LEGIBLE WORDS. ⚠️ A LITTLE BLACK DUST LIES ON THE LEAF "
      + "BESIDE THEM. ⚠️ THE LEAF IS PALE HONEY-BROWN, DRY AND CURLED AT ONE END. ⚠️ THE WOOD "
      + "AROUND IT IS BARE. ⚠️ WARM LAMPLIGHT FROM ONE SIDE AND A SOFT SHADOW UNDER THE LEAF.",
    u: ["ထန်းရွက်ပေါ်မှာ နာမည်တစ်ခု ရေးလိုက်တယ်။", "“သက်မွန်”", "ကျန်တဲ့သူတွေလည်း မဲပေးကြတယ်။"] },

  { t: "She Wrote Her Own", l: "ဆွမ်းစားဆောင်", k: "hands", tm: "table", hall: true, note: true,
    w: ["သက်မွန်", "ထန်းရွက်မဲ"],
    g: "သက်မွန်ကိုယ်တိုင်လည်း သူ့နာမည်ကို ရေးလိုက်တယ်။",
    p: "Close in and above on two hands over the dark teak table top, the maroon-red cuffs at the "
      + "wrists and a plain silver bangle on the right one, nothing above the elbows in frame. ⚠️ "
      + "ONE HAND HOLDS A SHORT STICK OF BLACK CHARCOAL AGAINST A STRIP OF PALM LEAF AND THE OTHER "
      + "HOLDS THE LEAF STEADY ON THE WOOD. ⚠️ A FEW SOFT DARK MARKS ARE ALREADY ON THE LEAF, "
      + "BLURRED AND SOFT. ⚠️ THE FINGERS ARE STEADY. ⚠️ THE SKIN IS WARM AND WHOLE AND THE "
      + "WOOD IS DRY. ⚠️ ONE LAMP FLAME BURNS OUT OF FOCUS BEYOND THE HANDS.",
    u: ["သက်မွန်ကိုယ်တိုင်လည်း သူ့နာမည်ကို ရေးလိုက်တယ်။",
      "မဲတွေကို စားပွဲအလယ်က ကြေးဖလားထဲ ထည့်ကြတယ်။"] },

  { t: "The Brass Bowl", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "bowl", tm: "table",
    hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "“မဲအများဆုံးရရှိသူ…”",
    p: "At table height square to a wide shallow brass bowl standing in the middle of the long teak "
      + "table, the bowl filling most of the frame. ⚠️ THE METAL IS OLD, DULL AND TARNISHED DARK "
      + "IN THE HOLLOWS AND RUBBED BRIGHT ALONG THE RIM. ⚠️ NINE STRIPS OF PALE PALM LEAF LIE "
      + "HEAPED LOOSELY INSIDE IT, SOME FACE UP AND SOME FACE DOWN, WITH SOFT BLACK MARKS SHOWING "
      + "ON THE ONES THAT FACE UP. ⚠️ TWO CLAY OIL LAMPS STAND ON THE TABLE ON EITHER SIDE OF THE "
      + "BOWL AND LIGHT IT WARMLY. ⚠️ THE TABLE AROUND IT IS BARE. ⚠️ NO HAND IS IN FRAME.",
    u: ["ခဏကြာတော့ ရုပ်သေးရဲ့အသံ ထွက်လာတယ်။", "“မဲအများဆုံးရရှိသူ…”"] },

  { t: "Thet Mon", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“သက်မွန်…”** — “အဖြေ…”",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below by the lamps. ⚠️ "
      + "SHE IS SQUARE TO CAMERA AND PERFECTLY STILL. ⚠️ HER EYES ARE OPEN AND LOOKING STRAIGHT AT "
      + "THE LENS AND HER MOUTH IS SHUT. ⚠️ HER CHIN IS LEVEL. ⚠️ THE DRIED PALE STREAKS THROUGH "
      + "THE THANAKA, THE LOOSE KNOT OF HAIR, THE DARK MAROON-RED BLOUSE. ⚠️ THE WARM ORANGE OF "
      + "THE LAMPS COMES UP UNDER HER FACE AND THE ROOM BEHIND HER IS SOLID BLACK.",
    u: ["“သက်မွန်…”", "“အဖြေ…”", "ကျွန်တော်တို့အားလုံး အသက်အောင့်ထားကြတယ်။"] },

  { t: "Correct", l: "ဆွမ်းစားဆောင်", k: "across", tm: "table",
    hall: true, count: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ရဲအောင်", "ဒေါ်ခင်မာ"],
    g: "⚠️ **“မှန်ကန်ပါသည်…”**",
    p: "At table height from one side, holding ⚠️ FIVE PEOPLE ALONG THE FAR SIDE OF THE "
      + "TABLE, each one complete, separated by clear space and unoccluded: Thiha in "
      + "slate-grey, Nanda in teal-green, Ko Han Zaw in the checked shirt, Ye Aung in the grey "
      + "jacket, Daw Khin Ma in mustard-yellow. ⚠️ ALL FIVE HAVE THEIR HEADS UP AND ALL FIVE "
      + "ARE LOOKING IN THE SAME DIRECTION ALONG THE TABLE. ⚠️ EVERY MOUTH IS SHUT AND NOBODY "
      + "IS MOVING. ⚠️ THE BRASS BOWL STANDS ON THE TABLE IN THE LOWER FRAME IN FRONT OF THEM "
      + "WITH THE WHITE RICE PLATES AND THE LAMPS IN A LINE BESIDE IT. ⚠️ THE LAMPS LIGHT ALL "
      + "FIVE FACES THE SAME. ⚠️ BEHIND ALL FIVE THE DARK TEAK WALL OF THE HALL RISES INTO "
      + "BLACK.",
    u: ["“မှန်ကန်ပါသည်…”", "အဲဒီစကားကြားလိုက်တဲ့အချိန် သက်မွန်က မျက်လုံးမှိတ်လိုက်တယ်။",
      "သူ့မျက်နှာပေါ်မှာ မျက်ရည်တွေ စီးကျနေတယ်။"] },

  /* ── အခန်း ၁၂ · ငွေလက်ကောက် ─────────────────────── */

  { t: "Tell My Son", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "“ကျွန်မသားလေးကို…”",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below. ⚠️ HER EYES ARE "
      + "SHUT AND HER FACE IS TILTED SLIGHTLY UP. ⚠️ HER MOUTH IS OPEN ON A QUIET SENTENCE. ⚠️ TWO "
      + "FRESH WET LINES RUN DOWN FROM UNDER HER CLOSED LASHES THROUGH THE THANAKA. ⚠️ HER "
      + "SHOULDERS ARE DOWN AND LOOSE. ⚠️ THE LOOSE KNOT OF HAIR AND THE DARK MAROON-RED BLOUSE. "
      + "⚠️ THE LAMPLIGHT COMES UP WARM ONTO HER THROAT AND CHIN AND THE ROOM BEHIND HER IS BLACK.",
    u: ["ပြီးတော့ တိုးတိုးလေး ပြောတယ်။", "“ကျွန်မသားလေးကို…”", "သူ စကားကို ခဏရပ်လိုက်တယ်။"] },

  { t: "His Mother Loved Him Very Much", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "face",
    tm: "table", hall: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“အမေက သူ့ကို အရမ်းချစ်တယ်လို့ ပြောပေးကြပါ…”**",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, held closer and lit from below. "
      + "⚠️ HER EYES HAVE OPENED AND ARE LOOKING STRAIGHT AT THE LENS, WET AND CLEAR AND STEADY. "
      + "⚠️ HER MOUTH IS OPEN ON THE LAST WORDS OF A SENTENCE AND THE CORNERS OF IT HAVE LIFTED "
      + "VERY SLIGHTLY. ⚠️ HER FACE IS WET THROUGH THE THANAKA. ⚠️ THE LOOSE KNOT OF HAIR AND THE "
      + "MAROON-RED BLOUSE. ⚠️ WARM ORANGE FROM THE LAMPS BELOW ACROSS HER WHOLE FACE AND SOLID "
      + "BLACK BEHIND HER.",
    u: ["“အမေက သူ့ကို အရမ်းချစ်တယ်လို့ ပြောပေးကြပါ…”", "အဲဒီအချိန်—"] },

  { t: "The Tenth Stool Draws Back", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat",
    tm: "table", hall: true, seat: true, plates: true,
    w: ["ဆွမ်းစားဆောင်", "ထမင်းပန်းကန်"],
    g: "⚠️ **လွတ်နေတဲ့ ဆယ်ခုမြောက်ထိုင်ခုံက ဖြည်းဖြည်းချင်း နောက်ဆုတ်သွားတယ်။**",
    p: "At table height square to the tenth stool. ⚠️ THE STOOL NOW STANDS WELL BACK FROM "
      + "THE TABLE, A FULL PACE CLEAR OF IT, SQUARE ON THE PLANKS, WITH ITS SEAT BARE. ⚠️ TWO "
      + "LONG PALE DRAG MARKS RUN ACROSS THE DARK FLOOR BEHIND ITS BACK LEGS. ⚠️ THE PLATE ON "
      + "THE TABLE ABOVE IT IS SCRAPED BARE WHITE ENAMEL WITH THE SPOON LYING DRY ON IT. ⚠️ "
      + "ONE LAMP BURNS ON THE TABLE EDGE ABOVE AND THE NEXT PLATES ALONG THE TABLE STAND OUT "
      + "OF FOCUS BEYOND IT. ⚠️ THE AIR ABOVE AND BEHIND THE STOOL IS PLAIN AND EMPTY AND "
      + "NOTHING IS STANDING THERE. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["လွတ်နေတဲ့ ဆယ်ခုမြောက်ထိုင်ခုံက ဖြည်းဖြည်းချင်း နောက်ဆုတ်သွားတယ်။",
      "တစ်ယောက်ယောက် ထရပ်လိုက်သလိုပဲ။", "သက်မွန်က ထိုင်ခုံဘက်ကို ကြည့်လိုက်တယ်။"] },

  { t: "Min Khant", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "face", tm: "table",
    hall: true, seat: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“မင်းခန့်…”** — သူ့ရှေ့မှာ ကျွန်တော်တို့ မမြင်နိုင်တဲ့ တစ်စုံတစ်ယောက် ရပ်နေသလိုပဲ။",
    p: "Close on Thet Mon seated at the table, head-and-shoulders, lit from below by the lamps. ⚠️ "
      + "HER EYES ARE WIDE OPEN AND RAISED, FIXED ON A POINT ABOVE AND JUST PAST THE LENS AT THE "
      + "HEIGHT OF A STANDING PERSON'S FACE. ⚠️ HER MOUTH IS OPEN ON A NAME. ⚠️ HER WHOLE BODY HAS "
      + "GONE STILL AND HER SHOULDERS ARE DRAWN UP. ⚠️ THE LOOSE KNOT OF HAIR AND THE MAROON-RED "
      + "BLOUSE. ⚠️ WARM ORANGE UP INTO HER FACE FROM BELOW. ⚠️ THE SPACE SHE IS LOOKING AT IS OUT "
      + "OF FRAME AND THE BLACK BEHIND HER HEAD IS FLAT AND FEATURELESS.",
    u: ["ပြီးတော့ သူ့မျက်နှာမှာ ကြောက်လန့်တဲ့အမူအရာ ပေါ်လာတယ်။", "“မင်းခန့်…”",
      "သူ့ရှေ့မှာ ကျွန်တော်တို့ မမြင်နိုင်တဲ့ တစ်စုံတစ်ယောက် ရပ်နေသလိုပဲ။"] },

  { t: "Forgive Me", l: "ဆွမ်းစားဆောင်", k: "face", tm: "table", hall: true, loss: true,
    w: ["သက်မွန်"],
    g: "⚠️ **“ကျွန်မကို ခွင့်လွှတ်ပါကွယ်…”**",
    p: "Close on Thet Mon seated at the table, head-and-shoulders and the top of her chest, lit "
      + "from below. ⚠️ BOTH HANDS ARE PRESSED FLAT TOGETHER ON HER OWN CHEST, ONE OVER THE OTHER, "
      + "THE PLAIN SILVER BANGLE ON THE RIGHT WRIST. ⚠️ HER EYES ARE RAISED AND HER CHIN IS UP AND "
      + "HER MOUTH IS OPEN ON A QUIET SENTENCE. ⚠️ HER FACE IS WET AND COMPLETELY CALM. ⚠️ THE "
      + "MAROON-RED BLOUSE AND THE LOOSE KNOT OF HAIR. ⚠️ WARM LAMPLIGHT FROM BELOW AND BLACK "
      + "BEHIND HER.",
    u: ["သက်မွန်က လက်နှစ်ဖက်ကို ရင်ဘတ်ပေါ်တင်ပြီး တိုးတိုးပြောတယ်။", "“ကျွန်မကို ခွင့်လွှတ်ပါကွယ်…”"] },

  { t: "The Shadow Off the Planks", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "floor",
    tm: "table", hall: true, loss: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **သက်မွန်ရဲ့အရိပ်ဟာ မြေပြင်ပေါ်ကနေ တဖြည်းဖြည်း ပျောက်ကွယ်သွားတယ်။**",
    p: "At floor height a little way back, holding the bare teak planks beside one wooden stool at "
      + "the long table, the underside of the table and the stool legs above. ⚠️ THE FLOOR IS "
      + "EMPTY: dark worn planking, dry and whole, with the warm pool of lamplight from the table "
      + "lying across it. ⚠️ THE SHAPE OF A SEATED PERSON'S SHADOW IS STILL FAINTLY ON THE PLANKS "
      + "AT THE EDGE OF THAT POOL, VERY PALE AND ALMOST GONE, WITH NOTHING STANDING OR SITTING "
      + "ANYWHERE IN FRAME TO CAST IT. ⚠️ THE STOOL ABOVE IT IS EMPTY. ⚠️ THERE IS NOBODY IN THE "
      + "PICTURE AND NOTHING IS LYING ON THE FLOOR.",
    u: ["အဲဒီအချိန်မှာပဲ သက်မွန်ရဲ့အရိပ်ဟာ မြေပြင်ပေါ်ကနေ တဖြည်းဖြည်း ပျောက်ကွယ်သွားတယ်။",
      "ပြီးတော့ သူ့ခန္ဓာကိုယ်ကလည်း မီးခိုးငွေ့လို တဖြည်းဖြည်း လွင့်ပျောက်သွားတယ်။"] },

  { t: "A Silver Bangle", c: [[1, "bigstinger"]], l: "ဆွမ်းစားဆောင်", k: "seat", tm: "table",
    hall: true, loss: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "⚠️ **သူထိုင်ခဲ့တဲ့ ထိုင်ခုံပေါ်မှာ ငွေလက်ကောက်တစ်ကွင်းပဲ ကျန်ခဲ့တယ်။**",
    p: "At table height square to one plain wooden stool at the long table, close enough that the "
      + "seat fills most of the frame. ⚠️ THE SEAT IS BARE WORN TEAK AND ONE PLAIN SILVER BANGLE "
      + "LIES ON IT, A SINGLE ROUND BAND OF DULL SILVER WITH THE METAL RUBBED SMOOTH AND BRIGHT "
      + "ALONG ITS OUTER EDGE. ⚠️ IT IS LYING FLAT, ALONE AND SLIGHTLY OFF CENTRE. ⚠️ THE SEAT "
      + "AROUND IT IS CLEAN, DRY AND WHOLE. ⚠️ THE EDGE OF THE TABLE AND ONE LAMP FLAME CROSS THE "
      + "TOP OF FRAME AND LIGHT THE BANGLE WARMLY FROM ABOVE. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["နောက်ဆုံးမှာတော့—", "သူထိုင်ခဲ့တဲ့ ထိုင်ခုံပေါ်မှာ ငွေလက်ကောက်တစ်ကွင်းပဲ ကျန်ခဲ့တယ်။",
      "နန္ဒာက မျက်ရည်တွေကျလာတယ်။"] },

  { t: "Eight", l: "ဆွမ်းစားဆောင်", k: "high", tm: "table",
    hall: true, plates: true, count: true, loss: true,
    w: ["သီဟ", "နန္ဒာ", "ကိုဟန်ဇော်", "ဦးဘဦး", "ရဲအောင်", "ဒေါ်ခင်မာ"],
    g: "တတိယပွဲ ပြီးဆုံးသွားပြီ။ ကျွန်တော်တို့ ရှစ်ယောက်ပဲ ကျန်တော့တယ်။",
    p: "From above head height looking down across the long table. ⚠️ EIGHT PEOPLE ARE AT IT, EACH "
      + "ONE ALONE ON A STOOL WITH A PLATE IN FRONT OF THEM, every one complete, separated by "
      + "clear space and unoccluded. ⚠️ TWO STOOLS STAND EMPTY: ONE DRAWN WELL BACK FROM THE TABLE "
      + "WITH A SCRAPED-BARE PLATE ABOVE IT, AND ONE PUSHED IN WITH A SILVER BANGLE LYING ON ITS "
      + "SEAT. ⚠️ EVERY HEAD IS DOWN. ⚠️ THE LINE OF LAMPS RUNS BETWEEN THE TWO ROWS OF PLATES AND "
      + "LIGHTS ALL EIGHT THE SAME. ⚠️ THE ENDS OF THE ROOM ARE BLACK.",
    u: ["ကျွန်တော်လည်း စကားမပြောနိုင်တော့ဘူး။", "တတိယပွဲ ပြီးဆုံးသွားပြီ။",
      "ကျွန်တော်တို့ ရှစ်ယောက်ပဲ ကျန်တော့တယ်။"] },

  /* ── နောက်ဆုံးအခန်း · အဲဒီစာကို ငါ မပေးခဲ့ဘူး ────────── */

  { t: "The Doors Open Again", l: "ဆွမ်းစားဆောင်", k: "doors", tm: "table", hall: true,
    w: ["ဆွမ်းစားဆောင်"],
    g: "ဘုန်းကြီးကျောင်းရဲ့တံခါးကြီး ပြန်ပွင့်လာတယ်။",
    p: "At chest height inside the hall, square to the tall timber doors at the end of it. "
      + "⚠️ BOTH LEAVES NOW STAND WIDE OPEN AGAINST THE WALLS AND THE OPENING BETWEEN THEM IS "
      + "CLEAR. ⚠️ BEYOND IT THE WORN TIMBER STEPS GO DOWN AND THE BARE PACKED EARTH OF THE "
      + "GROUND OUTSIDE IS FAINTLY LIT BY MOONLIGHT. ⚠️ THE IRON STRAPS AND STUDS ON THE INNER "
      + "FACES OF THE LEAVES ARE ORANGE WITH RUST. ⚠️ THE TEAK FLOOR BETWEEN CAMERA AND THE "
      + "DOORWAY IS BARE AND DRY, AND THE END OF THE LONG TABLE WITH ITS LAST RICE PLATES AND "
      + "LAMPS COMES INTO THE BOTTOM OF FRAME. ⚠️ THERE IS NOBODY IN THE PICTURE.",
    u: ["ခဏကြာတော့ ဘုန်းကြီးကျောင်းရဲ့တံခါးကြီး ပြန်ပွင့်လာတယ်။",
      "လူတွေ တစ်ယောက်ပြီးတစ်ယောက် အပြင်ကို ထွက်သွားကြတယ်။"] },

  { t: "I Stayed", l: "ဆွမ်းစားဆောင်", k: "wide", tm: "table", hall: true, plates: true,
    w: ["သီဟ"],
    g: "ကျွန်တော်ကတော့ စားပွဲပေါ်မှာ ကျန်ခဲ့တဲ့ သက်မွန်ရဲ့စာရွက်ကို ကြည့်နေမိတယ်။",
    p: "Wide at chest height from one end of the eating hall, holding the whole long table "
      + "down the middle of the room. ⚠️ ONE MAN IS STANDING ALONE HALFWAY ALONG IT, SMALL IN "
      + "THE FRAME, FACING THE TABLE WITH HIS HEAD DOWN — the slate-grey shirt and black "
      + "trousers. ⚠️ TEN STOOLS AND TEN WHITE ENAMEL PLATES ARE STILL IN PLACE ALONG THE "
      + "TABLE, THE PLATES WHERE THEY WERE LEFT AND EVERY STOOL STANDING BARE. ⚠️ THE LAMPS "
      + "DOWN THE CENTRE ARE BURNING LOW. ⚠️ THE DOORS AT THE FAR END STAND OPEN ONTO THE "
      + "NIGHT. ⚠️ THE ENDS AND CORNERS OF THE ROOM ARE BLACK.",
    u: ["ကျွန်တော်ကတော့ စားပွဲပေါ်မှာ ကျန်ခဲ့တဲ့ သက်မွန်ရဲ့စာရွက်ကို ကြည့်နေမိတယ်။",
      "တစ်ခုခု မမှန်သလို ခံစားနေရတယ်။", "ကျွန်တော် စာရွက်ကို ကောက်ယူလိုက်တယ်။"] },

  { t: "Who Wrote This", c: [[1, "stinger"]], l: "ဆွမ်းစားဆောင်", k: "paper", tm: "table",
    hall: true, note: true,
    w: ["စာရွက်", "သီဟ"],
    g: "ဒီစာကို ဘယ်သူရေးခဲ့တာလဲ? ရုပ်သေးက ရေးပေးခဲ့တာလား?",
    p: "Straight down on the small square of thin white paper held open flat in two hands, the "
      + "paper filling the frame and the slate-grey cuffs at its edges. ⚠️ THE TWO FOLD CREASES "
      + "STAND UP ACROSS IT AND THE TWO SHORT LINES OF SMALL DARK HANDWRITING RUN ACROSS THE "
      + "MIDDLE, SOFT AND SLIGHTLY OUT OF FOCUS. ⚠️ ONE CORNER IS GRUBBY. ⚠️ THE FINGERS HOLDING "
      + "IT ARE STEADY. ⚠️ THE LAMPLIGHT ON IT IS LOWER AND WARMER THAN BEFORE AND THE TABLE "
      + "BENEATH IS A DARK BLUR. ⚠️ THE REST OF THE SHEET IS PLAIN WHITE PAPER.",
    u: ["“အနီရောင်အင်္ကျီဝတ်ထားသူ၏အိုးကို ခွဲပါ…”", "ဒီစာကို ဘယ်သူရေးခဲ့တာလဲ?",
      "ရုပ်သေးက ရေးပေးခဲ့တာလား?"] },

  { t: "Thiha", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "⚠️ **“သီဟ…”** — ဇရပ်ဘက်ကနေ ရုပ်သေးရဲ့အသံ ထွက်လာတာ။",
    p: "Close on Thiha standing on the bare earth in front of the zayat, head-and-shoulders, lit "
      + "low and warm from one side by the oil lamps along the platform edge behind him. ⚠️ HIS "
      + "HEAD HAS SNAPPED ROUND TOWARDS THE PAVILION AND HIS EYES ARE WIDE AND FIXED ON SOMETHING "
      + "PAST THE EDGE OF FRAME. ⚠️ ONE HAND IS RAISED INTO THE LOWER FRAME HOLDING A SMALL SQUARE "
      + "OF WHITE PAPER. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. "
      + "Warm orange raking across one cheek and heavy black behind him.",
    u: ["အဲဒီအချိန်မှာ ကျွန်တော် မထင်မှတ်ထားတဲ့ စကားတစ်ခွန်း ကြားလိုက်ရတယ်။",
      "ဇရပ်ဘက်ကနေ ရုပ်သေးရဲ့အသံ ထွက်လာတာ။", "“သီဟ…”"] },

  { t: "It Was Looking Straight at Me", l: "ရွာလယ်ဇရပ်", k: "puppet",
    tm: "lamp", puppet: true,
    w: ["ရုပ်သေး", "ရွာလယ်ဇရပ်"],
    g: "⚠️ **ရုပ်သေးက ကျွန်တော့်ကို တည့်တည့်ကြည့်နေတယ်။**",
    p: "Level with the black marionette on the raised plank platform of the zayat, close enough "
      + "that it fills most of the frame. ⚠️ IT HANGS STRAIGHT DOWN FROM ITS CONTROL BAR WITH ITS "
      + "STRINGS TAUT AND ⚠️ ITS SMOOTH BLACK CARVED FACE TURNED SQUARE TO CAMERA. ⚠️ THE TWO "
      + "SHALLOW CARVED EYES ARE PAINTED OVER IN THE SAME DEAD BLACK AND THE CLOSED MOUTH IS CALM. "
      + "⚠️ THE CARVED SHOULDER AND ELBOW JOINTS AND THE STIFF POINTED HEADDRESS ARE CLEAR. ⚠️ TWO "
      + "CLAY OIL-LAMP CUPS BURN ON THE PLATFORM EDGE IN THE LOWER FRAME. ⚠️ THE HEAVY TEAK POSTS "
      + "AND THE BANYAN BEHIND IT ARE OUT OF FOCUS AND NEARLY BLACK.",
    u: ["ကျွန်တော် လန့်ပြီး ခေါင်းမော့လိုက်တယ်။", "ရုပ်သေးက ကျွန်တော့်ကို တည့်တည့်ကြည့်နေတယ်။",
      "“မင်းလက်ထဲက စာရွက်…”"] },

  { t: "I Did Not Give You That", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "paper", tm: "lamp",
    note: true,
    w: ["စာရွက်", "သီဟ"],
    g: "⚠️ **“အဲဒီစာကို ငါ မပေးခဲ့ဘူး…”**",
    p: "Straight down on the small square of thin white paper held open in two hands over bare "
      + "packed earth, the paper filling the frame and the slate-grey cuffs at its edges. ⚠️ THE "
      + "TWO CREASES AND THE TWO SHORT LINES OF SOFT DARK HANDWRITING ARE AS THEY HAVE ALWAYS "
      + "BEEN. ⚠️ THE LIGHT ON IT NOW IS LOW ORANGE OIL-LAMP LIGHT FROM ONE SIDE AND THE PAPER IS "
      + "WARM WHITE WITH A DEEP SHADOW ALONG ONE CREASE. ⚠️ THE DRY EARTH UNDER IT IS DARK AND OUT "
      + "OF FOCUS. ⚠️ THE FINGERS HOLDING IT HAVE GONE TIGHT ON THE EDGES.",
    u: ["ကျွန်တော် စာရွက်ကို ငုံ့ကြည့်လိုက်တယ်။", "ရုပ်သေးက ဆက်ပြောတယ်။",
      "“အဲဒီစာကို ငါ မပေးခဲ့ဘူး…”"] },

  { t: "What", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။ ဘာ?",
    p: "Close on Thiha standing in front of the zayat, head-and-shoulders, lit low and warm from "
      + "one side by the platform lamps. ⚠️ HIS EYES ARE ENORMOUS AND FIXED AND HIS MOUTH IS OPEN. "
      + "⚠️ HIS FACE HAS GONE PALE IN THE ORANGE LIGHT. ⚠️ THE HAND HOLDING THE PAPER HAS COME UP "
      + "INTO THE LOWER FRAME AND THE PAPER IS CRUSHED SLIGHTLY AT THE EDGE. ⚠️ THE SCAR ABOVE HIS "
      + "LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ HEAVY BLACK BEHIND HIM WITH ONE SMALL "
      + "LAMP FLAME OUT OF FOCUS BEYOND HIS SHOULDER.",
    u: ["ကျွန်တော့်ရင်ထဲ ဒိန်းခနဲဖြစ်သွားတယ်။", "ဘာ?", "ကျွန်တော် ချက်ချင်း မေးလိုက်တယ်။"] },

  { t: "Then Who Did", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "puppet", tm: "lamp", puppet: true,
    w: ["ရုပ်သေး", "ရွာလယ်ဇရပ်"],
    g: "⚠️ **ရုပ်သေးက ပြန်မဖြေဘူး။** — သူ့ခေါင်းက အောက်ကို ငုံ့နေတယ်။",
    p: "Level with the black marionette on the zayat platform, holding it whole from the control "
      + "bar down. ⚠️ IT HANGS STRAIGHT ON ITS STRINGS AND ⚠️ ITS CARVED HEAD IS TIPPED FORWARD "
      + "AND DOWN ON ITS NECK, HELD THERE, THE SMOOTH BLACK FACE ANGLED AT THE PLANKS BELOW IT. ⚠️ "
      + "THE STRINGS AT THE BACK OF THE HEAD HAVE GONE SLACK AND THE ONES AT THE SHOULDERS ARE "
      + "STILL TAUT. ⚠️ THE LIMBS HANG RIGID AND THE CARVED JOINTS ARE PLAINLY VISIBLE. ⚠️ TWO OIL "
      + "LAMPS BURN ON THE PLATFORM EDGE. ⚠️ IT IS PLAINLY A CARVED WOODEN OBJECT ON STRINGS.",
    u: ["“ဒါဆို ဘယ်သူပေးခဲ့တာလဲ!”", "ရုပ်သေးက ပြန်မဖြေဘူး။",
      "သူ့ခေါင်းကို ဖြည်းဖြည်းချင်း အောက်ငုံ့လိုက်တယ်။"] },

  { t: "She Believed It", l: "ရွာလယ်ဇရပ်", k: "paper", tm: "lamp", note: true,
    w: ["စာရွက်", "သီဟ"],
    g: "သက်မွန်က ဒီစာကို ယုံပြီး မင်းခန့်ကို သတ်ခဲ့တာ။",
    p: "Straight down on the small square of white paper held open in two hands over bare earth, "
      + "filling the frame. ⚠️ THE SHEET HAS BEEN TURNED A LITTLE IN THE HANDS AND THE LAMPLIGHT "
      + "NOW CROSSES IT FROM THE OTHER SIDE, SO THE TWO CREASES THROW THEIR SHADOWS THE OTHER WAY. "
      + "⚠️ THE TWO SHORT LINES OF DARK HANDWRITING STAY SOFT AND SLIGHTLY OUT OF FOCUS. ⚠️ ONE "
      + "THUMB HAS MOVED ONTO THE EDGE OF THE PAPER. ⚠️ THE GRUBBY CORNER IS CLEARLY VISIBLE. ⚠️ "
      + "THE EARTH BELOW IS DARK AND OUT OF FOCUS.",
    u: ["ကျွန်တော် စာရွက်ကို ထပ်ကြည့်လိုက်တယ်။", "သက်မွန်က ဒီစာကို ယုံပြီး မင်းခန့်ကို သတ်ခဲ့တာ။",
      "နောက်ဆုံး သူကိုယ်တိုင်လည်း သေဆုံးသွားခဲ့ရတယ်။"] },

  { t: "Somebody Is Playing a Second Game", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "thiha",
    tm: "lamp",
    w: ["သီဟ"],
    g: "⚠️ **ကျွန်တော်တို့ကို တမင်လှည့်စားနေတဲ့ တစ်ယောက်ယောက် ရှိနေတာပဲ။**",
    p: "Close on Thiha standing in front of the zayat, head-and-shoulders, lit low and warm from "
      + "one side. ⚠️ HIS EYES HAVE COME UP OFF THE PAPER AND ARE LOOKING STRAIGHT PAST THE LENS "
      + "AT SOMETHING A LONG WAY OFF. ⚠️ HIS MOUTH IS SHUT AND HIS JAW IS SET HARD. ⚠️ HIS FACE IS "
      + "STILL. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ ONE SIDE "
      + "OF HIS FACE IS WARM ORANGE AND THE OTHER IS IN DEEP SHADOW. Black behind him.",
    u: ["ဒါပေမယ့် ဒီစာကို ရုပ်သေးက မပေးခဲ့ဘူးဆိုရင်…",
      "ဒီပွဲတွေကြားထဲမှာ ကျွန်တော်တို့ကို တမင်လှည့်စားနေတဲ့ တစ်ယောက်ယောက် ရှိနေတာပဲ။"] },

  { t: "Eight in Front of the Zayat", l: "ရွာလယ်ဇရပ်", k: "group", tm: "lamp", count: true,
    w: ["နန္ဒာ", "ကိုဟန်ဇော်", "ဦးဘဦး", "ရဲအောင်", "သဇင်", "မေဇင်"],
    g: "နန္ဒာ။ ကိုဟန်ဇော်။ ဦးဘဦး။ ရဲအောင်။",
    p: "At chest height on the bare earth in front of the zayat, holding ⚠️ SEVEN PEOPLE STANDING "
      + "IN A LOOSE SPREAD LINE FACING CAMERA, each one complete head to foot, separated from the "
      + "others by clear space and unoccluded: Nanda in teal-green, Ko Han Zaw in the checked "
      + "shirt, U Ba Oo in the off-white taikpon, Ye Aung in the grey zip jacket, Thazin in "
      + "powder-blue, May Zin in the white blouse and spectacles, Daw Khin Ma in mustard-yellow. "
      + "⚠️ NOBODY IS TOUCHING ANYBODY AND EVERY FACE IS LIT THE SAME BY THE OIL LAMPS ALONG THE "
      + "PLATFORM EDGE BEHIND THEM. ⚠️ THE GROUND AT THEIR FEET IS BARE PACKED EARTH.",
    u: ["ကျွန်တော် ဇရပ်ရှေ့မှာ ရပ်နေတဲ့ ကျန်ရစ်သူတွေကို လှမ်းကြည့်လိုက်တယ်။", "နန္ဒာ။", "ကိုဟန်ဇော်။",
      "ဦးဘဦး။", "ရဲအောင်။"] },

  { t: "Eight People", l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["သဇင်"],
    g: "သဇင်။ မေဇင်။ ဒေါ်ခင်မာ။ ပြီးတော့ ကျွန်တော်။ လူရှစ်ယောက်။",
    p: "Close on Thazin standing on the bare earth in front of the zayat, head-and-shoulders, lit "
      + "low and warm from one side by the lamps along the platform edge. ⚠️ SHE IS SQUARE TO "
      + "CAMERA AND HER EYES ARE DIRECTLY ON THE LENS. ⚠️ HER MOUTH IS SHUT AND HER FACE IS QUIET "
      + "AND GIVES NOTHING AWAY. ⚠️ HER LONG STRAIGHT BLACK HAIR IS WORN COMPLETELY LOOSE PAST HER "
      + "SHOULDERS WITH A CENTRE PARTING. ⚠️ THE SMALL PLAIN WOODEN PENDANT ON ITS DARK CORD IS AT "
      + "HER THROAT. ⚠️ THE PALE POWDER-BLUE BLOUSE. ⚠️ WARM ORANGE DOWN ONE SIDE OF HER FACE AND "
      + "BLACK BEHIND HER.",
    u: ["သဇင်။", "မေဇင်။", "ဒေါ်ခင်မာ။", "ပြီးတော့ ကျွန်တော်။", "လူရှစ်ယောက်။"] },

  { t: "Which of Them Is Lying", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "သူတို့ထဲမှာ ဘယ်သူက အမှန်အတိုင်း ပြောနေတာလဲ? ဘယ်သူက လိမ်နေတာလဲ?",
    p: "Close on Thiha standing in front of the zayat, head-and-shoulders, lit low and warm from "
      + "one side. ⚠️ HIS EYES ARE ON SOMETHING IN FRONT OF HIM JUST PAST THE "
      + "LENS AND HIS HEAD IS TURNING WITH THEM. ⚠️ HIS MOUTH IS SHUT AND HIS BROWS ARE DRAWN "
      + "TOGETHER. ⚠️ THE PAPER IS STILL IN THE HAND AT THE BOTTOM OF FRAME. ⚠️ THE SCAR ABOVE HIS "
      + "LEFT EYEBROW IS VISIBLE. The slate-grey shirt. Warm orange on one cheek, black behind.",
    u: ["သူတို့ထဲမှာ ဘယ်သူက အမှန်အတိုင်း ပြောနေတာလဲ?", "ဘယ်သူက လိမ်နေတာလဲ?",
      "ကျွန်တော် စဉ်းစားနေတုန်း—"] },

  { t: "Drums a Long Way Off", c: [[1, "bigstinger"]], l: "ရွာပွဲခင်း", k: "road", tm: "moon",
    w: ["ရွာပွဲခင်း"],
    g: "⚠️ **ဒုံး… ဒုံး… ဒုံး…** — အဝေးကနေ အိုးစည်သံတွေ ထွက်လာတယ်။",
    p: "At chest height in the middle of the wide earth road, looking straight down its length "
      + "towards the far end of the village. ⚠️ TALL GOLD CEREMONIAL UMBRELLAS STAND IN TWO ROWS "
      + "ALONG BOTH SIDES OF THE ROAD FAR OFF, UNLIT AND GREY IN THE MOONLIGHT, with strings of "
      + "paper lanterns hanging dark between bamboo poles above them. ⚠️ A CIRCLE OF TRADITIONAL "
      + "DRUMS STANDS UNATTENDED AT ONE SIDE. ⚠️ THE ROAD SURFACE IS PACKED PALE EARTH WITH TWO "
      + "WORN CART RUTS. ⚠️ COLD BLUE-GREY LIGHT, COLOUR DRAINED ALMOST TO MONOCHROME. ⚠️ THERE IS "
      + "NOBODY IN THE PICTURE.",
    u: ["အဝေးကနေ အိုးစည်သံတွေ ထွက်လာတယ်။", "ဒုံး… ဒုံး… ဒုံး…",
      "ကျွန်တော်တို့အားလုံး လှည့်ကြည့်လိုက်ကြတယ်။"] },

  { t: "The Lanterns Come On", c: [[1, "bigstinger"]], l: "ရွာပွဲခင်း", k: "road", tm: "lantern",
    fest: true,
    w: ["ရွာပွဲခင်း"],
    g: "⚠️ **ရောင်စုံမီးပုံးတွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။**",
    p: "At chest height in the middle of the same earth road, looking down its length. ⚠️ THE "
      + "STRINGS OF COLOURED PAPER LANTERNS OVERHEAD ARE NOW LIT ALONG THE WHOLE LENGTH OF THE "
      + "ROAD, red, green and yellow, throwing soft uneven colour down onto the packed earth. ⚠️ "
      + "THE TALL GOLD CEREMONIAL UMBRELLAS ON BOTH SIDES ARE PICKED OUT WARM AND BRIGHT. ⚠️ RED "
      + "AND GOLD CLOTH BUNTING IS TIED ALONG THE BAMBOO POLES. ⚠️ DEEP SHADOW LIES BETWEEN THE "
      + "LANTERNS. ⚠️ THE ROAD UNDER THEM IS BARE PACKED EARTH AND THERE IS NOT ONE PERSON "
      + "ANYWHERE IN IT.",
    u: ["ခုနက မှောင်မည်းနေတဲ့ ရွာလမ်းမကြီးတစ်လျှောက်မှာ ရောင်စုံမီးပုံးတွေ တစ်လုံးပြီးတစ်လုံး လင်းလာတယ်။",
      "ရွှေရောင်ထီးတွေ။", "ပန်းကုံးတွေ။"] },

  { t: "Dressed and Deserted", l: "ရွာပွဲခင်း", k: "wide", tm: "lantern", fest: true,
    w: ["ရွာပွဲခင်း"],
    g: "ရှင်လောင်းလှည့်ပွဲတစ်ခု စတင်တော့မယ့်ပုံစံ။ ဒါပေမယ့် လူတစ်ယောက်မှ မရှိဘူး။",
    p: "Wide at chest height across the open earth of the procession ground, far enough back to "
      + "hold the whole of it. ⚠️ TWO ROWS OF TALL GOLD CEREMONIAL UMBRELLAS FORM A PROCESSION "
      + "AVENUE DOWN THE MIDDLE WITH LIT PAPER LANTERNS STRUNG BETWEEN BAMBOO POLES ABOVE THEM. "
      + "⚠️ DECORATED TIMBER PANDALS HUNG WITH FLOWER GARLANDS STAND ALONG BOTH SIDES. ⚠️ A CIRCLE "
      + "OF TRADITIONAL DRUMS AND A HSAING WAING STAND READY AT ONE SIDE WITH NOBODY AT THEM. ⚠️ "
      + "EVERY LAMP AND LANTERN IS LIT AND EVERYTHING IS FULLY DRESSED. ⚠️ THE BARE EARTH RUNS "
      + "AWAY EMPTY IN EVERY DIRECTION AND THERE IS NOBODY IN THE PICTURE.",
    u: ["အလှဆင်ထားတဲ့ မဏ္ဍပ်တွေ။", "ရှင်လောင်းလှည့်ပွဲတစ်ခု စတင်တော့မယ့်ပုံစံ။",
      "ဒါပေမယ့် လူတစ်ယောက်မှ မရှိဘူး။"] },

  { t: "He Stepped Back", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "ဦးဘဦးရဲ့မျက်နှာဟာ ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။",
    p: "Close on U Ba Oo standing on the bare earth in front of the zayat, head-and-shoulders, lit "
      + "low and warm from one side by the platform lamps, with a faint wash of coloured lantern "
      + "light from very far behind camera on the other side of his face. ⚠️ HIS EYES ARE WIDE AND "
      + "FIXED ON SOMETHING A LONG WAY OFF PAST THE LENS. ⚠️ HIS MOUTH IS OPEN AND SLACK. ⚠️ HIS "
      + "FACE HAS GONE GREY AND BLOODLESS IN THE WARM LIGHT. ⚠️ THE FULL WHITE HAIR AND THE DEEP "
      + "LINES DOWN HIS CHEEKS. ⚠️ THE OFF-WHITE TAIKPON. Black behind him.",
    u: ["အဲဒီအချိန်မှာ ဦးဘဦးက အဝေးကို စိုက်ကြည့်ရင်း နောက်ဆုတ်သွားတယ်။",
      "သူ့မျက်နှာဟာ ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။", "ကျွန်တော် သူ့ကို မေးလိုက်တယ်။"] },

  { t: "What Is It, Uncle", l: "ရွာလယ်ဇရပ်", k: "two", tm: "lamp",
    w: ["သီဟ", "ဦးဘဦး"],
    g: "“ဦးလေး… ဘာဖြစ်တာလဲ?” — “ဒီပွဲ…”",
    p: "Two shot at chest height on the bare earth in front of the zayat, Thiha on one side and U "
      + "Ba Oo on the other, both complete in frame, facing each other in profile with clear space "
      + "between them. ⚠️ THIHA'S HEAD IS FORWARD AND HIS MOUTH IS OPEN. ⚠️ U BA OO IS TURNED HALF "
      + "AWAY WITH HIS FACE STILL POINTED OFF DOWN THE VILLAGE PAST THE EDGE OF FRAME. ⚠️ BOTH "
      + "FACES ARE LIT THE SAME WARM ORANGE BY THE PLATFORM LAMPS BEHIND THEM. ⚠️ THE HEAVY TEAK "
      + "POSTS OF THE ZAYAT RISE BEHIND BOTH OF THEM. ⚠️ THE GROUND AT THEIR FEET IS BARE EARTH.",
    u: ["“ဦးလေး… ဘာဖြစ်တာလဲ?”", "ဦးဘဦးက တုန်နေတဲ့အသံနဲ့ ပြန်ဖြေတယ်။", "“ဒီပွဲ…”"] },

  { t: "I Have Seen This Festival", c: [[1, "stinger"]], l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "⚠️ **“ဒီပွဲကို ငါ မြင်ဖူးတယ်…”**",
    p: "Close on U Ba Oo standing in front of the zayat, head-and-shoulders, turned three quarters "
      + "away from camera so that his face is in profile against the black of the village beyond. "
      + "⚠️ HIS EYES ARE FIXED ON THE DISTANT LIT GROUND PAST THE EDGE OF FRAME AND A FAINT WASH "
      + "OF COLOURED LANTERN LIGHT CATCHES THE FRONT OF HIS FACE. ⚠️ HIS MOUTH IS OPEN. ⚠️ HIS "
      + "WHITE HAIR IS RIMMED WARM BY THE LAMPS BEHIND HIM. ⚠️ THE OFF-WHITE TAIKPON COLLAR AT HIS "
      + "THROAT. ⚠️ EVERYTHING BEHIND AND BEYOND HIM IS BLACK.",
    u: ["“ဘာပွဲလဲ ဦးလေး?”", "သူက အဝေးက ရွှေထီးတွေကို ကြည့်နေတယ်။", "“ဒီပွဲကို ငါ မြင်ဖူးတယ်…”"] },

  { t: "When", l: "ရွာလယ်ဇရပ်", k: "thiha", tm: "lamp",
    w: ["သီဟ"],
    g: "“ဘယ်တုန်းကလဲ?”",
    p: "Close on Thiha standing in front of the zayat, head-and-shoulders, lit low and warm from "
      + "one side. ⚠️ HIS BROWS ARE PULLED TOGETHER AND HIS EYES ARE NARROWED AND HELD ON SOMEBODY "
      + "BESIDE THE LENS. ⚠️ HIS MOUTH IS OPEN ON A SHORT QUESTION. ⚠️ HIS HEAD IS TILTED SLIGHTLY "
      + "FORWARD. ⚠️ THE SCAR ABOVE HIS LEFT EYEBROW IS VISIBLE. The slate-grey shirt. ⚠️ ONE LAMP "
      + "FLAME BURNS OUT OF FOCUS BEYOND HIS SHOULDER AND THE REST IS BLACK.",
    u: ["ကျွန်တော် မျက်မှောင်ကြုတ်လိုက်တယ်။", "“ဘယ်တုန်းကလဲ?”",
      "ဦးဘဦးက ကျွန်တော့်ကို ဖြည်းဖြည်းချင်း လှည့်ကြည့်တယ်။"] },

  { t: "Two Thousand and Eight", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "face", tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "⚠️ **“၂၀၀၈ ခုနှစ်က…”**",
    p: "Close on U Ba Oo standing in front of the zayat, head-and-shoulders, now turned square to "
      + "camera and lit low and warm from one side by the platform lamps. ⚠️ HIS EYES ARE DIRECTLY "
      + "ON THE LENS AND THEY ARE WIDE AND WET AND FULL OF FEAR. ⚠️ HIS MOUTH IS OPEN ON THE START "
      + "OF A SENTENCE. ⚠️ HIS FACE IS GREY AND HIS LOWER LIP IS NOT STILL. ⚠️ THE FULL WHITE HAIR "
      + "AND THE DEEP VERTICAL LINES DOWN HIS LONG NARROW FACE. ⚠️ THE BUTTONED OFF-WHITE TAIKPON. "
      + "⚠️ SOLID BLACK BEHIND HIS HEAD AND SHOULDERS.",
    u: ["သူ့မျက်လုံးထဲမှာ ကြောက်လန့်မှုတွေ ပြည့်နေတယ်။ ပြီးတော့—",
      { text: "“၂၀၀၈ ခုနှစ်က…”", say: "“နှစ်ထောင့်ရှစ် ခုနှစ်က…”" }] },

  { t: "The Day They All Disappeared", c: [[1, "bigstinger"]], l: "ရွာလယ်ဇရပ်", k: "face",
    tm: "lamp",
    w: ["ဦးဘဦး"],
    g: "⚠️ **“ဒီရွာက လူတွေအားလုံး ပျောက်သွားတဲ့နေ့မှာ…”**",
    p: "Close on U Ba Oo in front of the zayat, head-and-shoulders, held tighter than before and "
      + "lit low from one side. ⚠️ HIS EYES ARE STILL ON THE LENS AND THEY HAVE STOPPED MOVING. "
      + "⚠️ HIS MOUTH IS OPEN ON THE END OF A SENTENCE AND HIS JAW IS SLACK. ⚠️ ONE WET LINE HAS "
      + "COME DOWN THE DEEP CREASE OF HIS CHEEK. ⚠️ THE WHITE HAIR IS RIMMED WARM ALONG ITS EDGE "
      + "AND HIS FACE IS BLOODLESS. ⚠️ THE OFF-WHITE TAIKPON. ⚠️ THE BLACK BEHIND HIM IS FLAT AND "
      + "COMPLETE AND NOTHING IN IT RESOLVES INTO ANYTHING AT ALL.",
    u: ["“ဒီရွာက လူတွေအားလုံး ပျောက်သွားတဲ့နေ့မှာ…”"] },

];

/**
 * Burmese units under about fourteen characters come back from TTS
 * mispronounced or as nothing at all, so a fragment is folded into the line it
 * introduces; the pause comes from the beat between units instead.
 *
 * ⚠️ A UNIT MAY BE AN OBJECT. Numerals need a `say` field written out in words
 * — ၂၀၀၈ comes back as something that is not a year — so those units arrive as
 * { text, say } and are left exactly where the board put them.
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

const HALL = "ဆွမ်းစားဆောင်";
/** Framings wide enough to hold the rest of the table. */
const ROOM_K = new Set(["two", "across", "end", "wide", "group", "high", "floor"]);

SCENES.forEach((s) => {
  s.cam = CAM3[s.k];
  if (!s.cam) throw new Error(`shot "${s.t}" has no camera for k="${s.k}"`);
  s.time = TIME[s.tm || "table"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.hall) cont += CONT_HALL;
  /**
   * ⚠️ THE TABLE DRESSING RIDES ON THE LOCATION, NEVER ON A FLAG.
   *
   * CONT_PLATES used to be gated on a per-shot `plates: true`. It was set on
   * thirteen shots out of the hundred and ten that happen in this room, which
   * is exactly what a flag that has to be remembered a hundred and ten times
   * is worth. The thirteen were the ones where a plate was the subject; every
   * ordinary close and two shot went out with no plate described at all, and
   * came back with a bare table.
   *
   * The location cannot be forgotten, because a shot in this room has to say
   * it is in this room to get the room. So the dressing hangs off that. The
   * old `plates: true` keys are left on those thirteen scenes and no longer do
   * anything.
   */
  if (s.l === HALL) cont += CONT_PLATES;
  /**
   * ⚠️ ONLY CLAIM A CROWD IN A FRAME THAT COULD HOLD ONE.
   *
   * CONT_ROOM went on all hundred and ten hall shots at first, head-and-
   * shoulders crops included. On a close-up there is nowhere for eight more
   * people to be, so Flow put them where it could — another table behind the
   * subject, with invented faces at it, because a shot that attaches one
   * character plate has given it exactly one face to work from.
   *
   * So the clause rides on the shot's own framing. A two shot, an end shot, a
   * wide or a group shot shows the length of the table and can hold the rest
   * of the group; those also carry the plates of the people named in them. A
   * close, a pair of hands or the shut doors shows the table and its rice and
   * lets the room beyond go black, which is what this film looked like before
   * any of this and what it should look like still.
   */
  if (s.l === HALL && ROOM_K.has(s.k)) cont += CONT_ROOM;
  if (s.seat) cont += CONT_SEAT;
  if (s.puppet) cont += CONT_PUPPET;
  if (s.loss) cont += CONT_LOSS;
  if (s.count) cont += CONT_COUNT;
  if (s.note) cont += CONT_NOTE;
  if (s.fest) cont += CONT_FEST;
  s.cont = cont;
  s.style = STYLE;
});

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

export { CONT, STYLE };
