import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);
    const pos = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.matchMedia('(pointer: coarse)').matches);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) return;

        const cursor = cursorRef.current;
        let animId;

        const onMouseMove = (e) => {
            target.current.x = e.clientX;
            target.current.y = e.clientY;
        };

        const updateCursor = () => {
            pos.current.x += (target.current.x - pos.current.x) * 0.15;
            pos.current.y += (target.current.y - pos.current.y) * 0.15;

            const x = Math.round(pos.current.x * 100) / 100;
            const y = Math.round(pos.current.y * 100) / 100;

            if (cursor) {
                cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            }

            animId = requestAnimationFrame(updateCursor);
        };

        const onMouseOver = (e) => {
            const t = e.target;
            const isClickable = t.tagName === 'BUTTON' || t.tagName === 'A' || t.tagName === 'INPUT' || t.closest('a') || t.closest('button');

            if (isClickable && cursor) {
                cursor.classList.add('cursor-hover');
            }
        };

        const onMouseOut = (e) => {
            const t = e.target;
            const isClickable = t.tagName === 'BUTTON' || t.tagName === 'A' || t.tagName === 'INPUT' || t.closest('a') || t.closest('button');

            if (isClickable && cursor) {
                cursor.classList.remove('cursor-hover');
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseover', onMouseOver);
        window.addEventListener('mouseout', onMouseOut);

        updateCursor();

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', onMouseOver);
            window.removeEventListener('mouseout', onMouseOut);
            cancelAnimationFrame(animId);
        };
    }, [isMobile]);

    if (isMobile) return null;

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{ willChange: 'transform' }}
            >
                <div className="relative flex items-center justify-center">
                    {/* Inner Dot */}
                    <div className="w-2 h-2 bg-[var(--cursor-dot)] rounded-full transition-all duration-300 ease-out dot-shadow" />

                    {/* Soft Glow Ring */}
                    <div className="absolute w-8 h-8 rounded-full border border-[var(--cursor-ring)] opacity-50 transition-all duration-300 ease-out ring-effect" />
                </div>
            </div>

            <style>{`
                body, a, button, input { cursor: none; }
                
                .dot-shadow { box-shadow: 0 0 10px rgba(0,0,0,0.1); }
                
                .cursor-hover .dot-shadow {
                    transform: scale(0.5);
                    background-color: var(--color-primary);
                    box-shadow: 0 0 15px var(--color-primary);
                }
                .cursor-hover .ring-effect {
                    transform: scale(1.5);
                    border-color: var(--color-primary);
                    background-color: rgba(156, 214, 126, 0.1);
                    opacity: 1;
                }
            `}</style>
        </>
    );
};

export default CustomCursor;
