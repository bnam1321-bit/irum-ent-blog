import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ClusterKey, CLUSTERS } from './clinic';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export type FaqItem = {
    question: string;
    answer: string;
};

export type HeadingItem = {
    id: string;
    text: string;
};

export type Post = {
    slug: string;
    title: string;
    date: string;
    description: string;
    tags: string[];
    author: string;
    content: string;
    cluster: ClusterKey;
    tldr: string[];
    faqs: FaqItem[];
    headings: HeadingItem[];
    readingMinutes: number;
};

export function inferCluster(tags: string[], title: string): ClusterKey {
    const tagStr = (tags || []).join(' ');
    if (tagStr.includes('수면클리닉')) return 'sleep';
    if (tagStr.includes('어지럼증이명클리닉')) return 'dizziness';
    if (tagStr.includes('자율신경클리닉')) return 'autonomic';
    if (tagStr.includes('코부비동수술클리닉')) return 'surgery';

    const joined = `${tagStr} ${title}`.toLowerCase();
    if (/수면|코골이|양압기|sonata|prisma|불면|기면|몽유|렘수면|하지불안|이갈이|구강호흡|uars/.test(joined)) {
        return 'sleep';
    }
    if (/어지럼|이명|난청|이석증|bppv|메니에르|전정|vng|sbt-390|보청기|균형|편두통/.test(joined)) {
        return 'dizziness';
    }
    if (/자율신경|aft-800|기립성|실신|pots|만성\s*피로|매핵기|브레인\s*포그|갱년기|번아웃|체온|소화불량|과민성/.test(joined)) {
        return 'autonomic';
    }
    if (/비염|축농증|부비동|비중격|물혹|코폴립|코피|후각|비밸브|코막힘|osseouno|shaver|후비루|구취|편도결석|빈코|코\s*성형|상악동/.test(joined)) {
        return 'surgery';
    }
    return 'general';
}

export function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .trim()
        .replace(/\s+/g, '-');
}

/**
 * 마크다운 본문에서 H2 목차(Table of Contents) 추출
 */
export function extractHeadings(markdown: string): HeadingItem[] {
    const headings: HeadingItem[] = [];
    const seen = new Map<string, number>();
    const lines = markdown.split(/\r?\n/);

    for (const line of lines) {
        const match = line.trim().match(/^##\s+(.+)$/);
        if (match) {
            const text = match[1].replace(/\*\*(.*?)\*\*/g, '$1').trim();
            if (!text) continue;
            const baseId = slugifyHeading(text) || `section-${headings.length + 1}`;
            const count = seen.get(baseId) || 0;
            seen.set(baseId, count + 1);
            const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
            headings.push({ id, text });
        }
    }
    return headings;
}

/**
 * 마크다운 본문에서 핵심 요약(TL;DR) 글머리표 추출
 */
export function extractTldr(markdown: string): string[] {
    const lines = markdown.split(/\r?\n/);
    const bullets: string[] = [];
    let started = false;

    for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('## ')) {
            if (started) break;
            continue;
        }
        const bulletMatch = trimmed.match(/^[*-]\s+(.+)$/);
        if (bulletMatch) {
            started = true;
            const cleanBullet = bulletMatch[1]
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/`(.*?)`/g, '$1')
                .trim();
            if (cleanBullet) bullets.push(cleanBullet);
        } else if (started && trimmed !== '') {
            break;
        }
    }
    return bullets;
}

/**
 * 마크다운 본문에서 요약 설명(description) 자동 추출
 */
export function extractSummary(markdown: string, fallbackTitle: string): string {
    const tldr = extractTldr(markdown);
    if (tldr.length > 0) {
        const joined = tldr.slice(0, 2).join(' ');
        return joined.length > 160 ? `${joined.substring(0, 157)}...` : joined;
    }

    const lines = markdown.split(/\r?\n/);
    for (const line of lines) {
        const trimmed = line.trim();
        if (
            !trimmed ||
            trimmed.startsWith('#') ||
            trimmed.startsWith('*') ||
            trimmed.startsWith('-') ||
            trimmed.startsWith('>') ||
            trimmed.startsWith('🏥')
        ) {
            continue;
        }
        const clean = trimmed.replace(/\*\*(.*?)\*\*/g, '$1').trim();
        if (clean.length >= 40) {
            return clean.length > 160 ? `${clean.substring(0, 157)}...` : clean;
        }
    }

    return fallbackTitle;
}

