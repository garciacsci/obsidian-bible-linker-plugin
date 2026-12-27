import { describe, it, expect } from "vitest";
import { layOutInsertion } from "./insertion";

const link = "[[John 3#16|John 3:16]]";
const embed = "![[John 3#16]]";
const quote = "> [!quote]+ [[John 3#16|John 3:16]]\n> ¹⁶For God so loved the world";

describe("layOutInsertion — inside parentheses", () => {
	it.each([link, embed, quote])("adds no line break after %j", (output) => {
		expect(layOutInsertion(output, "God loves us (")).toBe(output);
	});

	it("stays inline after other text in the parentheses", () => {
		expect(layOutInsertion(link, "God loves us (see ")).toBe(link);
	});

	it("drops the last line break of 'Each link on new line' output", () => {
		expect(layOutInsertion("[[John 3#16]]\n[[John 3#17]]\n", "(")).toBe(
			"[[John 3#16]]\n[[John 3#17]]"
		);
	});

	it("sees an outer parenthesis past a closed inner one", () => {
		expect(layOutInsertion(link, "(as John (the apostle) says, ")).toBe(link);
	});
});

describe("layOutInsertion — outside parentheses", () => {
	it("puts a blank line after a quote or an embed", () => {
		expect(layOutInsertion(quote, "")).toBe(`${quote}\n\n`);
		expect(layOutInsertion(embed, "")).toBe(`${embed}\n\n`);
	});

	it("keeps one line break after plain links", () => {
		expect(layOutInsertion(link, "See ")).toBe(`${link}\n`);
	});

	it("ignores parentheses that are already closed, and a list marker like 'a)'", () => {
		expect(layOutInsertion(link, "God (the Father) ")).toBe(`${link}\n`);
		expect(layOutInsertion(link, "a) ")).toBe(`${link}\n`);
	});
});
