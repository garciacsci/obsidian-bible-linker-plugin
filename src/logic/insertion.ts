/*
 * Pure layout rule for inserted output: decides what follows the inserted text, given the text
 * before the insertion point on its line. Obsidian-free, so it is unit-tested directly.
 */

/** A quote callout or an embed: a passage that renders as its own block, unlike a plain link. */
const passageRegEx = /^(>|!\[\[)/;

/** True when the text has a "(" that is still open at its end. */
function endsInsideParentheses(text: string): boolean {
	let depth = 0;
	for (const char of text) {
		if (char === "(") depth++;
		else if (char === ")" && depth > 0) depth--;
	}
	return depth > 0;
}

/**
 * Adds the line breaks that belong after inserted output.
 * - Inside parentheses: none, so the cursor stays right before the ")" and the user can type over
 *   it or add more text.
 * - After a passage: a blank line. Markdown treats text directly under a quote as part of it.
 * - After plain links: one line break, so the cursor lands on the line below.
 * @param output Text produced by the Copy or Link command
 * @param textBefore Text before the insertion point, on the same line
 */
export function layOutInsertion(output: string, textBefore: string): string {
	if (endsInsideParentheses(textBefore)) {
		return output.replace(/\n+$/, "");
	}
	return passageRegEx.test(output) ? `${output}\n\n` : `${output}\n`;
}
