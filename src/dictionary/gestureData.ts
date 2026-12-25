export type Gesture = { name: string; category: string; moving: boolean; description: string };
const g = (name: string, category: string, moving: boolean, description: string): Gesture => ({ name, category, moving, description });
// Draft descriptions: have a proficient ASL signer check them before release.
export const GESTURES: Gesture[] = [
  ...[..."ABCDEFGHIKLMNOPQRSTUVWXY"].map((c) => g(c, "Alphabet", false, `Handshape for the letter ${c}. See an ASL fingerspelling chart.`)),
  g("J", "Alphabet", true, "Little finger traces a J."),
  g("Z", "Alphabet", true, "Index finger traces a Z."),
  ...[..."0123456789"].map((n) => g(n, "Numbers", false, `Handshape for ${n}. See an ASL number chart.`)),
  g("Hello", "Greetings", true, "Flat hand moves outward from the forehead."),
  g("Goodbye", "Greetings", true, "Open hand waves, or fingers fold down repeatedly."),
  g("Yes", "Common", true, "Fist nods up and down at the wrist."),
  g("No", "Common", true, "Index and middle fingers close onto the thumb."),
  g("Please", "Common", true, "Flat hand circles on the chest."),
  g("Thank you", "Common", true, "Flat hand moves forward from the chin."),
  g("Sorry", "Common", true, "Fist circles on the chest."),
  g("Help", "Emergency", true, "Thumbs-up fist rests on a flat palm; both lift."),
  g("Stop", "Emergency", true, "Edge of one flat hand strikes the other palm."),
  g("What", "Questions", true, "Palms up, hands move side to side."),
  g("Where", "Questions", true, "Raised index finger moves side to side."),
  g("Who", "Questions", true, "Thumb on chin, index finger bends repeatedly."),
  g("Food", "Everyday", true, "Flattened O hand taps the mouth."),
  g("Water", "Everyday", true, "W hand taps the chin."),
  g("Home", "Everyday", true, "Flattened O moves from mouth to cheek."),
  g("Work", "Everyday", true, "One fist taps on the wrist of the other."),
];
