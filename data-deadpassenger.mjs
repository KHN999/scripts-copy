/**
 * လူသေကို သယ်ခဲ့တဲ့ည — THE NIGHT I CARRIED A CORPSE.
 *
 * Aung Khant drives a hired van. For two lakh he takes a body wrapped in white
 * cloth from a house in North Dagon towards Bago, with the dead woman's brother
 * in the passenger seat and the rain coming down hard. At eleven the phone
 * rings from a number he does not know, and the woman on it says she is May
 * Thet — the name of the parcel lying in the back — and that the man beside him
 * is not her brother.
 *
 * He is not. He is Than Zaw, who she left, who owed her money, who hit her once
 * and thought he had killed her. She was alive the whole way: unconscious,
 * wrapped and tied, an hour from a hole near his village. The calls bought the
 * time it took to get her to a tea shop and a telephone.
 *
 * And they did not come from her. Her phone had been lost three days. The
 * number belonged to her mother, who died six months ago, and the last thing
 * it ever sent was a line saying that auntie had not been alone in the back of
 * the van that night.
 *
 * ──────────────────────────────────────────────────────────────────────────
 *
 * SIX RULES THIS BOARD IS BUILT ON.
 *
 * 1. ⚠️ THE VOICE IS NEVER IN THE PICTURE. Thirty-seven shots are a telephone
 *    call, fourteen of them from somebody who cannot be calling. ⚠️ IN NOT ONE
 *    OF THEM IS THERE A
 *    FIGURE, A FACE, AN OUTLINE, A REFLECTION OR A SHAPE. What the camera gets
 *    is the man listening and the ordinary inside of a van. See CONT_CALL.
 *
 * 2. ⚠️ THE PARCEL IS A SHAPE, NOT A BODY. The white bundle appears in seven
 *    shots and is the same simple wrapped shape in every one of them — clean,
 *    dry, tied with three bands, meeting over both ends, nothing uncovered and
 *    nothing showing. It is opened exactly once, in shot 83, and what is under
 *    it is a living woman with her eyes closed. See CONT_WRAP.
 *
 * 3. ⚠️ SHE IS ALIVE IN EVERY FRAME SHE IS IN. May Thet is unconscious for
 *    two-thirds of the film and the audience must not be told so until the
 *    police say it — which is why she is never seen at all until shot 83, and
 *    is warm, whole and ordinary in every frame from then on. ⚠️ HER REFERENCE
 *    PLATE IS A LIVING WOMAN. A plate that says otherwise spoils shot 83.
 *
 * 4. ⚠️ NOBODY IS EVER SHOWN BEING HURT. The one act of violence in this story
 *    is told across a tea-shop table, months after it happened, by the man who
 *    did it. The camera stays on his hands and his face. ⚠️ NO BLOW, NO FALL,
 *    NO INJURY AND NO MARK IS IN ANY FRAME OF THIS BOARD.
 *
 * 5. ⚠️ ONE MAN, TWO NAMES. Ko Win Naing IS Than Zaw. He is photographed
 *    exactly the same before the confession and after it — same face, same
 *    light, same ordinary tired man in a checked shirt. What he did is the
 *    story; how he is lit is not a clue. See CONT_MAN.
 *
 * 6. ⚠️ THE WOMAN IN WHITE IS IN EXACTLY ONE FRAME. Shot 118, small, in the
 *    glass of a rear-view mirror, and nowhere else in the film — not in the
 *    opening, not in the mirror shots before it, not behind anybody, not in
 *    any dark. ⚠️ SHE IS NOT A REFERENCE PLATE, so no later shot can attach
 *    her by accident. See CONT_WHITE.
 *
 * ⚠️ AND THE PHONE NEVER SHOWS A NAME. Every screen in this film is a short
 * row of plain numerals on a dark background. A name on the glass would answer
 * the question the whole film is asking. See CONT_SCREEN.
 */

export const TITLE = "လူသေကို သယ်ခဲ့တဲ့ည";

export const CAST = [
  { name: "အောင်ခန့်", en: "Aung Khant — the narrator, thirty-one, drives a hired van",
    prompt:
      "A Burmese man of thirty-one. ⚠️ HE IS CLEARLY ONE PERSON AND ALWAYS THE SAME PERSON. Short "
      + "black hair cut close at the sides and a little longer on top, a lean clean-shaven face "
      + "with a square jaw, dark brown eyes, mid-brown skin. He wears a plain pale blue "
      + "short-sleeved shirt with the collar open and a dark green checked cotton longyi, and a "
      + "cheap steel watch on his left wrist. ⚠️ HE IS A HEALTHY, AWAKE, ORDINARY WORKING DRIVER "
      + "and he looks it: steady on his feet, hands loose at his sides." },

  { name: "ကိုဝင်းနိုင်", en: "Ko Win Naing — the passenger, about forty",
    prompt:
      "A Burmese man of about forty. ⚠️ HE IS CLEARLY ONE PERSON AND ALWAYS THE SAME PERSON, AND "
      + "HE IS THE ONLY MAN OF THIS AGE ANYWHERE IN THIS STORY. Heavy through the shoulders and "
      + "thickening at the waist, a broad flat face, thick black hair pushed straight back, two "
      + "days of stubble along the jaw. Deep lines under the eyes and the whites of his eyes "
      + "faintly pink, like a man at the end of a very long day. He wears a dark red and black checked "
      + "short-sleeved shirt worn loose over a brown longyi, and rubber slippers. ⚠️ HE IS CALM, "
      + "TIRED AND COMPLETELY ORDINARY, HIS HANDS EMPTY AND IN PLAIN VIEW." },

  { name: "မေသက်", en: "May Thet — the young woman, twenty-eight",
    prompt:
      "A Burmese woman of twenty-eight. ⚠️ SHE IS ALIVE, WARM AND ENTIRELY ORDINARY IN THIS "
      + "PICTURE — good colour in her face, clear dark eyes open and looking at the camera, soft "
      + "colour in her lips, her weight on her own two feet. Long straight black hair to the "
      + "shoulders, parted in the middle and tucked behind one ear. She wears a pale yellow "
      + "short-sleeved cotton blouse and a dark blue patterned longyi, and a thin gold chain. "
      + "⚠️ HER SKIN IS SMOOTH AND EVEN IN COLOUR AND HER FACE IS RESTED AND WHOLE." },

  { name: "ရဲအရာရှိ", en: "The police officer — about forty-five",
    prompt:
      "A Burmese police officer of about forty-five. ⚠️ HE IS CLEARLY ONE PERSON AND ALWAYS THE "
      + "SAME PERSON. A square, weathered face, close-cropped greying hair, a trimmed moustache. "
      + "He wears a plain dark blue-grey uniform shirt with buttoned breast pockets and plain "
      + "cloth shoulder straps, tucked into dark blue-grey trousers with a black belt, and a "
      + "soft peaked cap of the same colour. ⚠️ HIS HANDS ARE EMPTY AND HIS EXPRESSION IS CALM "
      + "AND BUSINESSLIKE." },
];

export const PROPS = [
  { name: "ဖုန်း", en: "The driver's phone",
    prompt:
      "A cheap black touchscreen smartphone, about six inches, in a scuffed black rubber case "
      + "with the corners worn grey. The glass is clean but marked with fine scratches that catch "
      + "the light. ⚠️ THE PHONE IS UPRIGHT AND IT IS RINGING, AND THE GLASS IS LIT FROM "
      + "INSIDE WITH A COOL WHITE-BLUE LIGHT THAT FALLS ON WHATEVER IS NEAREST IT. Near the top "
      + "of the screen sits a plain grey circle the size of a thumbnail with nothing inside it. "
      + "Under that circle, across the upper third of the glass, the eleven digits 09450038502 "
      + "run in one unbroken row of pale type. Across the lower third sit two round buttons a "
      + "finger's width apart, each about as wide as a fingertip — the left one green, the right "
      + "one red, and each carrying a small white telephone-handset shape in the middle of it. "
      + "⚠️ THOSE ELEVEN DIGITS AND THOSE TWO HANDSET SHAPES ARE THE WHOLE OF THE MARKING ON THE "
      + "GLASS. ⚠️ IT IS AN ORDINARY WORKING PHONE, WHOLE AND UNDAMAGED." },

  { name: "အဖြူရောင်အထုပ်", en: "The white-wrapped parcel",
    prompt:
      "A long parcel wrapped in plain white cotton cloth, about the length of a grown person, "
      + "lying flat on a hard surface. ⚠️ THE CLOTH IS CLEAN, DRY AND PLAIN WHITE "
      + "ALONG ITS WHOLE LENGTH, wrapped smooth and close and tied with three flat bands of the "
      + "same white cloth — one at each end and one across the middle. ⚠️ THE WRAPPING MEETS AND "
      + "FOLDS OVER AT BOTH ENDS SO THAT THE PARCEL IS CLOSED EVERYWHERE AND NOTHING AT ALL IS "
      + "UNCOVERED. ⚠️ IT IS ONE SIMPLE, SMOOTH, STILL SHAPE." },

  { name: "ကားဟောင်း", en: "The old white van",
    prompt:
      "An old high-roofed white Japanese passenger van of the nineteen-nineties, the shape used "
      + "everywhere in Myanmar for hire work — a short bonnet, a flat upright front, sliding side "
      + "door, two doors at the back, steel wheels with plain hubcaps. ⚠️ THE PAINT IS CHALKY "
      + "WHITE, DULLED AND FADED BUT WHOLE AND UNBROKEN EVERYWHERE, with road dirt along the "
      + "lower panels and a fine film of red dust in the window rubbers. The glass is clear. "
      + "⚠️ IT IS AN ORDINARY WORKING VEHICLE IN GOOD ORDER." },
];

export const LOCS = [
  { name: "ကားရှေ့ခန်း", en: "The front of the van",
    prompt:
      "The front compartment of an old white Myanmar hire van, seen from inside. Two worn "
      + "high-backed seats in grey synthetic cloth with a gap between them, a flat black "
      + "dashboard with a round plain instrument cluster, a big thin-rimmed steering wheel, a "
      + "gear lever rising from the floor beside the driver's knee. A rear-view mirror on a stalk "
      + "at the top of the windscreen, a small plastic phone cradle clipped to the dash vent, a "
      + "cloth over the dash top. ⚠️ EVERYTHING IS WORN BUT CLEAN, TIDY AND WHOLE." },

  { name: "ကားနောက်ခန်း", en: "The back of the van",
    prompt:
      "The rear compartment of an old white Myanmar hire van with the seats taken out: a bare "
      + "ribbed steel floor painted grey, plain panelled side walls, a high roof, and two plain "
      + "doors at the back with simple lever handles. There are no windows in the back and no "
      + "lamp inside it. ⚠️ THE SPACE IS COMPLETELY BARE AND COMPLETELY EMPTY — ribbed floor, "
      + "plain walls, closed doors, and nothing else of any kind in it." },

  { name: "မြောက်ဒဂုံအိမ်", en: "The house in North Dagon",
    prompt:
      "A small single-storey house in an outer suburb of Yangon at night, standing back from a "
      + "narrow concrete lane behind a low brick wall and a steel gate. Rendered walls painted "
      + "pale green and streaked by rain, a corrugated iron roof, barred windows with the "
      + "shutters open, a short flight of steps to a wooden front door with one bare bulb above "
      + "it. ⚠️ THE LANE AND THE WALLS ARE WET AND SHINING. ⚠️ THERE IS NOBODY IN THIS PICTURE." },

  { name: "ပဲခူးလမ်းမ", en: "The Yangon–Bago road at night",
    prompt:
      "A two-lane asphalt highway through flat open country in lower Myanmar at night, in heavy "
      + "rain. The surface is black and streaming and throws back whatever light falls on it. "
      + "Low scrub and the ragged tops of palms on both sides, a broken white line down the "
      + "middle, no street lighting of any kind and no other traffic. ⚠️ THE SKY IS COMPLETELY "
      + "BLACK. ⚠️ THERE IS NOBODY IN THIS PICTURE." },

  { name: "လက်ဖက်ရည်ဆိုင်", en: "The roadside tea shop",
    prompt:
      "A small open-fronted roadside tea shop on a Myanmar highway at night. A corrugated iron "
      + "awning on steel poles over a concrete apron, four low aluminium tables with red plastic "
      + "stools around them, a glass-fronted counter at the back with a kettle and stacked "
      + "glasses, two bare bulbs on a wire under the awning. Wet tarmac in front of it and black "
      + "country behind. ⚠️ THE SHOP IS LIT, ORDINARY AND OPEN FOR BUSINESS." },

  { name: "ဆေးရုံအခန်း", en: "The hospital room",
    prompt:
      "A small plain hospital room in Myanmar by day. One steel-framed bed with a thin mattress "
      + "and white sheets, a drip stand beside it, a steel locker, a plastic chair, pale green "
      + "painted walls and a grey terrazzo floor. A tall window with a plain curtain pushed back "
      + "lets flat daylight across the bed. ⚠️ THE ROOM IS CLEAN, TIDY, ORDINARY AND QUIET. "
      + "⚠️ THERE IS NOBODY IN THIS PICTURE." },

  { name: "ရဲစခန်း", en: "The police station front room",
    prompt:
      "The front room of a small Myanmar police station by day. A long wooden counter with a "
      + "hinged flap, a steel desk behind it with a ledger open on top, wooden chairs along a "
      + "wall painted pale blue to waist height and cream above, a ceiling fan, a barred window "
      + "with daylight coming through it and a noticeboard with papers pinned to it. ⚠️ THE ROOM "
      + "IS PLAIN, TIDY AND ORDINARY. ⚠️ THERE IS NOBODY IN THIS PICTURE." },
];

const CAM = {
  wheel: "ON THE DRIVER. Camera at eye height low over the dashboard on the passenger side, "
    + "square to the man behind the steering wheel, his face and his hands on the wheel both in "
    + "frame.",
  pass: "ON THE PASSENGER SEAT. Camera at eye height from the driver's side, square to the front "
    + "passenger seat and whoever is sitting in it.",
  both: "ACROSS THE CAB. Camera at head height from behind and between the two front seats, "
    + "holding the driver and the passenger side by side with the windscreen beyond them.",
  mirror: "THE REAR-VIEW MIRROR. Camera at head height just behind the mirror and a little to "
    + "one side, square to its glass, the mirror and what is in it filling the middle of the "
    + "frame and the dark cab around it.",
  phone: "THE PHONE IN ITS CRADLE. Camera at chest height close on the phone clipped to the "
    + "dashboard vent, the lit screen square to the lens and the dash around it soft.",
  /**
   * ⚠️ THE PHONE HAS TO HIDE THE FINGERS.
   *
   * The old wording — "the phone held flat against the ear and the hand
   * holding it both in frame" — put a hand and a small held object at a tight
   * crop and asked for both of them. Four shots were made across this key and
   * CLOSE ON THE HANDS and all four were thrown away; no other camera key on
   * this board has lost a single frame. A hand wrapped round the FAR edge of
   * the phone leaves the back of the hand, the thumb and a straight wrist —
   * three shapes instead of six — and that is the whole repair.
   */
  ear: "THE PHONE AT THE EAR. Camera at eye height from the passenger side, a head-and-shoulders "
    + "crop — the side of his head, his near shoulder and the phone fill the frame and the frame "
    + "ends there. The phone is held flat and still against his ear, a plain dark rectangle about "
    + "as long as his ear to the corner of his jaw; his fingers are wrapped round the far edge of "
    + "it and hidden behind it, so only the back of his hand and his thumb are in view, the wrist "
    + "straight and the elbow down out of frame.",
  road: "THROUGH THE WINDSCREEN. Camera at head height behind the wheel looking forward through "
    + "the wet glass at the road ahead.",
  rear: "INSIDE THE BACK. Camera at floor height inside the rear compartment, level along the "
    + "ribbed floor, looking the length of it towards the closed rear doors.",
  doors: "AT THE REAR DOORS. Camera at chest height outside the back of the van, square to its "
    + "two rear doors.",
  van: "THE WHOLE VAN. Camera at chest height from the side of the road, three-quarters on, the "
    + "whole vehicle complete in frame.",
  gate: "OUTSIDE THE HOUSE. Camera at chest height out in the lane, square to the front of the "
    + "house and the steps up to its door.",
  room: "INSIDE THE FRONT ROOM. Camera at chest height just inside the doorway of a small front "
    + "room, square to the far wall, the floor in front of the camera in frame.",
  shop: "THE TEA SHOP FROM THE ROAD. Camera at chest height from the edge of the tarmac, holding "
    + "the open front of the shop, the tables under its awning and the ground in front of it.",
  table: "AT A SHOP TABLE. Camera at table height across a low aluminium table, square to "
    + "whoever is on the far side of it.",
  stand: "TWO MEN FACING EACH OTHER. Camera at chest height square to two men standing a pace "
    + "apart on open ground, both complete and separate in frame with clear lit ground between "
    + "them.",
  ward: "THE HOSPITAL BED. Camera at chest height at the foot of the bed, square to it, the "
    + "whole bed and whoever is in it in frame.",
  face: "CLOSE ON A FACE. Camera at eye height, a head-and-shoulders crop — the face and the "
    + "tops of the shoulders fill the frame and the frame ends there. The head is turned a few "
    + "degrees off the lens rather than square to it, and the wall or the window behind it is "
    + "thrown soft.",
  /** ⚠️ ONE HAND, RESTING ON A NAMED SURFACE — see the note on CAM.ear. */
  hand: "CLOSE ON THE HANDS. Camera at chest height, a tight crop on one hand and the surface it "
    + "rests on — the hand, the cloth or the wood under it and whatever lies beside it fill the "
    + "frame and the frame ends there. One hand only, lying still and open on that surface with "
    + "the fingers together and relaxed, holding nothing.",
  /**
   * ⚠️ A PHONE IN A HAND IS NOT A PHONE IN THE CRADLE. Four shots were headed
   * THE PHONE IN ITS CRADLE — "clipped to the dashboard vent" — while their own
   * text said the phone was held in one hand in daylight in a hospital room.
   * The camera block and the shot were describing two different pictures.
   */
  held: "A PHONE HELD UP. Camera at chest height, a tight crop on a lit phone held up in one "
    + "hand — the phone, the hand and the cuff fill the frame and the frame ends there. ⚠️ THE "
    + "PHONE STANDS UPRIGHT, ITS LONG EDGE RUNNING UP AND DOWN THE FRAME and its short edge "
    + "across, held square and steady; it is about as long as the hand from wrist to fingertip. "
    + "The fingers are wrapped round its far edge and hidden behind it so that only the back of "
    + "the hand and the thumb are in view.",
  /**
   * ⚠️ A PHONE LYING DOWN IS NOT A PHONE IN THE CRADLE EITHER. Shot 102 was headed
   * THE PHONE IN ITS CRADLE — "clipped to the dashboard vent" — over a line
   * saying it lay on a hospital bedsheet in the morning. Same fault as `held`,
   * one key further on.
   */
  flat: "A PHONE LYING ON A SURFACE. Camera at chest height looking down at a phone lying face "
    + "up on a flat surface — the phone and the cloth or wood under it fill the frame and the "
    + "frame ends there. It lies on its own with its long edge running up and down the frame, "
    + "square to the camera, and the surface runs plain out to every edge around it.",
  /** ⚠️ TWO HANDS, ONE EACH — CAM.hand is for one hand and says so. */
  pair: "TWO HANDS ON A SURFACE. Camera at chest height looking down at a flat surface, one "
    + "hand resting near each side of the frame and whatever lies between them in the middle "
    + "— the two hands, the surface and that one thing fill the frame and the frame ends there. "
    + "Each hand is open and flat with the fingers together, each belongs to a different "
    + "person, and both wrists run out of frame at their own side.",
  desk: "ACROSS THE COUNTER. Camera at chest height on the public side of a police station "
    + "counter, square across it to whoever is standing behind it.",
};

