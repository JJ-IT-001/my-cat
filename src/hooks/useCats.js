import { useEffect, useState, useCallback } from "react";
import { fetchCatsBatch } from "../api/cataas";
import { TOTAL_CATS } from "../utils/constants";

export function useCats() {
    const [cats, setCats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadCats = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const data = await fetchCatsBatch(TOTAL_CATS);
            setCats(data);
        } catch (e) {
            setError(e?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCats();
    }, [loadCats]);

    return { cats, loading, error, reload: loadCats };
}
