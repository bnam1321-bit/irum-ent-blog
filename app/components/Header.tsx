import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    return (
        <header className="site-header">
            <div className="header-container">
                {/* Logo */}
                <Link href="/" className="logo flex items-center gap-2 no-underline">
                    <Image
                        src="/logo.png"
                        alt="이룸이비인후과의원"
                        width={200}
                        height={50}
                        className="logo-image"
                        priority
                        style={{ objectFit: 'contain', height: 'auto' }}
                    />
                </Link>

                {/* Navigation */}
                <nav aria-label="주요 메뉴" className="main-nav">
                    <Link href="/services" className="nav-link">진료·장비안내</Link>
                    <Link href="/blog" className="nav-link">건강정보</Link>
                    <Link href="/services#visit-guide" className="nav-link">주차·오시는길</Link>
                </nav>
            </div>
        </header>
    );
}
