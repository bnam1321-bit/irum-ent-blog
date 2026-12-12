import { getPostsByCluster } from '@/lib/blog';
import { ClusterKey, CLUSTERS, PRIMARY_CLUSTER_KEYS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TypographicCover from '@/app/components/TypographicCover';

type Props = {
    params: Promise<{ cluster: string }>;
};

const ALL_CLUSTER_KEYS: ClusterKey[] = ['sleep', 'dizziness', 'autonomic', 'surgery', 'general'];

export async function generateStaticParams() {
    return ALL_CLUSTER_KEYS.map((cluster) => ({ cluster }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { cluster } = await params;
    const def = CLUSTERS[cluster as ClusterKey];

    if (!def) {
        return { title: '카테고리를 찾을 수 없습니다.' };
    }

    const ogImage =
        def.key === 'general' ? '/images/og/og-default.png' : `/images/og/og-${def.key}.png`;

    return {
        title: `${def.name} 건강정보`,
        description: def.description,
        keywords: [...def.keywords, '이룸이비인후과의원', '남양주 이비인후과', '진접 이비인후과'],
        alternates: {
            canonical: `${SITE_URL}/blog/category/${def.key}`,
        },
        openGraph: {
            title: `${def.name} | 이룸이비인후과의원`,
            description: def.description,
            url: `${SITE_URL}/blog/category/${def.key}`,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: `${def.name} | 이룸이비인후과의원`,
                },
            ],
        },
    };
}

export default async function ClusterCategoryPage({ params }: Props) {
    const { cluster } = await params;
    const def = CLUSTERS[cluster as ClusterKey];

    if (!def) {
        notFound();
    }

    const posts = getPostsByCluster(def.key);
    const pageUrl = `${SITE_URL}/blog/category/${def.key}`;

    const categoryJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${pageUrl}#webpage`,
                url: pageUrl,
                name: `${def.name} 건강정보 | 이룸이비인후과의원`,
                description: def.description,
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
                    { '@type': 'ListItem', position: 3, name: def.name, item: pageUrl },
                ],
            },
        ],
    };

    return (
        <div className="min-h-screen" style={{ background: '#FAFAF8' }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryJsonLd) }}
            />

            {/* Header */}
            <div className="pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-100">
                <div className="max-w-5xl mx-auto">
                    {/* Breadcrumb */}
                    <nav aria-label="경로" className="text-xs text-slate-500 mb-6 flex items-center gap-2">
                        <Link href="/" className="hover:text-teal-700">홈</Link>
                        <span>/</span>
                        <Link href="/blog" className="hover:text-teal-700">건강정보</Link>
                        <span>/</span>
                        <span className="font-semibold text-slate-700">{def.shortName}</span>
                    </nav>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-4"
                        style={{ background: def.bgColor, color: def.accentColor }}
                    >
                        {def.emoji} {def.name} ({posts.length}편)
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: '#4A3728' }}>
                        {def.name} 전문의 의학 가이드
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-6">
                        {def.summary}
                    </p>

                    {/* 보유 장비 요약 + 진료안내 연계 */}
                    <div className="p-5 rounded-2xl bg-[#FAFAF8] border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold text-slate-500 mb-1.5">이룸이비인후과의원 관련 정밀 장비</p>
                            <ul className="space-y-1 text-sm text-slate-700 font-medium">
                                {def.equipment.map((eq) => (
                                    <li key={eq}>• {eq}</li>
                                ))}
                            </ul>
                        </div>
                        <Link
                            href={def.serviceAnchor}
                            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                            style={{ background: def.accentColor }}
                        >
                            장비 상세 스펙 보기 →
                        </Link>
                    </div>
                </div>
            </div>

            {/* 클러스터 탭 */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
                <div className="flex flex-wrap gap-2">
                    <Link
                        href="/blog"
                        className="px-4 py-2 rounded-full text-sm font-bold bg-white text-slate-600 border border-slate-200 hover:border-teal-500 hover:text-teal-700"
                    >
                        전체 글 보기
                    </Link>
                    {PRIMARY_CLUSTER_KEYS.map((key) => {
                        const item = CLUSTERS[key];
                        const active = key === def.key;
                        return (
                            <Link
                                key={key}
                                href={`/blog/category/${key}`}
                                className={`px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                                    active
                                        ? 'text-white border-transparent shadow-sm'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-teal-500 hover:text-teal-700'
                                }`}
                                style={active ? { background: item.accentColor } : {}}
                            >
                                {item.emoji} {item.shortName}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* 포스트 그리드 */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${encodeURIComponent(post.slug)}`} className="group">
                            <article className="h-full bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 flex flex-col">
                                <div className="relative h-52 w-full">
                                    <TypographicCover title={post.title} tags={[def.shortName]} slug={post.slug} />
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
                                        <span className="text-xs text-slate-400 font-medium">약 {post.readingMinutes}분 읽기</span>
                                        <span className="text-sm font-bold" style={{ color: def.accentColor }}>
                                            자세히 보기 →
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
