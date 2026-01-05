/**
 * Cataas API wrapper (robust)
 */

async function safeJson(res) {
    const text = await res.text();
    try {
        return JSON.parse(text);
    } catch (e) {
        throw new Error(`Cataas returned non-JSON: ${text.slice(0, 60)}...`);
    }
}

export async function fetchRandomCat() {
    const res = await fetch("https://cataas.com/cat?json=true", { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed metadata: ${res.status}`);

    const data = await safeJson(res);
    const id = data?._id || data?.id;

    if (!id) throw new Error("Cat id missing from response");

    return {
        id,
        url: `https://cataas.com/cat/${id}?type=square&width=700&height=900`,
    };
}

export async function preloadImage(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

export async function fetchCatsBatch(count = 12) {
    const tasks = Array.from({ length: count }, () => fetchRandomCat());
    const cats = await Promise.all(tasks);

    // ✅ 预加载（体验爆加分）
    await Promise.all(cats.map((c) => preloadImage(c.url)));

    return cats;
}

