// src/components/dictionary/TermDetail.tsx
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import type { SajuTerm } from "../../types/saju";

interface Props {
    term: SajuTerm;
    onClose: () => void;
}

export function TermDetail({ term, onClose }: Props) {
    return (
        <Dialog open onClose={onClose} aria-label={`${term.hangul} 상세`} fullWidth maxWidth="sm">
            <DialogContent>
                <Typography variant="h2">
                    {term.hangul} ({term.hanja})
                </Typography>
                <Typography variant="body1" sx={{ mt: 2 }}>
                    {term.description}
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>닫기</Button>
            </DialogActions>
        </Dialog>
    );
}