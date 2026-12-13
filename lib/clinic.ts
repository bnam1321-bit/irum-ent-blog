import { SITE_URL } from './constants';

export type ClusterKey = 'sleep' | 'dizziness' | 'autonomic' | 'surgery' | 'general';

export type ClusterDefinition = {
    key: ClusterKey;
    tagName: string;
    name: string;
    shortName: string;
    emoji: string;
    accentColor: string;
    bgColor: string;
    summary: string;
    description: string;
    equipment: string[];
    serviceAnchor: string;
    keywords: string[];
};

export const CLINIC_DATA = {
    name: '이룸이비인후과의원',
    shortName: '이룸이비인후과',
    englishName: 'Irum ENT Clinic',
    representative: '한동열',
    businessNumber: '132-92-82089',
    url: SITE_URL,
    telephone: '031-571-5075',
    address: {
        full: '경기도 남양주시 진접읍 해밀예당1로 30 (금곡리 1081-3) 센타플라자 6층',
        short: '경기 남양주시 진접읍 해밀예당1로 30 (금곡리 1081-3) 센타플라자 6층',
        locality: '남양주시',
        region: '경기도',
        country: 'KR',
        landmark: '진접읍 해밀마을 인근 센타플라자 6층',
    },
    geo: {
        latitude: 37.738,
        longitude: 127.178,
    },
    areaServed: [
        '남양주시',
        '남양주시 진접읍',
        '남양주시 오남읍',
        '남양주시 별내동',
        '남양주시 퇴계원읍',
        '남양주시 다산동',
    ],
    hours: [
        {
            label: '월·목 (야간진료)',
            shortLabel: '월·목',
            time: '09:00 - 19:40',
            note: '휴게 13:00-14:00 | 접수 19:30 마감',
            dayOfWeek: ['Monday', 'Thursday'],
            opens: '09:00',
            closes: '19:40',
        },
        {
            label: '화·수·금',
            shortLabel: '화·수·금',
            time: '09:00 - 18:40',
            note: '휴게 13:00-14:00 | 접수 18:30 마감',
            dayOfWeek: ['Tuesday', 'Wednesday', 'Friday'],
            opens: '09:00',
            closes: '18:40',
        },
        {
            label: '토요일',
            shortLabel: '토요일',
            time: '09:00 - 14:00',
            note: '휴게시간 없음 | 접수 13:50 마감',
            dayOfWeek: ['Saturday'],
            opens: '09:00',
            closes: '14:00',
        },
    ],
    holidayPolicy: {
        summary: '일요일 · 공휴일 정기휴무 (휴진)',
        detail: '일요일 및 법정 공휴일은 정기 휴진합니다. 내원 전 전화(031-571-5075)로 진료 일정을 확인하실 수 있습니다.',
    },
    parking: {
        primary: '① 센타플라자 건물 내 지하 1~3층 주차장 이용',
        overflow: '건물 내 지하 1~3층 주차장 만차 시 ② 노상 주차장(센타플라자·진접 롯데시네마·진접 우체국 뒤편) 또는 ③ 랜드타워 주차장 이용',
        summary: '센타플라자 지하 1~3층 주차장 (만차 시 인근 노상 주차장 · 랜드타워 주차장 이용)',
    },
    physicians: [
        {
            id: 'dr-han-dongyeol',
            name: '한동열',
            title: '이비인후과 대표원장',
            specialty: '이비인후과 전문의 · 의학박사',
            schemaSpecialty: 'Otolaryngology',
            image: '/images/doctors/han-dongyeol.jpg',
            summary:
                '고려대학교의료원 임상강사·외래교수, 인천한림병원 주임과장 및 미국 UC Davis·UCSF 연수를 거친 이비인후과 전문의(의학박사)로 수면무호흡·어지럼증·자율신경·코·부비동 수술을 전문 진료합니다.',
            credentials: [
                '이비인후과 전문의, 의학박사',
                '고려대학교의료원 임상강사 역임',
                '고려대학교 의과대학 이비인후과 외래교수 역임',
                '인성의료재단 인천한림병원 주임과장 역임',
                '가천대학교 길병원 외래교수',
                '한국국제보건의료재단 근무',
                '미국 캘리포니아주립대 (UC Davis Medical Center) 음성클리닉 연수',
                '미국 샌프란시스코주립대 (UCSF Medical Center) 코골이수술 클리닉 연수',
                '대한통증학회 TPI 교육과정 이수',
                '대한검진의학회 금연치료 상담교육 이수',
                '젊은의사 아카데미 유한학술상 수상 (대한의사협회·유한양행 주관)',
            ],
            societies: [
                '대한이비인후과학회 정회원',
                '대한안면성형재건학회 · 대한이과학회 · 대한평형의학회 · 대한청각학회 회원',
                '대한비과학회 · 대한소아이비인후과학회 · 대한수면학회 · 대한통증학회 회원',
                '강남세브란스병원 음성언어의학연구소 음성치료실습과정 수료',
                '분당서울대학교병원 코블레이터 실습과정 · 삼성서울병원 보청기 연수회 수료',
                '연세대학교 코수술 워크샵 · 일본 도쿄 Jikei 국제부비동 수술 워크샵 수료',
                '미국 코골이 및 수면무호흡 진단·치료 학회(San Francisco) 및 동계 후두음성학회(Las Vegas) 참석',
                '국제 코성형 학회(Manila) 수료 · 아시아 비과연구포럼(Tokyo) 참석 및 논문 발표',
            ],
        },
        {
            id: 'dr-seo-jungmin',
            name: '서정민',
            title: '소아청소년과 대표원장',
            specialty: '소아청소년과 전문의',
            schemaSpecialty: 'Pediatrics',
            image: '/images/doctors/seo-jungmin.jpg',
            summary:
                '삼성서울병원 소아호흡기 알레르기분과 임상강사, 관동대학교 의과대학 조교수 및 성균관대학교 의과대학 외래교수를 역임한 소아청소년과 전문의로 어린이 호흡기·알레르기·아토피 협진을 담당합니다.',
            credentials: [
                '소아청소년과 전문의',
                '삼성서울병원 소아청소년과 전공의 수료',
                '삼성서울병원 소아호흡기 알레르기분과 임상강사',
                '삼성서울병원 아토피환경보건센터 임상연구팀',
                '삼육서울병원 소아청소년과 과장',
                '경기도립의료원 파주병원 소아청소년과 과장',
                '광명성애병원 소아청소년과 과장',
                '관동대학교 의과대학 조교수 역임',
                '성균관대학교 의과대학 외래교수',
            ],
            societies: [
                '대한소아청소년과학회 정회원',
                '대한소아알레르기호흡기학회 정회원',
                '대한천식알레르기학회 정회원',
                '대한소아소화기영양학회 회원',
                '세계알레르기학회 참석 및 발표 (Argentina)',
                '아토피질환 예방 및 관리총람 집필 참여 (국토환경부 지원사업)',
            ],
        },
    ],
    advisors: [
        {
            id: 'dr-han-seungyeol',
            name: '한승열',
            title: '성형외과 자문의',
            specialty: '성형외과 전문의 · 의학박사',
            schemaSpecialty: 'PlasticSurgery',
            credentials: [
                '성형외과 전문의, 의학박사',
                '전) 강남원진성형외과 원장',
                '전) 타이완 장궁병원 양악센터 교수',
                '세계인명사전 2곳 4년 연속 등재',
                '대한성형외과학회 · 대한미용성형외과학회 정회원',
                '미국성형외과학회 국제회원',
            ],
        },
        {
            id: 'dr-cha-dongguk',
            name: '차동국',
            title: '마취통증의학과 자문의',
            specialty: '마취통증의학과 전문의 · 의학석사',
            schemaSpecialty: 'Anesthesia',
            credentials: [
                '마취통증의학과 전문의, 의학석사',
                '한양대학교 서울병원 마취통증의학과 전공의 수료',
                '대한통증학회 TPI 교육과정 이수',
                '현) 이룸이비인후과 협진 자문의',
                '대한마취통증의학회 · 대한통증학회 정회원',
            ],
        },
    ],
    clinicalStaff: [
        {
            role: '청능사',
            description: '정밀 청력평가 및 맞춤형 보청기 적합·관리 전담',
            members: ['김수정', '하경진', '김정은'],
        },
        {
            role: '임상병리사',
            description: '수면다원검사·어지럼증·자율신경·임상 정밀검사 전담',
            members: ['이다은', '서유진'],
        },
    ],
} as const;

