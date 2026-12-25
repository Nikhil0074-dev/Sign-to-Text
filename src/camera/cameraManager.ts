export async function initializeCamera(video: HTMLVideoElement) {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false });
  video.srcObject = stream;
  await video.play();
  return stream;
}
export const stopCamera = (s: MediaStream | null) => s?.getTracks().forEach((t) => t.stop());
