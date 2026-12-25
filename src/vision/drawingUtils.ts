import type { Point } from "../preprocessing/featureExtractor";
const CHAINS = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
export function drawHand(ctx: CanvasRenderingContext2D, p: Point[]) {
  ctx.strokeStyle = "#2dd4bf";
  ctx.lineWidth = 3;
  for (const chain of CHAINS) {
    ctx.beginPath();
    chain.forEach((i) => ctx.lineTo(p[i].x * 640, p[i].y * 480));
    ctx.stroke();
  }
  ctx.fillStyle = "#f97316";
  p.forEach((q) => ctx.fillRect(q.x * 640 - 3, q.y * 480 - 3, 6, 6));
}
