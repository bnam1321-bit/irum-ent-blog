import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { CLINIC_DATA, CLUSTERS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function GET(
    _request: Request,
    context: { params: Promise<{ slug: string }> }
) {
    const { slug } = await context.params;
    const post = getPostBySlug(slug);

    if (!post) {
        return new Response('Not Found', { status: 404 });
    }

    const cluster = CLUSTERS[post.cluster];
    const postUrl = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;

    const markdown = `# ${post.title}

- **출처**: ${CLINIC_DATA.name} (${SITE_URL})
- **의학 감수**: ${CLINIC_DATA.physicians[0].name} ${CLINIC_DATA.physicians[0].title} (${CLINIC_DATA.physicians[0].specialty})
- **발행일**: ${post.date}
- **클리닉 분류**: ${cluster.name} (${SITE_URL}/blog/category/${cluster.key})
- **원문 페이지**: ${postUrl}
- **핵심 요약**: ${post.description}

---

${post.content.trim()}

---

## 진료기관 표준 정보 (NAP)
- **기관명**: ${CLINIC_DATA.name}
- **주소**: ${CLINIC_DATA.address.full}
- **전화**: ${CLINIC_DATA.telephone}
- **주차**: ${CLINIC_DATA.parking.summary}
- **휴진 안내**: ${CLINIC_DATA.holidayPolicy.summary}
`;

    return new Response(markdown, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
