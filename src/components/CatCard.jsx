import { useState } from "react";

export default function CatCard({ url }) {
    const [failed, setFailed] = useState(false);

    return (
        <div className="glass w-full h-full overflow-hidden relative rounded-[28px]">
            {!failed ? (
                <img
                    src={url}
                    alt="cat"
                    className="w-full h-full object-cover select-none pointer-events-none"
                    draggable={false}
                    onError={() => setFailed(true)}
                />
            ) : (
                <div className="h-full flex flex-col items-center justify-center">
                    <p className="font-bold" style={{ color: "var(--text)" }}>😿 Failed to load</p>
                    <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>Try again later</p>
                </div>
            )}

            {/* Cute overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
    );
}
