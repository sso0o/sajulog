export type Category = "천간" | "지지" | "오행" | "갑자";
export type Element = "목" | "화" | "토" | "금" | "수";
export type YinYang = "음" | "양";

export interface SajuTerm {
    id: string;
    category: Category;
    hanja: string;
    hangul: string;
    element?: Element;
    yinYang?: YinYang;
    description: string;
    related: string[];
}