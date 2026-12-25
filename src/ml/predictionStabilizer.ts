/** Emits a label once when 12 of the last 15 frames agree; re-arms after a different stable state. */
export function createStabilizer(size = 15, need = 12) {
  let buffer: string[] = [], last = "";
  return (label: string) => {
    buffer = [...buffer, label].slice(-size);
    if (buffer.filter((l) => l === label).length < need || label === last) return null;
    last = label;
    return label || null;
  };
}
