"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const posRef = useRef({ x: 0, y: 0 });
    const followerPos = useRef({ x: 0, y: 0 });
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;
        if (!cursor || !follower) return;

        const onMove = (e: MouseEvent) => {
            posRef.current = { x: e.clientX, y: e.clientY };
        };

        const onEnter = () => { cursor.style.transform = "translate(-50%,-50%) scale(2.5)"; };
        const onLeave = () => { cursor.style.transform = "translate(-50%,-50%) scale(1)"; };

        const animate = () => {
            followerPos.current.x += (posRef.current.x - followerPos.current.x) * 0.1;
            followerPos.current.y += (posRef.current.y - followerPos.current.y) * 0.1;
            cursor.style.left = `${posRef.current.x}px`;
            cursor.style.top = `${posRef.current.y}px`;
            follower.style.left = `${followerPos.current.x}px`;
            follower.style.top = `${followerPos.current.y}px`;
            rafRef.current = requestAnimationFrame(animate);
        };

        document.addEventListener("mousemove", onMove);

        // Attach hover to all buttons and links
        const interactiveEls = document.querySelectorAll("a, button, [data-cursor]");
        interactiveEls.forEach((el) => {
            el.addEventListener("mouseenter", onEnter);
            el.addEventListener("mouseleave", onLeave);
        });

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            document.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <>
            {/* Inner dot */}
            <div
                ref={cursorRef}
                style={{
                    position: "fixed",
                    width: 8,
                    height: 8,
                    background: "var(--color-rose-gold)",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    zIndex: 9999,
                    transform: "translate(-50%,-50%)",
                    transition: "transform 0.2s ease, background 0.2s ease",
                    mixBlendMode: "difference",
                }}
            />
            {/* Outer ring */}
            <div
                ref={followerRef}
                style={{
                    position: "fixed",
                    width: 36,
                    height: 36,
                    border: "1px solid rgba(201,149,108,0.5)",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    zIndex: 9998,
                    transform: "translate(-50%,-50%)",
                    transition: "width 0.3s, height 0.3s, border-color 0.3s",
                }}
            />
            <style>{`@media(max-width:768px){.custom-cursor-dot,.custom-cursor-ring{display:none}}`}</style>
        </>
    );
}