/**
 * 마크다운 본문에서 FAQ(Q&A) 항목을 추출하여 Schema.org FAQPage 생성에 활용
 */
export function extractFaqs(markdown: string): FaqItem[] {
    const faqs: FaqItem[] = [];
    const lines = markdown.split(/\r?\n/);

    let currentQ = '';
    let currentA: string[] = [];

    const flush = () => {
        if (currentQ && currentA.length > 0) {
            const answerText = currentA
                .join(' ')
                .replace(/^(?:A\d*[\s.:：-]+|답변[\s.:：-]+)/i, '')
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .trim();
            if (answerText) {
                faqs.push({
                    question: currentQ,
                    answer: answerText,
                });
            }
        }
        currentQ = '';
        currentA = [];
    };

    for (const line of lines) {
        const trimmed = line.trim();

        if (trimmed.startsWith('🏥') || trimmed.startsWith('> 💡')) {
            flush();
            break;
        }

        const qMatch =
            trimmed.match(/^\*\*Q\d*[\s.:：-]+(.+?)\*\*(.*)$/i) ||
            trimmed.match(/^#{2,4}\s*Q\d*[\s.:：-]+(.+)$/i) ||
            trimmed.match(/^Q\d+[\s.:：-]+(.+\?)$/i);

        if (qMatch) {
            flush();
            currentQ = qMatch[1].replace(/\*\*/g, '').trim();
            const trailing = (qMatch[2] || '').trim();
            if (trailing) {
                currentA.push(trailing);
            }
            continue;
        }

        if (currentQ) {
            if (trimmed.startsWith('## ')) {
                flush();
                continue;
            }
            if (trimmed !== '') {
                currentA.push(trimmed);
            }
        }
    }

    flush();
    return faqs;
}

function parsePostFile(slug: string, fileContents: string): Post {
    const { data, content } = matter(fileContents);
    const title = data.title || '제목 없음';
    const rawDesc = data.description || '';
    const description =
        !rawDesc || rawDesc.trim() === title.trim()
            ? extractSummary(content, title)
            : rawDesc;

    const tags = Array.isArray(data.tags) ? data.tags : [];
    const cluster = inferCluster(tags, title);
    const tldr = extractTldr(content);
    const faqs = extractFaqs(content);
    const headings = extractHeadings(content);
    const charCount = content.replace(/\s+/g, '').length;
    const readingMinutes = Math.max(2, Math.round(charCount / 550));

    return {
        slug,
        content,
        title,
        date: data.date || new Date().toISOString().split('T')[0],
        description,
        tags: tags.length > 0 ? tags : ['남양주이비인후과', '진접이비인후과', '이룸이비인후과의원', CLUSTERS[cluster].tagName],
        author: data.author || '한동열 대표원장 (이룸이비인후과의원)',
        cluster,
        tldr,
        faqs,
        headings,
        readingMinutes,
    };
}

export function getAllPosts(): Post[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));
    const allPostsData = fileNames.map((fileName) => {
        const slug = fileName.replace(/\.md$/, '');
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        return parsePostFile(slug, fileContents);
    });

    return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostsByCluster(cluster: ClusterKey): Post[] {
    return getAllPosts().filter((post) => post.cluster === cluster);
}

export function getPostBySlug(slug: string): Post | null {
    try {
        const decodedSlug = decodeURIComponent(slug);
        const fullPath = path.join(postsDirectory, `${decodedSlug}.md`);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        return parsePostFile(decodedSlug, fileContents);
    } catch (_err) {
        return null;
    }
}

/**
 * 같은 클러스터 및 키워드 유사도 기반으로 관련 글 추천 (내부 링크 강화)
 */
export function getRelatedPosts(currentPost: Post, limit = 4): Post[] {
    const all = getAllPosts().filter((p) => p.slug !== currentPost.slug);
    const titleTokens = new Set(
        currentPost.title
            .replace(/[^\p{L}\p{N}\s]/gu, ' ')
            .split(/\s+/)
            .filter((t) => t.length >= 2)
    );

    const scored = all.map((candidate) => {
        let score = 0;
        if (candidate.cluster === currentPost.cluster) score += 10;
        const candTokens = candidate.title
            .replace(/[^\p{L}\p{N}\s]/gu, ' ')
            .split(/\s+/)
            .filter((t) => t.length >= 2);
        for (const tok of candTokens) {
            if (titleTokens.has(tok)) score += 3;
        }
        return { post: candidate, score };
    });

    scored.sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1));
    return scored.slice(0, limit).map((s) => s.post);
}
