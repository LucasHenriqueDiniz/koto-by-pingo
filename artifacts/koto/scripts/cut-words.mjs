// Run in the page: the words cut in two and the letters too small to read, in what is on it now. Only a real browser
// breaks lines, so this is not a unit test: android-smoke.mjs runs it on the screens whose words were cut before.

/** Below this a Japanese word cannot be read on a phone. The smallest today is the word of a walk, 11.5px (styles/lesson.css). */
const SMALLEST_PX = 11;

/** A list of what is wrong, empty when every word is whole. */
export const CUT_WORDS = `(() => {
  const japanese = /[\\u3040-\\u30ff\\u3400-\\u9fff]/;
  const wrong = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node.parentElement;
    if (!element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || element.closest('.sr-only, svg, .material-symbols-outlined, [aria-hidden="true"]')) continue;
    // A URL or an address has no place to break: a letter, a number, and the marks that live inside a word.
    for (const { 0: word, index } of node.data.matchAll(/[\\p{L}\\p{N}\\p{M}]+/gu)) {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + word.length);
      const boxes = [...range.getClientRects()].filter(box => box.width > 0);
      if (boxes.length === 0) continue;
      const lines = new Set(boxes.map(box => Math.round(box.top)));
      if (lines.size > 1) {
        // Long Japanese with no spaces ends its lines where the browser finds a phrase (.nb-phrases), or where the line does.
        let block = element;
        while (getComputedStyle(block).display.startsWith('inline') && block.parentElement) block = block.parentElement;
        const width = boxes.reduce((sum, box) => sum + box.width, 0);
        if (!japanese.test(word) || (!element.closest('.nb-phrases') && width <= block.clientWidth)) wrong.add('cut: ' + word);
      }
      if (japanese.test(word) && parseFloat(getComputedStyle(element).fontSize) < ${SMALLEST_PX}) wrong.add('too small: ' + word);
    }
  }
  return [...wrong];
})()`;
