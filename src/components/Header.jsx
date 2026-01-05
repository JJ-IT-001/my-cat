import { useTheme } from "../context/ThemeContext";

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="mb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1
                        className="text-2xl sm:text-3xl font-extrabold"
                        style={{ color: "var(--text)" }}
                    >
                        🐾 Paws & Preferences
                    </h1>
                    <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                        Swipe for your favourite kitty ✨
                    </p>
                </div>

                <button
                    onClick={toggleTheme}
                    className="glass px-4 py-2 text-sm font-semibold transition active:scale-95 w-fit"
                    style={{ color: "var(--text)" }}
                >
                    {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
                </button>
            </div>
        </div>
    );
}
