import { getPostBySlug, getAllPosts, getRelatedPosts, slugifyHeading } from '@/lib/blog';
import { CLINIC_DATA, CLUSTERS } from '@/lib/clinic';
import { CLINIC_NAME, SITE_URL } from '@/lib/constants';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        return {
            title: '페이지를 찾을 수 없습니다.',
        };
    }

    const encodedSlug = encodeURIComponent(post.slug);
    const canonicalUrl = `${SITE_URL}/blog/${encodedSlug}`;
    const cluster = CLUSTERS[post.cluster];
    const ogImage =
        post.cluster === 'general'
            ? '/images/og/og-default.png'
            : `/images/og/og-${post.cluster}.png`;

    return {
        title: post.title,
        description: post.description,
        keywords: [
            ...post.tags,
            ...cluster.keywords,
            CLINIC_NAME,
            CLINIC_DATA.name,
            '남양주이비인후과',
            '진접이비인후과',
        ],
        alternates: {
            canonical: canonicalUrl,
            types: {
                'text/markdown': `${canonicalUrl}/md`,
            },
        },
        openGraph: {
            title: post.title,
            description: post.description,
            type: 'article',
            locale: 'ko_KR',
            publishedTime: post.date,
            url: canonicalUrl,
            siteName: CLINIC_DATA.name,
            authors: [`${CLINIC_DATA.physicians[0].name} 대표원장`],
            section: cluster.name,
            tags: post.tags,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.description,
            images: [ogImage],
        },
    };
}

