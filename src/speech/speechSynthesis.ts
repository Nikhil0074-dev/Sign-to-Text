export function speakText(text: string, rate = 1, voiceURI = "") {
  if (!("speechSynthesis" in window) || !text.trim()) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  const voice = speechSynthesis.getVoices().find((v) => v.voiceURI === voiceURI);
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
