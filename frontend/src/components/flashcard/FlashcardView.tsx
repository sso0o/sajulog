// src/components/flashcard/FlashcardView.tsx
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";

interface Props {
    front: string;
    back: string;
    flipped: boolean;
    onFlip: () => void;
}

export function FlashcardView({ front, back, flipped, onFlip }: Props) {
    return (
        <Card sx={{ width: 320, height: 200 }}>
            <CardActionArea
                onClick={onFlip}
                aria-label="카드 뒤집기"
                sx={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}
            >
                <Typography variant="body1" align="center">
                    {flipped ? back : front}
                </Typography>
            </CardActionArea>
        </Card>
    );
}