const TIME = {
  dash: "NIGHT, INSIDE THE VAN. The only light is the pale green-white glow of the instrument "
    + "panel and the grey wash the headlights throw back off the wet road ahead. Faces are lit "
    + "from below and from one side and the corners of the cab are dark.",
  rain: "NIGHT, HEAVY RAIN. The sky is black, the rain falls hard and straight through whatever "
    + "light there is, and every surface is wet and throwing back light.",
  dark: "NIGHT, INSIDE THE BACK OF THE VAN. The only light is a thin grey wash reaching in from "
    + "the front; the steel floor and the side panels are dim and the far corners are flat "
    + "black.",
  yard: "NIGHT IN A YANGON SUBURB. One bare bulb over the door of the house and the far orange "
    + "of a street lamp at the end of the lane. The concrete is wet and shining.",
  bulb: "NIGHT AT A ROADSIDE SHOP. Two bare bulbs under the iron awning throw a hard warm light "
    + "over the tables and the concrete and leave the road beyond them black.",
  day: "MORNING. Flat, cool, even daylight through a tall window — no sun on anything, no hard "
    + "shadows, every surface plainly visible.",
};

const CONT =
  " ⚠️ CONTINUITY. Lower Myanmar, present day — Yangon and the old road to Bago. ⚠️ EVERY PERSON "
  + "IN FRAME IS BURMESE AND EVERY OBJECT IN FRAME IS BURMESE — longyi, thanaka, enamel and "
  + "aluminium, corrugated iron, Burmese lettering on any sign. ⚠️ ONE STILL INSTANT — nothing is "
  + "blurred, streaked or doubled by movement. ⚠️ NOTHING IS DECORATED FOR EFFECT: no mist, no "
  + "candles, no symbols, no staging. ⚠️ WHOEVER THE SHOT NAMES IS THE ONLY PERSON IN IT unless "
  + "it says otherwise.";

/**
 * ⚠️ RULE 1. Fourteen shots are a call from somebody who cannot be calling, and
 * the film is over the moment one of them shows her.
 */
const CONT_CALL =
  " ⚠️ THE VOICE ON THE TELEPHONE IS NOT IN THIS PICTURE. ⚠️ THE ONLY PEOPLE IN THIS FRAME ARE "
  + "THE ONES THE SHOT NAMES — there is no figure, no face, no outline, no silhouette, no "
  + "reflection and no shape of any kind anywhere behind them, beside them or in any glass. "
  + "⚠️ EVERY PART OF THIS FRAME IS PLAIN, SOLID AND EXPLAINABLE: a man, a seat, a dashboard, a "
  + "windscreen and the night outside it.";

/**
 * ⚠️ RULE 2. The parcel is in eleven shots. It is a shape.
 */
const CONT_WRAP =
  " ⚠️ THE PARCEL IN THIS FRAME IS EXACTLY THE REFERENCE AND NOTHING MORE — one long bundle of "
  + "clean white cotton folded smooth and tied with three flat white bands, lying flat and "
  + "perfectly still. ⚠️ THE CLOTH IS CLEAN, DRY AND PLAIN WHITE ALONG ITS WHOLE LENGTH AND IT "
  + "CLOSES OVER BOTH ENDS, so the shape is continuous and nothing at all is uncovered. ⚠️ IT IS "
  + "ONE SIMPLE SMOOTH SHAPE AND IT IS COMPLETELY STILL.";

/**
 * ⚠️ RULE 1b. The dark in the back is dark, in every shot, all film.
 */
const CONT_REAR =
  " ⚠️ THE DARK IN THE BACK OF THE VAN IS FLAT, SOLID AND EMPTY. ⚠️ THE ONLY THINGS IN THAT "
  + "SPACE ARE THE RIBBED STEEL FLOOR, THE PLAIN SIDE PANELS, THE CLOSED DOORS AND THE PARCEL. "
  + "⚠️ NOTHING IN THAT DARK RESOLVES INTO ANYTHING: it holds no figure, no face, no hand and no "
  + "shape of any kind, and the only thing out of the ordinary about it is how little is in it.";

/**
 * ⚠️ RULE 5. One man, two names, photographed the same either side of it.
 */
const CONT_MAN =
  " ⚠️ THE MAN IN THIS FRAME IS ORDINARY — a tired, heavy, middle-aged man, sitting or standing "
  + "still, lit by exactly the same light as everything around him, his hands empty and in plain "
  + "view. ⚠️ HE IS NOT HOLDING ANYTHING AND HE IS NOT RAISING A HAND TO ANYONE. Whatever he has "
  + "done in the story, this picture shows a man in a checked shirt and nothing more.";

/**
 * ⚠️ RULE 3. She is alive, and the plate is a living woman.
 */
const CONT_ALIVE =
  " ⚠️ MAY THET IN THIS FRAME IS A LIVING YOUNG WOMAN — warm skin with colour in it, soft colour "
  + "in her lips, her hair brushed back off her face, her shoulders settled and easy. ⚠️ HER "
  + "FACE AND ARMS ARE SMOOTH, WHOLE AND EVEN IN COLOUR. ⚠️ SHE IS SOLID AND OPAQUE AND LIT BY EXACTLY "
  + "THE SAME LIGHT AS THE ROOM AROUND HER.";

/**
 * ⚠️ A SCREEN WRITTEN AS AN ABSENCE COMES BACK AS AN ABSENCE.
 *
 * The old rule ran: "ONE SHORT ROW OF PLAIN PALE WESTERN NUMERALS CENTRED ON A
 * DARK GREY BACKGROUND AND ABSOLUTELY NOTHING ELSE — no name above it, no
 * photograph, no words and no lettering of any kind." Four of its five clauses
 * were things that are not there and the fifth put a number in the dead centre
 * of an empty card. Flow drew precisely that, fourteen times: a flat grey
 * rectangle with a few digits floating in the middle of it, lighting nothing,
 * reading as a placeholder rather than as a telephone in the middle of a call.
 * The fourteen shots Kaung flagged are exactly the fourteen this clause was
 * attached to — no other shot on the board was flagged, and none of the twelve
 * `ear` shots, which take CONT_EAR instead, was either.
 *
 * The rule still has to hold the thing it was written for — ⚠️ A NAME ON THE
 * GLASS WOULD ANSWER THE FILM'S QUESTION — and it still must not ask for
 * lettering, because the image renders Burmese as non-Burmese. It does not
 * need to. An incoming call from a number nobody has saved is an ordinary
 * screen made almost entirely of SHAPES: an empty round avatar, a row of
 * digits, a green button and a red one with a white handset on each. None of
 * that is spelling, none of it is a name, and all of it says "a call" at a
 * glance. So the absence is stated once, positively, as what the whole of the
 * marking IS — and the glass is given a job to do instead of a colour to be.
 *
 * ⚠️ AND IT IS THE SAME NUMBER EVERY TIME. Two shots are titled "the same
 * number again" and "the same number as last night" and the board never said
 * what the number was, so Flow invented one per frame and clipped it to four
 * or five digits in thirteen of the fourteen. It is written out here once.
 */
const NUM = "09450038502";

/**
 * Every lit state. The glass is a lamp, and a lamp has to land somewhere —
 * "lit" on its own came back as a flat grey card that lit nothing at all.
 * ⚠️ NOT "the brightest thing in frame": six of these shots are in morning
 * daylight, where it plainly is not, and a screen told to beat the window
 * blows out.
 */
const SCREEN_LIT =
  " ⚠️ THE GLASS IS LIT FROM INSIDE WITH A COOL WHITE-BLUE LIGHT, even across the whole "
  + "screen and clearly brighter than the surface it lies on or the hand that holds it, and that "
  + "light lands on whatever is nearest it — the plastic around the phone, the cloth under it, "
  + "the skin of the fingers — and falls away to nothing within a hand's width.";

const SCREEN = {
  /** Ringing, from a number with no name. The film's defining frame. */
  ring:
    " ⚠️ THE GLASS SHOWS AN INCOMING CALL FROM A NUMBER THAT HAS NO NAME ON IT. Near the "
    + "top of the screen is a plain grey circle the size of a thumbnail with nothing inside it. "
    + `Under that circle, across the upper third, the eleven digits ${NUM} run in one unbroken `
    + "row of pale type. Across the lower third sit two round buttons a finger's width apart, "
    + "each about as wide as a fingertip — the left one green, the right one red, each carrying "
    + "a small white telephone-handset shape in the middle of it. Between the digits and the "
    + "buttons the screen is plain dark grey. ⚠️ THOSE ELEVEN DIGITS AND THOSE TWO HANDSET "
    + "SHAPES ARE THE WHOLE OF THE MARKING ON THE GLASS.",

  /** Answered and still running — and the same picture as dialling out. */
  call:
    " ⚠️ THE GLASS SHOWS A CALL ALREADY RUNNING, TO A NUMBER THAT HAS NO NAME ON IT. "
    + `Across the upper third of the screen the eleven digits ${NUM} run in one unbroken row of `
    + "pale type. Below them, across the middle, sit six small round grey buttons in two rows of "
    + "three, each with a plain pale mark in the centre of it. At the bottom of the glass, "
    + "centred and alone, is one round red button about as wide as a fingertip with a small "
    + "white telephone-handset shape in the middle of it. ⚠️ THOSE ELEVEN DIGITS AND THOSE "
    + "PLAIN ROUND BUTTONS ARE THE WHOLE OF THE MARKING ON THE GLASS.",

  /** The call list — the same number over and over, which is the point. */
  log:
    " ⚠️ THE GLASS SHOWS A LIST OF CALLS AND EVERY ONE OF THEM IS FROM THE SAME NUMBER, "
    + "WHICH HAS NO NAME ON IT. Three rows run down the screen one under another, evenly spaced "
    + "and identical: a small plain grey circle at the left edge of the row, then the eleven "
    + `digits ${NUM} in pale type, then a thin open ring at the right edge. A hairline grey rule `
    + "lies between one row and the next, and above and below the three rows the screen is plain "
    + "dark grey. ⚠️ THOSE THREE IDENTICAL ROWS OF DIGITS AND THOSE PLAIN CIRCLES ARE THE "
    + "WHOLE OF THE MARKING ON THE GLASS.",

  /**
   * One message. ⚠️ THE LINE INSIDE IT IS THE LAST THING THE FILM SAYS AND
   * THE NARRATION SAYS IT — so the glass is turned off-square and what is in
   * the bubble is left to read as texture, which is all Flow can spell anyway.
   */
  msg:
    " ⚠️ THE GLASS SHOWS ONE MESSAGE AND ITS SENDER IS A NUMBER WITH NO NAME ON IT. The "
    + `eleven digits ${NUM} sit alone in pale type across the top of the screen. Below them, `
    + "against the left edge, is a single rounded grey rectangle about half the width of the "
    + "glass and two lines deep, and under it the screen is plain dark grey out to the bottom "
    + "edge. ⚠️ THE GLASS IS TURNED OBLIQUELY AWAY FROM THE LENS, so the pale marks inside "
    + "that grey rectangle lie at a slant and read as texture rather than as type.",

  /** Off. The one state with no light in it, so SCREEN_LIT is withheld. */
  dark:
    " ⚠️ THE GLASS IS OFF AND DARK. It is a flat black mirror and the whole of what is on "
    + "it is the dim, soft, slanted reflection of whatever stands in front of it. It is lit "
    + "entirely by the light already in the frame and is the darkest surface in the picture.",
};

/**
 * ⚠️ THE EAR SHOTS SHOW THE BACK OF THE PHONE, SO CONT_SCREEN IS WRONG FOR THEM.
 *
 * Twelve shots hold the phone against a face and not one of them carried a
 * rule about the glass — CONT_SCREEN was attached by hand and the `ear` key
 * was missed every time. So a lit screen was being pressed to a cheek with
 * nothing saying what was on it, while the phone's own reference plate
 * insisted it showed a row of numerals. At that angle it cannot: what faces
 * the camera is the back of the case.
 */
const CONT_EAR =
  " ⚠️ THE PHONE SCREEN IS TURNED AGAINST HIS EAR AND NONE OF IT FACES THE CAMERA — what is in "
  + "view is the plain dark back of the case and a thin line of light along its edge, and there "
  + "is no numeral, no lettering and no picture anywhere on it. ⚠️ ONE HAND HOLDS THE PHONE AND "
  + "THE FINGERS ARE BEHIND IT: the back of that hand, the thumb and the straight wrist are the "
  + "whole of what the hand shows.";

/**
 * ⚠️ A FACE UNDERLIT AND DRAINED IS THE ဖုတ်ကောင် FAILURE.
 *
 * Five of the twelve thrown-away shots were a face square to the lens with
 * TIME.dash lighting it from below, and one of them stacked "eyes wide",
 * "mouth open mid-word" and "the colour has gone out of his face" on top of
 * that. The face shots that survived were lit DOWN or ACROSS, never under the
 * chin. Keep the real skin and let the light be low rather than bleach it.
 */
const CONT_FACE =
  " ⚠️ THE SKIN IN THIS FRAME IS ORDINARY BURMESE BROWN AND IT IS THE SAME TONE EVERYWHERE IT "
  + "SHOWS — face, neck, ears and hands all one colour, tired rather than drained, lit low and "
  + "from one side rather than from under the chin. ⚠️ THE FACE IS AT REST IN ONE STILL INSTANT "
  + "and is not caught halfway between two expressions.";

/**
 * ⚠️ RULE 6. Shot 118 and nowhere else in the film.
 */
const CONT_WHITE =
  " ⚠️ THIS IS THE ONLY FRAME IN THE WHOLE FILM THAT HOLDS HER, AND SHE IS SMALL IN IT. In the "
  + "glass of the mirror, behind the white parcel, a woman of about fifty-five is sitting on the "
  + "floor of the back compartment with her knees folded under her, both hands cupped beneath "
  + "the head end of the bundle, her face lowered towards it and calm. She wears a plain white "
  + "cotton blouse and a dark longyi and her grey hair is pinned up. ⚠️ SHE IS SOLID, OPAQUE AND "
  + "ORDINARY — an ordinary seated woman lit by the same thin grey light as the steel around "
  + "her. ⚠️ SHE IS NOT TRANSPARENT, NOT GLOWING, NOT BLURRED AND NOT TORN.";

/**
 * ⚠️ THE REFERENCE CHIP GETS DROPPED, SO THE SHOT HAS TO CARRY THE WARDROBE.
 *
 * Ninety-three of the ninety-seven shots that attach a cast plate never named
 * what the person was wearing, and shot 3 is what that costs: the driver is in
 * a pale khaki shirt there and in his pale blue one in shots 8, 27 and 32. The
 * plate is the only thing holding the wardrobe, and when Flow drops the chip
 * there is nothing left to fall back on. This rides on the shot's OWN cast
 * list, so it can only ever name somebody the shot already has in it.
 */
