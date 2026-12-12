import type { NextConfig } from "next";

const legacySlugRedirects: Array<{ oldSlug: string; destination: string }> = [
  // 23 renamed legacy Korean slugs -> concise English slugs (301 Permanent)
  {
    oldSlug: "2026-05-18-만성-코막힘과-축농증-부비동염-내시경-부비동-수술-fess-로-시원하게-osseouno-shaver의-정밀함",
    destination: "/blog/2026-05-18-chronic-sinusitis-fess-osseouno-shaver",
  },
  {
    oldSlug: "2026-05-19-귀에서-삐-소리-웅웅-소리-이명-증상-원인부터-최신-치료법까지",
    destination: "/blog/2026-05-19-tinnitus-symptoms-causes-treatment",
  },
  {
    oldSlug: "2026-05-20-답답한-코막힘-비중격만곡증-때문-osseouno-shaver로-비염까지-해결하는-코수술",
    destination: "/blog/2026-05-20-deviated-septum-rhinitis-surgery-osseouno",
  },
  {
    oldSlug: "2026-05-22-반복되는-어지럼증-이제-멈춰-vng-정밀-진단부터-sbt-390-균형-훈련까지-어지럼증-재활의-모든-것",
    destination: "/blog/2026-05-22-dizziness-rehab-vng-sbt390-guide",
  },
  {
    oldSlug: "2026-05-25-코막힘-냄새-못-맡는다면-코폴립-물혹-osseouno-shaver로-정밀-내시경-수술",
    destination: "/blog/2026-05-25-nasal-polyps-endoscopic-surgery-osseouno",
  },
  {
    oldSlug: "2026-05-27-수면무호흡증-양압기-치료-이제-잠-못-드는-밤은-안녕-prisma-smart-max로-경험하는-편안한-숙면",
    destination: "/blog/2026-05-27-sleep-apnea-cpap-prisma-smart-max",
  },
  {
    oldSlug: "2026-05-29-세상이-빙빙-돌고-귀가-먹먹하다면-메니에르병의-증상-진단-vng-및-치료",
    destination: "/blog/2026-05-29-menieres-disease-symptoms-vng-treatment",
  },
  {
    oldSlug: "2026-06-01-수면무호흡증-방치하면-안-되는-이유-고혈압-뇌졸중-심혈관-질환까지-sonata-wireless와-prisma-smart-max로-건강한-잠-되찾기",
    destination: "/blog/2026-06-01-sleep-apnea-hypertension-cardiovascular-risk",
  },
  {
    oldSlug: "2026-06-03-앉았다-일어설-때-심장이-쿵-기립성-빈맥-증후군-pots-과-자율신경계-검사의-중요성",
    destination: "/blog/2026-06-03-pots-autonomic-nervous-system-aft800",
  },
  {
    oldSlug: "2026-06-05-갑자기-눈앞이-캄캄-픽-쓰러진다면-미주신경성-실신과-자율신경계-검사의-중요성",
    destination: "/blog/2026-06-05-vasovagal-syncope-autonomic-test-aft800",
  },
  {
    oldSlug: "2026-06-08-계절과-무관한-재채기-콧물-코막힘-만성-비염-알레르기-혈관운동성-의-원인과-osseouno-shaver로-해결하는-치료법",
    destination: "/blog/2026-06-08-chronic-rhinitis-allergic-vasomotor-treatment",
  },
  {
    oldSlug: "2026-06-08-코-수술-후에도-계속되는-코막힘과-콧물-재발성-축농증-및-코폴립의-정밀-재수술-솔루션",
    destination: "/blog/2026-06-08-recurrent-sinusitis-polyps-revision-surgery",
  },
  {
    oldSlug: "2026-06-10-갑자기-찾아온-극심한-어지럼증과-구토-전정신경염-미로염-증상-진단-vng-및-재활-치료",
    destination: "/blog/2026-06-10-vestibular-neuritis-vng-rehab-treatment",
  },
  {
    oldSlug: "2026-06-12-밤잠-설치는-시끄러운-코골이-단순-잠버릇일까-건강을-위협하는-코골이의-원인-sonata-wireless-진단-prisma-smart-max-치료까지",
    destination: "/blog/2026-06-12-snoring-causes-sonata-wireless-prisma",
  },
  {
    oldSlug: "2026-06-15-냄새를-맡지-못해요-갑자기-후각-상실이-왔다면-후각-저하의-원인과-최신-내시경-치료",
    destination: "/blog/2026-06-15-anosmia-smell-loss-causes-endoscopy",
  },
  {
    oldSlug: "2026-06-17-세상이-흔들리는-듯-붕-뜨는-느낌-지속성-체위-지각성-어지럼증-pppd-의-진단과-vng-검사-sbt-390-재활-치료",
    destination: "/blog/2026-06-17-pppd-dizziness-vng-sbt390-rehab",
  },
  {
    oldSlug: "2026-06-19-목에-이물감이-느껴지고-답답하다면-신경성-목-이물감-매핵기-과-자율신경계의-연관성",
    destination: "/blog/2026-06-19-globus-pharyngeus-autonomic-aft800",
  },
  {
    oldSlug: "2026-06-22-어지럼증-뇌-문제일까-귀-문제일까-vng-검사로-중추성-말초성-어지럼증-감별-진단",
    destination: "/blog/2026-06-22-central-vs-peripheral-dizziness-vng",
  },
  {
    oldSlug: "2026-06-24-갑자기-한쪽-귀가-안-들리고-어지럽다면-돌발성-난청의-증상-원인-vng-검사-및-치료",
    destination: "/blog/2026-06-24-sudden-hearing-loss-dizziness-vng",
  },
  {
    oldSlug: "2026-06-26-이유-없는-가슴-두근거림-불안감-어지럼증-자율신경계-균형이-깨졌다는-신호와-aft-800-검사",
    destination: "/blog/2026-06-26-palpitation-dizziness-autonomic-aft800",
  },
  {
    oldSlug: "2026-06-29-넘어질까-불안한-어르신-노인성-어지럼증-단순-노화가-아닙니다-vng-정밀-진단과-sbt-390-균형-재활로-낙상-위험-줄이기",
    destination: "/blog/2026-06-29-elderly-dizziness-fall-prevention-sbt390",
  },
  {
    oldSlug: "2026-07-01-편두통이-아닌데도-나타나는-어지럼증-전정-편두통의-증상-vng-진단-및-맞춤-치료",
    destination: "/blog/2026-07-01-vestibular-migraine-vng-diagnosis",
  },
  {
    oldSlug: "2026-07-03-스트레스는-만병의-근원-불면증-소화불량-두통-가슴-답답함-당신의-자율신경계는-괜찮으신가요-aft-800-검사로-확인하세요-",
    destination: "/blog/2026-07-03-stress-autonomic-dysfunction-aft800",
  },
  // 6 removed ambiguous / unconfirmed procedure posts -> cluster hubs (301 Permanent)
  {
    oldSlug: "2026-05-15-집에서-편안하게-수면무호흡증-진단-sonata-wireless를-이용한-간이-수면다원검사의-모든-것",
    destination: "/blog/category/sleep",
  },
  {
    oldSlug: "2026-09-02-eustachian-tube-dysfunction-bet",
    destination: "/blog/category/dizziness",
  },
  {
    oldSlug: "2026-09-14-chronic-rhinitis-nerve-ablation",
    destination: "/blog/category/surgery",
  },
  {
    oldSlug: "2026-10-12-pediatric-adenoid-tonsil-surgery",
    destination: "/blog/category/surgery",
  },
  {
    oldSlug: "2026-11-16-chronic-tonsillitis-surgery",
    destination: "/blog/category/surgery",
  },
  {
    oldSlug: "2026-11-30-swallowing-difficulty-dysphagia-treatment",
    destination: "/blog/category/surgery",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.pollinations.ai",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
    dangerouslyAllowSVG: true,
  },
  async redirects() {
    const slugRules = legacySlugRedirects.flatMap(({ oldSlug, destination }) => {
      const encoded = encodeURIComponent(oldSlug);
      const rules = [
        {
          source: `/blog/${encoded}`,
          destination,
          permanent: true,
        },
      ];
      if (encoded !== oldSlug) {
        rules.push({
          source: `/blog/${oldSlug}`,
          destination,
          permanent: true,
        });
      }
      return rules;
    });

    return [
      // Canonical domain enforcement: www.erooment.co.kr -> erooment.co.kr
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.erooment.co.kr" }],
        destination: "https://erooment.co.kr/:path*",
        permanent: true,
      },
      ...slugRules,
    ];
  },
};

export default nextConfig;
