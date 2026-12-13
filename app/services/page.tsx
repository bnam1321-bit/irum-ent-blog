import Image from 'next/image';
import Link from 'next/link';
import { CLINIC_DATA } from '@/lib/clinic';
import { SITE_URL } from '@/lib/constants';

export const metadata = {
  title: '진료정보 · 의료진 · 보유장비 · 주차 안내',
  description:
    '남양주 진접 이룸이비인후과의원 한동열 대표원장(이비인후과 전문의·의학박사)·서정민 원장(소아청소년과 전문의) 약력, 수면다원검사(Sonata 65채널)·양압기(Prisma Smart Max), 어지럼증(VNG·SBT-390), 자율신경(AFT-800), 비염·축농증 수술(OSSEOUNO Shaver), 주차 및 공휴일 진료 안내.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: '진료정보 · 의료진 · 보유장비 · 주차 안내 | 이룸이비인후과의원',
    description:
      '이비인후과·소아청소년과 전문의 협진, 4대 특화 클리닉 정밀 의료장비, 건물 내 주차 및 공휴일 진료 안내.',
    url: `${SITE_URL}/services`,
    images: [
      {
        url: '/images/og/og-default.png',
        width: 1200,
        height: 630,
        alt: '이룸이비인후과의원 진료정보 및 보유장비 안내',
      },
    ],
  },
};

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalWebPage',
      '@id': `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: '진료정보 · 의료진 · 보유장비 · 주차 안내 | 이룸이비인후과의원',
      description:
        '이룸이비인후과의원의 전문의 의료진 약력, 협진 시스템, 4대 특화 클리닉(수면, 어지럼증·이명, 자율신경, 비염·축농증 수술) 보유 장비 및 주차·공휴일 안내',
      about: {
        '@id': `${SITE_URL}/#clinic`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: '진료·장비안내', item: `${SITE_URL}/services` },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/services#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: '이룸이비인후과의원의 의료진과 협진 시스템은 어떻게 되나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '이비인후과 대표원장 한동열 원장(이비인후과 전문의·의학박사, 고려대의료원 임상강사·외래교수, 미국 UC Davis·UCSF 연수)과 소아청소년과 대표원장 서정민 원장(소아청소년과 전문의, 삼성서울병원 소아호흡기 알레르기분과 임상강사, 성균관대 의대 외래교수)이 협진하며, 성형외과 자문의(한승열 의학박사), 마취통증의학과 자문의(차동국 전문의), 청능사 3인(김수정·하경진·김정은), 임상병리사 2인(이다은·서유진)이 함께 정밀 진료와 검사를 담당합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '이룸이비인후과의원은 주차가 가능한가요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '네, 1) 센타플라자 건물 내 지하 1~3층 주차장을 이용하실 수 있습니다. 건물 내 주차장이 만차일 경우 2) 센타플라자·진접 롯데시네마·진접 우체국 뒤편 노상 주차장 또는 3) 랜드타워 주차장을 이용하실 수 있습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '일요일이나 공휴일에도 진료하나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '아니요, 일요일 및 법정 공휴일은 정기 휴진입니다. 평일은 월·목요일 09:00~19:40(야간진료, 접수 마감 19:30), 화·수·금요일 09:00~18:40(접수 마감 18:30), 토요일은 09:00~14:00(점심시간 없음, 접수 마감 13:50)까지 진료합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '수면다원검사(PSG)와 양압기 처방은 어떤 장비를 사용하며 건강보험이 적용되나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '65채널 무선 수면평가장치인 소노스크린 플러스(Sonata Wireless 65 channels PSG)로 정밀 수면다원검사를 시행하며, 독일 로벤스타인사의 프리즈마 스마트 맥스(PRISMA SMART MAX) 양압기를 처방합니다. 코골이·수면무호흡증 진단을 위한 수면다원검사와 양압기 대여는 급여 기준 충족 시 건강보험 적용이 가능합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '어지럼증 및 자율신경 기능 검사는 어떤 장비로 진행되나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '어지럼증 클리닉에서는 비디오 안진검사기(VNG)와 발란싱 캣(SBT-390) 동적체평형검사 및 전정재활훈련기를 사용하며, 자율신경 클리닉에서는 AFT-800 자율신경 기능 정밀 검사기를 통해 기립성 저혈압, 실신, 만성피로 및 자율신경 실조증을 약 6~10분 내에 정밀하게 평가합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '비염·축농증 수술에는 어떤 장비가 사용되나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '내시경 부비동 수술 전용 미세절삭기인 OSSEOUNO Shaver System을 사용하여 국소마취 하에 축농증 수술, 비용종(물혹) 절제술, 하비갑개 점막하 절제술, 비중격 성형술 등을 출혈과 통증을 줄여 정밀하게 시행합니다.',
          },
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen" style={{ background: '#FAFAF8' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      {/* Page Header */}
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center bg-white border-b border-slate-100">
        <h1 className="text-4xl font-black mb-4" style={{ color: '#4A3728' }}>진료 · 의료진 · 장비 안내</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          이룸이비인후과의원의 전문의 협진 의료진, 4대 특화 클리닉 정밀 장비, 주차 및 공휴일 진료 안내를 확인하세요.
        </p>
      </div>

      <div className="py-12">
        {/* 의료진 소개 섹션 (E-E-A-T) */}
        <section id="doctors" aria-label="전문의 의료진 소개" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#FDF8F3', color: '#D4882B' }}>
                👨‍⚕️ 전문의 협진 의료진
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#4A3728' }}>
                이비인후과 · 소아청소년과 전문의 협진
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#7A6E62' }}>
                이룸이비인후과의원은 이비인후과 전문의와 소아청소년과 전문의가 함께 협진하여
                성인과 어린이의 귀·코·목 및 호흡기 질환을 정밀하게 진료합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {CLINIC_DATA.physicians.map((doc, idx) => (
                <div
                  key={doc.id}
                  className="p-6 sm:p-8 rounded-2xl border border-slate-100 flex flex-col"
                  style={{ background: idx === 0 ? '#FDF8F3' : '#F3FAF8' }}
                >
                  <div className="flex items-center gap-5 mb-6">
                    <div className="relative w-20 h-24 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm shrink-0">
                      <Image
                        src={doc.image}
                        alt={`${doc.name} ${doc.title} (${doc.specialty})`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-1.5"
                        style={{
                          background: idx === 0 ? '#F5E6D3' : '#D5F0EC',
                          color: idx === 0 ? '#9A5B13' : '#0F766E',
                        }}
                      >
                        {doc.title}
                      </span>
                      <h3 className="text-2xl font-black" style={{ color: '#4A3728' }}>
                        {doc.name} 원장
                      </h3>
                      <p className="text-sm font-bold" style={{ color: idx === 0 ? '#D4882B' : '#2BAAAD' }}>
                        {doc.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="mb-5">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5">주요 약력 (Profile)</h4>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {doc.credentials.map((cred) => (
                        <li key={cred} className="flex items-start gap-2">
                          <span className="font-bold mt-0.5" style={{ color: idx === 0 ? '#D4882B' : '#2BAAAD' }}>•</span>
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/70 mt-auto">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5">학회 활동 및 연수</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                      {doc.societies.map((soc) => (
                        <li key={soc} className="flex items-start gap-2">
                          <span className="font-bold mt-0.5 text-slate-400">·</span>
                          <span>{soc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* 협진 자문의 */}
            <div className="mb-8">
              <h3 className="text-lg font-black mb-4 text-center" style={{ color: '#4A3728' }}>
                분야별 협진 자문의
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {CLINIC_DATA.advisors.map((adv) => (
                  <div key={adv.id} className="p-6 rounded-2xl bg-[#FAFAF8] border border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-xs font-bold text-teal-700 block mb-0.5">{adv.title}</span>
                        <h4 className="text-lg font-black text-slate-900">{adv.name} 자문의</h4>
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                        {adv.specialty}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {adv.credentials.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="text-teal-600 font-bold">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 전문 검사 인력 (청능사 · 임상병리사) */}
            <div className="grid sm:grid-cols-2 gap-4">
              {CLINIC_DATA.clinicalStaff.map((staff) => (
                <div key={staff.role} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-slate-900 text-sm mb-0.5">
                      전문 {staff.role} ({staff.members.length}인)
                    </p>
                    <p className="text-xs text-slate-500">{staff.description}</p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5 shrink-0">
                    {staff.members.map((name) => (
                      <span key={name} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 수면/양압기 특화 장비 섹션 */}
        <section id="sleep-clinic" aria-label="수면무호흡 및 코골이 클리닉" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#E8F6F6', color: '#2BAAAD' }}>
                🔬 수면무호흡·코골이 클리닉
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#4A3728' }}>
                수면다원검사 및 프리미엄 양압기 처방
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#7A6E62' }}>
                정확한 수면 상태 평가를 위한 65채널 최고급 수면다원검사 장비와<br className="hidden sm:block" /> 독일 로벤스타인 프리미엄 양압기를 통해 최적의 수면 솔루션을 제공합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🫁</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>프리즈마 스마트 맥스</h3>
                    <p className="text-xs font-semibold" style={{ color: '#2BAAAD' }}>독일 로벤스타인 양압지속유지기 (PRISMA SMART MAX)</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>저소음 설계:</strong> 수면에 방해받지 않는 편안한 사용 환경</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>스마트 클라우드 연동:</strong> PRISMA CLOUD 원격 데이터 확인 및 설정 변경</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>위생 관리 지원:</strong> 정기적인 필터·소모품 점검 및 내부 관리 안내</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">📊</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>소나타 수면평가장치</h3>
                    <p className="text-xs font-semibold" style={{ color: '#2BAAAD' }}>Sonata (Wireless) 65 channels PSG</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>65채널 초정밀 검사:</strong> 뇌파, 심전도, 근전도 등 수면 중 신체 변화를 정밀하게 분석</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>무선(Wi-Fi) 연결 시스템:</strong> 복잡한 케이블 없이 환자의 편안한 수면 환경 제공</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>고해상도 샘플링:</strong> 누락 없는 정확한 데이터 오프라인/온라인 기록</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-6 relative z-10">
              <div className="p-6 rounded-2xl border-2 border-teal-100 bg-teal-50">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🏥</span>
                  <h3 className="font-bold text-lg" style={{ color: '#0D7377' }}>코골이/수면무호흡 검사 — 의료보험 적용</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  2018년 7월부터 코골이·수면무호흡 증상에 대한 표준 수면다원검사(PSG)가 건강보험 적용 항목으로 지정되었습니다. 보험 적용 기준에 따라 본인부담금이 달라질 수 있으니 내원 상담을 통해 확인하시기 바랍니다.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-slate-100 bg-[#FAFAF8]">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">⚠️</span>
                  <h3 className="font-bold text-base" style={{ color: '#4A3728' }}>수면무호흡이 가져오는 증상</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['고혈압','심근경색','뇌졸중','만성피로','기억력감퇴','우울증','성기능장애','하지불안증후군','조기사망','아동 ADHD','성장장애','학습장애','두통'].map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 text-right relative z-10">
              <Link href="/blog/category/sleep" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline">
                수면 클리닉 전문의 칼럼 모아보기 →
              </Link>
            </div>
          </div>
        </section>

        {/* 어지럼증/이명 특화 장비 섹션 */}
        <section id="dizziness-clinic" aria-label="어지럼증 및 이명 클리닉" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#FFF7ED', color: '#EA580C' }}>
                🌀 어지럼증·이명 클리닉
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#4A3728' }}>
                정밀 어지럼증 검사 및 전정재활 장비
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#7A6E62' }}>
                이석증, 메니에르병, 전정신경염 등 복잡한 어지럼증의 원인을<br className="hidden sm:block" /> 대학병원에서 시행되는 수준의 정밀 장비를 통해 체계적으로 진단하고 치료합니다.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 relative z-10">
              <div className="aspect-video relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <Image src="/images/KakaoTalk_20260514_131140418_02.jpg" alt="발란싱 캣 SBT-390 동적체평형검사" fill className="object-contain" />
              </div>
              <div className="aspect-video relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <Image src="/images/KakaoTalk_20260514_131140418_03.jpg" alt="자동평형검사 훈련 컨텐츠" fill className="object-contain" />
              </div>
              <div className="aspect-video relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <Image src="/images/KakaoTalk_20260514_131140418_04.jpg" alt="전정기능 분석 VNG 검사" fill className="object-cover" />
              </div>
              <div className="aspect-video relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
                <Image src="/images/KakaoTalk_20260514_131140418_07.jpg" alt="VNG 각종 검사화면" fill className="object-cover" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">⚖️</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>발란싱 캣 동적체평형검사기</h3>
                    <p className="text-xs font-semibold" style={{ color: '#EA580C' }}>SBT-390 (검사 및 재활 훈련기)</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>초정밀 평형 평가:</strong> 동적체평형검사(6 Conditions) 및 자동평형검사 지원</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>실시간 Bio-feedback:</strong> 환자의 움직임, 무게중심 이동을 분석하여 즉각적인 훈련 연동</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>All-in-One 시스템:</strong> 맞춤 전정재활훈련(기초/심화)과 정밀 검사를 장비 한 대로 동시 진행</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">👁️</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>비디오 안진검사기 (VNG)</h3>
                    <p className="text-xs font-semibold" style={{ color: '#EA580C' }}>전정기능 분석 필수 검사 장비</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>원인 감별 진단:</strong> 어지럼증이 귀(전정계)의 문제인지 중추성 병변인지 정밀 구분</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>정량적 안구 분석:</strong> 미세한 안구의 떨림(안진)을 비디오로 정밀하게 추적 및 분석</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>맞춤 치료 계획:</strong> 임상 현장에서 수집된 객관적 데이터를 바탕으로 치료 방향 설정</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-right relative z-10">
              <Link href="/blog/category/dizziness" className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:underline">
                어지럼증·이명 클리닉 전문의 칼럼 모아보기 →
              </Link>
            </div>
          </div>
        </section>

        {/* 자율신경 검사 장비 섹션 */}
        <section id="autonomic-clinic" aria-label="자율신경 검사 클리닉" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#F0FDF4', color: '#16A34A' }}>
                💓 자율신경 검사 클리닉
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#4A3728' }}>
                AFT-800 자율신경 기능 정밀 검사
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#7A6E62' }}>
                자세변화에 따른 생체신호를 분석하여 자율신경계 기능을 정밀하게 평가하는 장비로,<br className="hidden sm:block" /> 만성피로, 당뇨, 심혈관 환자의 조기 실조증 탐지에 유용한 검사입니다.
              </p>
            </div>

            <div className="flex justify-center mb-10 relative z-10">
              <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border border-slate-100 shadow-md bg-white p-4">
                <Image
                  src="/images/aft800_1.png"
                  alt="AFT-800 자율신경 기능 검사기"
                  width={480}
                  height={560}
                  className="w-full object-contain"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8 relative z-10">
              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">💗</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>심박변이와 혈압변화 측정</h3>
                    <p className="text-xs font-semibold" style={{ color: '#16A34A' }}>AFT-800 (Heart Rate & Blood Pressure)</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {[
                    'Valsalva에 의한 심박수의 변화',
                    '직립 후 심박수의 변화',
                    '심호흡 후의 심박수 변화',
                    '직립 후 혈압 반응',
                    'Handgrip 동안의 혈압 반응',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="font-bold mt-0.5" style={{ color: '#16A34A' }}>{i + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAFAF8] p-6 sm:p-8 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">📊</span>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#4A3728' }}>HRV 부하 측정</h3>
                    <p className="text-xs font-semibold" style={{ color: '#16A34A' }}>Heart Rate Variability 분석</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>PSD 분석:</strong> Power Spectral Density 분석을 통한 자세변화에 따른 교감/부교감 신경의 반응 측정</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-bold mt-0.5" style={{ color: '#D4882B' }}>✓</span>
                    <span><strong style={{ color: '#4A3728' }}>안정시보다 정확:</strong> 안정상태 측정시보다 자율신경 이상 탐지 정확도 향상 (검사시간: 6분 ~ 10분)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-lg font-black mb-5" style={{ color: '#4A3728' }}>AFT-800 검사항목 및 활용 대상</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { num: '1', label: '기립성 저혈압', filled: true },
                  { num: '2', label: '자율신경계 실조증', filled: false },
                  { num: '3', label: '당뇨 신경병증', filled: true },
                  { num: '4', label: '실신, POTS, 운동중 실신 경험자', filled: false },
                  { num: '5', label: '내분비내과 · 신경과 · 심장내과 연계 평가', filled: true },
                ].map((item) => (
                  <div
                    key={item.num}
                    className={`relative p-4 rounded-2xl flex items-center gap-3 ${
                      item.filled ? 'text-white' : 'border-2 border-slate-200 text-slate-600'
                    }`}
                    style={item.filled ? { background: '#1E3A6E' } : {}}
                  >
                    <span
                      className="text-4xl font-black opacity-30 absolute right-3 bottom-1 leading-none"
                      style={{ color: item.filled ? '#ffffff' : '#CBD5E1' }}
                    >
                      {item.num}
                    </span>
                    <span className="text-sm font-bold relative z-10">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6 relative z-10">
              <div className="p-6 rounded-2xl border border-slate-100 bg-[#F0FDF4]">
                <h3 className="font-bold text-base mb-4" style={{ color: '#15803D' }}>확인이 필요한 증상 체크리스트</h3>
                <ul className="space-y-2">
                  {[
                    '원인 없이 어지럽고 실신하는 경우',
                    '기립성 저혈압, 저혈당 경험자, 두통, 수면장애가 있는 경우',
                    '당뇨, 고혈당, 손발이 저린 경우',
                    '심혈관 질환의 가족력과 과거력이 있는 경우',
                    '우울, 불안, 면역력저하, 신경성 장애로 고생하는 경우',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span style={{ color: '#16A34A' }} className="font-bold mt-0.5">✔</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl border border-slate-100 bg-[#FAFAF8]">
                <h3 className="font-bold text-base mb-4" style={{ color: '#4A3728' }}>자율신경계 이상 시 나타나는 증상</h3>
                <ul className="space-y-2">
                  {[
                    '만성피로, 소화장애, 손발저림, 과민성대장(설사) 증상',
                    '가슴 두근거림, 어지럼증, 현기증, 실신, 창백, 시력장애, 두통',
                    '안정시에도 맥박이 빠름 (100회/분 이상)',
                    '밤에 혈압이 상승하고 새벽에 혈압이 하강하여 기립성 저혈압 발생 (아침/식후/운동 시)',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span style={{ color: '#D4882B' }} className="font-bold mt-0.5">✔</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 text-right relative z-10">
              <Link href="/blog/category/autonomic" className="inline-flex items-center gap-1.5 text-sm font-bold text-green-700 hover:underline">
                자율신경 클리닉 전문의 칼럼 모아보기 →
              </Link>
            </div>
          </div>
        </section>

        {/* 비염수술 장비 섹션 */}
        <section id="surgery-clinic" aria-label="비염 및 축농증 수술 클리닉" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#EFF6FF', color: '#2563EB' }}>
                🔪 비염·축농증 수술 클리닉
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#4A3728' }}>
                축농증 및 비염수술 최신 의료장비
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: '#7A6E62' }}>
                OSSEOUNO Shaver System은 내시경 부비동 수술 전용 정밀 수술기구로,<br className="hidden sm:block" /> 수술 중 정상 점막 손상과 출혈을 줄이고 정밀한 병변 제거에 사용됩니다.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 relative z-10">
              <div className="md:w-1/3 flex-shrink-0">
                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-md bg-white p-4 h-full flex items-center justify-center">
                  <Image
                    src="/images/img_osseouno.jpg"
                    alt="OSSEOUNO 쉐이버 시스템 비염·축농증 수술 장비"
                    width={300}
                    height={400}
                    className="w-full object-contain max-h-80"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-5">
                <div className="p-5 rounded-2xl border border-slate-100 bg-[#FAFAF8]">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#2563EB' }}>▶</span>
                    <h3 className="font-bold text-base" style={{ color: '#2563EB' }}>제품용도</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    내시경 부비동 수술에 쓰이는 기구로서 미세한 회전 칼날이 비용종(물혹)이나 비후된 점막을 정밀하게 절삭·흡입하여 제거하는 수술기구입니다.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-100 bg-[#FAFAF8]">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#2563EB' }}>▶</span>
                    <h3 className="font-bold text-base" style={{ color: '#2563EB' }}>주요 적용 수술</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    축농증(부비동염) 내시경 수술, 비용종(물혹) 절제술, 하비갑개 점막하 절제술(비염 수술), 비중격 성형술 등
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-100 bg-[#FAFAF8]">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#2563EB' }}>▶</span>
                    <h3 className="font-bold text-base" style={{ color: '#2563EB' }}>특·장점</h3>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="font-bold" style={{ color: '#D4882B' }}>1.</span>
                      수술 시 정상 점막 손상과 통증·출혈 부담 경감
                    </li>
                    <li className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="font-bold" style={{ color: '#D4882B' }}>2.</span>
                      정밀한 병변 제거가 용이하고 수술시간 단축에 도움
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 text-right relative z-10">
              <Link href="/blog/category/surgery" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline">
                코·부비동 수술 클리닉 전문의 칼럼 모아보기 →
              </Link>
            </div>
          </div>
        </section>

        {/* 오시는 길 · 주차 · 공휴일 안내 섹션 */}
        <section id="visit-guide" aria-label="주차 및 공휴일 진료 안내" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4" style={{ background: '#E8F6F6', color: '#2BAAAD' }}>
                📍 내원 · 주차 · 공휴일 안내
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-3" style={{ color: '#4A3728' }}>
                오시는 길 및 이용 안내
              </h2>
              <p className="text-base text-slate-500">
                {CLINIC_DATA.address.full} · 대표전화 {CLINIC_DATA.telephone}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* 공식 주차장 안내 약도 이미지 */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <Image
                  src="/images/parking-guide.jpg"
                  alt="이룸이비인후과 내원 고객 주차장 안내 약도 — 1. 센타플라자 건물 내 지하 1~3층 주차장, 2. 노상 주차장(진접 롯데시네마·진접 우체국 뒤편), 3. 랜드타워 주차장"
                  width={720}
                  height={960}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-[#FAFAF8] border border-slate-100">
                  <h3 className="font-bold text-lg mb-4" style={{ color: '#4A3728' }}>🅿️ 이룸이비인후과 내원 고객 주차 안내</h3>
                  <ol className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black text-white shrink-0 mt-0.5" style={{ background: '#E11D74' }}>1</span>
                      <span><strong className="text-slate-900">센타플라자 건물 내 지하 1~3층 주차장</strong>을 우선 이용하실 수 있습니다. (이룸이비인후과: 센타플라자 6층)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black text-white shrink-0 mt-0.5" style={{ background: '#DC2626' }}>2</span>
                      <span>건물 내 주차장 만차 시 <strong className="text-slate-900">노상 주차장</strong>(센타플라자·진접 롯데시네마·파리바게뜨·진접 우체국 뒤편)을 이용하실 수 있습니다.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black text-white shrink-0 mt-0.5" style={{ background: '#0284C7' }}>3</span>
                      <span>또는 인근 <strong className="text-slate-900">랜드타워 주차장</strong>(진접 우체국·새마을금고 뒤편)을 이용해 주세요.</span>
                    </li>
                  </ol>
                </div>

                <div className="p-6 rounded-2xl bg-[#FAFAF8] border border-slate-100">
                  <h3 className="font-bold text-lg mb-3" style={{ color: '#4A3728' }}>📅 진료시간 · 공휴일 휴진 안내</h3>
                  <ul className="space-y-1.5 text-sm text-slate-600 mb-3">
                    <li><strong className="text-slate-800">월·목 (야간진료):</strong> 09:00 ~ 19:40 (휴게 13:00~14:00 / 접수 19:30 마감)</li>
                    <li><strong className="text-slate-800">화·수·금:</strong> 09:00 ~ 18:40 (휴게 13:00~14:00 / 접수 18:30 마감)</li>
                    <li><strong className="text-slate-800">토요일:</strong> 09:00 ~ 14:00 (휴게시간 없음 / 접수 13:50 마감)</li>
                  </ul>
                  <p className="text-sm font-bold text-red-600 mb-1.5">
                    {CLINIC_DATA.holidayPolicy.summary}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {CLINIC_DATA.holidayPolicy.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