const WEAR = {
  "အောင်ခန့်": "Aung Khant is in his plain pale blue open-necked short-sleeved shirt and his dark "
    + "green checked longyi, with the cheap steel watch on his left wrist",
  "ကိုဝင်းနိုင်": "Ko Win Naing is in his loose dark red and black checked short-sleeved shirt and "
    + "his brown longyi, with rubber slippers",
  "မေသက်": "May Thet is in her pale yellow short-sleeved cotton blouse and her dark blue patterned "
    + "longyi, with a thin gold chain",
  "ရဲအရာရှိ": "the officer is in his plain dark blue-grey uniform shirt with buttoned breast "
    + "pockets and plain cloth shoulder straps",
};

const STYLE =
  " Lower Myanmar, the old Yangon–Bago road. Photorealism, 16:9, 35mm grain, level camera, "
  + "natural colour. Honest available light only — headlights, instrument panel, bare bulbs, "
  + "plain daylight. One still instant, photographed, not illustrated.";

export const ACT = {
  1: "အဖွင့် · အလောင်းက ဖုန်းဆက်တဲ့ည",
  8: "အခန်း ၁ · ညဘက်အလုပ်",
  20: "အခန်း ၂ · ပထမဆုံးဖုန်းခေါ်သံ",
  33: "အခန်း ၃ · အလောင်းရဲ့ဖုန်း",
  47: "အခန်း ၄ · ကားနောက်ခန်းက အသံ",
  61: "အခန်း ၅ · လမ်းဘေးက ဆိုင်",
  74: "အခန်း ၆ · မေသက်ရဲ့ လျှို့ဝှက်ချက်",
  87: "အခန်း ၇ · ဖုန်းခေါ်ခဲ့တဲ့သူ",
  99: "ဇာတ်သိမ်း · အမေ့ရဲ့ နောက်ဆုံးဖုန်း",
};

