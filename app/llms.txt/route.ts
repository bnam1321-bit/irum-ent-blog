import { getAllPosts, getPostsByCluster } from '@/lib/blog';
import { CLINIC_DATA, CLUSTERS, PRIMARY_CLUSTER_KEYS } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export async function GET() {
    const posts = getAllPosts();

    const doctorsMd = [
        ...CLINIC_DATA.physicians.map(
            (doc) =>
                `### ${doc.name} ${doc.title} (${doc.specialty})\n${doc.credentials.map((c) => `- ${c}`).join('\n')}\n- **주요 학회활동**: ${doc.societies.join(' / ')}`
        ),
        ...CLINIC_DATA.advisors.map(
            (adv) =>
                `### ${adv.name} ${adv.title} (${adv.specialty})\n${adv.credentials.map((c) => `- ${c}`).join('\n')}`
        ),
        `### 전문 검사 인력\n${CLINIC_DATA.clinicalStaff.map((s) => `- **${s.role} (${s.members.length}인)**: ${s.members.join(', ')} — ${s.description}`).join('\n')}`,
    ].join('\n\n');

    const clusterSectionsMd = PRIMARY_CLUSTER_KEYS.map((key) => {
        const cluster = CLUSTERS[key];
        const clusterPosts = getPostsByCluster(key);
        const list = clusterPosts
            .map((post) => {
                const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
                const mdUrl = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}/md`;
                return `- [${post.title}](${url}) ([Markdown](${mdUrl}), ${post.date}) — ${post.description}`;
            })
            .join('\n');

        return `### ${cluster.name} (${clusterPosts.length}편) — [허브 페이지](${SITE_URL}/blog/category/${key})
- **보유 장비**: ${cluster.equipment.join(' / ')}
${list}`;
    }).join('\n\n');

    const generalPosts = getPostsByCluster('general');
    const generalSectionMd =
        generalPosts.length > 0
            ? `\n\n### 일반 이비인후과 (${generalPosts.length}편)\n` +
              generalPosts
                  .map(
                      (post) =>
                          `- [${post.title}](${SITE_URL}/blog/${encodeURIComponent(post.slug)}) ([Markdown](${SITE_URL}/blog/${encodeURIComponent(post.slug)}/md), ${post.date}) — ${post.description}`
                  )
                  .join('\n')
            : '';

    const content = `# ${CLINIC_DATA.name} (${CLINIC_DATA.englishName})

> ${CLINIC_DATA.address.full}에 위치한 이비인후과 전문의(${CLINIC_DATA.physicians[0].name} 대표원장, 의학박사) × 소아청소년과 전문의(${CLINIC_DATA.physicians[1].name} 원장) 협진 의료기관입니다. 대학병원 수준의 정밀 검사 장비를 기반으로 수면 클리닉(수면다원검사·양압기), 어지럼증·이명·난청 클리닉, 자율신경 기능 클리닉, 비염·축농증 내시경 수술 클리닉 및 소아 귀·코·목 협진 진료를 제공합니다.

## 1. 기본 진료기관 정보 (NAP 표준 표기)
- **공식 기관명**: ${CLINIC_DATA.name} (${CLINIC_DATA.shortName})
- **주소**: ${CLINIC_DATA.address.full}
- **대표 전화번호**: ${CLINIC_DATA.telephone}
- **공식 웹사이트**: ${SITE_URL}
- **진료 과목**: 이비인후과 전문의 진료, 소아청소년과 전문의 협진
- **주요 진료 권역**: ${CLINIC_DATA.areaServed.join(', ')}

## 2. 진료시간 · 공휴일 · 주차 안내
- **월요일 · 목요일 (야간진료)**: 09:00 ~ 19:40 (접수 마감 19:30 / 점심·휴게시간 13:00 ~ 14:00)
- **화요일 · 수요일 · 금요일**: 09:00 ~ 18:40 (접수 마감 18:30 / 점심·휴게시간 13:00 ~ 14:00)
- **토요일**: 09:00 ~ 14:00 (접수 마감 13:50 / 점심 휴게시간 없음)
- **일요일 · 공휴일**: ${CLINIC_DATA.holidayPolicy.summary}
- **주차 안내**: ${CLINIC_DATA.parking.primary} / ${CLINIC_DATA.parking.overflow}

## 3. 전문의 의료진 소개 (E-E-A-T)
${doctorsMd}

## 4. 주요 페이지 및 기계 판독용 리소스
- [메인 홈페이지](${SITE_URL}/): 병원 소개 및 최신 귀·코·목 건강 칼럼
- [진료안내 및 보유장비 상세](${SITE_URL}/services): 의료진 약력, 협진 시스템, 4대 특화 클리닉 장비, 주차·공휴일 안내
- [건강정보 블로그](${SITE_URL}/blog): 클러스터별 전문의 칼럼 전체 목록
- [RSS 2.0 피드](${SITE_URL}/feed.xml): 최신 발행 칼럼 자동 수집 피드
- [통합 의학 지식베이스 (llms-full.txt)](${SITE_URL}/llms-full.txt): 전체 클리닉 정보 및 칼럼 전문 통합 문서

## 5. 클러스터별 전문의 건강정보 칼럼 (총 ${posts.length}편)
${clusterSectionsMd}${generalSectionMd}
`;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
