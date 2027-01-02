/** Use zh-Hant only for text containing Han characters without Japanese kana. */
export function shouldMarkAsTraditionalChinese(value: string): boolean {
  return /\p{Script=Han}/u.test(value) && !/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value);
}
