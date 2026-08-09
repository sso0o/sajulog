// src/lib/shared/elementRelations.ts
import type { ElementTerm } from "../../types/saju";

export function formatGenerates(term: ElementTerm, elements: ElementTerm[]): string {
    const target = elements.find((element) => element.hangul === term.generates);
    return `${term.hangul}생${target?.hangul ?? ""}(${term.hanja}生${target?.hanja ?? ""})`;
}

export function formatOvercomeBy(term: ElementTerm, elements: ElementTerm[]): string {
    const overcomer = elements.find((element) => element.hangul === term.overcomeBy);
    return `${overcomer?.hangul ?? ""}극${term.hangul}(${overcomer?.hanja ?? ""}克${term.hanja})`;
}