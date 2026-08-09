// src/pages/DictionaryPage.tsx
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import { ALL_TERMS } from "../data/terms";
import { filterTerms } from "../lib/shared/search";
import { SearchBar } from "../components/dictionary/SearchBar";
import { FilterTabs, type CategoryFilter } from "../components/dictionary/FilterTabs";
import { TermGrid } from "../components/dictionary/TermGrid";
import { TermList } from "../components/dictionary/TermList";
import { TermDetail } from "../components/dictionary/TermDetail";

type ViewMode = "grid" | "list";

const STORAGE_KEY = "sajulog:dictionary:viewMode";

function getInitialViewMode(): ViewMode {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "list" ? "list" : "grid";
}

export function DictionaryPage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("전체");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode);

    const results = useMemo(
        () => filterTerms(ALL_TERMS, { query, category: category === "전체" ? undefined : category }),
        [query, category]
    );

    const selected = results.find((term) => term.id === selectedId) ?? null;

    function handleViewModeChange(mode: ViewMode) {
        setViewMode(mode);
        localStorage.setItem(STORAGE_KEY, mode);
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, px: 4, py: 6 }}>
            <SearchBar value={query} onChange={setQuery} />
            <FilterTabs value={category} onChange={setCategory} />
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="body2" color="text.secondary">
                    {results.length}개
                </Typography>
                <Box>
                    <IconButton
                        onClick={() => handleViewModeChange("grid")}
                        color={viewMode === "grid" ? "primary" : "inherit"}
                        size="small"
                        aria-label="그리드 뷰"
                    >
                        <GridViewIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => handleViewModeChange("list")}
                        color={viewMode === "list" ? "primary" : "inherit"}
                        size="small"
                        aria-label="리스트 뷰"
                    >
                        <ViewListIcon />
                    </IconButton>
                </Box>
            </Box>
            {viewMode === "grid" ? (
                <TermGrid terms={results} onSelect={setSelectedId} />
            ) : (
                <TermList terms={results} onSelect={setSelectedId} />
            )}
            {selected && <TermDetail term={selected} onClose={() => setSelectedId(null)} />}
        </Box>
    );
}