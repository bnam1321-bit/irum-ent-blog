import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { PRIMARY_CLUSTER_KEYS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();
    const latestPostDate = posts.length > 0 ? new Date(posts[0].date) : new Date();

    const clusterHubs = PRIMARY_CLUSTER_KEYS.map((key) => ({
        url: `${SITE_URL}/blog/category/${key}`,
        lastModified: latestPostDate,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }));

    const blogPosts = posts.map((post) => ({
        url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    return [
        {
            url: SITE_URL,
            lastModified: latestPostDate,
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${SITE_URL}/services`,
            lastModified: latestPostDate,
            changeFrequency: 'monthly',
            priority: 0.95,
        },
        {
            url: `${SITE_URL}/blog`,
            lastModified: latestPostDate,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        ...clusterHubs,
        {
            url: `${SITE_URL}/llms.txt`,
            lastModified: latestPostDate,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: `${SITE_URL}/feed.xml`,
            lastModified: latestPostDate,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        ...blogPosts,
    ];
}
