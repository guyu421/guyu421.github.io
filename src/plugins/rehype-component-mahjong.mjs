import { h } from "hastscript";

const SUIT_MAP = {
	m: {
		prefix: "Man",
		name: "万",
		red: "Man5-Dora",
		redName: "赤五万",
	},
	p: {
		prefix: "Pin",
		name: "筒",
		red: "Pin5-Dora",
		redName: "赤五筒",
	},
	s: {
		prefix: "Sou",
		name: "索",
		red: "Sou5-Dora",
		redName: "赤五索",
	},
};

const HONOR_MAP = {
	"0": { file: "Back", label: "牌背", back: true },
	"1": { file: "Ton", label: "东" },
	"2": { file: "Nan", label: "南" },
	"3": { file: "Shaa", label: "西" },
	"4": { file: "Pei", label: "北" },
	"5": { file: "Haku", label: "白" },
	"6": { file: "Hatsu", label: "发" },
	"7": { file: "Chun", label: "中" },
};

const CN_NUM = ["赤五", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

/**
 * Parse standard MPSZ Riichi Mahjong notation into renderable tokens.
 *
 * Examples:
 * - "123m456p789s11z"
 * - "234m 056p 789s | 1z"  (0 = red five, space = group gap, | = winning tile separator)
 * - "1'11z" or "1*11z" or "1r11z" (rotated sideways tile for chi/pon/kan/riichi)
 * - "b55pb" or "0z55p0z" (face-down back tiles for ankan / 暗杠)
 */
export function parseMahjongNotation(input) {
	const tokens = [];
	const str = (input || "").trim();
	let pendingDigits = [];

	const pushGap = (type) => {
		if (tokens.length === 0) return;
		const prev = tokens[tokens.length - 1];
		if (prev.type === "sep") return;
		if (prev.type === "gap" && type === "gap") return;
		if (prev.type === "gap" && type === "sep") {
			prev.type = "sep";
			return;
		}
		tokens.push({ type });
	};

	for (let i = 0; i < str.length; i++) {
		const ch = str[i];

		if (ch >= "0" && ch <= "9") {
			let rotated = false;
			const next = str[i + 1];
			if (
				next === "'" ||
				next === "\u2019" ||
				next === "\u2018" ||
				next === "*" ||
				next === "r" ||
				next === "R"
			) {
				rotated = true;
				i++;
			}
			pendingDigits.push({ digit: ch, rotated });
			continue;
		}

		if (ch === "b" || ch === "B" || ch === "_") {
			let rotated = false;
			const next = str[i + 1];
			if (
				next === "'" ||
				next === "\u2019" ||
				next === "\u2018" ||
				next === "*" ||
				next === "r" ||
				next === "R"
			) {
				rotated = true;
				i++;
			}
			tokens.push({
				type: "tile",
				file: "Back",
				label: "牌背",
				rotated,
				back: true,
			});
			continue;
		}

		const lower = ch.toLowerCase();
		if (lower === "m" || lower === "p" || lower === "s") {
			const suit = SUIT_MAP[lower];
			for (const item of pendingDigits) {
				if (item.digit === "0") {
					tokens.push({
						type: "tile",
						file: suit.red,
						label: suit.redName,
						rotated: item.rotated,
						back: false,
					});
				} else {
					tokens.push({
						type: "tile",
						file: `${suit.prefix}${item.digit}`,
						label: `${CN_NUM[Number(item.digit)]}${suit.name}`,
						rotated: item.rotated,
						back: false,
					});
				}
			}
			pendingDigits = [];
			continue;
		}

		if (lower === "z") {
			for (const item of pendingDigits) {
				const honor = HONOR_MAP[item.digit];
				if (honor) {
					tokens.push({
						type: "tile",
						file: honor.file,
						label: honor.label,
						rotated: item.rotated,
						back: Boolean(honor.back),
					});
				}
			}
			pendingDigits = [];
			continue;
		}

		if (ch === "|") {
			pendingDigits = [];
			pushGap("sep");
			continue;
		}

		if (/\s/.test(ch)) {
			pendingDigits = [];
			pushGap("gap");
		}
	}

	return tokens;
}

function extractText(nodes) {
	if (!Array.isArray(nodes)) return "";
	return nodes
		.map((node) => {
			if (!node) return "";
			if (node.type === "text") return node.value || "";
			if (Array.isArray(node.children)) return extractText(node.children);
			return "";
		})
		.join("");
}

function renderTokens(tokens, basePath = "/tiles/riichi") {
	return tokens.map((token) => {
		if (token.type === "gap") {
			return h("span", { class: "mj-gap", "aria-hidden": "true" });
		}
		if (token.type === "sep") {
			return h("span", { class: "mj-sep", "aria-hidden": "true" });
		}

		const tileClasses = ["mj-tile"];
		if (token.rotated) tileClasses.push("mj-rotated");
		if (token.back) tileClasses.push("mj-back");

		if (token.back) {
			return h(
				"span",
				{
					class: tileClasses.join(" "),
					role: "img",
					"aria-label": token.label,
					title: token.label,
				},
				[
					h("span", {
						class: "mj-layer mj-base",
						style: `background-image: url('${basePath}/Back.svg')`,
					}),
				],
			);
		}

		return h(
			"span",
			{
				class: tileClasses.join(" "),
				role: "img",
				"aria-label": token.label,
				title: token.label,
			},
			[
				h("span", {
					class: "mj-layer mj-base",
					style: `background-image: url('${basePath}/Front.svg')`,
				}),
				h("span", {
					class: "mj-layer mj-face",
					style: `background-image: url('${basePath}/${token.file}.svg')`,
				}),
			],
		);
	});
}

/**
 * Rehype component for rendering Riichi Mahjong hands.
 *
 * Inline usage:  :mj[123m456p789s11z]
 * Block usage:   ::mahjong[234m 567p 345s 11z | 6m]{caption="示例手牌"}
 */
export function MahjongComponent(properties, children, isBlock = false) {
	const raw = properties?.tiles || extractText(children);
	const tokens = parseMahjongNotation(raw);
	if (tokens.length === 0) {
		return h("span", { class: "mj-empty" }, raw || "");
	}

	const size = properties?.size || (isBlock ? "md" : "sm");
	const caption = properties?.caption || properties?.label || "";
	const handEl = h(
		"span",
		{
			class: `mj-hand mj-size-${size}`,
			"data-mj-code": raw.trim(),
		},
		renderTokens(tokens),
	);

	if (!isBlock) {
		return handEl;
	}

	const blockChildren = [h("div", { class: "mj-hand-scroll" }, [handEl])];
	if (caption) {
		blockChildren.push(h("div", { class: "mj-caption" }, caption));
	}

	return h("div", { class: "mj-hand-block" }, blockChildren);
}
