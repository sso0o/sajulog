export type Category = "오행" | "천간" | "지지" | "갑자";
export type Element = "목" | "화" | "토" | "금" | "수";
export type YinYang = "음" | "양";

interface TermBase {
    id: string;
    hanja: string;
    hangul: string;
    related: string[];
}

export interface ElementTerm extends TermBase {
    category: "오행";
    symbol: string;
    direction: string;
    season: string;
    generates: Element;
    overcomeBy: Element;
}

export interface StemTerm extends TermBase {
    category: "천간";
    element: Element;
    yinYang: YinYang;
    direction: string;
    symbol: string;
    keywords: string[];
}

export interface BranchTerm extends TermBase {
    category: "지지";
    element: Element;
    yinYang: YinYang;
    zodiacAnimal: string;
    time: string;
    symbol: string;
    keywords: string[];
}

export interface GanjiTerm extends TermBase {
    category: "갑자";
    element: Element;
    yinYang: YinYang;
}

export type SajuTerm = ElementTerm | StemTerm | BranchTerm | GanjiTerm;