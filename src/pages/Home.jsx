import Header from "../components/Header";
import ProgressBar from "../components/ProgressBar";
import CatDeck from "../components/CatDeck";
import ActionBar from "../components/ActionBar";
import SkeletonCard from "../components/SkeletonCard";

export default function Home({
    cats,
    loading,
    error,
    onSwipe,
    onFinish,
    onReload,
    swipedCount,
    onManualSwipe,
}) {
    return (
        <>
            <Header />
            <ProgressBar current={swipedCount} total={cats.length} />

            {loading && <SkeletonCard />}

            {!loading && error && (
                <div className="glass p-5">
                    <p className="font-semibold mb-3" style={{ color: "var(--text)" }}>
                        😿 Oops: {error}
                    </p>
                    <button onClick={onReload} className="w-full py-3 rounded-2xl btn-cute font-semibold">
                        Retry 🔁
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    {/* ✅ Deck Container：卡片+按钮一起 */}
                    <div className="relative w-full flex justify-center">
                        <div className="relative w-full max-w-md">
                            <CatDeck cats={cats} onSwipe={onSwipe} onFinish={onFinish} />

                            {/* ✅ Desktop buttons：贴在卡片左右 */}
                            <div className="hidden md:block">
                                <ActionBar
                                    variant="container"
                                    onDislike={() => onManualSwipe("dislike")}
                                    onLike={() => onManualSwipe("like")}
                                />
                            </div>
                        </div>

                        {/* ✅ Mobile buttons：底部 bar */}
                        <ActionBar
                            variant="mobile"
                            onDislike={() => onManualSwipe("dislike")}
                            onLike={() => onManualSwipe("like")}
                        />
                    </div>

                </>
            )}
        </>
    );
}
