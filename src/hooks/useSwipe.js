import { useRef, useState } from "react";

export function useSwipe({ threshold = 120, onSwipe, beforeSwipe }) {
    const startXRef = useRef(0);
    const draggingRef = useRef(false);

    const [dx, setDx] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const onPointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;

        draggingRef.current = true;
        setIsDragging(true);
        startXRef.current = e.clientX;

        e.currentTarget.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
        if (!draggingRef.current) return;
        setDx(e.clientX - startXRef.current);
    };

    const end = (e) => {
        if (!draggingRef.current) return;

        draggingRef.current = false;
        setIsDragging(false);

        const finalDx = dx;
        const pass = Math.abs(finalDx) >= threshold;

        if (pass) {
            const dir = finalDx > 0 ? "like" : "dislike";

            // ✅ 关键：先锁住，阻止 CatDeck reset
            beforeSwipe?.(dir);

            // ✅ 触发飞出去
            onSwipe?.(dir);

            // ❌ 不要立刻 setDx(0)，让动画从当前位置飞出去
            return;
        }

        // 没过 threshold，才回中间
        setDx(0);

        try {
            e.currentTarget.releasePointerCapture?.(e.pointerId);
        } catch { }
    };

    return {
        bind: {
            onPointerDown,
            onPointerMove,
            onPointerUp: end,
            onPointerCancel: end,
        },
        dx,
        isDragging,
        resetDx: () => setDx(0),
    };
}
