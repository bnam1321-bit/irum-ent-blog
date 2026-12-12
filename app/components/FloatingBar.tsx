'use client';

import Link from 'next/link';

export default function FloatingBar() {
    return (
        <div className="floating-bar">
            <a href="tel:031-571-5075" className="floating-item">
                <div className="floating-icon">📞</div>
                <div className="floating-label">전화</div>
            </a>

            <button
                type="button"
                onClick={() => {
                    const hours = document.getElementById('clinic-hours');
                    if (hours) hours.scrollIntoView({ behavior: 'smooth' });
                }}
                className="floating-item"
            >
                <div className="floating-icon">🕐</div>
                <div className="floating-label">진료시간</div>
            </button>

            <Link href="/services#visit-guide" className="floating-item">
                <div className="floating-icon">🅿️</div>
                <div className="floating-label">주차·위치</div>
            </Link>
        </div>
    );
}
