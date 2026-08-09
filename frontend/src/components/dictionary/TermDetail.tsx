// src/components/dictionary/TermDetail.tsx
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { elementColor } from "../../theme";
import { ELEMENTS } from "../../data/elements";
import { getTermById } from "../../data/terms";
import { formatGenerates, formatOvercomeBy } from "../../lib/shared/elementRelations";
import type { SajuTerm } from "../../types/saju";

interface Props {
    term: SajuTerm;
    onClose: () => void;
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {label}:{" "}
            <Typography component="span" variant="body2" color="text.primary">
                {value}
            </Typography>
        </Typography>
    );
}

export function TermDetail({ term, onClose }: Props) {
    const relatedTerms = term.related.map((id) => getTermById(id));

    return (
        <Dialog open onClose={onClose} aria-label={`${term.hangul} 상세`} fullWidth maxWidth="sm">
            <DialogContent>
                <Typography variant="h2">
                    {term.hangul} ({term.hanja})
                </Typography>

                {term.category === "오행" && (
                    <>
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            {term.symbol}
                        </Typography>
                        <DetailRow label="방위" value={term.direction} />
                        <DetailRow label="계절" value={term.season} />
                        <DetailRow label="상생" value={formatGenerates(term, ELEMENTS)} />
                        <DetailRow label="상극" value={formatOvercomeBy(term, ELEMENTS)} />
                    </>
                )}

                {(term.category === "천간" || term.category === "지지") && (
                    <>
                        <Chip
                            label={`${term.yinYang}${term.element}`}
                            size="small"
                            sx={{ mt: 2, backgroundColor: elementColor(term.element, term.yinYang), color: "#fff" }}
                        />
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            {term.symbol}
                        </Typography>
                        {term.category === "천간" && <DetailRow label="방위" value={term.direction} />}
                        {term.category === "지지" && <DetailRow label="띠 동물" value={term.zodiacAnimal} />}
                        {term.category === "지지" && <DetailRow label="시간" value={term.time} />}
                        <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap", rowGap: 1 }}>
                            {term.keywords.map((keyword) => (
                                <Chip key={keyword} label={keyword} size="small" variant="outlined" />
                            ))}
                        </Stack>
                    </>
                )}

                {term.category === "갑자" && (
                    <>
                        <Chip
                            label={`${term.yinYang}${term.element}`}
                            size="small"
                            sx={{ mt: 2, backgroundColor: elementColor(term.element, term.yinYang), color: "#fff" }}
                        />
                        <Typography variant="body1" sx={{ mt: 2 }}>
                            천간 {relatedTerms[0]?.hangul}({relatedTerms[0]?.hanja}) + 지지 {relatedTerms[1]?.hangul}(
                            {relatedTerms[1]?.hanja})
                        </Typography>
                    </>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>닫기</Button>
            </DialogActions>
        </Dialog>
    );
}