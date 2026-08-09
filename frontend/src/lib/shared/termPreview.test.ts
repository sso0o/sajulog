import { describe, it, expect } from "vitest";
import { getPreviewText } from "./termPreview";
import type { SajuTerm } from "../../types/saju";

const STEM: SajuTerm = {
    id: "cheongan-gap",
    category: "천간",
    hanja: "甲",
    hangul: "갑",
    element: "목",
    yinYang: "양",
    direction: "동쪽",
    symbol: "큰 나무 같은 기운",
    keywords: [],
    related: [],
};
const BRANCH: SajuTerm = {
    id: "jiji-ja",
    category: "지지",
    hanja: "子",
    hangul: "자",
    element: "수",
    yinYang: "양",
    zodiacAnimal: "쥐",
    time: "23:00~01:00",
    symbol: "한밤중의 시작",
    keywords: [],
    related: [],
};
const GANJI: SajuTerm = {
    id: "ganja-gap-ja",
    category: "갑자",
    hanja: "甲子",
    hangul: "갑자",
    element: "목",
    yinYang: "양",
    related: ["cheongan-gap", "jiji-ja"],
};

const ALL = [STEM, BRANCH, GANJI];
const lookup = (id: string) => ALL.find((t) => t.id === id);

describe("getPreviewText", () => {
    it("오행/천간/지지는 symbol을 그대로 반환한다", () => {
        expect(getPreviewText(STEM, lookup)).toBe("큰 나무 같은 기운");
    });

    it("갑자는 천간·지지 조합 텍스트를 계산한다", () => {
        expect(getPreviewText(GANJI, lookup)).toBe("천간 갑 + 지지 자");
    });

    it("갑자의 관련 용어를 찾지 못하면 빈 문자열로 대체한다", () => {
        const orphan: SajuTerm = { ...GANJI, related: ["missing-1", "missing-2"] };
        expect(getPreviewText(orphan, lookup)).toBe("천간  + 지지 ");
    });
});