const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { format } = require('date-fns');
const { SYSTEM_PROMPT, buildUserPrompt, CLINIC_INFO, validateOutput } = require('./prompts');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const CLUSTER_TAG_MAP = {
    sleep: '수면클리닉',
    dizziness: '어지럼증이명클리닉',
    autonomic: '자율신경클리닉',
    surgery: '코부비동수술클리닉',
};

function resolveClusterTag(rawCluster) {
    const text = (rawCluster || '').toLowerCase();
    if (text.includes('수면') || text.includes('sleep')) return CLUSTER_TAG_MAP.sleep;
    if (text.includes('어지럼') || text.includes('이명') || text.includes('dizziness')) return CLUSTER_TAG_MAP.dizziness;
    if (text.includes('자율신경') || text.includes('autonomic')) return CLUSTER_TAG_MAP.autonomic;
    return CLUSTER_TAG_MAP.surgery;
}

async function generatePost() {
    console.log('🤖 이룸이비인후과의원 GEO v3.0 엔진 가동 중 (Gemini 2.5)...');

    if (!process.env.GOOGLE_API_KEY) {
        console.error('❌ GOOGLE_API_KEY가 없습니다. .env 파일을 확인해주세요.');
        process.exit(1);
    }

    // 1. 기존 글 확인 (중복 방지)
    const postsDir = path.join(__dirname, '../content/posts');
    const existingTitles = [];
    const existingSlugs = [];

    if (fs.existsSync(postsDir)) {
        const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md')).sort();
        files.forEach((file) => {
            existingSlugs.push(file.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, ''));
            const content = fs.readFileSync(path.join(postsDir, file), 'utf-8');
            const match = content.match(/title:\s*["']?(.*?)["']?\r?\n/);
            if (match) {
                existingTitles.push(match[1]);
            }
        });
    }

    console.log(`📚 기존 작성된 글: ${existingTitles.length}개`);

    let topic = '';
    let cluster = '';
    let targetKeyword = '';
    let slug = '';

    // 2. 중복 없는 주제 선정 (GEO v3.0)
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        const topicPrompt = `
당신은 이비인후과 병원 GEO(Generative Engine Optimization) 전문가입니다.

[이미 발행된 기존 주제 목록 — 이와 중복되거나 유사한 주제는 절대 피하세요]
${JSON.stringify(existingTitles)}

[이미 사용된 슬러그 목록]
${JSON.stringify(existingSlugs)}

환자들이 실제로 검색할 만한 완전히 새로운 건강정보 주제 1개를 선정하세요.
반드시 아래 4개 클러스터 중 하나를 선택하고, 확인된 보유 장비와만 연계하세요:
- 수면 클리닉 (Sonata Wireless 65채널 병원 내 표준 수면다원검사, Prisma Smart Max 양압기)
- 어지럼증·이명 클리닉 (SBT-390 발란싱 캣, VNG 비디오 안진검사, 보청기)
- 자율신경 클리닉 (AFT-800 자율신경 기능 정밀 검사)
- 코·부비동 수술 클리닉 (OSSEOUNO Shaver System — 비염, 축농증, 비용종, 비중격만곡증, 코골이 수술)

[엄격 금지 주제]
- 집에서 하는 간이 수면다원검사, 이관풍선확장술(BET), 후비신경 절제술, 편도/아데노이드 수술, 연하곤란 수술, 미용 코성형
- 기존에 다룬 주제(이갈이, 구강호흡, UARS, 이석증 기본, 메니에르 기본 등)의 단순 반복 금지

[제목 규칙]
- topic은 28~48자 이내의 명확하고 신뢰감 있는 전문의 제목으로 작성 (과장·느낌표 남용 금지).
- slug는 3~5단어 영문 소문자와 하이픈(-)으로 구성 (예: "allergic-rhinitis-sleep-quality").

순수 JSON만 출력하세요:
{"topic": "...", "cluster": "수면클리닉|어지럼증이명클리닉|자율신경클리닉|코부비동수술클리닉", "targetKeyword": "...", "slug": "..."}
        `;

        const result = await model.generateContent(topicPrompt);
        const responseText = result.response.text().trim().replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(responseText);
        topic = (parsed.topic || '').trim();
        cluster = resolveClusterTag(parsed.cluster);
        targetKeyword = (parsed.targetKeyword || '').trim();
        slug = (parsed.slug || '').trim();
        console.log(`💡 선정된 주제: [${topic}] (${cluster})`);
    } catch (e) {
        console.log('⚠️ 주제 생성 실패, 기본 리스트 사용:', e.message);
        const fallback = [
            {
                topic: '수면다원검사 전 준비사항과 건강보험 적용 기준 안내',
                cluster: '수면클리닉',
                targetKeyword: '남양주 수면다원검사 보험',
                slug: 'sleep-study-preparation-insurance-guide',
            },
            {
                topic: '어지럼증 검사(VNG·SBT-390) 차이와 진단 과정',
                cluster: '어지럼증이명클리닉',
                targetKeyword: '남양주 어지럼증 검사',
                slug: 'dizziness-vng-sbt390-comparison-guide',
            },
        ];
        const item = fallback[Math.floor(Math.random() * fallback.length)];
        topic = item.topic;
        cluster = item.cluster;
        targetKeyword = item.targetKeyword;
        slug = item.slug;
    }

    const today = format(new Date(), 'yyyy-MM-dd');

    // 3. 본문 작성 + 검증 실패 시 1회 자동 교정 재시도
    let content = '';
    const MODELS = ['gemini-2.5-pro', 'gemini-2.5-flash'];

    for (const modelName of MODELS) {
        try {
            console.log(`🚀 ${modelName} 모델로 작성 시도...`);
            const model = genAI.getGenerativeModel({ model: modelName });

            const userPrompt = buildUserPrompt({
                topic,
                targetKeyword,
                cluster,
                extraContext: '공백 제외 2,000~2,600자 분량으로 정확하고 충실하게 작성하세요.',
            });

            const result = await model.generateContent([
                { text: SYSTEM_PROMPT },
                { text: CLINIC_INFO },
                { text: userPrompt },
            ]);

            let candidate = result.response
                .text()
                .replace(/^```markdown\s*/i, '')
                .replace(/```\s*$/, '')
                .replace(/<\s*!--\s*VALIDATION[\s\S]*?-->/gi, '')
                .trim();

            let validation = validateOutput(candidate);
            if (validation.passed) {
                console.log(`✅ 1차 검증 통과! (${validation.charCount}자)`);
                content = candidate;
                break;
            }

            console.warn(`⚠️ 1차 검증 미달 (${validation.issues.join(' | ')}) — 자동 교정 재작성 시도...`);
            const fixResult = await model.generateContent([
                { text: SYSTEM_PROMPT },
                { text: CLINIC_INFO },
                {
                    text: `아래 초안에서 다음 검증 지적사항을 모두 수정하여 완성된 마크다운 본문만 다시 출력하세요.\n\n[지적사항]\n- ${validation.issues.join('\n- ')}\n\n[초안]\n${candidate}`,
                },
            ]);

            const fixed = fixResult.response
                .text()
                .replace(/^```markdown\s*/i, '')
                .replace(/```\s*$/, '')
                .replace(/<\s*!--\s*VALIDATION[\s\S]*?-->/gi, '')
                .trim();

            const fixedValidation = validateOutput(fixed);
            if (fixedValidation.passed) {
                console.log(`✅ 2차 교정 검증 통과! (${fixedValidation.charCount}자)`);
                content = fixed;
                break;
            }

            console.warn(`⚠️ 2차 교정 후 잔여 경고: ${fixedValidation.issues.join(' | ')}`);
            content = fixed;
            break;
        } catch (err) {
            console.error(`❌ ${modelName} 실패:`, err.message);
        }
    }

    if (!content) {
        console.error('❌ 본문 생성 실패로 종료합니다.');
        process.exit(1);
    }

    // 4. TL;DR 요약문 추출 (description 메타데이터 최적화)
    const bulletMatches = content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => /^[*-]\s+/.test(line))
        .map((line) => line.replace(/^[*-]\s+/, '').replace(/\*\*(.*?)\*\*/g, '$1').trim());

    const rawSummary = bulletMatches.length > 0 ? bulletMatches.slice(0, 2).join(' ') : topic;
    const cleanDescription = rawSummary.replace(/"/g, "'").substring(0, 155);
    const canonicalClusterTag = resolveClusterTag(cluster);

    // 5. 프론트매터 결합 및 저장 (깨진 coverImage 제거, 전문의 저자 명시)
    const finalContent = `---
title: "${topic.replace(/"/g, "'")}"
date: "${today}"
description: "${cleanDescription}"
tags: ["남양주이비인후과", "진접이비인후과", "이룸이비인후과의원", "${canonicalClusterTag}"]
author: "한동열 대표원장 (이룸이비인후과의원)"
---

${content}
`;

    // Slug 생성 (영문 슬러그 보장)
    let finalSlug = slug
        ? slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')
        : '';
    if (!finalSlug || finalSlug.length < 4) {
        finalSlug = `ent-guide-${Date.now().toString(36)}`;
    }

    const filename = `${today}-${finalSlug}.md`;
    fs.writeFileSync(path.join(postsDir, filename), finalContent, 'utf8');
    console.log(`✅ 저장 완료: content/posts/${filename}`);
}

generatePost();
