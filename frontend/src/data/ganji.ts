import type {SajuTerm} from "../types/saju.ts";
import { STEMS } from "./stems";
import { BRANCHES } from "./branches";

function stemCode(stemId: string): string {
    return stemId.replace("cheongan-", "");
}

function branchCode(branchId: string): string {
    return branchId.replace("jiji-", "");
}

function generateGanji(): SajuTerm[] {
    const result: SajuTerm[] = [];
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
            description: `${hangul}(${hanja})는 육십갑자의 ${i + 1}번째 간지로, 천간 ${stem.hangul}(${stem.hanja})과 지지 ${branch.hangul}(${branch.hanja})이 결합한 조합이다. 오행 표기는 천간 ${stem.hangul}(${stem.element})을 따른다.`,
            related: [stem.id, branch.id],
        });
    }
    return result;
}

export const GANJI: SajuTerm[] = generateGanji();