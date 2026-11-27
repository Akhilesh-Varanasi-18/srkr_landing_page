'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';

// Floating "back to top" control, shared by the landing page and every /admin
// page.
//
// The ring around the arrow is a scroll-progress meter: empty at the top of the
// document, fully closed when you reach the bottom. It is drawn as an SVG
// circle whose stroke-dashoffset is written straight to the DOM from a rAF
// callback — the same trick the events carousel uses for its autoplay dot.
// Putting progress in React state instead would re-render the whole button on
// every scroll frame for no visual gain.
//
// Visibility is state (it changes rarely), so the fade in/out is a plain CSS
// transition rather than anything frame-driven.

const SHOW_AFTER = 320;   // px scrolled before the button appears
const R = 19;             // ring radius; the viewBox is 44x44
const CIRCUMFERENCE = 2 * Math.PI * R;

export default function BackToTop({ className = '' }) {
    const [visible, setVisible] = useState(false);
    const ringRef = useRef(null);
    const frame = useRef(0);

    useEffect(() => {
        const doc = document.documentElement;

        const read = () => {
            frame.current = 0;
            const y = window.scrollY || doc.scrollTop || 0;
            // Total distance that can actually be scrolled. Guard the divide:
            // on a page shorter than the viewport this is 0.
            const max = (doc.scrollHeight || 0) - window.innerHeight;
            const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
            if (ringRef.current) {
                ringRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
            }
            setVisible(y > SHOW_AFTER);
        };

        const onScroll = () => {
            if (frame.current) return;              // coalesce to one read per frame
            frame.current = requestAnimationFrame(read);
        };

        read();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            if (frame.current) cancelAnimationFrame(frame.current);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const toTop = useCallback(() => {
        // matchMedia rather than framer's useReducedMotion: this component has
        // no other framer dependency, and the check is only needed on click.
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }, []);

    return (
        <button
            type="button"
            onClick={toTop}
            className={`srkr-btt ${visible ? 'is-visible' : ''} ${className}`}
            aria-label="Back to top"
            // Hidden from the tab order and from assistive tech while it is
            // faded out, so it is never a focus trap at the top of the page.
            tabIndex={visible ? 0 : -1}
            aria-hidden={!visible}
        >
            <svg className="srkr-btt__ring" viewBox="0 0 44 44" aria-hidden="true">
                <circle className="srkr-btt__track" cx="22" cy="22" r={R} />
                <circle
                    ref={ringRef}
                    className="srkr-btt__progress"
                    cx="22"
                    cy="22"
                    r={R}
                    style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE }}
                />
            </svg>
            <svg className="srkr-btt__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </button>
    );
}
