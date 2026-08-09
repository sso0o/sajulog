// src/components/flashcard/FlashcardView.tsx
import { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Typography from "@mui/material/Typography";

interface Props {
    front: string;
    back: string;
    learned: boolean;
    onToggleLearned: () => void;
}

export function FlashcardView({ front, back, learned, onToggleLearned }: Props) {
    const [flipped, setFlipped] = useState(false);

    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <Card sx={{ width: 320, height: 200 }}>
                <CardActionArea
                    onClick={() => setFlipped((f) => !f)}
                    aria-label="카드 뒤집기"
                    sx={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}
                >
                    <Typography variant="body1" align="center">
                        {flipped ? back : front}
                    </Typography>
                </CardActionArea>
            </Card>
            <FormControlLabel
                control={
                    <Checkbox
                        checked={learned}
                        onChange={onToggleLearned}
                        size="small"
                        sx={{ color: "text.secondary", "&.Mui-checked": { color: "text.primary" } }}
                    />
                }
                label={<Typography variant="body2" color="text.secondary">외웠어요</Typography>}
                sx={{ m: 0 }}
            />
        </Box>
    );
}