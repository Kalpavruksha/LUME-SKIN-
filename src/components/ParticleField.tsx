"use client";
import { useEffect, useRef } from "react";

// Pure vanilla Three.js particle field — SSR-safe, with proper canvas sizing
export default function ParticleField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let animId: number;
        let mouseX = 0;
        let mouseY = 0;
        let renderer: import("three").WebGLRenderer | null = null;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener("mousemove", onMouseMove);

        // Dynamic import of three so SSR doesn't break
        import("three").then((THREE) => {
            const {
                WebGLRenderer, Scene, PerspectiveCamera,
                BufferGeometry, Float32BufferAttribute, Points,
                PointsMaterial, AdditiveBlending, Color,
            } = THREE;

            // Get the PARENT element's dimensions (canvas is position:absolute inset:0)
            const parent = canvas.parentElement;
            const W = parent ? parent.offsetWidth : window.innerWidth;
            const H = parent ? parent.offsetHeight : window.innerHeight;

            renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
            renderer.setSize(W || window.innerWidth, H || window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
            renderer.setClearColor(0x000000, 0);

            const scene = new Scene();
            const camera = new PerspectiveCamera(60, (W || window.innerWidth) / (H || window.innerHeight), 0.1, 1000);
            camera.position.z = 5;

            // ── Particles ─────────────────────────────────────────────
            const COUNT = 1500;
            const positions = new Float32Array(COUNT * 3);
            const colors = new Float32Array(COUNT * 3);
            const sizes = new Float32Array(COUNT);

            const palette = [
                new Color("#c9956c"), // rose gold
                new Color("#d4b896"), // light rose gold
                new Color("#f5f0e8"), // cream
                new Color("#e8c9a8"), // warm gold
                new Color("#8a8a8a"), // muted
            ];

            for (let i = 0; i < COUNT; i++) {
                positions[i * 3]     = (Math.random() - 0.5) * 18;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

                const c = palette[Math.floor(Math.random() * palette.length)];
                colors[i * 3]     = c.r;
                colors[i * 3 + 1] = c.g;
                colors[i * 3 + 2] = c.b;

                sizes[i] = Math.random() * 1.5 + 0.5;
            }

            const geo = new BufferGeometry();
            geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
            geo.setAttribute("color",    new Float32BufferAttribute(colors, 3));

            const mat = new PointsMaterial({
                size: 0.04,
                vertexColors: true,
                blending: AdditiveBlending,
                transparent: true,
                opacity: 0.75,
                sizeAttenuation: true,
            });

            const points = new Points(geo, mat);
            scene.add(points);

            // ── Second layer: larger slower particles ─────────────────
            const COUNT2 = 200;
            const pos2 = new Float32Array(COUNT2 * 3);
            const col2 = new Float32Array(COUNT2 * 3);
            for (let i = 0; i < COUNT2; i++) {
                pos2[i * 3]     = (Math.random() - 0.5) * 20;
                pos2[i * 3 + 1] = (Math.random() - 0.5) * 14;
                pos2[i * 3 + 2] = (Math.random() - 0.5) * 8;
                const c2 = new Color("#c9956c");
                col2[i * 3]     = c2.r;
                col2[i * 3 + 1] = c2.g;
                col2[i * 3 + 2] = c2.b;
            }
            const geo2 = new BufferGeometry();
            geo2.setAttribute("position", new Float32BufferAttribute(pos2, 3));
            geo2.setAttribute("color",    new Float32BufferAttribute(col2, 3));
            const mat2 = new PointsMaterial({
                size: 0.12,
                vertexColors: true,
                blending: AdditiveBlending,
                transparent: true,
                opacity: 0.35,
                sizeAttenuation: true,
            });
            const points2 = new Points(geo2, mat2);
            scene.add(points2);

            let t = 0;
            const animate = () => {
                animId = requestAnimationFrame(animate);
                t += 0.002;

                // Main layer: gentle rotation + mouse parallax
                points.rotation.y  =  t * 0.12  + mouseX * 0.35;
                points.rotation.x  = -t * 0.04  - mouseY * 0.18;

                // Secondary layer: counter-rotate for depth
                points2.rotation.y = -t * 0.07 + mouseX * 0.15;
                points2.rotation.x =  t * 0.03  - mouseY * 0.1;

                // Breathe / pulse
                const breathe = 1 + Math.sin(t * 0.6) * 0.015;
                points.scale.set(breathe, breathe, breathe);

                renderer!.render(scene, camera);
            };
            animate();

            const onResize = () => {
                const p = canvas.parentElement;
                const nW = p ? p.offsetWidth  : window.innerWidth;
                const nH = p ? p.offsetHeight : window.innerHeight;
                if (nW && nH) {
                    camera.aspect = nW / nH;
                    camera.updateProjectionMatrix();
                    renderer!.setSize(nW, nH);
                }
            };
            window.addEventListener("resize", onResize);

            // Cleanup stored on ref
            (canvas as HTMLCanvasElement & { _cleanup?: () => void })._cleanup = () => {
                cancelAnimationFrame(animId);
                window.removeEventListener("resize", onResize);
                renderer?.dispose();
                geo.dispose();
                mat.dispose();
                geo2.dispose();
                mat2.dispose();
            };
        });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            cancelAnimationFrame(animId);
            const c = canvas as HTMLCanvasElement & { _cleanup?: () => void };
            c._cleanup?.();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                display: "block",
            }}
        />
    );
}
