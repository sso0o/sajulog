// src/components/dictionary/SearchBar.tsx
import TextField from "@mui/material/TextField";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
    return (
        <TextField
            fullWidth
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="한자 또는 한글로 검색"
            slotProps={{ htmlInput: { "aria-label": "검색" } }}
            size="small"
        />
    );
}