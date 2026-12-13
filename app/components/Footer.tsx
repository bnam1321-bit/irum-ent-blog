import Link from 'next/link';
import Image from 'next/image';
import { CLINIC_DATA, CLUSTERS, PRIMARY_CLUSTER_KEYS } from '@/lib/clinic';

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-24 md:pb-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand & Info */}
                    <div className="col-span-1 lg:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <Image
                                src="/logo.png"
                                alt="이룸이비인후과의원"
                                width={220}
                                height={55}
                                style={{ objectFit: 'contain', height: 'auto' }}
                            />
                        </Link>
                        <p className="text-slate-700 font-semibold mb-2 leading-relaxed">
                            이비인후과 대표원장(한동열) · 소아청소년과 대표원장(서정민) 협진
                        </p>
                        <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                            남양주 진접읍 주민 여러분의 귀·코·목 건강 주치의.<br />
                            대학병원 수준의 정밀 검사 장비와 세심한 진료로 함께하겠습니다.
                        </p>
                        <div className="space-y-2.5 text-sm text-slate-600">
                            <div className="flex items-start">
                                <span className="font-bold w-16 shrink-0 text-slate-700">주소</span>
                                <span>{CLINIC_DATA.address.short}</span>
                            </div>
                            <div className="flex items-start">
                                <span className="font-bold w-16 shrink-0 text-slate-700">전화</span>
                                <a href={`tel:${CLINIC_DATA.telephone}`} className="hover:text-teal-700 transition-colors font-medium">
                                    {CLINIC_DATA.telephone}
                                </a>
                            </div>
                            <div className="flex items-start">
                                <span className="font-bold w-16 shrink-0 text-slate-700">주차</span>
                                <span>{CLINIC_DATA.parking.summary}</span>
                            </div>
                            <div className="flex items-start">
                                <span className="font-bold w-16 shrink-0 text-slate-700">휴진</span>
                                <span className="text-red-600 font-medium">{CLINIC_DATA.holidayPolicy.summary}</span>
                            </div>
                        </div>

                        {/* 특화 클리닉 바로가기 (내부 링크 허브) */}
                        <div className="mt-6 pt-5 border-t border-slate-200">
                            <p className="text-xs font-bold text-slate-500 mb-2.5">특화 클리닉 건강정보</p>
                            <div className="flex flex-wrap gap-2">
                                {PRIMARY_CLUSTER_KEYS.map((key) => (
                                    <Link
                                        key={key}
                                        href={`/blog/category/${key}`}
                                        className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-teal-500 hover:text-teal-700 transition-colors"
                                    >
                                        {CLUSTERS[key].shortName}
                                    </Link>
                                ))}
                                <Link
                                    href="/services"
                                    className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-teal-500 hover:text-teal-700 transition-colors"
                                >
                                    보유장비·의료진
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Clinic Hours */}
                    <div id="clinic-hours" className="col-span-1 lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                            <span className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center mr-2 text-teal-700 shadow-inner">🕒</span>
                            진료시간 · 공휴일 안내
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {CLINIC_DATA.hours.map((h) => (
                                <li key={h.shortLabel} className="flex justify-between items-start border-b border-slate-100 pb-2">
                                    <span className={`font-bold w-24 ${h.shortLabel === '토요일' ? 'text-teal-700' : 'text-slate-800'}`}>
                                        {h.shortLabel}
                                    </span>
                                    <div className="text-right text-slate-600">
                                        <span className="block font-medium text-slate-900">{h.time}</span>
                                        <span className="text-xs text-slate-500">{h.note}</span>
                                    </div>
                                </li>
                            ))}
                            <li className="flex justify-between items-center pt-1">
                                <span className="font-bold text-red-500 w-24">일요일·공휴일</span>
                                <div className="text-right">
                                    <span className="inline-block px-2.5 py-1 bg-red-50 text-red-600 rounded text-xs font-bold">
                                        정기휴무 (휴진)
                                    </span>
                                </div>
                            </li>
                        </ul>

                        <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
                            <p className="font-semibold text-slate-700">🅿️ 주차 안내</p>
                            <p>• {CLINIC_DATA.parking.primary}</p>
                            <p>• {CLINIC_DATA.parking.overflow}</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-8 text-center text-xs text-slate-400 space-y-1">
                    <p>대표자: {CLINIC_DATA.representative} | 사업자등록번호: {CLINIC_DATA.businessNumber} | 전화: {CLINIC_DATA.telephone}</p>
                    <p>&copy; {new Date().getFullYear()} {CLINIC_DATA.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
