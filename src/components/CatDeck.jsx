import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useSpring, animated } from "@react-spring/web";
import CatCard from "./CatCard";
import SwipeOverlay from "./SwipeOverlay";
import { SWIPE_OUT_DISTANCE, SWIPE_THRESHOLD } from "../utils/constants";
import { useSwipe } from "../hooks/useSwipe";

/**
 * CatDeck (Final)
 * ✅ 顶层卡片可拖拽
 * ✅ 超过阈值直接飞出去（无回弹）
 * ✅ 支持 manualSwipe (按钮触发)
 * ✅ 代码维护清晰：状态锁 + spring 动画集中管理
 */
export default function CatDeck({ cats, onSwipe, onFinish }) {
    const [topIndex, setTopIndex] = useState(0);

    // ✅ 用来锁住 reset，防止“松手瞬间回中间”
    const isSwipingOutRef = useRef(false);

    // 当前可见的猫（顶层+下一张）
    const visibleCats = useMemo(() => cats.slice(topIndex), [cats, topIndex]);
    const topCat = visibleCats[0];
    const nextCat = visibleCats[1];

    // 顶层卡片 spring
    const [{ x, rot, scale }, api] = useSpring(() => ({
        x: 0,
        rot: 0,
        scale: 1,
        config: { tension: 300, friction: 30 },
    }));

    /**
     * 前往下一张卡片
     */
    const goNext = useCallback(() => {
        setTopIndex((prev) => {
            const next = prev + 1;
            if (next >= cats.length) {
                onFinish?.();
            }
            return next;
        });
    }, [cats.length, onFinish]);

    /**
     * Swipe out（飞出去）
     * - 这个只负责动画 + onRest 后处理
     */
    const swipeOut = useCallback(
        (dir, resetDx) => {
            if (!topCat) return;

            const outX =
                dir === "like"
                    ? SWIPE_OUT_DISTANCE + window.innerWidth
                    : -(SWIPE_OUT_DISTANCE + window.innerWidth);

            api.start({
                x: outX,
                rot: dir === "like" ? 18 : -18,
                scale: 1,
                config: { tension: 260, friction: 18 }, // ✅ 飞出去更果断一点
                onRest: () => {
                    // ✅ 飞出去结束：解锁
                    isSwipingOutRef.current = false;

                    // ✅ 通知上层记录 like/dislike
                    onSwipe?.(topCat, dir);

                    // ✅ reset spring 回中间（准备下一张）
                    api.set({ x: 0, rot: 0, scale: 1 });

                    // ✅ 这里才清 dx（避免松手瞬间 dx=0 导致回弹）
                    resetDx?.();

                    // ✅ 下一张
                    goNext();
                },
            });
        },
        [api, goNext, onSwipe, topCat]
    );

    /**
     * useSwipe (pointer events)
     * ✅ beforeSwipe 会在松手那一刻先锁住 reset，从而解决回弹
     */
    const { bind, dx, isDragging, resetDx } = useSwipe({
        threshold: SWIPE_THRESHOLD,

        beforeSwipe: () => {
            // ✅ 松手触发 swipe 之前立刻锁住，阻止 reset 回中间
            isSwipingOutRef.current = true;
        },

        onSwipe: (dir) => {
            swipeOut(dir, resetDx);
        },
    });

    /**
     * drag 跟手动画（注意：飞出去期间禁止 reset）
     */
    useEffect(() => {
        if (!topCat) return;

        // ✅ 飞出去期间，禁止 reset，否则会闪回中间
        if (isSwipingOutRef.current) return;

        if (isDragging) {
            api.start({
                x: dx,
                rot: dx / 20,
                scale: 1.05,
                immediate: true,
            });
        } else {
            api.start({
                x: 0,
                rot: 0,
                scale: 1,
                immediate: false,
            });
        }
    }, [isDragging, dx, topCat, api]);

    /**
     * ✅ 支持 manual swipe（按钮触发）
     * window.dispatchEvent(new CustomEvent("manualSwipe", { detail: "like" }))
     */
    useEffect(() => {
        const handler = (e) => {
            const dir = e.detail; // "like" | "dislike"
            if (!topCat) return;

            // ✅ 手动 swipe 也要锁住 reset（防止回弹）
            isSwipingOutRef.current = true;

            swipeOut(dir, resetDx);
        };

        window.addEventListener("manualSwipe", handler);
        return () => window.removeEventListener("manualSwipe", handler);
    }, [topCat, swipeOut, resetDx]);

    if (!topCat) return null;

    // overlay opacity
    const likeOpacity = x.to((val) => (val > 30 ? Math.min(1, val / 120) : 0));
    const nopeOpacity = x.to((val) =>
        val < -30 ? Math.min(1, Math.abs(val) / 120) : 0
    );

    return (
        <div className="relative w-full h-[min(62vh,520px)] sm:h-[min(60vh,560px)]">
            {/* ✅ 下一张卡片（底下那张，露出来一点） */}
            {nextCat && (
                <div
                    className="absolute w-full h-full"
                    style={{
                        transform: "translate3d(0,10px,0) scale(0.98)",
                        filter: "brightness(0.98)",
                    }}
                >
                    <CatCard url={nextCat.url} />
                </div>
            )}

            {/* ✅ 顶层卡片（可拖动） */}
            <animated.div
                {...bind}
                className="absolute w-full h-full will-change-transform"
                style={{
                    transform: x.to((v) => `translate3d(${v}px,0,0)`),
                    touchAction: "none",
                    userSelect: "none",
                    cursor: "grab",
                }}
            >
                <animated.div
                    className="w-full h-full"
                    style={{ transform: rot.to((r) => `rotate(${r}deg)`) }}
                >
                    <animated.div
                        className="w-full h-full"
                        style={{ transform: scale.to((s) => `scale(${s})`) }}
                    >
                        <div className="relative w-full h-full">
                            <CatCard url={topCat.url} />

                            {/* ✅ Overlay：LIKE / NOPE */}
                            <animated.div style={{ opacity: likeOpacity }}>
                                <SwipeOverlay label="LIKE" side="right" />
                            </animated.div>

                            <animated.div style={{ opacity: nopeOpacity }}>
                                <SwipeOverlay label="NOPE" side="left" />
                            </animated.div>
                        </div>
                    </animated.div>
                </animated.div>
            </animated.div>
        </div>
    );
}
