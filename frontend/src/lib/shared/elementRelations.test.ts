import { describe, it, expect } from "vitest";
import { formatGenerates, formatOvercomeBy } from "./elementRelations";
import type { ElementTerm } from "../../types/saju";

const MOK: ElementTerm = {
    id: "ohaeng-mok",
    category: "오행",
    hanja: "木",
    hangul: "목",
    symbol: "s",
    direction: "동쪽",
    season: "봄",
    generates: "화",
    overcomeBy: "금",
    related: [],
};
const HWA: ElementTerm = {
    id: "ohaeng-hwa",
    category: "오행",
    hanja: "火",
    hangul: "화",
    symbol: "s",
    direction: "남쪽",
    season: "여름",
    generates: "토",
    overcomeBy: "수",
    related: [],
};
const GEUM: ElementTerm = {
    id: "ohaeng-geum",
    category: "오행",
    hanja: "金",
    hangul: "금",
    symbol: "s",
    direction: "서쪽",
    season: "가을",
    generates: "수",
    overcomeBy: "화",
    related: [],
};

const ELEMENTS = [MOK, HWA, GEUM];

describe("formatGenerates", () => {
    it("상생 대상의 한글·한자를 조합한 문구를 반환한다", () => {
        expect(formatGenerates(MOK, ELEMENTS)).toBe("목생화(木生火)");
    });
});

describe("formatOvercomeBy", () => {
    it("상극 주체의 한글·한자를 조합한 문구를 반환한다", () => {
        expect(formatOvercomeBy(MOK, ELEMENTS)).toBe("금극목(金克木)");
    });
});