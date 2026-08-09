import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import StyleIcon from "@mui/icons-material/Style";
import { DictionaryPage } from "./pages/DictionaryPage";
import { FlashcardPage } from "./pages/FlashcardPage";

const TABS = [
    { path: "/dictionary", label: "사전", icon: <MenuBookIcon /> },
    { path: "/flashcard", label: "플래시카드", icon: <StyleIcon /> },
] as const;

function activeTab(pathname: string): string {
    const tab = TABS.find((t) => pathname.startsWith(t.path));
    return tab ? tab.path : "/dictionary";
}

export function App() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100svh" }}>
            <Box sx={{ flex: 1, pb: "56px" }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/dictionary" replace />} />
                    <Route path="/dictionary" element={<DictionaryPage />} />
                    <Route path="/flashcard/*" element={<FlashcardPage />} />
                </Routes>
            </Box>
            <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={3}>
                <BottomNavigation
                    value={activeTab(location.pathname)}
                    onChange={(_, path: string) => {
                        if (path === "/flashcard") {
                            navigate("/flashcard/setup");
                            return;
                        }
                        navigate(path);
                    }}
                    showLabels
                >
                    {TABS.map((tab) => (
                        <BottomNavigationAction key={tab.path} value={tab.path} label={tab.label} icon={tab.icon} />
                    ))}
                </BottomNavigation>
            </Paper>
        </Box>
    );
}

export default App;