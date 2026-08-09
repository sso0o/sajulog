// src/pages/FlashcardPage.tsx
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ALL_TERMS } from "../data/terms";
import { isLearned, toggleLearned } from "../lib/shared/progress";
import { FlashcardView } from "../components/flashcard/FlashcardView";
import type { SajuTerm } from "../types/saju";

function shuffle<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function FlashcardPage() {
    const [deck] = useState<SajuTerm[]>(() => shuffle(ALL_TERMS));
    const [index, setIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const [, forceRender] = useState(0);

    const current = deck[index % deck.length];

    function next() {
        setFlipped(false);
        setIndex((i) => i + 1);
    }

    function markLearned() {
        toggleLearned(current.id);
        forceRender((n) => n + 1);
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, px: 4, py: 6 }}>
            <Typography variant="body2" color="text.secondary">
                {(index % deck.length) + 1} / {deck.length}
            </Typography>
            <FlashcardView
                front={`${current.hanja} (${current.hangul})`}
                back={current.description}
                flipped={flipped}
                onFlip={() => setFlipped((f) => !f)}
            />
            <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant="outlined" onClick={markLearned}>
                    {isLearned(current.id) ? "암기 표시 해제" : "암기 완료로 표시"}
                </Button>
                <Button variant="contained" onClick={next}>
                    다음 카드
                </Button>
            </Box>
        </Box>
    );
}