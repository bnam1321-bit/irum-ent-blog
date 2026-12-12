import { getAllPosts, getPostsByCluster } from '@/lib/blog';
import { CLUSTERS, PRIMARY_CLUSTER_KEYS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';
import Link from 'next/link';
import TypographicCover from '@/app/components/TypographicCover';

export const metadata = {
    title: '건강정보 칼럼',
    description:
        '남양주 진접 이룸이비인후과의원 전문의가 직접 작성·감수한 수면다원검사, 어지럼증·이명, 자율신경 기능검사, 비염·축농증 수술 건강정보 칼럼 모음입니다.',
    alternates: {
        canonical: `${SITE_URL}/blog`,
    },
    openGraph: {
        title: '건강정보 칼럼 | 이룸이비인후과의원',
        description:
            '수면 클리닉, 어지럼증·이명, 자율신경, 비염·축농증 수술 전문의 의학 칼럼 모음.',
        url: `${SITE_URL}/blog`,
        images: [
            {
                url: '/images/og/og-default.png',
                width: 1200,
                height: 630,
                alt: '이룸이비인후과의원 건강정보 칼럼',
            },
        ],
    },
};

export default function BlogPage() {
    const posts = getAllPosts();

    const blogJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${SITE_URL}/blog#webpage`,
                url: `${SITE_URL}/blog`,
                name: '건강정보 칼럼 | 이룸이비인후과의원',
                description:
                    '이룸이비인후과의원 전문의가 전하는 귀·코·목, 수면, 어지럼증, 자율신경 건강정보 전체 목록',
                isPartOf: { '@id': `${SITE_URL}/#clinic` },
                mainEntity: {
                    '@type': 'ItemList',
                    itemListElement: posts.map((post, idx) => ({
                        '@type': 'ListItem',
                        position: idx + 1,
                        url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
                        name: post.title,
                    })),
                },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
                    { '@type': 'ListItem', position: 2, name: '건강정보', item: `${SITE_URL}/blog` },
                ],
            },
        ],
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
            />

            {/* Hero Header */}
            <div className="relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg, #0F3D3E 0%, #0E7C86 50%, #0F3D3E 100%)' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
                    <div className="text-center">
                        <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20 shadow-lg">
                            <span className="text-sm font-bold text-white tracking-wide">👂 한동열 대표원장 의학 감수 칼럼 ({posts.length}편)</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black mb-6 text-white drop-shadow-lg">
                            건강정보 칼럼
                        </h1>
                        <p className="text-lg sm:text-xl text-teal-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow">
                            검증된 의학 지식으로 남양주 진접 지역 주민 여러분의 귀·코·목 건강을 지원합니다
                        </p>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
            </div>

            {/* 클러스터 카테고리 네비게이션 */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 mb-10">
                <nav aria-label="클리닉별 칼럼 분류" className="bg-white rounded-2xl shadow-md border border-slate-100 p-4 flex flex-wrap items-center justify-center gap-2.5">
                    <Link
                        href="/blog"
                        className="px-4 py-2 rounded-full text-sm font-bold text-white shadow-sm"
                        style={{ background: '#2BAAAD' }}
                    >
                        전체 ({posts.length})
                    </Link>
                    {PRIMARY_CLUSTER_KEYS.map((key) => {
                        const cluster = CLUSTERS[key];
                        const count = getPostsByCluster(key).length;
                        return (
                            <Link
                                key={key}
                                href={`/blog/category/${key}`}
                                className="px-4 py-2 rounded-full text-sm font-bold bg-slate-50 text-slate-700 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 transition-colors"
                            >
                                {cluster.emoji} {cluster.shortName} ({count})
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Blog Posts Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {posts.length === 0 ? (
                    <div className="text-center py-32">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-teal-50 mb-8 shadow-sm border border-teal-100">
                            <span className="text-5xl">📝</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">준비중입니다</h3>
                        <p className="text-gray-500 text-lg">곧 유익한 건강정보를 만나보실 수 있습니다.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => {
                            const cluster = CLUSTERS[post.cluster];
                            return (
                                <Link key={post.slug} href={`/blog/${encodeURIComponent(post.slug)}`} className="group">
                                    <article className="h-full bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 flex flex-col">
                                        <div className="relative h-52 w-full">
                                            <TypographicCover title={post.title} tags={[cluster.shortName]} slug={post.slug} />
                                            <div className="absolute bottom-4 right-4 z-10">
                                                <time dateTime={post.date} className="px-3 py-1 bg-black/40 backdrop-blur-md text-white rounded-full text-xs font-semibold">
                                                    {post.date}
                                                </time>
                                            </div>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <h2 className="text-lg font-black text-slate-900 mb-3 line-clamp-2 group-hover:text-teal-700 transition-colors leading-snug">
                                                {post.title}
                                            </h2>
                                            <p className="text-slate-600 text-sm mb-5 line-clamp-3 leading-relaxed flex-1">
                                                {post.description}
                                            </p>

                                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                                <span className="text-xs font-semibold text-slate-400">
                                                    약 {post.readingMinutes}분 읽기
                                                </span>
                                                <span className="text-teal-700 text-sm font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                                                    자세히 보기 →
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