export const CLUSTERS: Record<ClusterKey, ClusterDefinition> = {
    sleep: {
        key: 'sleep',
        tagName: '수면클리닉',
        name: '수면무호흡 · 코골이 클리닉',
        shortName: '수면 클리닉',
        emoji: '🌙',
        accentColor: '#2BAAAD',
        bgColor: '#E8F6F6',
        summary: '65채널 무선 수면다원검사(Sonata Wireless)와 독일 로벤스타인 양압기(Prisma Smart Max) 처방으로 코골이·수면무호흡증·수면장애를 정밀 진단하고 관리합니다.',
        description: '남양주 진접 이룸이비인후과의원 수면 클리닉의 수면다원검사(PSG), 양압기(CPAP) 건강보험 적용, 코골이·수면무호흡증 의학 칼럼 모음입니다.',
        equipment: [
            '소노스크린 플러스 (Sonata Wireless) 65채널 무선 수면다원검사기 (건강보험 적용)',
            '프리즈마 스마트 맥스 (Prisma Smart Max) 독일 로벤스타인 양압기',
        ],
        serviceAnchor: '/services#sleep-clinic',
        keywords: ['남양주 수면다원검사', '진접 코골이 병원', '수면무호흡증 양압기', 'Sonata Wireless 65채널', 'Prisma Smart Max'],
    },
    dizziness: {
        key: 'dizziness',
        tagName: '어지럼증이명클리닉',
        name: '어지럼증 · 이명 · 난청 클리닉',
        shortName: '어지럼증·이명',
        emoji: '🌀',
        accentColor: '#EA580C',
        bgColor: '#FFF7ED',
        summary: '비디오 안진검사기(VNG)와 발란싱 캣(SBT-390) 동적체평형검사·재활훈련기를 통해 이석증, 메니에르병, 전정신경염, 돌발성 난청, 이명을 정밀 감별합니다.',
        description: '남양주 진접 이룸이비인후과의원 어지럼증·이명 클리닉의 이석증, 메니에르병, 전정신경염, 돌발성 난청, VNG·SBT-390 정밀 검사 칼럼 모음입니다.',
        equipment: [
            '발란싱 캣 (SBT-390) 동적체평형검사 및 바이오피드백 전정재활훈련기',
            '비디오 안진검사기 (VNG) 정밀 전정기능 분석 장비',
            '청능사 3인 상주 정밀 청력검사 및 맞춤형 보청기 클리닉',
        ],
        serviceAnchor: '/services#dizziness-clinic',
        keywords: ['남양주 어지럼증 검사', '진접 이석증 치료', 'VNG 비디오안진검사', 'SBT-390 동적체평형검사', '돌발성 난청 이명'],
    },
    autonomic: {
        key: 'autonomic',
        tagName: '자율신경클리닉',
        name: '자율신경 기능 검사 클리닉',
        shortName: '자율신경 클리닉',
        emoji: '💓',
        accentColor: '#16A34A',
        bgColor: '#F0FDF4',
        summary: 'AFT-800 자율신경 기능 정밀 검사기로 심박변이도(HRV)와 자세 변화에 따른 혈압 반응을 분석하여 기립성 저혈압, 실신, 만성피로, 자율신경 실조증을 평가합니다.',
        description: '남양주 진접 이룸이비인후과의원 자율신경 클리닉의 AFT-800 자율신경 기능검사, 기립성 저혈압, POTS, 미주신경성 실신, 만성피로 의학 칼럼 모음입니다.',
        equipment: [
            'AFT-800 자율신경 기능 정밀 검사기 (심박변이도 HRV 및 부하 혈압 측정)',
        ],
        serviceAnchor: '/services#autonomic-clinic',
        keywords: ['남양주 자율신경검사', 'AFT-800 검사', '기립성 저혈압', '미주신경성 실신', '만성피로 자율신경실조증'],
    },
    surgery: {
        key: 'surgery',
        tagName: '코부비동수술클리닉',
        name: '비염 · 축농증 · 비중격 수술 클리닉',
        shortName: '코·부비동 수술',
        emoji: '👃',
        accentColor: '#2563EB',
        bgColor: '#EFF6FF',
        summary: '내시경 부비동 수술 전용 미세절삭기(OSSEOUNO Shaver System)와 국소마취 시스템을 바탕으로 비염, 축농증(부비동염), 비용종(물혹), 비중격만곡증을 정밀 치료합니다.',
        description: '남양주 진접 이룸이비인후과의원 코·부비동 수술 클리닉의 만성 비염, 축농증(부비동염), 비중격만곡증, 비용종(물혹), OSSEOUNO Shaver 수술 칼럼 모음입니다.',
        equipment: [
            'OSSEOUNO Shaver System (내시경 부비동 미세절삭기)',
            '국소마취 기반 당일 코·부비동 수술 시스템 (마취통증의학과·성형외과 자문의 협진)',
        ],
        serviceAnchor: '/services#surgery-clinic',
        keywords: ['남양주 비염수술', '진접 축농증 수술', '비중격만곡증 수술', '비용종 물혹 제거', 'OSSEOUNO Shaver'],
    },
    general: {
        key: 'general',
        tagName: '일반이비인후과',
        name: '귀 · 코 · 목 · 소아 협진 건강정보',
        shortName: '일반 이비인후과',
        emoji: '👂',
        accentColor: '#4A3728',
        bgColor: '#FDF8F3',
        summary: '이비인후과 전문의와 소아청소년과 전문의가 협진하여 중이염, 후비루, 편도염, 알레르기 비염 등 온 가족의 귀·코·목 질환 정보를 안내합니다.',
        description: '남양주 진접 이룸이비인후과의원 이비인후과·소아청소년과 협진 귀·코·목 일반 건강정보 모음입니다.',
        equipment: [
            '이비인후과 전문의 × 소아청소년과 전문의 원스톱 협진 시스템',
        ],
        serviceAnchor: '/services#doctors',
        keywords: ['남양주 이비인후과', '진접 이비인후과', '소아청소년과 협진', '중이염 비염 편도염'],
    },
};

