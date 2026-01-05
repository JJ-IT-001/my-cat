export default function SwipeOverlay({ label, side }) {
    const pos = side === "left" ? "left-6" : "right-6";
    const style =
        label === "LIKE"
            ? "border-[var(--mint)] text-[var(--mint)]"
            : "border-[var(--pink)] text-[var(--pink)]";

    return (
        <div
            className={`absolute top-6 ${pos} px-4 py-2 rounded-2xl text-lg font-black tracking-wide border-2 rotate-[-10deg] bg-black/20 backdrop-blur-md ${style}`}
        >
            {label === "LIKE" ? "💖 LIKE" : "🙅 NOPE"}
        </div>
    );
}
