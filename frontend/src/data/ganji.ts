import type {GanjiTerm} from "../types/saju.ts";
import { STEMS } from "./stems";
import { BRANCHES } from "./branches";

function stemCode(stemId: string): string {
    return stemId.replace("cheongan-", "");
}

function branchCode(branchId: string): string {
    return branchId.replace("jiji-", "");
}

function generateGanji(): GanjiTerm[] {
    const result: GanjiTerm[] = [];
    for (let i = 0; i < 60; i++) {
        const stem = STEMS[i % 10];
        const branch = BRANCHES[i % 12];
        const hangul = `${stem.hangul}${branch.hangul}`;
        const hanja = `${stem.hanja}${branch.hanja}`;
        result.push({
            id: `ganja-${stemCode(stem.id)}-${branchCode(branch.id)}`,
            category: "갑자",
            hanja,
            hangul,
            element: stem.element,
            yinYang: stem.yinYang,
            related: [stem.id, branch.id],
        });
    }
    return result;
}

export const GANJI: GanjiTerm[] = generateGanji();