export const PRIMARY_CLUSTER_KEYS: ClusterKey[] = ['sleep', 'dizziness', 'autonomic', 'surgery'];

export function buildMedicalClinicSchema() {
    return {
        '@type': 'MedicalClinic',
        '@id': `${SITE_URL}/#clinic`,
        name: CLINIC_DATA.name,
        alternateName: CLINIC_DATA.shortName,
        description:
            '경기도 남양주시 진접읍에 위치한 이비인후과 대표원장(한동열, 의학박사)·소아청소년과 대표원장(서정민) 협진 및 성형외과·마취통증의학과 자문의, 청능사 3인·임상병리사 2인이 함께하는 전문 의료기관. 수면다원검사(Sonata Wireless 65채널)·양압기(Prisma Smart Max), 어지럼증·이명(SBT-390·VNG), 자율신경 기능검사(AFT-800), 비염·축농증 내시경 수술(OSSEOUNO Shaver) 클리닉 운영. 센타플라자 지하 1~3층 주차장(만차 시 노상 주차장·랜드타워 주차장 이용), 일요일·공휴일 정기휴진.',
        url: SITE_URL,
        telephone: CLINIC_DATA.telephone,
        address: {
            '@type': 'PostalAddress',
            streetAddress: CLINIC_DATA.address.full,
            addressLocality: CLINIC_DATA.address.locality,
            addressRegion: CLINIC_DATA.address.region,
            addressCountry: CLINIC_DATA.address.country,
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: CLINIC_DATA.geo.latitude,
            longitude: CLINIC_DATA.geo.longitude,
        },
        areaServed: CLINIC_DATA.areaServed.map((name) => ({
            '@type': 'Place',
            name,
        })),
        medicalSpecialty: ['Otolaryngology', 'Pediatrics', 'SleepMedicine'],
        amenityFeature: [
            {
                '@type': 'LocationFeatureSpecification',
                name: '센타플라자 건물 내 지하 1~3층 주차장 (만차 시 노상 주차장 · 랜드타워 주차장 이용)',
                value: true,
            },
            {
                '@type': 'LocationFeatureSpecification',
                name: '이비인후과 · 소아청소년과 전문의 협진 및 청능사 3인 · 임상병리사 2인 상주',
                value: true,
            },
        ],
        openingHoursSpecification: CLINIC_DATA.hours.map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [...h.dayOfWeek],
            opens: h.opens,
            closes: h.closes,
        })),
        employee: [
            ...CLINIC_DATA.physicians.map((doc) => ({
                '@type': 'Physician',
                '@id': `${SITE_URL}/#${doc.id}`,
                name: `${doc.name} ${doc.title}`,
                jobTitle: doc.specialty,
                medicalSpecialty: doc.schemaSpecialty,
                image: `${SITE_URL}${doc.image}`,
                description: doc.summary,
                worksFor: { '@id': `${SITE_URL}/#clinic` },
            })),
            ...CLINIC_DATA.advisors.map((adv) => ({
                '@type': 'Physician',
                '@id': `${SITE_URL}/#${adv.id}`,
                name: `${adv.name} ${adv.title}`,
                jobTitle: adv.specialty,
                medicalSpecialty: adv.schemaSpecialty,
                description: adv.credentials.join(', '),
                worksFor: { '@id': `${SITE_URL}/#clinic` },
            })),
        ],
        availableService: [
            {
                '@type': 'MedicalTest',
                name: '수면다원검사 (Sonata Wireless 65채널) 및 양압기(Prisma Smart Max) 처방',
                description:
                    '코골이·수면무호흡증 진단을 위한 65채널 무선 수면다원검사(건강보험 적용) 및 독일 로벤스타인 프리미엄 양압기 처방',
            },
            {
                '@type': 'MedicalTest',
                name: '어지럼증·이명·전정기능 정밀검사 (SBT-390 동적체평형검사 및 VNG 비디오안진검사)',
                description:
                    '이석증, 메니에르병, 전정신경염, 돌발성 난청 감별 진단, 바이오피드백 맞춤 전정재활훈련 및 청능사 3인 보청기 관리',
            },
            {
                '@type': 'MedicalTest',
                name: '자율신경 기능 정밀검사 (AFT-800)',
                description:
                    '자세 변화에 따른 심박변이도(HRV) 및 혈압 반응 분석을 통한 기립성 저혈압, 미주신경성 실신, 만성피로, 자율신경 실조증 진단',
            },
            {
                '@type': 'MedicalProcedure',
                name: '내시경 비염·축농증·비중격 수술 (OSSEOUNO Shaver System)',
                description:
                    '국소마취 시스템 및 미세절삭기(OSSEOUNO Shaver)를 활용한 비염, 축농증(부비동염), 비용종(물혹), 비중격만곡증 수술',
            },
        ],
    };
}
