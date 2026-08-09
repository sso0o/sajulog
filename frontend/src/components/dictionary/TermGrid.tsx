// src/components/dictionary/TermGrid.tsx
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import { elementColor } from "../../theme";
import type { Element, SajuTerm, YinYang } from "../../types/saju";

interface Props {
    terms: SajuTerm[];
    onSelect: (id: string) => void;
}

function elementOf(term: SajuTerm): Element {
    return term.category === "오행" ? term.hangul as Element : term.element;
}

function yinYangOf(term: SajuTerm): YinYang | undefined {
    return term.category === "오행" ? undefined : term.yinYang;
}

export function TermGrid({ terms, onSelect }: Props) {
    if (terms.length === 0) {
        return (
            <Typography variant="body2" color="text.disabled" sx={{ py: 16, textAlign: "center" }}>
                검색 결과가 없습니다.
            </Typography>
        );
    }
    return (
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 2 }}>
            {terms.map((term) => (
                <Card
                    key={term.id}
                    sx={{
                        borderLeft: `4px solid ${elementColor(elementOf(term), yinYangOf(term))}`,
                    }}
                >
                    <CardActionArea onClick={() => onSelect(term.id)} sx={{ p: 2, textAlign: "center" }}>
                        <Typography variant="h3">{term.hanja}</Typography>
                        <Typography variant="body2" color="text.secondary">
                            {term.hangul}
                        </Typography>
                    </CardActionArea>
                </Card>
            ))}
        </Box>
    );
}