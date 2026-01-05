export default function Summary({ liked, total, onRestart }) {
    return (
        <div className="glass p-5">
            <h2 className="text-xl font-extrabold" style={{ color: "var(--text)" }}>
                🎉 Your Kitty Picks
            </h2>

            <p className="mt-2 mb-4" style={{ color: "var(--muted)" }}>
                You liked <b style={{ color: "var(--text)" }}>{liked.length}</b> / {total} cats 💖
            </p>

            {liked.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>No likes 😿 try again!</p>
            ) : (
                <div className="grid grid-cols-2 gap-3 mb-4">
                    {liked.map((cat) => (
                        <img
                            key={cat.id}
                            src={cat.url}
                            alt="liked cat"
                            className="w-full h-32 object-cover rounded-2xl border"
                            style={{ borderColor: "var(--border)" }}
                        />
                    ))}
                </div>
            )}

            <button onClick={onRestart} className="w-full py-3 rounded-2xl btn-cute font-semibold">
                Play Again 🔁
            </button>
        </div>
    );
}
