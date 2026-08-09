import { describe, it, expect } from "vitest";
import { filterTerms } from "./search";
import type { SajuTerm } from "../../types/saju";

const FIXTURE: SajuTerm[] = [
    {
        id: "cheongan-gap",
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
        id: "jiji-ja",
        category: "지지",
        hanja: "子",
        hangul: "자",
        element: "수",
        yinYang: "양",
        zodiacAnimal: "쥐",
        time: "23:00~01:00",
        symbol: "s2",
        keywords: [],
        related: [],
    },
    {
        id: "ganja-gap-ja",
        category: "갑자",
        hanja: "甲子",
        hangul: "갑자",
        element: "목",
        yinYang: "양",
        related: ["cheongan-gap", "jiji-ja"],
    },
];

describe("filterTerms", () => {
    it("returns all terms when no options are given", () => {
        expect(filterTerms(FIXTURE, {})).toHaveLength(3);
    });

    it("filters by category", () => {
        const result = filterTerms(FIXTURE, { category: "지지" });
        expect(result.map((t) => t.id)).toEqual(["jiji-ja"]);
    });

    it("filters by hangul substring", () => {
        const result = filterTerms(FIXTURE, { query: "갑" });
        expect(result.map((t) => t.id).sort()).toEqual(["cheongan-gap", "ganja-gap-ja"]);
    });

    it("filters by hanja substring", () => {
        const result = filterTerms(FIXTURE, { query: "子" });
        expect(result.map((t) => t.id).sort()).toEqual(["ganja-gap-ja", "jiji-ja"]);
    });

    it("combines category and query filters", () => {
        const result = filterTerms(FIXTURE, { category: "갑자", query: "갑" });
        expect(result.map((t) => t.id)).toEqual(["ganja-gap-ja"]);
    });

    it("treats a blank query the same as no query", () => {
        const result = filterTerms(FIXTURE, { query: "   " });
        expect(result).toHaveLength(3);
    });
});