// src/components/dictionary/TermList.tsx
import { Fragment } from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ELEMENT_COLORS } from "../../theme";
import type { SajuTerm } from "../../types/saju";
import { getTermById } from "../../data/terms";
import { getPreviewText } from "../../lib/shared/termPreview";

interface Props {
    terms: SajuTerm[];
    onSelect: (id: string) => void;
}

export function TermList({ terms, onSelect }: Props) {
    if (terms.length === 0) {
        return (
            <Typography variant="body2" color="text.disabled" sx={{ py: 16, textAlign: "center" }}>
                검색 결과가 없습니다.
            </Typography>
        );
    }
    return (
        <List disablePadding>
            {terms.map((term, index) => (
                <Fragment key={term.id}>
                    <ListItemButton onClick={() => onSelect(term.id)} sx={{ gap: 3, px: 0, py: 2 }}>
                        <Box
                            sx={{
                                width: 4,
                                alignSelf: "stretch",
                                borderRadius: 1,
                                flexShrink: 0,
                                backgroundColor:
                                    term.category === "오행" ? "transparent" : ELEMENT_COLORS[term.element],
                            }}
                        />
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                {term.hanja} {term.hangul}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                }}
                            >
                                {getPreviewText(term, getTermById)}
                            </Typography>
                        </Box>
                    </ListItemButton>
                    {index < terms.length - 1 && <Divider />}
                </Fragment>
            ))}
        </List>
    );
}