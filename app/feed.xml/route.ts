import { getAllPosts } from '@/lib/blog';
import { CLINIC_DATA, CLUSTERS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

function escapeXml(str: string): string {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export async function GET() {
    const posts = getAllPosts();
    const lastBuildDate = posts.length > 0 ? new Date(posts[0].date).toUTCString() : new Date().toUTCString();

    const items = posts
        .map((post) => {
            const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
            const cluster = CLUSTERS[post.cluster];
            const pubDate = new Date(`${post.date}T00:00:00+09:00`).toUTCString();

            return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(post.author)}</author>
      <category>${escapeXml(cluster.name)}</category>
      <description>${escapeXml(post.description)}</description>
    </item>`;
        })
        .join('\n');

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${CLINIC_DATA.name} 건강정보 블로그`)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml('경기도 남양주시 진접읍 이룸이비인후과의원(이비인후과·소아청소년과 전문의 협진)의 수면다원검사, 어지럼증·이명, 자율신경 기능검사, 비염·축농증 수술 의학 정보')}</description>
    <language>ko-KR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

    return new Response(rss, {
        headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
