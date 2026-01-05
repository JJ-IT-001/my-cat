export default function ActionBar({
    onDislike,
    onLike,
    variant = "container",
}) {
    const btnBase =
        "w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold transition active:scale-95 hover:scale-105";

    // ✅ 1) Desktop: 按钮贴在卡片左右（container 模式）
    if (variant === "container") {
        return (
            <>
                {/* 👎 Left */}
                <button
                    onClick={onDislike}
                    className={`${btnBase} glass absolute left-[-70px] top-1/2 -translate-y-1/2`}
                    aria-label="Dislike"
                >
                    👎
                </button>

                {/* 💖 Right */}
                <button
                    onClick={onLike}
                    className={`${btnBase} btn-cute absolute right-[-70px] top-1/2 -translate-y-1/2`}
                    aria-label="Like"
                >
                    💖
                </button>
            </>
        );
    }

    // ✅ 2) Mobile: 底部 bar（安全区）
    return (
        <div
            className="
        md:hidden fixed left-0 right-0 z-50 
        px-4 bottom-0
        pb-[calc(env(safe-area-inset-bottom)+16px)]
      "
        >
            <div className="glass flex items-center justify-between px-6 py-3">
                <button onClick={onDislike} className={`${btnBase} glass`} aria-label="Dislike">
                    👎
                </button>

                <button onClick={onLike} className={`${btnBase} btn-cute`} aria-label="Like">
                    💖
                </button>
            </div>
        </div>
    );
}
