// src/components/dictionary/FilterTabs.tsx
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import type { Category } from "../../types/saju";

export type CategoryFilter = Category | "전체";

interface Props {
    value: CategoryFilter;
    onChange: (value: CategoryFilter) => void;
}

const OPTIONS: CategoryFilter[] = ["전체", "오행", "천간", "지지", "갑자"];

export function FilterTabs({ value, onChange }: Props) {
    return (
        <ToggleButtonGroup
            value={value}
            exclusive
            onChange={(_, next: CategoryFilter | null) => {
                if (next) onChange(next);
            }}
            aria-label="분류 필터"
            sx={{ flexWrap: "wrap" }}
        >
            {OPTIONS.map((option) => (
                <ToggleButton key={option} value={option}>
                    {option}
                </ToggleButton>
            ))}
        </ToggleButtonGroup>
    );
}