function getNodeText(node: React.ReactNode): string {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(getNodeText).join('');
    if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
        return getNodeText(node.props.children);
    }
    return '';
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const cluster = CLUSTERS[post.cluster];
    const relatedPosts = getRelatedPosts(post, 4);
    const encodedSlug = encodeURIComponent(post.slug);
    const postUrl = `${SITE_URL}/blog/${encodedSlug}`;
    const ogImage =
        post.cluster === 'general'
            ? `${SITE_URL}/images/og/og-default.png`
            : `${SITE_URL}/images/og/og-${post.cluster}.png`;
    const primaryDoctor = CLINIC_DATA.physicians[0];

    // JSON-LD 구조화 데이터 (BlogPosting + MedicalWebPage + Physician E-E-A-T + BreadcrumbList + FAQPage)
    const graphItems: Record<string, unknown>[] = [
        {
            '@type': ['BlogPosting', 'MedicalWebPage'],
            '@id': `${postUrl}#article`,
            mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': postUrl,
            },
            headline: post.title,
            description: post.description,
            image: ogImage,
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: 'ko-KR',
            articleSection: cluster.name,
            keywords: (post.tags || []).join(', '),
            author: {
                '@type': 'Physician',
                '@id': `${SITE_URL}/#${primaryDoctor.id}`,
                name: `${primaryDoctor.name} ${primaryDoctor.title}`,
                jobTitle: primaryDoctor.specialty,
                medicalSpecialty: primaryDoctor.schemaSpecialty,
                worksFor: { '@id': `${SITE_URL}/#clinic` },
            },
            reviewedBy: {
                '@type': 'Physician',
                '@id': `${SITE_URL}/#${primaryDoctor.id}`,
                name: `${primaryDoctor.name} ${primaryDoctor.title}`,
                jobTitle: primaryDoctor.specialty,
            },
            publisher: {
                '@type': 'MedicalClinic',
                '@id': `${SITE_URL}/#clinic`,
                name: CLINIC_DATA.name,
                url: SITE_URL,
            },
            isPartOf: {
                '@type': 'CollectionPage',
                '@id': `${SITE_URL}/blog/category/${cluster.key}#webpage`,
                name: cluster.name,
                url: `${SITE_URL}/blog/category/${cluster.key}`,
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': `${postUrl}#breadcrumb`,
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: '건강정보', item: `${SITE_URL}/blog` },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: cluster.shortName,
                    item: `${SITE_URL}/blog/category/${cluster.key}`,
                },
                { '@type': 'ListItem', position: 4, name: post.title, item: postUrl },
            ],
        },
    ];

    if (post.faqs && post.faqs.length > 0) {
        graphItems.push({
            '@type': 'FAQPage',
            '@id': `${postUrl}#faq`,
            mainEntity: post.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        });
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': graphItems,
    };

    // H2 ID 매핑용 카운터 (목차 링크와 본문 H2 1:1 매칭)
    const headingCounts = new Map<string, number>();

    return (
        <div className="min-h-screen gradient-bg">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Breadcrumb Navigation */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
                    <nav aria-label="현재 위치" className="text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-1.5">
                        <Link href="/" className="hover:text-teal-700 transition-colors">홈</Link>
                        <span>/</span>
                        <Link href="/blog" className="hover:text-teal-700 transition-colors">건강정보</Link>
                        <span>/</span>
                        <Link href={`/blog/category/${cluster.key}`} className="font-semibold text-teal-700 hover:underline">
                            {cluster.shortName}
                        </Link>
                    </nav>
                    <Link href="/blog" className="inline-flex items-center text-xs sm:text-sm text-slate-600 hover:text-teal-700 transition-colors">
                        ← 목록으로
                    </Link>
                </div>
            </div>

            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" itemScope itemType="https://schema.org/MedicalWebPage">
                {/* Article Header */}
                <header className="mb-10">
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                        <Link
                            href={`/blog/category/${cluster.key}`}
                            className="px-4 py-1.5 text-white rounded-full text-sm font-bold shadow-sm hover:opacity-90 transition-opacity"
                            style={{ background: cluster.accentColor }}
                        >
                            {cluster.emoji} {cluster.shortName}
                        </Link>
                        <time dateTime={post.date} className="text-gray-500 text-sm flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {post.date}
                        </time>
                        <span className="text-gray-400 text-sm">· 약 {post.readingMinutes}분 읽기</span>
                    </div>

                    <h1 itemProp="headline" className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight mb-6 break-keep">
                        {post.title}
                    </h1>

                    {/* E-E-A-T Medical Reviewer Strip */}
                    <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 mb-6 text-sm">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full text-lg" style={{ background: '#E8F6F6' }}>
                            🩺
                        </span>
                        <div className="flex-1 min-w-[200px]">
                            <p className="font-bold text-slate-900">
                                의학 감수: {primaryDoctor.name} {primaryDoctor.title} ({primaryDoctor.specialty})
                            </p>
                            <p className="text-xs text-slate-500">
                                고려대학교의료원 임상강사·외래교수 역임 · {CLINIC_DATA.name}
                            </p>
                        </div>
                        <Link href="/services#doctors" className="text-xs font-bold text-teal-700 hover:underline">
                            의료진 약력 보기 →
                        </Link>
                    </div>

                    {post.description && post.description !== post.title && (
                        <p itemProp="description" className="text-lg sm:text-xl leading-relaxed border-l-4 pl-5 py-2" style={{ color: '#7A6E62', borderColor: '#2BAAAD' }}>
                            {post.description}
                        </p>
                    )}
                </header>

                {/* Table of Contents (목차 — UX + Google 점프 링크 + LLM 섹션 구조 파악) */}
                {post.headings.length >= 2 && (
                    <nav aria-label="본문 목차" className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 shadow-sm">
                        <p className="text-sm font-black text-slate-800 mb-3">📑 이 글의 목차</p>
                        <ol className="space-y-1.5 text-sm text-slate-600 list-decimal list-inside">
                            {post.headings.map((h) => (
                                <li key={h.id}>
                                    <a href={`#${h.id}`} className="hover:text-teal-700 hover:underline transition-colors">
                                        {h.text}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}

                {/* Article Content */}
                <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 mb-10">
                    <div
                        itemProp="mainContentOfPage"
                        className="prose prose-lg prose-teal max-w-none
                        prose-headings:font-bold prose-headings:text-slate-900
                        prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-slate-200
                        prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                        prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-6
                        prose-a:text-teal-700 prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-slate-900 prose-strong:font-bold
                        prose-ul:my-6 prose-li:my-2
                        prose-code:bg-slate-50 prose-code:text-teal-800 prose-code:px-2 prose-code:py-1 prose-code:rounded
                        prose-blockquote:bg-teal-50 prose-blockquote:border-l-4 prose-blockquote:border-teal-500 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-slate-700 prose-blockquote:my-8
                    "
                    >
                        <ReactMarkdown
                            components={{
                                h1: ({ children }) => (
                                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-6 pb-3 border-b border-slate-200">
                                        {children}
                                    </h2>
                                ),
                                h2: ({ children }) => {
                                    const text = getNodeText(children).trim();
                                    const baseId = slugifyHeading(text) || 'section';
                                    const count = headingCounts.get(baseId) || 0;
                                    headingCounts.set(baseId, count + 1);
                                    const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
                                    return (
                                        <h2 id={id} className="scroll-mt-24">
                                            {children}
                                        </h2>
                                    );
                                },
                            }}
                        >
                            {post.content}
                        </ReactMarkdown>
                    </div>
                </div>

                {/* 관련 클리닉 장비 안내 CTA (내부 링크: Blog -> Services) */}
                <section aria-label="관련 클리닉 장비 안내" className="rounded-3xl p-6 sm:p-8 mb-10 border bg-white shadow-sm" style={{ borderColor: '#E8E2DA' }}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <span
                                className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2"
                                style={{ background: cluster.bgColor, color: cluster.accentColor }}
                            >
                                {cluster.emoji} {cluster.name}
                            </span>
                            <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-1">
                                관련 정밀 검사 및 보유 장비 상세 안내
                            </h2>
                            <p className="text-sm text-slate-600">{cluster.summary}</p>
                        </div>
                        <Link
                            href={cluster.serviceAnchor}
                            className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-90 transition-opacity"
                            style={{ background: cluster.accentColor }}
                        >
                            장비·진료안내 보기 →
                        </Link>
                    </div>
                </section>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="mb-10">
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={`/blog/category/${cluster.key}`}
                                className="px-4 py-2 rounded-full text-sm font-bold text-white shadow-sm"
                                style={{ background: cluster.accentColor }}
                            >
                                #{cluster.tagName}
                            </Link>
                            {post.tags
                                .filter((tag) => tag !== cluster.tagName)
                                .map((tag, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                        </div>
                    </div>
                )}

                {/* 관련 글 추천 (Topic Cluster 내부 링크 강화) */}
                {relatedPosts.length > 0 && (
                    <section aria-label="함께 읽으면 좋은 건강정보" className="mb-12">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                                함께 읽으면 좋은 {cluster.shortName} 칼럼
                            </h2>
                            <Link href={`/blog/category/${cluster.key}`} className="text-sm font-bold text-teal-700 hover:underline">
                                전체 보기 →
                            </Link>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {relatedPosts.map((rel) => (
                                <Link
                                    key={rel.slug}
                                    href={`/blog/${encodeURIComponent(rel.slug)}`}
                                    className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-md transition-all"
                                >
                                    <span className="text-xs font-bold text-teal-700 block mb-1.5">
                                        {CLUSTERS[rel.cluster].shortName} · {rel.date}
                                    </span>
                                    <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 mb-2">
                                        {rel.title}
                                    </h3>
                                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                        {rel.description}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Author & Clinic Info (E-E-A-T + 주차/공휴일 안내) */}
                <div className="rounded-3xl p-8 sm:p-10 mb-8 border" style={{ background: '#FAFAF8', borderColor: '#E8E2DA' }}>
                    <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold shadow-sm shrink-0" style={{ background: '#E8F6F6' }}>
                            👂
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                {CLINIC_DATA.name} · {primaryDoctor.name} {primaryDoctor.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {primaryDoctor.specialty} | 이비인후과·소아청소년과 전문의 협진
                            </p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-6">
                        본 콘텐츠는 의료법 제56조를 준수하며, 검증된 의학 정보를 바탕으로 전문의 감수를 거쳐 작성되었습니다.
                        정확한 진단과 치료를 위해서는 반드시 전문의와 상담하시기 바랍니다.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                        <div>
                            <strong className="text-slate-900">📍 주소:</strong> {CLINIC_DATA.address.short}
                        </div>
                        <div>
                            <strong className="text-slate-900">📞 전화:</strong>{' '}
                            <a href={`tel:${CLINIC_DATA.telephone}`} className="text-teal-700 font-semibold hover:underline">
                                {CLINIC_DATA.telephone}
                            </a>
                        </div>
                        <div>
                            <strong className="text-slate-900">🅿️ 주차:</strong> {CLINIC_DATA.parking.summary}
                        </div>
                        <div>
                            <strong className="text-slate-900">📅 휴진:</strong> {CLINIC_DATA.holidayPolicy.summary}
                        </div>
                    </div>
                </div>
            </article>
        </div>
    );
}
