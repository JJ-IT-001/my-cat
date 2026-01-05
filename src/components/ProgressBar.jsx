export default function ProgressBar({ current, total }) {
    const percent = total ? Math.round((current / total) * 100) : 0;

    return (
        <div className="mb-4">
            <div className="flex justify-between text-xs mb-2" style={{ color: "var(--muted)" }}>
                <span>🐱 {current} / {total}</span>
                <span>{percent}%</span>
            </div>

            <div className="w-full h-2 rounded-full overflow-hidden bg-black/10">
                <div
                    className="h-full rounded-full transition-all"
                    style={{
                        width: `${percent}%`,
                        background: "linear-gradient(90deg, var(--pink), var(--purple), var(--blue))",
                    }}
                />
            </div>
        </div>
    );
}
