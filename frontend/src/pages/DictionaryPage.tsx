// src/pages/DictionaryPage.tsx
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import { ALL_TERMS } from "../data/terms";
import { filterTerms } from "../lib/shared/search";
import { SearchBar } from "../components/dictionary/SearchBar";
import { FilterTabs, type CategoryFilter } from "../components/dictionary/FilterTabs";
import { TermList } from "../components/dictionary/TermList";
import { TermDetail } from "../components/dictionary/TermDetail";

export function DictionaryPage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("전체");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const results = useMemo(
        () => filterTerms(ALL_TERMS, { query, category: category === "전체" ? undefined : category }),
        [query, category]
    );

    const selected = results.find((term) => term.id === selectedId) ?? null;

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, px: 4, py: 6 }}>
            <SearchBar value={query} onChange={setQuery} />
            <FilterTabs value={category} onChange={setCategory} />
            <TermList terms={results} onSelect={setSelectedId} />
            {selected && <TermDetail term={selected} onClose={() => setSelectedId(null)} />}
        </Box>
    );
}