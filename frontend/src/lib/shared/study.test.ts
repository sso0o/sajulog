import { describe, it, expect } from "vitest";
import { filterByLearned, selectStudyCards } from "./study";
import type { SajuTerm } from "../../types/saju";

const TERMS: SajuTerm[] = [
    {
        id: "a",
        category: "천간",
        hanja: "甲",
        hangul: "갑",
        element: "목",
        yinYang: "양",
        direction: "동쪽",
        symbol: "s1",
        keywords: [],
        related: [],
    },
    {
        id: "b",
        category: "천간",
        hanja: "乙",
        hangul: "을",
        element: "목",
        yinYang: "음",
        direction: "동쪽",
        symbol: "s2",
        keywords: [],
        related: [],
    },
    {
        id: "c",
        category: "지지",
        hanja: "子",
        hangul: "자",
        element: "수",
        yinYang: "양",
        zodiacAnimal: "쥐",
        time: "23:00~01:00",
        symbol: "s3",
        keywords: [],
        related: [],
    },
];

describe("filterByLearned", () => {
    it("scope이 all이면 그대로 반환한다", () => {
        expect(filterByLearned(TERMS, ["a"], "all")).toEqual(TERMS);
    });

    it("scope이 learned이면 암기한 용어만 반환한다", () => {
        const result = filterByLearned(TERMS, ["a", "c"], "learned");
        expect(result.map((t) => t.id)).toEqual(["a", "c"]);
    });

    it("scope이 unlearned이면 암기하지 않은 용어만 반환한다", () => {
        const result = filterByLearned(TERMS, ["a"], "unlearned");
        expect(result.map((t) => t.id)).toEqual(["b", "c"]);
    });

    it("learnedIds가 비어 있어도 동작한다", () => {
        expect(filterByLearned(TERMS, [], "learned")).toEqual([]);
        expect(filterByLearned(TERMS, [], "unlearned")).toEqual(TERMS);
    });
});

describe("selectStudyCards", () => {
    it("count만큼 카드를 반환한다", () => {
        expect(selectStudyCards(TERMS, 2)).toHaveLength(2);
    });

    it("count가 전체 개수보다 크면 전체 개수만큼만 반환한다", () => {
        expect(selectStudyCards(TERMS, 10)).toHaveLength(3);
    });

    it("반환된 카드는 모두 원본에 존재하는 용어다", () => {
        const result = selectStudyCards(TERMS, 3);
        const ids = new Set(TERMS.map((t) => t.id));
        for (const term of result) {
            expect(ids.has(term.id)).toBe(true);
        }
    });

    it("count가 0이면 빈 배열을 반환한다", () => {
        expect(selectStudyCards(TERMS, 0)).toEqual([]);
    });
});