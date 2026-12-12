import { Color } from "./types";

export const colorText = (text: string | number, color: Color): string => {
  const code = color === Color.red ? 31 : color === Color.green ? 32 : 245;
  return `\x1b[${color === Color.neutral ? `38;5;${code}` : code}m${text}\x1b[0m`;
};
