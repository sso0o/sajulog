// src/components/flashcard/FlashcardSetup.tsx
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { filterTerms } from "../../lib/shared/search";
import { filterByLearned } from "../../lib/shared/study";
import { FilterTabs, type CategoryFilter } from "../dictionary/FilterTabs";
import type { LearnedScope } from "../../lib/shared/study";
import type { SajuTerm } from "../../types/saju";

type CountMode = "all" | "custom";

interface Props {
    allTerms: SajuTerm[];
    learnedIds: string[];
    onStart: (pool: SajuTerm[], count: number) => void;
}

const LEARNED_OPTIONS: { value: LearnedScope; label: string }[] = [
    { value: "all", label: "전체" },
    { value: "learned", label: "외운 용어만" },
    { value: "unlearned", label: "안 외운 용어만" },
];

const COUNT_MODE_OPTIONS: { value: CountMode; label: string }[] = [
    { value: "all", label: "전체" },
    { value: "custom", label: "개수 지정" },
];

export function FlashcardSetup({ allTerms, learnedIds, onStart }: Props) {
    const [category, setCategory] = useState<CategoryFilter>("전체");
    const [learnedScope, setLearnedScope] = useState<LearnedScope>("all");
    const [countMode, setCountMode] = useState<CountMode>("all");
    const [count, setCount] = useState(10);

    const scopePool = useMemo(
        () => filterTerms(allTerms, { category: category === "전체" ? undefined : category }),
        [allTerms, category]
    );
    const finalPool = useMemo(
        () => filterByLearned(scopePool, learnedIds, learnedScope),
        [scopePool, learnedIds, learnedScope]
    );

    const showCountModeToggle = learnedScope === "all";
    const showCountInput = showCountModeToggle && countMode === "custom";
    const maxCount = Math.max(scopePool.length, 1);
    const canStart = finalPool.length >= 1;

    function handleStart() {
        const finalCount = showCountInput ? Math.min(Math.max(count, 1), maxCount) : finalPool.length;
        onStart(finalPool, finalCount);
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4, px: 4, py: 6 }}>
            <Typography variant="h2" sx={{ m: 0 }}>
                학습 설정
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    범위
                </Typography>
                <FilterTabs value={category} onChange={setCategory} />
                <ToggleButtonGroup
                    value={learnedScope}
                    exclusive
                    onChange={(_, v: LearnedScope | null) => {
                        if (v) setLearnedScope(v);
                    }}
                    aria-label="암기 진도"
                    sx={{ flexWrap: "wrap" }}
                >
                    {LEARNED_OPTIONS.map((opt) => (
                        <ToggleButton key={opt.value} value={opt.value}>
                            {opt.label}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>

            {showCountModeToggle && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        학습 개수
                    </Typography>
                    <ToggleButtonGroup
                        value={countMode}
                        exclusive
                        onChange={(_, v: CountMode | null) => {
                            if (v) setCountMode(v);
                        }}
                        aria-label="학습 개수"
                        sx={{ flexWrap: "wrap" }}
                    >
                        {COUNT_MODE_OPTIONS.map((opt) => (
                            <ToggleButton key={opt.value} value={opt.value}>
                                {opt.label}
                            </ToggleButton>
                        ))}
                    </ToggleButtonGroup>
                    {showCountInput && (
                        <TextField
                            label="학습 개수"
                            type="number"
                            value={count}
                            onChange={(e) => {
                                const next = Number(e.target.value);
                                setCount(Number.isNaN(next) ? 1 : Math.min(Math.max(next, 1), maxCount));
                            }}
                            slotProps={{ htmlInput: { min: 1, max: maxCount } }}
                            sx={{ maxWidth: 160 }}
                        />
                    )}
                </Box>
            )}

            {!canStart && (
                <Typography variant="body2" color="error">
                    선택한 범위에 용어가 없습니다
                </Typography>
            )}

            <Button variant="contained" disabled={!canStart} onClick={handleStart}>
                시작하기
            </Button>
        </Box>
    );
}