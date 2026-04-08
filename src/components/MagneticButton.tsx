"use client";
import { useRef, MouseEvent, ReactNode } from "react";

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
    id?: string;
    type?: "button" | "submit" | "reset";
    strength?: number;
}

export default function MagneticButton({
    children,
    className = "btn-primary",
    style,
    onClick,
    id,
    type = "button",
    strength = 0.35,
}: MagneticButtonProps) {
    const btnRef = useRef<HTMLButtonElement>(null);

    const onMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
        const el = btnRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * strength;
        const dy = (e.clientY - cy) * strength;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const onMouseLeave = () => {
        const el = btnRef.current;
        if (!el) return;
        el.style.transform = "translate(0,0)";
        el.style.transition = "transform 0.5s cubic-bezier(0.23,1,0.32,1)";
    };

    const onMouseEnter = () => {
        const el = btnRef.current;
        if (!el) return;
        el.style.transition = "transform 0.2s ease";
    };

    return (
        <button
            ref={btnRef}
            id={id}
            type={type}
            className={className}
            style={{
                ...style,
                willChange: "transform",
            }}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onMouseEnter={onMouseEnter}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
