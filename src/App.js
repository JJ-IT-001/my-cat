import { useMemo, useState } from "react";
import { useCats } from "./hooks/useCats";
import Home from "./pages/Home";
import Summary from "./pages/Summary";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  const { cats, loading, error, reload } = useCats();

  // ✅ liked cats
  const [liked, setLiked] = useState([]);

  // ✅ finish state
  const [done, setDone] = useState(false);

  // ✅ progress: how many cards already swiped (0..total)
  const [swipedCount, setSwipedCount] = useState(0);

  const total = useMemo(() => cats.length, [cats]);

  /**
   * Restart whole game
   */
  const handleRestart = async () => {
    setLiked([]);
    setDone(false);
    setSwipedCount(0);
    await reload();
  };

  /**
   * When a cat is swiped
   */
  const handleSwipe = (cat, action) => {
    if (action === "like") {
      setLiked((prev) => [...prev, cat]);
    }

    // ✅ progress increases after each swipe
    setSwipedCount((prev) => prev + 1);
  };

  /**
   * Manual swipe from buttons (dispatch to CatDeck)
   */
  const handleManualSwipe = (action) => {
    window.dispatchEvent(new CustomEvent("manualSwipe", { detail: action }));
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full app-bg flex items-center justify-center p-4 sm:p-6 pb-28 md:pb-6">
        <div className="w-full max-w-md">
          {!done ? (
            <Home
              cats={cats}
              loading={loading}
              error={error}
              onSwipe={handleSwipe}
              onFinish={() => setDone(true)}
              onReload={handleRestart}
              swipedCount={Math.min(swipedCount, total)} // ✅ progress bar uses this
              onManualSwipe={handleManualSwipe}
            />
          ) : (
            <Summary liked={liked} total={total} onRestart={handleRestart} />
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}
