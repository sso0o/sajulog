// src/pages/FlashcardPage.tsx
import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
import { ALL_TERMS, getTermById } from "../data/terms";
import { getPreviewText } from "../lib/shared/termPreview";
import { isLearned, toggleLearned } from "../lib/shared/progress";
import { selectStudyCards } from "../lib/shared/study";
import { FlashcardSetup } from "../components/flashcard/FlashcardSetup";
import { FlashcardView } from "../components/flashcard/FlashcardView";
import type { SajuTerm } from "../types/saju";

interface StudySession {
    terms: SajuTerm[];
}

function getLearnedIds(): string[] {
    return ALL_TERMS.filter((term) => isLearned(term.id)).map((term) => term.id);
}

export function FlashcardPage() {
    const navigate = useNavigate();
    const [session, setSession] = useState<StudySession | null>(null);
    const [index, setIndex] = useState(0);
    const [, forceRender] = useState(0);
    const [confirmingEnd, setConfirmingEnd] = useState(false);

    function handleStart(pool: SajuTerm[], count: number) {
        setSession({ terms: selectStudyCards(pool, count) });
        setIndex(0);
        navigate("/flashcard/playing");
    }

    function next() {
        if (!session) return;
        setIndex((i) => (i + 1) % session.terms.length);
    }

    function prev() {
        if (!session) return;
        setIndex((i) => (i - 1 + session.terms.length) % session.terms.length);
    }

    function handleToggleLearned(termId: string) {
        toggleLearned(termId);
        forceRender((n) => n + 1);
    }

    function handleConfirmEnd() {
        setConfirmingEnd(false);
        setSession(null);
        setIndex(0);
        navigate("/dictionary");
    }

    return (
        <Routes>
            <Route
                path="setup"
                element={<FlashcardSetup allTerms={ALL_TERMS} learnedIds={getLearnedIds()} onStart={handleStart} />}
            />
            <Route
                path="playing"
                element={
                    session ? (
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, py: 16 }}>
                            <Typography variant="body2" color="text.disabled" sx={{ m: 0 }}>
                                {index + 1} / {session.terms.length}
                            </Typography>
                            <FlashcardView
                                front={`${session.terms[index].hanja} (${session.terms[index].hangul})`}
                                back={getPreviewText(session.terms[index], getTermById)}
                                learned={isLearned(session.terms[index].id)}
                                onToggleLearned={() => handleToggleLearned(session.terms[index].id)}
                            />
                            <Box sx={{ display: "flex", gap: 4 }}>
                                <Button variant="outlined" onClick={prev}>
                                    이전
                                </Button>
                                <Button variant="outlined" onClick={next}>
                                    다음
                                </Button>
                            </Box>
                            <Button color="error" onClick={() => setConfirmingEnd(true)}>
                                학습종료
                            </Button>
                            <Dialog open={confirmingEnd} onClose={() => setConfirmingEnd(false)}>
                                <DialogTitle>학습을 종료할까요?</DialogTitle>
                                <DialogActions>
                                    <Button onClick={() => setConfirmingEnd(false)}>취소</Button>
                                    <Button color="error" onClick={handleConfirmEnd}>
                                        종료
                                    </Button>
                                </DialogActions>
                            </Dialog>
                        </Box>
                    ) : (
                        <Navigate to="/flashcard/setup" replace />
                    )
                }
            />
            <Route path="*" element={<Navigate to="/flashcard/setup" replace />} />
        </Routes>
    );
}