export const SCENES = [
  { t: "Two years ago, the road to Bago", c: [[1, "bigstinger"]], l: "ပဲခူးလမ်းမ", k: "van",
    tm: "rain", w: ["ကားဟောင်း"],
    g: "ဖွင့်ပုံ — လွန်ခဲ့တဲ့နှစ်နှစ်က မိုးညထဲက ကား။",
    p:
      "The old white van alone on the wet two-lane highway, three-quarters on from the verge, "
      + "coming towards the camera. Its headlights are on and the rain crosses the beams in hard "
      + "straight lines; the tarmac under it is black and streaming and throws the light back. The "
      + "windscreen is streaked with water and the wipers stand across the glass. Low scrub and "
      + "the ragged tops of palms on both sides, and nothing else on the road in either direction.",
    u: [
      "လွန်ခဲ့တဲ့နှစ်နှစ်က ကျွန်တော် လူသေအလောင်းတစ်လောင်းကို ရန်ကုန်ကနေ ပဲခူးဘက်ကို ကားနဲ့ ပို့ပေးခဲ့ဖူးတယ်။",
      "အဲဒီညက မိုးအရမ်းရွာနေတယ်။",
      "ကားနောက်ခန်းထဲမှာ အဖြူရောင်အဝတ်နဲ့ ပတ်ထားတဲ့ အလောင်းတစ်လောင်း ရှိတယ်။ ကျွန်တော်နဲ့အတူ လိုက်လာတာက သေဆုံးသူရဲ့ အစ်ကိုဆိုတဲ့ လူတစ်ယောက်ပဲ။",
    ] },

  { t: "An unknown number at eleven", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "phone",
    tm: "dash", call: true, screen: true, w: ["ဖုန်း"],
    g: "ည ၁၁ နာရီ — မသိတဲ့နံပါတ်။",
    p:
      "The phone clipped into the plastic cradle on the dashboard vent, its screen lit in the "
      + "dark cab. The glow of it falls on the black plastic around it and on the edge of the "
      + "steering wheel just in frame. Beyond the dash the windscreen is a black streaming "
      + "rectangle.",
    u: [
      "ည ၁၁ နာရီလောက်မှာ ကျွန်တော့်ဖုန်း မြည်လာတယ်။",
      "မသိတဲ့နံပါတ်တစ်ခု။",
      "ကျွန်တော် ဖုန်းကိုင်လိုက်တော့ မိန်းမတစ်ယောက်ရဲ့အသံ ကြားလိုက်ရတယ်။",
    ] },

  { t: "Who is this", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", call: true, w: ["အောင်ခန့်"],
    g: "သူ မေးလိုက်တယ် — ဘယ်သူလဲဗျ။",
    p:
      "Aung Khant behind the wheel, both hands still on it at ten and two, his head turned a few "
      + "degrees towards the dashboard and his mouth closed. The instrument panel lights his chin "
      + "and the underside of his jaw green-white and leaves his eyes in shadow. The passenger "
      + "seat is out of frame and the windscreen behind him is black.",
    u: ["“အစ်ကို… ကျွန်မကို ဘယ်ခေါ်သွားနေတာလဲ?”", "ကျွန်တော် နားမလည်ဘူး။", "“ဘယ်သူလဲဗျ?”"] },

  { t: "I am the one in the back of your van", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း",
    k: "ear", tm: "dash", call: true, w: ["အောင်ခန့်", "ဖုန်း"],
    g: "အသံက — ကျွန်မ မေသက်ပါ။",
    p:
      "The side of Aung Khant's head with the phone held flat and still against his ear. The back of "
      + "his hand and his thumb lie along the dark back of the case and his fingers are behind it, the "
      + "wrist straight. The lit edge of the case glows against his cheek and his eyes are open and fixed "
      + "forward on the road. The frame ends at his near shoulder.",
    u: [
      "သူက အသံတုန်တုန်နဲ့ ပြန်ဖြေတယ်။",
      "“ကျွန်မ မေသက်ပါ။ အစ်ကို့ကားနောက်ခန်းထဲမှာ ပါလာတဲ့သူပါ…”",
    ] },

  { t: "That is the name of the parcel", l: "ကားရှေ့ခန်း", k: "hand", tm: "dash", call: true,
    scr: "call", w: ["အောင်ခန့်", "ဖုန်း"],
    g: "သယ်လာတဲ့အလောင်းရဲ့နာမည်ပဲ။",
    p:
      "Close on one hand lying open and still on the worn grey seat cloth beside his thigh, palm down, "
      + "the fingers together and the wrist straight, the cheap steel watch at the edge of frame. The "
      + "phone lies face up on the cloth just beyond his fingertips, its lit screen small and square to "
      + "the camera. The seat cloth fills the rest of the frame.",
    u: [
      "ကျွန်တော် တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
      "မေသက်ဆိုတာ ကျွန်တော် သယ်လာတဲ့ အလောင်းရဲ့နာမည်ပါ။",
      "ကျွန်တော်က ဖုန်းကို နားကနေ ခွာလိုက်မိတယ်။",
    ] },

  { t: "Something moved in the back", c: [[1, "bigstinger"]], l: "ကားနောက်ခန်း", k: "mirror",
    tm: "dash", call: true, wrap: true, rear: true, w: ["အဖြူရောင်အထုပ်"],
    g: "နောက်ခန်းကနေ အသံတစ်ခု။",
    p:
      "The rear-view mirror on its stalk at the top of the windscreen, filling the middle of the "
      + "frame. In its glass is the back of the van: the ribbed steel floor, the plain side panels "
      + "and the long white parcel lying flat along the centre of the floor, pale against the "
      + "dark. The dark cab is soft around the mirror.",
    u: [
      "အဲဒီအချိန်မှာ ကားနောက်ခန်းကနေ အသံတစ်ခု ကြားလိုက်ရတယ်။",
      "ဒုန်း…",
      "တစ်ခုခု လှုပ်သွားတဲ့အသံ။",
    ] },

  { t: "He was looking out of the window", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "pass",
    tm: "dash", call: true, man: true, w: ["ကိုဝင်းနိုင်"],
    g: "ဘေးကလူကို မယုံနဲ့တဲ့။",
    p:
      "Ko Win Naing settled in the front passenger seat, seen from the driver's side, his body square "
      + "in the seat and his face turned three-quarters away towards the side window so that his cheek "
      + "and the line of his jaw are still in view. The wet black glass beside him carries beads of rain. "
      + "His hands rest open on his thighs and the seatbelt lies across his chest.",
    u: [
      "ကျွန်တော် ဘေးကလူကို လှည့်ကြည့်လိုက်တယ်။",
      "သူကတော့ ပြတင်းပေါက်အပြင်ဘက်ကို ကြည့်နေတယ်။",
      "ဖုန်းထဲက မိန်းကလေးက တိုးတိုးလေး ဆက်ပြောတယ်။",
      "“အစ်ကို… ဘေးမှာထိုင်နေတဲ့သူကို မယုံနဲ့နော်။ သူက ကျွန်မအစ်ကို မဟုတ်ဘူး…”",
    ] },

  { t: "My name is Aung Khant", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", w: ["အောင်ခန့်"],
    g: "ကျွန်တော့်နာမည် အောင်ခန့်။ ကားမောင်းတဲ့အလုပ်။",
    p:
      "Across the cab from behind and between the two front seats: Aung Khant at the wheel on "
      + "the right of frame, and on the left the empty passenger seat with its belt hanging slack "
      + "against the pillar. The worn grey seat cloth, the flat black dashboard and the windscreen "
      + "beyond. He is alone in the vehicle.",
    u: [
      "ကျွန်တော့်နာမည်က အောင်ခန့်ပါ။ အသက် ၃၁ နှစ်ရှိပြီး ရန်ကုန်မှာ ကားမောင်းတဲ့အလုပ် လုပ်ပါတယ်။",
      "ကျွန်တော့်မှာ Toyota Hiace ကားဟောင်းတစ်စီး ရှိတယ်။ ပုံမှန်ဆို ခရီးသည်တွေကို အငှားလိုက်ပို့တယ်။ တစ်ခါတလေတော့ ပစ္စည်းတွေ သယ်ပေးရတယ်။",
    ] },

  { t: "Are you free tonight", l: "ကားရှေ့ခန်း", k: "ear", tm: "dash", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ကိုဖြိုးက ဖုန်းဆက်လာတယ်။",
    p:
      "The side of Aung Khant's head with the phone flat against his ear, the van stationary and the "
      + "dark parked street soft beyond the glass behind him. The back of his hand and his thumb are "
      + "against the case and his fingers are behind it. His face is relaxed and unsurprised and the "
      + "frame ends at his near shoulder.",
    u: [
      "အဲဒီညက ကျွန်တော့်သူငယ်ချင်း ကိုဖြိုးက ဖုန်းဆက်လာတယ်။",
      "“အောင်ခန့်… မင်း ဒီည အားလား?”",
      "“အားတယ်။ ဘာဖြစ်လို့လဲ?”",
    ] },

  { t: "I had never carried one before", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "face",
    tm: "dash", w: ["အောင်ခန့်"],
    g: "အလောင်းသယ်တဲ့အလုပ် မလုပ်ဖူးဘူး။",
    p:
      "Head and shoulders on Aung Khant in the driver's seat, square to the lens, lit from below "
      + "by the instrument panel. He is looking slightly down and away from the camera, his mouth "
      + "closed and his jaw set hard. The dark cab and the soft black of the window behind him.",
    u: [
      "“အလောင်းတစ်လောင်း ပဲခူးဘက်ကို ပို့စရာရှိလို့။ ကားငှားမရလို့တဲ့။”",
      "ကျွန်တော် ခဏစဉ်းစားလိုက်တယ်။",
      "အလောင်းသယ်တဲ့အလုပ်ကို အရင်က မလုပ်ဖူးဘူး။",
    ] },

  { t: "Two lakh", l: "ကားရှေ့ခန်း", k: "hand", tm: "dash", scr: "call",
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "နှစ်သိန်းဆိုတော့ သဘောတူလိုက်တယ်။",
    p:
      "Close on one hand resting palm-down on the dark cloth of a longyi over the knee, the "
      + "phone lying face up beside it with its screen lit. The gear lever rises into the top "
      + "corner of frame. The hand is still and open.",
    u: [
      "ဒါပေမဲ့ အဲဒီအချိန်က ငွေလည်း လိုနေတယ်။",
      "“ဘယ်လောက်ပေးမှာလဲ?”",
      "“နှစ်သိန်းတဲ့။”",
      "ကျွန်တော် သဘောတူလိုက်တယ်။",
    ] },

  { t: "The house in North Dagon", l: "မြောက်ဒဂုံအိမ်", k: "gate", tm: "yard", man: true,
    w: ["ကိုဝင်းနိုင်", "ကားဟောင်း"],
    g: "ည ၈ နာရီ — မြောက်ဒဂုံက အိမ်။",
    p:
      "The front of the small pale green house from out in the wet lane, the steel gate open and "
      + "the bare bulb burning over the door. Ko Win Naing stands at the foot of the steps with "
      + "his arms at his sides, looking towards the camera. The white van is parked at the near "
      + "kerb with its lights off, the whole of it in frame.",
    u: [
      "ည ၈ နာရီလောက်မှာ မြောက်ဒဂုံဘက်က အိမ်တစ်အိမ်ကို သွားခဲ့တယ်။",
      "အိမ်ရှေ့မှာ အသက် ၄၀ ဝန်းကျင် အမျိုးသားတစ်ယောက် စောင့်နေတယ်။",
      "သူက ကျွန်တော့်ကို မြင်တော့ လှမ်းခေါ်တယ်။",
    ] },

  { t: "I am May Thet's brother", c: [[1, "bigstinger"]], l: "မြောက်ဒဂုံအိမ်", k: "stand",
    tm: "yard", man: true, w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "သူက မေသက်ရဲ့အစ်ကိုလို့ ပြောတယ်။",
    p:
      "Aung Khant and Ko Win Naing standing a pace apart on the wet concrete of the lane, square "
      + "to the camera and facing each other, both complete in frame with clear ground between "
      + "them. The bulb over the door lights the tops of their heads and shoulders. Both men have "
      + "their hands at their sides.",
    u: [
      "“ကိုအောင်ခန့်လား?”",
      "“ဟုတ်ပါတယ်။”",
      "“ကျွန်တော်က ကိုဝင်းနိုင်ပါ။ သေဆုံးသွားတဲ့ မေသက်ရဲ့အစ်ကိုပါ။”",
    ] },

  { t: "He had not slept", l: "မြောက်ဒဂုံအိမ်", k: "face", tm: "yard", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "သူ့မျက်နှာက ပင်ပန်းနေတယ်။",
    p:
      "Head and shoulders on Ko Win Naing in the doorway light, square to the lens, looking just "
      + "past the camera. The bare bulb above throws the light down his forehead and cheeks and "
      + "leaves the hollows under his eyes dark. The green wall of the house is soft behind him.",
    u: [
      "သူ့မျက်နှာက ပင်ပန်းနေတယ်။ မျက်လုံးတွေလည်း နီနေတယ်။",
      "အိမ်ထဲမှာတော့ အမျိုးသမီးတစ်ယောက်ရဲ့ အလောင်းကို အဖြူရောင်အဝတ်နဲ့ ပတ်ထားတယ်။",
    ] },

  { t: "Wrapped in white cloth", l: "မြောက်ဒဂုံအိမ်", k: "room", tm: "yard", wrap: true,
    w: ["အဖြူရောင်အထုပ်"],
    g: "အိမ်ထဲမှာ အဖြူရောင်အဝတ်နဲ့ ပတ်ထားတယ်။",
    p:
      "Just inside the doorway of the small front room, square to the far wall. The long white "
      + "parcel lies flat on a woven mat on the bare floor in the middle of the room, running away "
      + "from the camera. A wooden cabinet against the wall beyond it and one dim ceiling bulb. "
      + "There is nobody in the room.",
    u: [
      "ကျွန်တော်က မေးလိုက်တယ်။",
      "“ဆေးရုံကနေ သယ်လာတာလား အစ်ကို?”",
      "သူက ခေါင်းညိတ်တယ်။",
      "“အေး… ဆေးရုံကနေ ပြန်ထုတ်လာတာ။ ရွာမှာ သင်္ဂြိုဟ်ဖို့ သယ်သွားမလို့။”",
    ] },

  { t: "Into the back of the van", c: [[1, "bigstinger"]], l: "ကားနောက်ခန်း", k: "doors",
    tm: "yard", wrap: true, rear: true, w: ["အဖြူရောင်အထုပ်", "ကားဟောင်း"],
    g: "အလောင်းကို ကားနောက်ခန်းထဲ တင်လိုက်တယ်။",
    p:
      "The back of the white van with both rear doors standing open, square from behind. The "
      + "white parcel lies along the middle of the ribbed steel floor inside, running away from "
      + "the camera, pale in the dark of the compartment. The wet lane and the low wall are behind "
      + "the camera's shoulder and the doorway light falls just inside the sill.",
    u: [
      "ကျွန်တော်လည်း ဆက်မမေးတော့ဘူး။",
      "အလောင်းကို ကားနောက်ခန်းထဲ တင်လိုက်တယ်။",
      "ကိုဝင်းနိုင်က ကျွန်တော့်ဘေးက ရှေ့ခုံမှာ ဝင်ထိုင်တယ်။",
    ] },

  { t: "He closed the door himself", l: "ကားနောက်ခန်း", k: "doors", tm: "yard", man: true,
    w: ["ကိုဝင်းနိုင်", "ကားဟောင်း"],
    g: "နောက်တံခါးကို သူ့ဘာသာ ပိတ်ခဲ့တယ်။",
    p:
      "The back of the van with the two rear doors now shut, square from behind. Ko Win Naing "
      + "stands directly in front of them with one hand flat on the right-hand door and his head "
      + "turned over his shoulder towards the camera. The wet concrete under the van throws back "
      + "the lamplight.",
    u: [
      "ည ၉ နာရီလောက်မှာ ကျွန်တော်တို့ ထွက်လာခဲ့ကြတယ်။",
      "အဲဒီအချိန်မှာ ကျွန်တော် သတိထားမိတာတစ်ခု ရှိတယ်။",
      "အလောင်းတင်ပြီးတဲ့အခါ ကိုဝင်းနိုင်က ကားနောက်ခန်းတံခါးကို သူ့ဘာသာ ပိတ်ခဲ့တယ်။",
    ] },

  { t: "Do not open the back door", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "pass",
    tm: "dash", man: true, w: ["ကိုဝင်းနိုင်"],
    g: "လမ်းမှာ ဘာဖြစ်ဖြစ် မဖွင့်နဲ့တဲ့။",
    p:
      "Ko Win Naing settled in the passenger seat, seen from the driver's side, turned towards "
      + "the camera with his chin slightly lowered and his eyes up. One hand rests on the door "
      + "armrest and the other flat on his knee. The instrument light catches one side of his face "
      + "and the side window behind him is black.",
    u: [
      "ပြီးတော့ ကျွန်တော့်ကို ပြောတယ်။",
      "“ညီလေး… လမ်းမှာ ဘာဖြစ်ဖြစ် နောက်တံခါးကို မဖွင့်နဲ့နော်။”",
      "ကျွန်တော် အံ့ဩသွားတယ်။",
      "“ဘာလို့လဲ အစ်ကို?”",
    ] },

  { t: "We open it at the village", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ရွာရောက်မှ ဖွင့်မယ်တဲ့။",
    p:
      "Across the cab from behind the seats: Aung Khant at the wheel on the right, Ko Win Naing "
      + "in the passenger seat on the left, both facing forward through the windscreen. The "
      + "dashboard glow lights the front of both men evenly. The black road runs away in front of "
      + "the van.",
    u: [
      "သူက ခဏတိတ်နေတယ်။",
      "“အလောင်းကို သေချာစည်းထားလို့ပါ။ ရွာရောက်မှ ဖွင့်မယ်။”",
      "ကျွန်တော်လည်း ခေါင်းညိတ်လိုက်တယ်။",
    ] },

  { t: "Out of the city", l: "ပဲခူးလမ်းမ", k: "road", tm: "rain",
    g: "မြို့ပြင်ရောက်တော့ မိုးပိုသည်းလာတယ်။",
    p:
      "Forward through the wet windscreen from behind the wheel: the headlights throwing two "
      + "cones into heavy rain, the broken white line coming towards the camera, the wet black "
      + "surface of the road shining. The top of the steering wheel and the dark edge of the "
      + "dashboard frame the bottom of the picture. The road is empty ahead as far as the lights "
      + "reach.",
    u: [
      "ကားက ရန်ကုန်မြို့ပြင်ကို ထွက်လာတော့ မိုးပိုသည်းလာတယ်။",
      "လမ်းပေါ်မှာ ကားလည်း သိပ်မရှိတော့ဘူး။",
      "ကိုဝင်းနိုင်က စကားသိပ်မပြောဘူး။",
    ] },

  { t: "What did your sister die of", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "pass",
    tm: "dash", man: true, w: ["ကိုဝင်းနိုင်"],
    g: "မေးကြည့်တော့ သူ ပြတင်းပေါက်ကို ကြည့်နေတယ်။",
    p:
      "Ko Win Naing in the passenger seat seen from the driver's side, his face turned "
      + "three-quarters away to the side window, one elbow up on the door and his knuckles against "
      + "his mouth. The wet glass beside him carries beads of rain. The dashboard light reaches "
      + "only the near edge of his cheek.",
    u: [
      "ကျွန်တော်ကပဲ စကားစလိုက်တယ်။",
      "“အစ်ကို့ညီမက ဘာရောဂါနဲ့ ဆုံးသွားတာလဲ?”",
      "သူက ပြတင်းပေါက်အပြင်ဘက်ကို ကြည့်ရင်း ပြန်ဖြေတယ်။",
    ] },

  { t: "Heart disease", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "နှလုံးရောဂါနဲ့တဲ့။",
    p:
      "Across the cab from behind the seats, both men in frame and both facing forward, the "
      + "windscreen and the rain beyond them. Aung Khant's hands are on the wheel; Ko Win Naing's "
      + "are folded in his lap. Neither man is looking at the other.",
    u: ["“နှလုံးရောဂါနဲ့ပါ။”", "“အသက်ငယ်ငယ်လေးနဲ့နော်။”", "“အေးကွာ…”"] },

  { t: "His voice shook a little", l: "ကားရှေ့ခန်း", k: "face", tm: "dash", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "သူ့အသံ နည်းနည်းတုန်နေတယ်။",
    p:
      "Head and shoulders on Ko Win Naing, square to the lens, lit low and from one side by the "
      + "instrument panel. His eyes are down and his lips are pressed together. The dark window "
      + "and the rain on it are soft behind him.",
    u: ["သူ့အသံက နည်းနည်းတုန်နေတယ်။", "ကျွန်တော်လည်း ဆက်မမေးတော့ဘူး။"] },

  { t: "Eleven o'clock, on the speaker", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "phone",
    tm: "dash", call: true, screen: true, w: ["ဖုန်း"],
    g: "ကား Speaker ကနေ ဖုန်းကိုင်လိုက်တယ်။",
    p:
      "The phone small in its cradle on the dashboard vent, seen at a shallow angle from the driver's "
      + "side so that the dark dash runs away past it towards the windscreen pillar. Its lit screen is "
      + "turned a little off the lens and the glow lies along the dashboard cloth beside it. The cradle "
      + "holds it by itself and the dashboard cloth runs plain out to the edge of frame.",
    u: [
      "ည ၁၁ နာရီလောက်မှာ ဖုန်းမြည်လာတယ်။",
      "ကျွန်တော် Bluetooth နဲ့ ချိတ်ထားလို့ ကား Speaker ကနေ ဖုန်းကိုင်လိုက်တယ်။",
    ] },

  { t: "Where are you taking me", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", call: true,
    w: ["အောင်ခန့်"],
    g: "မိန်းမတစ်ယောက်ရဲ့အသံ။",
    p:
      "Aung Khant behind the wheel, both hands on it, his eyes forward on the road and his face lit low "
      + "from one side. The cab around him is dark and plain — seat cloth, door card, the black side "
      + "window. His lips are parted a little and still.",
    u: ["“ဟယ်လို…”", "မိန်းမတစ်ယောက်ရဲ့အသံ။", "“အစ်ကို… ကျွန်မကို ဘယ်ခေါ်သွားနေတာလဲ?”"] },

  { t: "I am May Thet", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "face", tm: "dash",
    call: true, w: ["အောင်ခန့်"],
    g: "သူ ကြောင်သွားတယ်။",
    p:
      "Head and shoulders on Aung Khant, his head turned a few degrees off the lens, the dash light low "
      + "and from one side along his cheek rather than under his chin. His eyes are open and fixed "
      + "straight ahead on the road and his mouth is closed. Behind him the dark roof lining and the grey "
      + "cloth of the seat back, and the frame ends at his shoulders.",
    u: ["ကျွန်တော် ကြောင်သွားတယ်။", "“ဘယ်သူလဲဗျ?”", "“ကျွန်မ မေသက်ပါ…”"] },

  { t: "He could hear it too", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", call: true, man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ကိုဝင်းနိုင်လည်း ကြားနေရတယ်။",
    p:
      "Across the cab from behind the seats: Aung Khant at the wheel looking forward, and Ko Win "
      + "Naing in the passenger seat with his head turned sharply towards the dashboard and the "
      + "lit phone in its cradle between them. The glow of the screen is the brightest thing in "
      + "the frame.",
    u: [
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
      "ကား Speaker ကနေ အသံထွက်နေတာကြောင့် ကိုဝင်းနိုင်လည်း ကြားနေရတယ်။",
      "သူက ချက်ချင်း ကျွန်တော့်ဖုန်းကို လှမ်းကြည့်တယ်။",
    ] },

  { t: "Where is my brother", l: "ကားရှေ့ခန်း", k: "pass", tm: "dash", call: true, man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "ကျွန်မအစ်ကို ဘယ်မှာလဲတဲ့။",
    p:
      "Ko Win Naing in the passenger seat seen from the driver's side, settled back against the seat "
      + "and turned towards the camera, both hands flat and still on his thighs. The dash light catches "
      + "one side of his face. The black side window and the grey door card are behind his shoulder.",
    u: [
      "မိန်းကလေးက ဆက်ပြောတယ်။",
      "“အစ်ကို… ကျွန်မအစ်ကို ဘယ်မှာလဲ?”",
      "ကျွန်တော် ကိုဝင်းနိုင်ကို လှည့်ကြည့်လိုက်တယ်။",
    ] },

  { t: "Hang up", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "face", tm: "dash", call: true,
    man: true, w: ["ကိုဝင်းနိုင်"],
    g: "ဖုန်းချလိုက်လို့ အော်လိုက်တယ်။",
    p:
      "Head and shoulders on Ko Win Naing, his head turned a few degrees off the lens and tipped down "
      + "towards the dashboard, his lips parted a little and still and his eyes steady on the cradle. The "
      + "instrument light is low along one side of his face. Behind him the dark roof lining and the grey "
      + "cloth of the seat back.",
    u: [
      "သူ့မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်သွားတယ်။",
      "“ဖုန်းချလိုက်!”",
      "သူက ရုတ်တရက် အော်လိုက်တယ်။",
    ] },

  { t: "I said hang up", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", call: true, man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ကျွန်တော် လန့်သွားတယ်။",
    p:
      "Across the cab from behind the seats, both men in frame: Aung Khant at the wheel with his head "
      + "turned towards the passenger side, Ko Win Naing settled in his own seat with one hand already "
      + "resting flat on the dashboard beside the cradle. Both are complete and separate in the frame and "
      + "the windscreen is black beyond them.",
    u: ["ကျွန်တော် လန့်သွားတယ်။", "“ဘာဖြစ်လို့လဲ အစ်ကို?”", "“ဖုန်းချလိုက်လို့ ပြောနေတယ်!”"] },

  { t: "The line went dead", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "phone", tm: "dash",
    scr: "dark", w: ["ဖုန်း"],
    g: "ဖုန်းချလိုက်တော့ ကားထဲ တိတ်သွားတယ်။",
    p:
      "Close on the phone back in its cradle with the glass gone out, square to the lens, the dark "
      + "dashboard and the black plastic of the vent around it. The only light on it now is the thin "
      + "green wash off the instrument panel at the edge of frame, lying along the top of the case. "
      + "The windscreen beyond is black.",
    u: [
      "ကျွန်တော် ဖုန်းကို ချလိုက်တယ်။",
      "ကားထဲမှာ တိတ်ဆိတ်သွားတယ်။",
      "ခဏကြာတော့ ကိုဝင်းနိုင်က ပြောတယ်။",
    ] },

  { t: "Somebody is playing with you", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash",
    w: ["အောင်ခန့်"],
    g: "လူနောက်တာဖြစ်မှာပါတဲ့။ ဒါပေမဲ့ တစ်ခုခုမှားနေပြီ။",
    p:
      "Aung Khant behind the wheel, both hands on it, his eyes on the road and his jaw set hard. The "
      + "dash light catches the line of his cheek and the knuckles of both hands. The passenger seat is "
      + "behind the camera and out of frame, and the windscreen beyond him is black.",
    u: [
      "“အဲဒါ လူနောက်တာ ဖြစ်မှာပါ။”",
      "ကျွန်တော် ဘာမှမပြောဘူး။",
      "ဒါပေမဲ့ ကျွန်တော့်စိတ်ထဲမှာ တစ်ခုခုမှားနေပြီဆိုတာ သိနေတယ်။",
    ] },

  { t: "The same number again", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "phone", tm: "dash",
    call: true, screen: true, w: ["ဖုန်း"],
    g: "ဆယ်မိနစ်ကြာတော့ အဲဒီနံပါတ်ပဲ ပြန်ဝင်လာတယ်။",
    p:
      "Close on the phone in the dashboard cradle, ringing again with the same eleven digits on "
      + "it. The dark dashboard and the vent louvres around it. Beyond the glass the night and the "
      + "rain on the windscreen.",
    u: [
      "နောက်ထပ် ဆယ်မိနစ်လောက် မောင်းလာတော့ ဖုန်းထပ်မြည်လာတယ်။",
      "အဲဒီနံပါတ်ပဲ။",
      "ကျွန်တော် ကိုဝင်းနိုင်ကို လှမ်းကြည့်လိုက်တယ်။",
    ] },

  { t: "Do not answer it", l: "ကားရှေ့ခန်း", k: "pass", tm: "dash", call: true, man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "သူက ခေါင်းခါတယ် — မကိုင်နဲ့တဲ့။",
    p:
      "Ko Win Naing in the passenger seat from the driver's side, facing the camera, his chin "
      + "tucked and his eyes steady. One hand is raised a little off his knee with the palm turned "
      + "down and flat. The dash light is on the front of his face and the window behind him is "
      + "black.",
    u: ["သူက ခေါင်းခါတယ်။", "“မကိုင်နဲ့။”", "ကျွန်တော် စိတ်ထဲမှာ ပိုသိချင်လာတယ်။"] },

  { t: "I held it to my ear instead", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "ear",
    tm: "dash", call: true, w: ["အောင်ခန့်", "ဖုန်း"],
    g: "Speaker မဖွင့်ဘဲ နားနဲ့ကပ်ပြီး ကိုင်လိုက်တယ်။",
    p:
      "The side of Aung Khant's head with the phone pressed flat to his ear, the lit edge of the case "
      + "only a thin line against his cheekbone. The back of his hand and his thumb lie flat along the "
      + "case and his fingers are behind it, the wrist straight. His eyes are forward and the frame ends "
      + "at his near shoulder.",
    u: [
      "ဒါနဲ့ Speaker မဖွင့်ဘဲ ဖုန်းကို နားနဲ့ကပ်ပြီး ကိုင်လိုက်တယ်။",
      "“ဟယ်လို…”",
      "မေသက်ရဲ့အသံ ထပ်ကြားလာတယ်။",
    ] },

  { t: "Who are you", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", call: true, w: ["အောင်ခန့်"],
    g: "ဖုန်းမချပါနဲ့တဲ့။",
    p:
      "Aung Khant behind the wheel with one hand on it and the other holding the phone to his "
      + "ear, seen low across the dashboard. His eyes are forward on the road and his mouth is "
      + "open on a quiet word. The cab around him is dark and plain and the windscreen beyond is "
      + "black and streaming.",
    u: [
      "“အစ်ကို… ဖုန်းမချပါနဲ့နော်…”",
      "ကျွန်တော် တိုးတိုးလေး မေးလိုက်တယ်။",
      "“မင်းက ဘယ်သူလဲ?”",
    ] },

  { t: "May Thet is dead", l: "ကားရှေ့ခန်း", k: "ear", tm: "dash", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "မေသက်က သေသွားပြီလေလို့ ပြောလိုက်တယ်။",
    p:
      "Tight on Aung Khant's ear and the phone against it, the screen edge glowing faintly, his "
      + "jaw and the corner of his mouth in frame. A fine sheen of sweat on his temple catches the "
      + "dash light. The dark cab behind him is flat and featureless.",
    u: ["“ကျွန်မ မေသက်ပါ။”", "“မေသက်က သေသွားပြီလေ။”", "ဖုန်းထဲမှာ ခဏတိတ်သွားတယ်။"] },

  { t: "Yes. I am dead", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "face", tm: "dash",
    call: true, w: ["အောင်ခန့်"],
    g: "ဟုတ်ပါတယ်… ကျွန်မ သေသွားပြီတဲ့။",
    p:
      "Head and shoulders on Aung Khant, square to the lens, the phone still at his ear and his "
      + "eyes wide and unfocused on nothing ahead of him. The green-white panel light comes up "
      + "under his chin. Behind him the upper cab is plain dark lining and the black of the side "
      + "window.",
    u: [
      "ပြီးတော့ သူက ပြန်ဖြေတယ်။",
      "“ဟုတ်ပါတယ်… ကျွန်မ သေသွားပြီ…”",
      "ကျွန်တော် ကြက်သီးထသွားတယ်။",
    ] },

  { t: "Then how are you calling me", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", call: true,
    w: ["အောင်ခန့်"],
    g: "ဘယ်လို ဖုန်းဆက်နေတာလဲလို့ မေးလိုက်တယ်။",
    p:
      "Aung Khant at the wheel from low across the dashboard, phone at his ear, head turned a "
      + "few degrees towards the windscreen pillar. His free hand grips the top of the wheel. The "
      + "road beyond the glass is black with two cones of headlight on it.",
    u: [
      "“ဒါဆို မင်း ဘယ်လို ဖုန်းဆက်နေတာလဲ?”",
      "သူက မဖြေဘူး။",
      "အစားထိုးပြီး မေးခွန်းတစ်ခု မေးတယ်။",
    ] },

  { t: "Who is carrying my body", l: "ကားရှေ့ခန်း", k: "ear", tm: "dash", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ကျွန်မအလောင်းကို ဘယ်သူနဲ့ သယ်နေတာလဲတဲ့။",
    p:
      "Tight on the side of Aung Khant's head and the phone at his ear, his eyes cut sideways towards "
      + "the passenger side without his head following them. The lit edge of the case is against his "
      + "cheek. Behind him the grey seat cloth and the black side window, and the frame ends at his "
      + "shoulder.",
    u: [
      "“အစ်ကို… ကျွန်မအလောင်းကို ဘယ်သူနဲ့ သယ်နေတာလဲ?”",
      "ကျွန်တော် တိုးတိုးလေး ပြန်ဖြေတယ်။",
      "“မင်းအစ်ကို ကိုဝင်းနိုင်နဲ့လေ။”",
    ] },

  { t: "I do not have a brother", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "face",
    tm: "dash", call: true, w: ["အောင်ခန့်"],
    g: "ကျွန်မမှာ အစ်ကိုမရှိဘူးတဲ့။",
    p:
      "Head and shoulders on Aung Khant, his head turned a few degrees off the lens with the phone flat "
      + "against his far ear, his face completely still and his mouth closed. The instrument light is low "
      + "along one side of his jaw. Behind him the dark roof lining and the top edge of the seat back.",
    u: [
      "ဖုန်းထဲမှာ ခဏတိတ်သွားတယ်။",
      "ပြီးတော့ မေသက်က တုန်တုန်ယင်ယင် ပြောတယ်။",
      "“အစ်ကို… ကျွန်မမှာ အစ်ကိုမရှိဘူး…”",
    ] },

  { t: "I am an only daughter", l: "ကားရှေ့ခန်း", k: "ear", tm: "dash", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ကျွန်မက တစ်ဦးတည်းသောသမီးပါတဲ့။",
    p:
      "The side of Aung Khant's head with the phone flat against his ear and a band of cheek and jaw "
      + "beside it. The back of his hand and his thumb lie along the dark case and the rest of his "
      + "fingers are behind it. The screen light is a thin edge against his skin and everything beyond "
      + "his shoulder is soft black.",
    u: ["ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။", "“ဘာ?”", "“ကျွန်မက တစ်ဦးတည်းသောသမီးပါ…”"] },

  { t: "My hands went cold", l: "ကားရှေ့ခန်း", k: "hand", tm: "dash", call: true,
    w: ["အောင်ခန့်"],
    g: "လက်တွေ အေးစက်သွားတယ်။",
    p:
      "Close on one hand closed round the lower rim of the steering wheel, the fingers together over "
      + "the rim and the thumb beneath it, the wrist straight and the cuff of a pale blue sleeve in "
      + "frame. The instrument light lies along the back of the hand and the skin is the same ordinary "
      + "brown as his face. The dark footwell is below.",
    u: [
      "ကျွန်တော် လက်တွေ အေးစက်သွားတယ်။",
      "အဲဒီအချိန်မှာ ဘေးက ကိုဝင်းနိုင်က မေးတယ်။",
      "“ဘယ်သူနဲ့ ပြောနေတာလဲ?”",
    ] },

  { t: "A friend", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "both", tm: "dash", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "သူငယ်ချင်းပါလို့ ပြောလိုက်တယ်။",
    p:
      "Across the cab from behind the seats: Aung Khant at the wheel with the phone resting face down "
      + "on his knee and one hand back on the rim, Ko Win Naing in the passenger seat turned towards him "
      + "and looking at him steadily. Both men are complete and separate in the frame. The windscreen "
      + "beyond them is black.",
    u: [
      "ကျွန်တော် ချက်ချင်း ဖုန်းချလိုက်တယ်။",
      "“သူငယ်ချင်းပါ အစ်ကို။”",
      "ကိုဝင်းနိုင်က ကျွန်တော့်ကို စိုက်ကြည့်နေတယ်။",
    ] },

  { t: "Things you should not be hearing", l: "ကားရှေ့ခန်း", k: "pass", tm: "dash", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "မကြားသင့်တဲ့စကားတွေကို မယုံနဲ့တဲ့။",
    p:
      "Ko Win Naing in the passenger seat from the driver's side, square to the camera, his head "
      + "tilted slightly and his eyes level. His hands are open on his thighs. The dash light "
      + "reaches the whole of his face and the black window is behind his shoulder.",
    u: [
      "ပြီးတော့ ပြောတယ်။",
      "“ညီလေး… မင်း မကြားသင့်တဲ့စကားတွေကို မယုံနဲ့နော်။”",
      "ကျွန်တော် တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
    ] },

  { t: "He could not have heard it", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "face",
    tm: "dash", w: ["အောင်ခန့်"],
    g: "သူ ဘယ်လိုသိတာလဲ?",
    p:
      "Head and shoulders on Aung Khant, square to the lens, looking straight ahead with his "
      + "brows drawn together and his lips parted. The panel light is under his jaw and the upper "
      + "cab behind him is dark and plain.",
    u: ["သူက ဖုန်းထဲက စကားကို မကြားနိုင်ဘူးလေ။", "ဒါဆို သူ ဘယ်လိုသိတာလဲ?"] },

  { t: "Something in the back", l: "ပဲခူးလမ်းမ", k: "road", tm: "rain",
    g: "ကားနောက်ခန်းကနေ အသံတစ်ခု ကြားလိုက်ရတယ်။",
    p:
      "Forward through the wet windscreen from behind the wheel, the wipers standing across the "
      + "glass and the headlights full on the streaming black road. The broken white line runs "
      + "away into the rain. The top of the wheel and the dark dashboard edge frame the bottom of "
      + "the picture.",
    u: [
      "ကျွန်တော် ကားကို ဆက်မောင်းလာတယ်။",
      "အဲဒီအချိန်မှာ ကားနောက်ခန်းကနေ အသံတစ်ခု ကြားလိုက်ရတယ်။",
      "ဒုန်း…",
    ] },

  { t: "The mirror", c: [[1, "stinger"]], l: "ကားနောက်ခန်း", k: "mirror", tm: "dash", wrap: true,
    rear: true, w: ["အဖြူရောင်အထုပ်"],
    g: "Rear-view Mirror ကို လှမ်းကြည့်လိုက်တယ်။",
    p:
      "The rear-view mirror filling the middle of the frame. In its glass the back of the van: "
      + "ribbed steel floor, plain side panels, the shut rear doors at the end, and the long white "
      + "parcel lying flat along the centre. The dark cab is soft around the mirror's edges.",
    u: [
      "တစ်ခုခု လှုပ်သွားတဲ့အသံ။",
      "ကျွန်တော် Rear-view Mirror ကို လှမ်းကြည့်လိုက်တယ်။",
      "ကားနောက်ခန်းက မှောင်နေတယ်။",
    ] },

  { t: "Still wrapped, still tied", l: "ကားနောက်ခန်း", k: "rear", tm: "dark", wrap: true,
    rear: true, w: ["အဖြူရောင်အထုပ်"],
    g: "အလောင်းကို အဖြူရောင်အဝတ်နဲ့ ပတ်ထားတုန်းပဲ။",
    p:
      "Inside the back of the van at floor level, looking the length of the ribbed steel floor "
      + "towards the two shut doors. The white parcel lies flat along the centre of the floor, its "
      + "three white bands visible, the thin grey light from the front reaching only partway down "
      + "it. The side panels are bare and the far corners go to black.",
    u: ["အလောင်းကိုတော့ အဖြူရောင်အဝတ်နဲ့ ပတ်ထားတုန်းပဲ။", "နောက်ထပ်အသံတစ်ခု။", "ဒုန်း… ဒုန်း…"] },

  { t: "What is that noise", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "နောက်က ဘာသံလဲလို့ မေးလိုက်တယ်။",
    p:
      "Across the cab from behind the seats, both men in frame: Aung Khant with his head half "
      + "turned back over his right shoulder, Ko Win Naing facing forward through the windscreen. "
      + "The dashboard light is even on both of them. The black road is beyond the glass.",
    u: [
      "ကျွန်တော် စိတ်မသက်မသာ ဖြစ်လာတယ်။",
      "“အစ်ကို… နောက်က ဘာသံလဲ?”",
      "ကိုဝင်းနိုင်က ချက်ချင်း ပြန်ဖြေတယ်။",
    ] },

  { t: "But the road was smooth", l: "ပဲခူးလမ်းမ", k: "road", tm: "rain",
    g: "လမ်းကြမ်းလို့ဆိုပေမယ့် လမ်းက ချောနေတယ်။",
    p:
      "Forward through the windscreen at the headlights on new black asphalt, the surface level "
      + "and smooth and shining under the rain, the white line crisp along it. The headlights show "
      + "new, even asphalt all the way to the edge of the beams. The wheel rim and dash edge frame "
      + "the bottom of the picture.",
    u: [
      "“လမ်းကြမ်းလို့ ဖြစ်မှာပါ။”",
      "ဒါပေမဲ့ လမ်းက ချောချောမွေ့မွေ့ပဲ။",
      "ကျွန်တော် ကားကို ဖြည်းဖြည်း လျှော့မောင်းလိုက်တယ်။",
    ] },

  { t: "May Thet", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "phone", tm: "dash", call: true,
    screen: true, w: ["ဖုန်း"],
    g: "ဖုန်းထပ်မြည်လာတယ် — မေသက်။",
    p:
      "Close on the phone ringing in the dashboard cradle, a hand just entering frame from the "
      + "right with the fingers open towards it. The dark dash and the black windscreen beyond.",
    u: ["အဲဒီအချိန်မှာ ဖုန်းထပ်မြည်လာတယ်။", "မေသက်။", "ကျွန်တော် ချက်ချင်း ကိုင်လိုက်တယ်။"] },

  { t: "Stop the car", l: "ကားရှေ့ခန်း", k: "ear", tm: "dash", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ကားကို ရပ်လိုက်ပါတဲ့။",
    p:
      "Tight on the side of Aung Khant's head with the phone against his ear, his shoulder and "
      + "the dark door card behind him. His eyes are forward and narrowed. The screen edge throws "
      + "a thin line of light along his jaw.",
    u: [
      "“အစ်ကို… ကားကို ရပ်လိုက်ပါ…”",
      "ကျွန်တော် တိုးတိုးလေး မေးလိုက်တယ်။",
      "“ဘာဖြစ်လို့လဲ?”",
    ] },

  { t: "Look at my body", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", call: true, w: ["အောင်ခန့်"],
    g: "ကျွန်မအလောင်းကို ကြည့်ပေးပါတဲ့။",
    p:
      "Aung Khant at the wheel from low across the dashboard, phone at his ear, one hand on the "
      + "wheel and his head tipped slightly towards the mirror above the windscreen. His mouth is "
      + "open on a quiet question. The cab is dark around him.",
    u: ["“ကျွန်မအလောင်းကို ကြည့်ပေးပါ…”", "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။", "“ဘာလို့လဲ?”"] },

  { t: "There is a cord on my wrist", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "ear",
    tm: "dash", call: true, w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ကျွန်မလက်မှာ ကြိုးချည်ထားတယ်တဲ့။",
    p:
      "The side of Aung Khant's head and the phone flat against his ear, his jaw set and his eyes "
      + "forward on the road. The back of his hand and his thumb lie against the dark back of the case "
      + "and the rest of his fingers are behind it. The grey seat cloth and the black side window go soft "
      + "behind his shoulder.",
    u: [
      "သူက တိုးတိုးလေး ပြောတယ်။",
      "“ကျွန်မလက်မှာ ကြိုးချည်ထားတယ်…”",
      "ကျွန်တော် ကြောင်သွားတယ်။",
    ] },

  { t: "A body would be tied", l: "ကားရှေ့ခန်း", k: "face", tm: "dash", call: true,
    w: ["အောင်ခန့်"],
    g: "အလောင်းဆိုတော့ ချည်ထားတာပေါ့လို့ ပြောလိုက်တယ်။",
    p:
      "Head and shoulders on Aung Khant, square to the lens, the phone at his ear and his brows "
      + "drawn together as he says something reasonable. The panel light is under his chin. The "
      + "upper cab behind him is flat dark.",
    u: ["“အလောင်းဆိုတော့ ချည်ထားတာ ဖြစ်မှာပေါ့။”", "မေသက်က ပြန်ဖြေတယ်။", "“မဟုတ်ဘူး အစ်ကို…”"] },

  { t: "They tied me before", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash",
    call: true, w: ["အောင်ခန့်"],
    g: "မသေခင်ကတည်းက ချည်ထားတာတဲ့။",
    p:
      "Aung Khant at the wheel, seen low across the dashboard, both his hands on the rim and the "
      + "phone caught between his shoulder and his ear. He is staring straight ahead and his face "
      + "has gone slack and still. The black road runs away in the headlights beyond the glass.",
    u: [
      "သူ့အသံက တုန်နေတယ်။",
      "“ကျွန်မ သေပြီးမှ ချည်ထားတာ မဟုတ်ဘူး… မသေခင်ကတည်းက ချည်ထားတာ…”",
      "ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
    ] },

  { t: "Do not stop the car", l: "ကားရှေ့ခန်း", k: "hand", tm: "dash",
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ဘေးကလူက ကျွန်တော့်လက်ကို လှမ်းဆွဲလိုက်တယ်။",
    p:
      "Close on the gear lever between the two front seats: one hand resting still on the knob, and a "
      + "second, heavier hand laid flat and open across the back of it, fingers together and pointing the "
      + "same way, neither hand gripping the other. One pale blue cuff and one dark checked cuff come in "
      + "from either side. The instrument light lies across both and the dark footwell is below.",
    u: [
      "အဲဒီအချိန်မှာ ဘေးက ကိုဝင်းနိုင်က ကျွန်တော့်လက်ကို လှမ်းဆွဲလိုက်တယ်။",
      "“ကားမရပ်နဲ့!”",
      "ကျွန်တော် လန့်သွားတယ်။",
    ] },

  { t: "Stop at the village", l: "ကားရှေ့ခန်း", k: "face", tm: "dash", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "ငါပြောတာ နားထောင်။ ရွာရောက်မှ ရပ်တဲ့။",
    p:
      "Tight head and shoulders on Ko Win Naing, square to the lens, his jaw set and his eyes "
      + "hard on the camera. The dash light comes up the front of his face and leaves his temple "
      + "dark. The black side window is behind him.",
    u: [
      "“အစ်ကို… ဘာဖြစ်လို့လဲ?”",
      "သူ့မျက်နှာက အရမ်းတင်းမာနေတယ်။",
      "“ငါ ပြောတာ နားထောင်။ ရွာရောက်မှ ရပ်!”",
    ] },

  { t: "He killed me", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "ear", tm: "dash",
    call: true, w: ["အောင်ခန့်", "ဖုန်း"],
    g: "နောက်ဆုံးစကား — ကျွန်မကို သူသတ်ခဲ့တာ။",
    p:
      "Tight on the side of Aung Khant's head and the phone at his ear, his eyes cut hard sideways "
      + "towards the passenger seat while his head stays forward. The light along the edge of the case is "
      + "a thin line on his cheekbone. Behind his shoulder the grey seat cloth and the black side window "
      + "go soft.",
    u: [
      "ကျွန်တော် သူ့ကို စိုက်ကြည့်နေမိတယ်။",
      "အဲဒီအချိန်မှာ ဖုန်းထဲက မေသက်က နောက်ဆုံးစကားတစ်ခွန်း ပြောလိုက်တယ်။",
      "“အစ်ကို… ကျွန်မကို သူသတ်ခဲ့တာ…”",
    ] },

  { t: "I could not keep driving", l: "ကားရှေ့ခန်း", k: "wheel", tm: "dash", w: ["အောင်ခန့်"],
    g: "ဒီအတိုင်း ဆက်မောင်းလို့ မဖြစ်တော့ဘူး။",
    p:
      "Aung Khant at the wheel from low across the dashboard, both hands on the rim, his eyes forward "
      + "and narrowed — calculating rather than frightened. The instrument light is low along his jaw and "
      + "the black road runs away beyond the glass. The passenger seat is behind the camera and out of "
      + "frame.",
    u: [
      "ကျွန်တော် စိတ်ထဲမှာ ဆုံးဖြတ်ချက်တစ်ခု ချလိုက်တယ်။",
      "ဒီအတိုင်း ဆက်မောင်းလို့ မဖြစ်တော့ဘူး။",
      "ဒါပေမဲ့ ဘေးကလူက အန္တရာယ်ရှိနိုင်တယ်။",
    ] },

  { t: "I will stop at that shop", l: "ကားရှေ့ခန်း", k: "both", tm: "dash", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ဆီးသွားချင်လို့ ရှေ့ကဆိုင်မှာ ရပ်မယ်။",
    p:
      "Across the cab from behind the seats: Aung Khant at the wheel speaking without turning "
      + "his head, Ko Win Naing in the passenger seat with his brows pulled down, looking at him. "
      + "Both men complete and separate in frame. Far ahead through the windscreen a small patch "
      + "of warm light at the roadside.",
    u: [
      "ဒါကြောင့် ကျွန်တော် တတ်နိုင်သလောက် ပုံမှန်အတိုင်း ပြောလိုက်တယ်။",
      "“အစ်ကို… ကျွန်တော် ဆီးသွားချင်လို့ဗျ။ ရှေ့ကဆိုင်မှာ ခဏရပ်မယ်နော်။”",
      "ကိုဝင်းနိုင်က မျက်မှောင်ကြုတ်တယ်။",
    ] },

  { t: "Be quick about it", l: "ကားရှေ့ခန်း", k: "pass", tm: "dash", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "မရပ်နဲ့ကွာလို့ ပြောပေမယ့် နောက်ဆုံး သဘောတူတယ်။",
    p:
      "Ko Win Naing in the passenger seat from the driver's side, square to the camera, his head "
      + "turned forward and his eyes cut back towards it. One hand is closed loosely on his knee. "
      + "The dash light is across his cheek and the black window behind him.",
    u: [
      "“မရပ်နဲ့ကွာ။ နောက်မှသွား။”",
      "“မရတော့ဘူး အစ်ကို။ အရမ်းအောင့်နေလို့။”",
      "သူက ခဏစဉ်းစားတယ်။",
    ] },

  { t: "The tea shop on the roadside", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "shop",
    tm: "bulb", w: ["ကားဟောင်း"],
    g: "လမ်းဘေး လက်ဖက်ရည်ဆိုင်ရှေ့မှာ ကားရပ်လိုက်တယ်။",
    p:
      "The open front of the small tea shop from the edge of the wet tarmac, its two bare bulbs "
      + "burning under the iron awning and the low tables and red stools laid out on the concrete "
      + "apron. The white van stands in front of it at the kerb, complete in frame, nose towards "
      + "the camera. Black country behind the shop.",
    u: [
      "ပြီးတော့ ပြောတယ်။",
      "“မြန်မြန်လုပ်နော်။”",
      "ကျွန်တော် လမ်းဘေးက လက်ဖက်ရည်ဆိုင်လေးတစ်ဆိုင်ရှေ့မှာ ကားရပ်လိုက်တယ်။",
    ] },

  { t: "I called the police station", l: "လက်ဖက်ရည်ဆိုင်", k: "table", tm: "bulb",
    w: ["အောင်ခန့်"],
    g: "ဆိုင်ထဲဝင်ပြီး ရဲစခန်းကို ဖုန်းဆက်လိုက်တယ်။",
    p:
      "Across a low aluminium table in the shop: Aung Khant standing at the back corner of the "
      + "room beside the counter with a phone at his ear, half turned away towards the wall. Three "
      + "other customers sit at the far tables with their backs to him, each at their own table "
      + "with glasses in front of them. The bulbs light the whole room flatly.",
    u: [
      "ဆိုင်မှာ လူသုံးလေးယောက် ရှိတယ်။",
      "ကျွန်တော် ကားထဲက ဆင်းပြီး ဆိုင်ထဲကို ဝင်သွားတယ်။",
      "ဖုန်းထုတ်ပြီး ရဲစခန်းကို ဆက်လိုက်တယ်။",
    ] },

  { t: "I need help", l: "လက်ဖက်ရည်ဆိုင်", k: "ear", tm: "bulb", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "အကြောင်းစုံ ရှင်းပြလိုက်တယ်။",
    p:
      "Tight on the side of Aung Khant's head with the phone at his ear, the pale green wall of "
      + "the shop behind him and the edge of a shelf of glasses. His mouth is open low and close "
      + "to the handset and his eyes are turned towards the road outside. The bulb light is hard "
      + "on the top of his cheekbone.",
    u: [
      "“ဟယ်လို… ကျွန်တော် အကူအညီလိုလို့ပါ…”",
      "ကျွန်တော် အကြောင်းစုံ ရှင်းပြလိုက်တယ်။",
      "ရဲအရာရှိက ကျွန်တော့်ကို ဆိုင်ထဲမှာပဲ နေဖို့ ပြောတယ်။",
    ] },

  { t: "He got out of the van", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "shop", tm: "bulb",
    man: true, w: ["ကိုဝင်းနိုင်", "ကားဟောင်း"],
    g: "ကိုဝင်းနိုင်က ကားထဲက ဆင်းလာတယ်။",
    p:
      "The shop front from the road, the van at the kerb with its driver's door shut and its "
      + "sliding door open. Ko Win Naing is on the concrete apron between the van and the shop, "
      + "walking towards the shop, complete in frame and lit by the bulbs under the awning. The "
      + "tables and stools are around him.",
    u: [
      "ဒါပေမဲ့ အဲဒီအချိန်မှာ ကိုဝင်းနိုင်က ကားထဲက ဆင်းလာတယ်။",
      "သူက ကျွန်တော့်ဆီ လျှောက်လာတယ်။",
      "“ညီလေး… ဘာလုပ်နေတာလဲ?”",
    ] },

  { t: "I was calling home", l: "လက်ဖက်ရည်ဆိုင်", k: "stand", tm: "bulb", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "အိမ်ကို ဖုန်းဆက်နေတာပါလို့ ပြောလိုက်တယ်။",
    p:
      "Aung Khant and Ko Win Naing standing a pace apart on the lit concrete in front of the "
      + "shop, square to the camera and facing each other, both complete and separate in frame. "
      + "Aung Khant has the phone down at his side; Ko Win Naing's hands are empty and open. The "
      + "bulbs light the ground between them.",
    u: [
      "ကျွန်တော် ဖုန်းကို ချလိုက်တယ်။",
      "“အိမ်ကို ဖုန်းဆက်နေတာပါ။”",
      "သူက ကျွန်တော့်ကို စိုက်ကြည့်တယ်။",
    ] },

  { t: "Did you call the police", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "face",
    tm: "bulb", man: true, w: ["ကိုဝင်းနိုင်"],
    g: "မင်း ရဲကို ဖုန်းဆက်လိုက်တာလား?",
    p:
      "Head and shoulders on Ko Win Naing under the awning, square to the lens, the bare bulb "
      + "above throwing the light down his forehead and nose. His eyes are steady on the camera "
      + "and his mouth is closed. The dark road beyond the shop is soft behind him.",
    u: [
      "ပြီးတော့ ပြောတယ်။",
      "“မင်း ရဲကို ဖုန်းဆက်လိုက်တာလား?”",
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
    ] },

  { t: "Do not get into this", l: "လက်ဖက်ရည်ဆိုင်", k: "stand", tm: "bulb", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ဒီကိစ္စထဲ မပါနဲ့တဲ့။",
    p:
      "The two men on the concrete apron, square to the camera, now half a pace closer together "
      + "but still clearly separate with lit ground between them. Ko Win Naing's weight is forward "
      + "on one foot; Aung Khant's is back on his heels. The shop tables are behind them and the "
      + "bulbs are overhead.",
    u: [
      "သူ ဘယ်လိုသိတာလဲ?",
      "ကိုဝင်းနိုင်က ကျွန်တော့်ဆီ နောက်တစ်လှမ်း လှမ်းလာတယ်။",
      "“ညီလေး… မင်း ဒီကိစ္စထဲ မပါနဲ့။”",
    ] },

  { t: "What did you do to May Thet", l: "လက်ဖက်ရည်ဆိုင်", k: "stand", tm: "bulb", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "မေသက်ကို ဘာလုပ်ခဲ့တာလဲလို့ မေးလိုက်တယ်။",
    p:
      "The two men on the apron from the same place, Aung Khant one step further back than "
      + "before with his chin up, Ko Win Naing stopped square on. Both are complete in frame with "
      + "clear concrete between them. The warm bulb light is on both of their faces.",
    u: [
      "ကျွန်တော် နောက်ဆုတ်လိုက်တယ်။",
      "“အစ်ကို… မေသက်ကို ဘာလုပ်ခဲ့တာလဲ?”",
      "သူ့မျက်နှာက ချက်ချင်း ပြောင်းသွားတယ်။",
    ] },

  { t: "How do you know that", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "bulb", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "မင်း ဘယ်လိုသိတာလဲ?",
    p:
      "Tight head and shoulders on Ko Win Naing, square to the lens, his face gone flat and "
      + "still and his eyes narrowed on the camera. The bulb above picks out the stubble along his "
      + "jaw. Behind him the black road and the soft edge of the awning.",
    u: ["“မင်း ဘယ်လိုသိတာလဲ?”", "ကျွန်တော် ဘာမှမပြောဘူး။", "ကိုဝင်းနိုင်က ခဏတိတ်နေတယ်။"] },

  { t: "I did not mean to kill her", c: [[1, "bigstinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "stand",
    tm: "bulb", man: true, w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ငါ သူ့ကို သတ်ဖို့ မရည်ရွယ်ခဲ့ဘူးတဲ့။",
    p:
      "The two men on the lit apron, square to the camera, Ko Win Naing's head lowered and his "
      + "shoulders dropped, Aung Khant standing straight and still opposite him. Both complete and "
      + "separate in frame. The shop's bulbs light the concrete between them evenly.",
    u: [
      "ပြီးတော့ တိုးတိုးလေး ပြောတယ်။",
      "“ငါ သူ့ကို သတ်ဖို့ မရည်ရွယ်ခဲ့ဘူး…”",
      "ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
    ] },

  { t: "His name was Than Zaw", l: "လက်ဖက်ရည်ဆိုင်", k: "table", tm: "bulb", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "သူ့နာမည်အရင်းက သန်းဇော်။ ဝင်းနိုင် မဟုတ်ဘူး။",
    p:
      "Across a low aluminium table in the shop at the man who called himself Ko Win Naing, "
      + "sitting on a red plastic stool on the far side of it with his forearms on the table edge. "
      + "Two empty glasses and a steel teapot stand between him and the camera. ⚠️ THIS IS THE "
      + "SAME MAN AS IN EVERY EARLIER SHOT, IN THE SAME SHIRT AND THE SAME LIGHT.",
    u: [
      "ကိုဝင်းနိုင်က ကျွန်တော့်ကို အကြောင်းစုံ ပြောပြခဲ့တယ်။",
      "သူ့နာမည်အရင်းက ဝင်းနိုင် မဟုတ်ဘူး။",
      "သူ့နာမည်က သန်းဇော်။",
    ] },

  { t: "Two years, and the money", l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "bulb", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "မေသက်ရဲ့ချစ်သူဟောင်း။ ငွေတွေ ခဏခဏ ချေးခဲ့တယ်။",
    p:
      "Head and shoulders on him at the table, square to the lens, looking down and away from "
      + "the camera as he talks. The bulb light comes across one side of his face. The pale green "
      + "shop wall and a hanging calendar are soft behind him.",
    u: [
      "မေသက်ရဲ့ချစ်သူဟောင်း။",
      "မေသက်နဲ့ သူက နှစ်နှစ်လောက် တွဲခဲ့ကြတယ်။",
      "ဒါပေမဲ့ သန်းဇော်က အကြွေးတွေ အများကြီးရှိပြီး မေသက်ဆီက ငွေတွေ ခဏခဏ ချေးယူခဲ့တယ်။",
    ] },

  { t: "They argued", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "hand", tm: "bulb", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "စကားများကြရင်း သူက မေသက်ကို ရိုက်မိခဲ့တယ်။",
    p:
      "Close on one hand lying open and flat and still on the aluminium table top, the fingers together "
      + "and the wrist straight. A glass of tea stands beside it, full and untouched. The bulb light lies "
      + "plainly across the table top and the back of the hand, and the frame ends at the table edge.",
    u: [
      "နောက်ပိုင်းမှာ မေသက်က သူ့ကို လမ်းခွဲခဲ့တယ်။",
      "အဲဒီနေ့က သန်းဇော်က မေသက်ကို ပြန်တွေ့ဖို့ ခေါ်ခဲ့တယ်။",
      "စကားများကြရင်း သူက မေသက်ကို ရိုက်မိခဲ့တယ်။",
    ] },

  { t: "He thought she was dead", l: "လက်ဖက်ရည်ဆိုင်", k: "table", tm: "bulb", w: ["အောင်ခန့်"],
    g: "သေပြီလို့ထင်ပြီး အလောင်းဖျောက်ဖို့ စီစဉ်ခဲ့တာ။",
    p:
      "Across the table the other way at Aung Khant on a red stool, sitting back with his hands "
      + "in his lap, listening. His face is open and still and his eyes are on the man opposite, "
      + "who is out of frame. The shop's bulbs light him evenly and the road outside is black "
      + "beyond the awning.",
    u: [
      "မေသက်က လဲကျသွားတယ်။",
      "သန်းဇော်က သူမ သေသွားပြီလို့ ထင်ပြီး အလောင်းကို ဖျောက်ဖို့ စီစဉ်ခဲ့တာ။",
      "ကျွန်တော် ကြောင်သွားတယ်။",
    ] },

  { t: "Not from the hospital", l: "လက်ဖက်ရည်ဆိုင်", k: "table", tm: "bulb", man: true,
    w: ["ကိုဝင်းနိုင်"],
    g: "ဆေးရုံက ထုတ်လာတာ မဟုတ်ဘူးပေါ့?",
    p:
      "Across the table at him again, sitting on the stool with his head turned in a small "
      + "shake, his eyes down on the table top. The teapot and the two glasses are between him and "
      + "the camera. The light from the bulbs is flat and even on everything in frame.",
    u: ["“ဒါဆို ဆေးရုံက ထုတ်လာတာ မဟုတ်ဘူးပေါ့?”", "သူက ခေါင်းခါတယ်။", "“မဟုတ်ဘူး…”"] },

  { t: "Why carry her to Bago", l: "လက်ဖက်ရည်ဆိုင်", k: "stand", tm: "bulb", man: true,
    w: ["အောင်ခန့်", "ကိုဝင်းနိုင်"],
    g: "ဒါဆို ဘာလို့ ပဲခူးကို သယ်လာတာလဲ?",
    p:
      "The two men on their feet again on the concrete apron, a pace apart, square to the camera "
      + "and complete in frame. Aung Khant's hands are open and raised a little from his sides; "
      + "the other man's are down. The shop light is behind them and the black road in front.",
    u: [
      "ကျွန်တော် ဒေါသထွက်သွားတယ်။",
      "“ဒါဆို ဘာလို့ ပဲခူးကို သယ်လာတာလဲ?”",
      "သူက တိုးတိုးလေး ပြောတယ်။",
    ] },

  { t: "A place nobody knows", c: [[1, "bigstinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "face",
    tm: "bulb", man: true, w: ["ကိုဝင်းနိုင်"],
    g: "ငါ့ရွာနားမှာ လူမသိတဲ့နေရာတစ်ခု ရှိတယ်တဲ့။",
    p:
      "Tight head and shoulders on him under the awning, square to the lens, his eyes level and "
      + "his mouth closed after speaking. The bulb above throws hard light on his forehead and "
      + "leaves his eye sockets dark. The night behind him is flat black.",
    u: [
      "“ငါ့ရွာနားမှာ လူမသိတဲ့နေရာတစ်ခု ရှိတယ်…”",
      "ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
      "သူက အလောင်းဖျောက်ဖို့ ကျွန်တော့်ကို အသုံးချခဲ့တာ။",
    ] },

  { t: "The police car", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "shop", tm: "bulb",
    man: true, w: ["ရဲအရာရှိ", "ကိုဝင်းနိုင်", "ကားဟောင်း"],
    g: "ရဲကားတစ်စီး ဆိုင်ရှေ့ကို ရောက်လာတယ်။",
    p:
      "The shop front from the road: the white van at the kerb, and beside it a dark blue-grey "
      + "police pick-up truck stopped with its doors open. The police officer stands on the "
      + "concrete with one hand on the truck door; Ko Win Naing stands a couple of paces away "
      + "facing him, upright and still, his hands at his sides. All three figures are complete and "
      + "separate and the bulbs light the whole apron.",
    u: [
      "အဲဒီအချိန်မှာ ရဲကားတစ်စီး ဆိုင်ရှေ့ကို ရောက်လာတယ်။",
      "သန်းဇော်က ထွက်ပြေးဖို့ ကြိုးစားတယ်။",
      "ဒါပေမဲ့ ရဲတွေက ဖမ်းမိခဲ့တယ်။",
    ] },

  { t: "He opened the back", l: "ကားနောက်ခန်း", k: "doors", tm: "bulb", wrap: true, rear: true,
    w: ["ရဲအရာရှိ", "အဖြူရောင်အထုပ်", "ကားဟောင်း"],
    g: "ရဲအရာရှိက ကားနောက်ခန်းကို ဖွင့်စစ်တယ်။",
    p:
      "The back of the van with both rear doors swung open, square from behind. The police "
      + "officer stands at the sill with one hand resting on the edge of the white parcel inside "
      + "and his head bent towards it. The parcel lies flat along the ribbed floor, wrapped and "
      + "tied as it has been all night. The shop's bulb light reaches a little way inside.",
    u: [
      "ကျွန်တော်လည်း စိတ်သက်သာသွားတယ်။",
      "ရဲအရာရှိက ကျွန်တော့်ကားနောက်ခန်းကို ဖွင့်စစ်တယ်။",
      "အဖြူရောင်အဝတ်ကို ဖြည်းဖြည်း ဖယ်လိုက်တယ်။",
    ] },

  { t: "This girl is still alive", c: [[1, "bigstinger"]], l: "ကားနောက်ခန်း", k: "doors",
    tm: "bulb", alive: true, w: ["ရဲအရာရှိ", "မေသက်"],
    g: "ဒီမိန်းကလေး အသက်ရှင်နေသေးတယ်!",
    p:
      "The open back of the van from behind, closer. The white cloth has been turned back in a "
      + "soft fold at the head end of the parcel and May Thet's face and one shoulder are "
      + "uncovered: a young woman lying on her back with her eyes closed, her head turned a little "
      + "to one side, her hair loose across the floor. ⚠️ HER FACE IS WARM, SMOOTH AND EVEN IN "
      + "COLOUR, AND SHE IS PLAINLY BREATHING. The officer's hands are at the fold of cloth and "
      + "his head is up and turned away towards the shop.",
    u: [
      "အဲဒီအချိန်မှာ ရဲအရာရှိက ရုတ်တရက် အော်လိုက်တယ်။",
      "“ဟေ့… ဒီမိန်းကလေး အသက်ရှင်နေသေးတယ်!”",
      "ကျွန်တော် တစ်ကိုယ်လုံး အေးစက်သွားတယ်။",
    ] },

  { t: "An ambulance, at once", l: "လက်ဖက်ရည်ဆိုင်", k: "shop", tm: "bulb", w: ["ရဲအရာရှိ"],
    g: "လူနာတင်ကား ချက်ချင်း ခေါ်လိုက်တယ်။",
    p:
      "The apron in front of the shop from the road, the police officer standing clear of the "
      + "vehicles with a radio handset up at his mouth and his other arm raised, pointing back "
      + "towards the van. The tables and stools are behind him and the bulbs light him fully. "
      + "Nobody else is on the apron.",
    u: ["ဘာ?", "မေသက်က အသက်ရှင်နေသေးတာလား?", "ရဲအရာရှိက ချက်ချင်း လူနာတင်ကား ခေါ်လိုက်တယ်။"] },

  { t: "They took her to the hospital", l: "လက်ဖက်ရည်ဆိုင်", k: "shop", tm: "bulb",
    w: ["အောင်ခန့်"],
    g: "မေသက်ကို ဆေးရုံပို့ခဲ့ကြတယ်။",
    p:
      "The shop front from the road with the vehicles gone and the kerb empty. Aung Khant stands "
      + "alone on the concrete apron with his arms at his sides, looking off down the black road. "
      + "The bulbs burn over the empty tables behind him and the wet tarmac throws the light back.",
    u: [
      "မေသက်ကို ဆေးရုံပို့ခဲ့ကြတယ်။",
      "ကျွန်တော် စိတ်ထဲမှာ အရမ်းဝမ်းသာသွားတယ်။",
      "သူ အသက်ရှင်နေသေးတာ ကံကောင်းလိုက်တာ။",
    ] },

  { t: "One question was left", c: [[1, "stinger"]], l: "လက်ဖက်ရည်ဆိုင်", k: "face", tm: "bulb",
    w: ["အောင်ခန့်"],
    g: "သတိလစ်နေရင်း ဘယ်လို ဖုန်းဆက်ခဲ့တာလဲ?",
    p:
      "Head and shoulders on Aung Khant on the apron, square to the lens, looking slightly past "
      + "the camera with his brows drawn in. The bulb above lights the top of his face and the "
      + "black road is soft behind him.",
    u: [
      "ဒါပေမဲ့ မေးခွန်းတစ်ခုတော့ ကျန်နေသေးတယ်။",
      "မေသက်က သတိလစ်နေတဲ့အချိန်မှာ ကျွန်တော့်ကို ဘယ်လို ဖုန်းဆက်ခဲ့တာလဲ?",
    ] },

  { t: "She had come round", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true, w: ["မေသက်"],
    g: "နောက်နေ့ ဆေးရုံ — မေသက် သတိပြန်ရလာပြီ။",
    p:
      "The hospital bed from the foot of it, square on, May Thet lying propped against two "
      + "pillows with a white sheet to her waist and a drip stand at the head of the bed. Her eyes "
      + "are open and turned towards the window. Flat daylight comes across the bed from the right "
      + "and the pale green wall is plain behind her.",
    u: [
      "နောက်နေ့မှာ ကျွန်တော် ဆေးရုံကို သွားခဲ့တယ်။",
      "မေသက်က သတိပြန်ရလာပြီ။",
      "သူ့မျက်နှာက ဖြူဖပ်ဖြူရော် ဖြစ်နေတယ်။",
    ] },

  { t: "Are you all right", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "မေသက်… အဆင်ပြေရဲ့လား?",
    p:
      "The bed from the foot of it with Aung Khant standing at the side of it, one hand on the "
      + "bed rail, looking down at May Thet, who is propped on the pillows looking up at him. Both "
      + "are complete and separate in the frame. The window light falls evenly across both of "
      + "them.",
    u: [
      "ကျွန်တော် သူ့ကို တွေ့တော့ စိတ်သက်သာသွားတယ်။",
      "“မေသက်… အဆင်ပြေရဲ့လား?”",
      "သူက ခေါင်းညိတ်တယ်။",
    ] },

  { t: "Thank you", l: "ဆေးရုံအခန်း", k: "face", tm: "day", alive: true, w: ["မေသက်"],
    g: "အဆင်ပြေပါတယ် အစ်ကို။ ကျေးဇူးတင်ပါတယ်။",
    p:
      "Head and shoulders on May Thet against the pillow, her head turned a few degrees off the lens "
      + "and tipped slightly up, a small tired smile on her face. Daylight from the window is soft on one "
      + "cheek. The pale green wall and the white edge of the pillow are behind her and the frame ends at "
      + "her shoulders.",
    u: [
      "“အဆင်ပြေပါတယ် အစ်ကို။ ကျေးဇူးတင်ပါတယ်နော်…”",
      "ကျွန်တော် ခဏတိတ်နေတယ်။",
      "ပြီးတော့ မေးလိုက်တယ်။",
    ] },

  { t: "Did you call me last night", c: [[1, "stinger"]], l: "ဆေးရုံအခန်း", k: "ward", tm: "day",
    alive: true, w: ["အောင်ခန့်", "မေသက်"],
    g: "မနေ့ညက ငါ့ကို ဖုန်းဆက်ခဲ့တာ မင်းလား?",
    p:
      "The bed from the foot, Aung Khant standing at the side with both hands on the rail and "
      + "his head lowered towards her, May Thet on the pillows with her brows drawn together. Both "
      + "complete in frame with the window between them in the background. The light is flat and "
      + "even.",
    u: [
      "“မေသက်… မနေ့ညက ငါ့ကို ဖုန်းဆက်ခဲ့တာ မင်းလား?”",
      "သူက မျက်မှောင်ကြုတ်တယ်။",
      "“ဖုန်းဆက်တယ်?”",
    ] },

  { t: "I did not call anyone", l: "ဆေးရုံအခန်း", k: "face", tm: "day", alive: true,
    w: ["မေသက်"],
    g: "ကျွန်မ မဆက်ခဲ့ပါဘူးတဲ့။",
    p:
      "Head and shoulders on May Thet, square to the lens, her head moving in a small shake and "
      + "her eyes steady on the camera. Daylight across the pillow behind her head. Her face is "
      + "smooth, warm and quite certain.",
    u: [
      "“အေး… ငါ ကားမောင်းနေတုန်း မင်းနာမည်နဲ့ ဖုန်းဆက်လာတယ်။”",
      "မေသက်က ခေါင်းခါတယ်။",
      "“ကျွန်မ မဆက်ခဲ့ပါဘူး။”",
    ] },

  { t: "Then where is your phone", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "ဒါဆို မင်းဖုန်း ဘယ်မှာလဲ?",
    p:
      "The bed from the foot of it, Aung Khant half a step back from the rail with one hand "
      + "lifted in a question, May Thet propped on the pillows looking at him. Both complete and "
      + "separate in frame. The drip stand and the window are behind them.",
    u: ["ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။", "“ဒါဆို မင်းဖုန်း ဘယ်မှာလဲ?”", "သူက ပြန်ဖြေတယ်။"] },

  { t: "Lost three days ago", c: [[1, "stinger"]], l: "ဆေးရုံအခန်း", k: "held", tm: "day",
    scr: "log", w: ["ဖုန်း"],
    g: "သူ့ဖုန်းက သုံးရက်က ပျောက်သွားတာ။",
    p:
      "Close on the phone held upright in one hand in the daylight of the hospital room, the call "
      + "list open on it and square to the lens, the pale green wall soft behind it. The scratched "
      + "glass picks up the window light along one edge. The hand and the pale blue cuff below it "
      + "are in frame.",
    u: [
      "“ကျွန်မဖုန်းက လွန်ခဲ့တဲ့ သုံးရက်က ပျောက်သွားတာပါ…”",
      "ကျွန်တော် တိတ်သွားတယ်။",
      "ပြီးတော့ ကျွန်တော့်ဖုန်းထဲက Call History ကို ဖွင့်ကြည့်လိုက်တယ်။",
    ] },

  { t: "Last night's numbers", l: "ဆေးရုံအခန်း", k: "pair", tm: "day", alive: true, scr: "log",
    w: ["အောင်ခန့်", "မေသက်", "ဖုန်း"],
    g: "မနေ့ညက နံပါတ်တွေ ဖုန်းထဲမှာ ရှိနေတယ်။",
    p:
      "Close on the phone lying face up in the middle of the white sheet with the call list open on "
      + "it, a man's hand resting open and flat on the sheet to the left of it and a woman's hand "
      + "resting open and flat to the right of it. Both wrists and cuffs are in frame, the sheet is "
      + "the plain background and the daylight is flat across everything.",
    u: [
      "မနေ့ညက ဖုန်းခေါ်ခဲ့တဲ့နံပါတ်တွေ ရှိနေတယ်။",
      "ကျွန်တော် မေသက်ကို ပြလိုက်တယ်။",
      "သူက နံပါတ်ကို ကြည့်လိုက်တယ်။",
    ] },

  { t: "This number", l: "ဆေးရုံအခန်း", k: "face", tm: "day", alive: true, w: ["မေသက်"],
    g: "သူ့မျက်နှာက ချက်ချင်း ပြောင်းသွားတယ်။",
    p:
      "Head and shoulders on May Thet, square to the lens, her eyes down towards something just "
      + "below frame and her lips parted. The daylight shows every line of her face clearly. The "
      + "pale wall behind her is plain.",
    u: [
      "ပြီးတော့ သူ့မျက်နှာက ချက်ချင်း ပြောင်းသွားတယ်။",
      "“အစ်ကို… ဒီနံပါတ်…”",
      "ကျွန်တော် မေးလိုက်တယ်။",
    ] },

  { t: "Is it yours", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "မင်းနံပါတ်လား? — မဟုတ်ဘူး။",
    p:
      "The bed from the foot of it, Aung Khant at the rail with the phone still held out, May "
      + "Thet on the pillows with her head turned away from it in a small shake. Both complete and "
      + "separate in the frame. The window light is even on both of them.",
    u: ["“မင်းနံပါတ်လား?”", "သူက ခေါင်းခါတယ်။", "“မဟုတ်ဘူး…”"] },

  { t: "It is my mother's number", c: [[1, "bigstinger"]], l: "ဆေးရုံအခန်း", k: "face",
    tm: "day", alive: true, w: ["မေသက်"],
    g: "ဒါ ကျွန်မအမေရဲ့နံပါတ်…",
    p:
      "Tight head and shoulders on May Thet, square to the lens, her eyes wet and bright with "
      + "the daylight in them and one tear standing on the lower lid. Her mouth is open on a quiet "
      + "word. The pale green wall is soft behind her.",
    u: [
      "သူ့မျက်လုံးတွေမှာ မျက်ရည်ဝဲလာတယ်။",
      "“ဒါ ကျွန်မအမေရဲ့နံပါတ်…”",
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
    ] },

  { t: "She died six months ago", c: [[1, "bigstinger"]], l: "ဆေးရုံအခန်း", k: "ward", tm: "day",
    alive: true, w: ["အောင်ခန့်", "မေသက်"],
    g: "ကျွန်မအမေက ခြောက်လက ဆုံးသွားပြီ…",
    p:
      "The bed from the foot of it, Aung Khant standing very still at the rail with the phone "
      + "lowered to his side, May Thet against the pillows looking at him. Both are complete and "
      + "separate in the frame and neither is moving. The window light is flat across the whole "
      + "room.",
    u: [
      "“မင်းအမေက ဘယ်မှာလဲ?”",
      "မေသက်က တိုးတိုးလေး ပြန်ဖြေတယ်။",
      "“ကျွန်မအမေက လွန်ခဲ့တဲ့ ခြောက်လက ဆုံးသွားပြီ…”",
      "ကျွန်တော် တစ်ကိုယ်လုံး ကြက်သီးထသွားတယ်။",
    ] },

  { t: "Her mother, at fifty-five", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["မေသက်"],
    g: "သူ့အမေက အသက် ၅၅ မှာ ဆုံးသွားခဲ့တာ။",
    p:
      "The bed from the foot of it, May Thet propped on the pillows talking, her hands folded "
      + "together on the sheet in front of her and her eyes down on them. The chair beside the bed "
      + "is empty. Daylight comes across the bed from the window on the right.",
    u: [
      "မေသက်က သူ့အမေအကြောင်း ပြောပြခဲ့တယ်။",
      "သူ့အမေက အသက် ၅၅ နှစ်မှာ နှလုံးရောဂါနဲ့ ဆုံးသွားခဲ့တာ။",
      "မဆုံးခင်မှာ မေသက်ကို အရမ်းစိတ်ပူခဲ့တယ်။",
    ] },

  { t: "Stay away from that man", l: "ဆေးရုံအခန်း", k: "face", tm: "day", alive: true,
    w: ["မေသက်"],
    g: "အဲဒီလူနဲ့ ဝေးဝေးနေပါ — အမေ့ရဲ့ နောက်ဆုံးစကား။",
    p:
      "Head and shoulders on May Thet against the pillow, square to the lens, her eyes unfocused "
      + "and turned a little away as she repeats something remembered. The daylight is soft on her "
      + "face. The plain wall is behind her.",
    u: [
      "အထူးသဖြင့် သန်းဇော်နဲ့ ပတ်သက်ပြီးပေါ့။",
      "“သမီး… အဲဒီလူနဲ့ ဝေးဝေးနေပါနော်။ အမေ စိတ်မချဘူး…”",
      "အဲဒီစကားက သူ့အမေ နောက်ဆုံးပြောခဲ့တဲ့စကားတွေထဲက တစ်ခွန်းတဲ့။",
    ] },

  { t: "She always protected me", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "အမေက ကျွန်မကို အမြဲကာကွယ်ပေးခဲ့တာ။",
    p:
      "The bed from the foot of it, May Thet wiping her eye with the back of one hand, Aung "
      + "Khant standing at the side of the bed with his head bowed a little, listening. Both "
      + "complete and separate in frame. The window light is even across them.",
    u: [
      "ကျွန်တော် နားထောင်ရင်း စိတ်မကောင်းဖြစ်သွားတယ်။",
      "မေသက်က မျက်ရည်သုတ်လိုက်တယ်။",
      "“အမေက ကျွန်မကို အမြဲကာကွယ်ပေးခဲ့တာ အစ်ကို…”",
    ] },

  { t: "An unknown number", c: [[1, "stinger"]], l: "ဆေးရုံအခန်း", k: "flat", tm: "day",
    screen: true, w: ["ဖုန်း"],
    g: "အဲဒီအချိန်မှာ ဖုန်းမြည်လာတယ်။",
    p:
      "Close on the phone lying face up on the white sheet and ringing, its glass lit against the "
      + "flat daylight, the weave of the sheet around it. The scratched glass catches the window "
      + "along one edge. The weave of the sheet runs out to every edge of frame.",
    u: [
      "ကျွန်တော်လည်း ခေါင်းညိတ်လိုက်တယ်။",
      "အဲဒီအချိန်မှာ ကျွန်တော့်ဖုန်း မြည်လာတယ်။",
      "မသိတဲ့နံပါတ်တစ်ခု။",
    ] },

  { t: "The same number as last night", c: [[1, "bigstinger"]], l: "ဆေးရုံအခန်း", k: "held",
    tm: "day", screen: true, w: ["ဖုန်း"],
    g: "မေသက်အမေရဲ့နံပါတ်။",
    p:
      "Closer on the lit screen held upright in one hand, square to the lens and filling most of "
      + "the frame, the eleven digits of the incoming call large and plain across it. The hand and "
      + "the edge of a pale blue cuff are at the bottom of frame. The room beyond is soft.",
    u: [
      "ကျွန်တော် ဖုန်း Screen ကို ကြည့်လိုက်တယ်။",
      "မနေ့ညက ဖုန်းဆက်ခဲ့တဲ့နံပါတ်။",
      "မေသက်အမေရဲ့နံပါတ်။",
    ] },

  { t: "She was looking at it too", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "မေသက်လည်း ဖုန်းကို ကြည့်နေတယ်။",
    p:
      "The bed from the foot of it, Aung Khant standing with the lit phone held up at chest "
      + "height and May Thet propped on the pillows with her head turned towards it, both of them "
      + "looking at the same thing. Both complete and separate in frame. The daylight is flat and "
      + "even.",
    u: [
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
      "မေသက်ကို လှမ်းကြည့်လိုက်တယ်။",
      "သူလည်း ဖုန်းကို ကြည့်နေတယ်။",
    ] },

  { t: "Hello", l: "ဆေးရုံအခန်း", k: "ear", tm: "day", call: true, w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ဖုန်းကိုင်လိုက်တယ် — အမျိုးသမီးတစ်ယောက်ရဲ့အသံ။",
    p:
      "The side of Aung Khant's head with the phone against his ear, the pale green wall and the bright "
      + "edge of the window behind him. His eyes are lowered and still and the daylight shows his face "
      + "plainly. Behind his shoulder the wall runs plain and bare to the edge of frame.",
    u: ["ကျွန်တော် ဖုန်းကိုင်လိုက်တယ်။", "“ဟယ်လို…”", "အမျိုးသမီးတစ်ယောက်ရဲ့အသံ။"] },

  { t: "Son, thank you", c: [[1, "bigstinger"]], l: "ဆေးရုံအခန်း", k: "face", tm: "day",
    call: true, w: ["အောင်ခန့်"],
    g: "သား… ကျေးဇူးတင်ပါတယ်နော်…",
    p:
      "Head and shoulders on Aung Khant with the phone at his ear, square to the lens, his face "
      + "gone completely still and his eyes wide and fixed on nothing. The window light is across "
      + "his cheek. The plain wall behind him holds nothing at all.",
    u: [
      "ဒီတစ်ခါတော့ မေသက်ရဲ့အသံ မဟုတ်ဘူး။",
      /* ⚠️ THIS LINE CARRIES A `say` IN THE LAB. A bare noun phrase naming a
         voice — "the voice of an elderly woman" — is heard as an instruction to
         PERFORM an old woman, and came back 400 PROHIBITED_CONTENT. The words stay
         as written because they are the caption and the fragment is the rhythm of
         this board; the direction goes in `say`, which is what is spoken:
         "Read in a calm, low adult male narrator voice. Do not imitate an old
         woman. Say only this line: " + the line. `u` here is strings only, so the
         `say` lives in the lab — and survives a push, because push-board keeps the
         lab's units. Do not write the direction into the text: it burns into the
         subtitle and makes the classifier surer it is an impersonation request. */
      "အသက်ကြီးတဲ့ အမျိုးသမီးတစ်ယောက်ရဲ့အသံ။",
      "“သား… ကျေးဇူးတင်ပါတယ်နော်…”",
    ] },

  { t: "For saving my daughter", l: "ဆေးရုံအခန်း", k: "ear", tm: "day", call: true,
    w: ["အောင်ခန့်", "ဖုန်း"],
    g: "အန်တီ့သမီးလေးကို ကယ်ပေးခဲ့လို့…",
    p:
      "The side of his head and the phone flat against his ear, his face calm and his eyes down. The "
      + "daylight is clean on the back of his hand and on his thumb, and his fingers are behind the case. "
      + "The pale wall of the room goes soft behind his shoulder.",
    u: ["ကျွန်တော် တိတ်နေမိတယ်။", "အသံက ဆက်ပြောတယ်။", "“အန်တီ့သမီးလေးကို ကယ်ပေးခဲ့လို့…”"] },

  { t: "Auntie", l: "ဆေးရုံအခန်း", k: "face", tm: "day", call: true, w: ["အောင်ခန့်"],
    g: "ကျွန်တော် မျက်ရည်ဝဲလာတယ်။",
    p:
      "Head and shoulders on Aung Khant, square to the lens, the phone at his ear and his eyes "
      + "bright and brimming, his mouth open on one quiet word. The daylight from the window is "
      + "across the upper half of his face. The wall behind him is plain.",
    u: ["ကျွန်တော် မျက်ရည်ဝဲလာတယ်။", "“အန်တီ…”", "သူက တိုးတိုးလေး ပြောတယ်။"] },

  { t: "The line went", c: [[1, "stinger"]], l: "ဆေးရုံအခန်း", k: "hand", tm: "day",
    scr: "dark", w: ["အောင်ခန့်", "ဖုန်း"],
    g: "ဖုန်းပြတ်သွားတယ်။",
    p:
      "Close on one hand lying open and still on the arm of a chair, palm up, the fingers together and "
      + "relaxed. The phone lies face up along the palm with its long edge running from the base of "
      + "his fingers down towards his wrist. The daylight is plain on the hand and on the chair arm, "
      + "and the pale wall behind goes soft.",
    u: [
      "“အန်တီ့သမီးလေးကို ဆက်ပြီး ဂရုစိုက်ပေးကြပါနော်…”",
      "အဲဒီနောက် ဖုန်းပြတ်သွားတယ်။",
      "ကျွန်တော် ဖုန်းကို ဖြည်းဖြည်း ချလိုက်တယ်။",
    ] },

  { t: "Was it my mother", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "အမေလား အစ်ကို?",
    p:
      "The bed from the foot of it, May Thet sitting forward off the pillows with both hands at "
      + "her mouth and her face wet, Aung Khant standing at the rail with the phone against his "
      + "chest, nodding. Both complete and separate in frame. The daylight is flat across the bed.",
    u: ["မေသက်က မျက်ရည်ကျနေတယ်။", "“အမေလား အစ်ကို?”", "ကျွန်တော် ခေါင်းညိတ်လိုက်တယ်။"] },

  { t: "Yes. Your mother", l: "ဆေးရုံအခန်း", k: "face", tm: "day", alive: true, w: ["မေသက်"],
    g: "ဟုတ်တယ်… မင်းအမေပါ…",
    p:
      "Head and shoulders on May Thet, square to the lens, her face crumpled and wet with tears "
      + "and both hands coming up towards it. The daylight is bright on her hair and shoulder. The "
      + "pale green wall behind her is plain.",
    u: [
      "“ဟုတ်တယ်… မင်းအမေပါ…”",
      "မေသက်က ငိုချလိုက်တယ်။",
      "ကျွန်တော်လည်း စိတ်ထဲမှာ တစ်မျိုးခံစားလိုက်ရတယ်။",
    ] },

  { t: "What I came to believe", l: "ဆေးရုံအခန်း", k: "ward", tm: "day", alive: true,
    w: ["အောင်ခန့်", "မေသက်"],
    g: "တချို့အမေတွေ ကာကွယ်ဖို့ အသက်ရှင်နေဖို့တောင် မလိုဘူး။",
    p:
      "The room from the foot of the bed, wider and quiet: May Thet settled back on the pillows "
      + "with her hands in her lap, Aung Khant sitting on the plastic chair beside the bed with "
      + "his forearms on his knees. Both complete and separate in frame. The window fills the "
      + "background with flat white daylight.",
    u: [
      "အဲဒီနေ့ကစပြီး ကျွန်တော် တစ်ခုကို ယုံကြည်လာခဲ့တယ်။",
      "တချို့အမေတွေဟာ သူတို့သားသမီးတွေကို ကာကွယ်ဖို့ အသက်ရှင်နေဖို့တောင် မလိုအပ်ဘူးဆိုတာပါပဲ။",
    ] },

  { t: "A week later, a message", c: [[1, "stinger"]], l: "ကားရှေ့ခန်း", k: "held", tm: "day",
    scr: "msg", w: ["ဖုန်း"],
    g: "တစ်ပတ်လောက်ကြာတော့ Message တစ်စောင် ဝင်လာတယ်။",
    p:
      "Close on the phone held upright in one hand in daylight, lit and turned a quarter away from "
      + "the lens so that the glass runs off at a slant. The scratched surface of it catches the "
      + "window along the near edge. The hand and cuff are in frame and the background is soft and "
      + "plain.",
    u: [
      "ဒါပေမဲ့ အဲဒီအဖြစ်အပျက်ပြီးနောက် တစ်ပတ်လောက်ကြာတော့ ကျွန်တော့်ဖုန်းထဲကို Message တစ်စောင် ဝင်လာတယ်။",
      "ပို့သူက မေသက်အမေရဲ့နံပါတ်။",
      "Message ထဲမှာ စာကြောင်းတစ်ကြောင်းတည်း ပါတယ်။",
    ] },

  { t: "She was not the only one", c: [[1, "bigstinger"]], l: "ကားရှေ့ခန်း", k: "face",
    tm: "day", w: ["အောင်ခန့်"],
    g: "အဲဒီညက ကားနောက်ခန်းထဲမှာ အန်တီတစ်ယောက်တည်း မရှိခဲ့ဘူးနော်…",
    p:
      "Head and shoulders on Aung Khant in daylight, square to the lens, looking down at "
      + "something just below frame with his face gone completely still. The light is flat and "
      + "cool on him. The background is plain and out of focus.",
    u: [
      "“သား… အဲဒီညက ကားနောက်ခန်းထဲမှာ အန်တီတစ်ယောက်တည်း မရှိခဲ့ဘူးနော်…”",
      "ကျွန်တော် ရင်ထဲ ထိတ်သွားတယ်။",
      "ဘာကိုဆိုလိုတာလဲ?",
    ] },

  { t: "The number would not connect", l: "ကားရှေ့ခန်း", k: "held", tm: "day", scr: "call",
    w: ["ဖုန်း"],
    g: "ပြန်ဆက်ကြည့်တော့ ဖုန်းမဝင်တော့ဘူး။",
    p:
      "Close on the phone held upright in one hand, square to the lens, the number he has just "
      + "dialled standing on the glass. The daylight lies along the scratched surface of it. The "
      + "hand and cuff are at the bottom of frame and the background is soft.",
    u: [
      "ကျွန်တော် ချက်ချင်း ဖုန်းဆက်ကြည့်လိုက်တယ်။",
      "ဖုန်းမဝင်တော့ဘူး။",
      "နောက်နေ့မှာ ရဲတွေကို မေးကြည့်တော့ ထူးဆန်းတဲ့အချက်တစ်ခု သိလိုက်ရတယ်။",
    ] },

  { t: "What Than Zaw admitted", c: [[1, "stinger"]], l: "ရဲစခန်း", k: "desk", tm: "day",
    w: ["ရဲအရာရှိ"],
    g: "ကားထဲမှာ တခြားလူတစ်ယောက် ထိုင်နေတာ မြင်ခဲ့တယ်လို့ ဝန်ခံခဲ့တယ်။",
    p:
      "Across the wooden counter of the police station front room at the officer standing behind "
      + "it, one hand flat on an open ledger and the other at his side, talking towards the "
      + "camera. The barred window behind him lets in flat daylight and the noticeboard is on the "
      + "wall beside it. He is the only person in the room.",
    u: [
      "သန်းဇော်က မေသက်ကို ကားနောက်ခန်းထဲ တင်တဲ့အချိန်မှာ…",
      "ကားထဲမှာ တခြားလူတစ်ယောက် ထိုင်နေတာကို မြင်ခဲ့တယ်လို့ ဝန်ခံခဲ့တယ်။",
      "အဖြူရောင်အင်္ကျီဝတ်ထားတဲ့ အမျိုးသမီးကြီးတစ်ယောက်။",
    ] },

  { t: "He never told anyone", l: "ရဲစခန်း", k: "face", tm: "day", w: ["အောင်ခန့်"],
    g: "ကြောက်လွန်းလို့ ဘယ်သူ့ကိုမှ မပြောခဲ့ဘူး။",
    p:
      "Head and shoulders on Aung Khant on the public side of the counter, square to the lens, "
      + "listening with his eyes gone far away from the room. The daylight from the barred window "
      + "is cool across his face. The pale blue dado and cream wall are soft behind him.",
    u: [
      "သူက မေသက်ရဲ့ခေါင်းကို ပွေ့ထားပြီး သန်းဇော်ကို စိုက်ကြည့်နေခဲ့တာတဲ့။",
      "ဒါပေမဲ့ သန်းဇော်က ကြောက်လန့်လွန်းလို့ အဲဒီအကြောင်းကို ဘယ်သူ့ကိုမှ မပြောခဲ့ဘူး။",
      "ကျွန်တော် အဲဒီစကားကို ကြားလိုက်တဲ့အချိန်မှာ တစ်ကိုယ်လုံး ကြက်သီးထသွားခဲ့တယ်။",
    ] },

  { t: "What I saw in the mirror", c: [[1, "bigstinger"]], l: "ကားနောက်ခန်း", k: "mirror",
    tm: "dash", wrap: true, white: true, w: ["အဖြူရောင်အထုပ်"],
    g: "အဲဒီည Mirror ထဲမှာ အဖြူရောင်အရိပ်တစ်ခု မြင်ခဲ့တယ်။",
    p:
      "The rear-view mirror on its stalk, filling the middle of the frame, the dark cab soft "
      + "around it. In the glass: the back of the van, the ribbed floor, the white parcel lying "
      + "flat along it — and behind the parcel, small in the mirror, a seated woman in a white "
      + "blouse with her hands under the head end of it and her face lowered. ⚠️ THE MIRROR IS "
      + "SMALL IN THE FRAME AND SHE IS SMALL IN THE MIRROR.",
    u: [
      "ဘာလို့လဲဆိုတော့ အဲဒီညမှာ ကျွန်တော် ကားမောင်းနေတုန်း Rear-view Mirror ထဲကနေ ကားနောက်ခန်းကို တစ်ခါကြည့်ခဲ့ဖူးလို့ပါပဲ။",
      "အဲဒီတုန်းက အလောင်းဘေးမှာ အဖြူရောင်အရိပ်တစ်ခု ရှိနေသလို မြင်ခဲ့တယ်။",
      "ကျွန်တော်က မျက်စိမှားတာလို့ပဲ ထင်ခဲ့တာ။",
    ] },

  { t: "I was not carrying a dead woman", c: [[1, "bigstinger"]], l: "ပဲခူးလမ်းမ", k: "van",
    tm: "rain", w: ["ကားဟောင်း"],
    g: "လူသေကို သယ်ခဲ့တာ မဟုတ်ဘူး — သမီးကို ကယ်ချင်တဲ့ အမေတစ်ယောက်ကို သယ်ခဲ့တာ။",
    p:
      "The old white van on the wet highway from the verge, going away from the camera now, its "
      + "two red tail lamps burning and the rain crossing them. The black road streams light back "
      + "under it and the white line runs away past it into the dark. Low scrub on both sides and "
      + "nothing else on the road.",
    u: [
      "အခုမှ သိလိုက်ရတာက…",
      "အဲဒီညမှာ ကျွန်တော် လူသေတစ်ယောက်ကို သယ်ခဲ့တာ မဟုတ်ဘူး။",
      "သေလုမြောပါးဖြစ်နေတဲ့ သမီးကို အသက်ကယ်ဖို့ ကြိုးစားနေတဲ့ အမေတစ်ယောက်ကို သယ်ပေးခဲ့တာပါ။",
    ] },
];

/**
 * ⚠️ MIN_UNIT = 14. Burmese units under about fourteen characters come back
 * from TTS mispronounced, in the wrong language, or as a 502. A fragment is
 * folded into the line it introduces — "ဒုန်း…" belongs to the sentence that
 * says what moved — and the pause comes from the beat between units instead.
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
  s.time = TIME[s.tm || "dash"];
  if (!s.time) throw new Error(`shot "${s.t}" has no time for tm="${s.tm}"`);

  let cont = CONT;
  if (s.call) cont += CONT_CALL;
  if (s.wrap) cont += CONT_WRAP;
  if (s.rear) cont += CONT_REAR;
  if (s.man) cont += CONT_MAN;
  if (s.alive) cont += CONT_ALIVE;
  /**
   * ⚠️ THE SCREEN RULE RIDES ON WHETHER THE GLASS IS VISIBLE, NOT ON A FLAG.
   *
   * It was a per-shot `screen: true` and thirteen of the twenty-five shots
   * holding the phone did not have it. Hanging it off the attached prop
   * instead means it cannot be forgotten again: wherever the phone is in frame
   * the glass is pinned, except on the `ear` key, where the glass is against a
   * cheek and CONT_EAR pins the back of the case instead.
   */
  if (s.k === "ear") cont += CONT_EAR;
  else if (s.scr || s.screen || s.w?.includes("ဖုန်း")) {
    /** ⚠️ What the glass is DOING. Default: ringing. See SCREEN. */
    const st = s.scr ?? "ring";
    if (!SCREEN[st]) throw new Error(`shot "${s.t}" has no screen state scr="${st}"`);
    cont += SCREEN[st];
    if (st !== "dark") cont += SCREEN_LIT;
  }
  if (s.k === "face") cont += CONT_FACE;
  if (s.white) cont += CONT_WHITE;
  /** The wardrobe of whoever this shot actually names — see WEAR. */
  const wear = (s.w ?? []).filter((n) => WEAR[n]).map((n) => WEAR[n]);
  if (wear.length) cont += ` ⚠️ IDENTITY IN THIS FRAME: ${wear.join("; ")}.`;
  s.cont = cont;
  s.style = STYLE;
});
