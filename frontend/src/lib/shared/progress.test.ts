import { describe, it, expect, beforeEach } from "vitest";
import { isLearned, setLearned, toggleLearned, getLearnedCount } from "./progress";

describe("progress", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("returns false for an id that was never marked", () => {
        expect(isLearned("cheongan-gap")).toBe(false);
    });

    it("marks an id as learned and persists it", () => {
        setLearned("cheongan-gap", true);
        expect(isLearned("cheongan-gap")).toBe(true);
    });

    it("unmarks an id", () => {
        setLearned("cheongan-gap", true);
        setLearned("cheongan-gap", false);
        expect(isLearned("cheongan-gap")).toBe(false);
    });

    it("toggleLearned flips state and returns the new state", () => {
        expect(toggleLearned("cheongan-gap")).toBe(true);
        expect(toggleLearned("cheongan-gap")).toBe(false);
    });

    it("getLearnedCount reflects the number of marked ids", () => {
        setLearned("cheongan-gap", true);
        setLearned("jiji-ja", true);
        expect(getLearnedCount()).toBe(2);
    });

    it("survives malformed existing storage data", () => {
        localStorage.setItem("sajulog:learned", "not json");
        expect(isLearned("cheongan-gap")).toBe(false);
        expect(getLearnedCount()).toBe(0);
    });
});