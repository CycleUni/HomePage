// Splits a Chinese headline into phrases after its commas, so each phrase can be kept on one line where it fits
// (「讓校園裡的書與課，」「流通得更順。」) instead of the browser breaking inside a word (「書與／課」).
// English headlines break at spaces already and come back as one piece.
export function phrases(text: string): string[] {
  const parts = text.match(/[^，、；：]+[，、；：]?/g);
  return parts && parts.length > 1 ? parts : [text];
}
