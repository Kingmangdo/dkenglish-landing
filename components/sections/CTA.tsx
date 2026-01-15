"use client";

import type React from "react";
import { useState } from "react";
import CTAButtons from "./CTAButtons";
import Button from "../ui/Button";
import { Card } from "../ui/Card";
import { notices } from "../../lib/content";
import { cn } from "../../lib/utils";

type FormType = "consult" | "level";

export default function CTA() {
  const [formType, setFormType] = useState<FormType>("consult");
  const [inquiryType, setInquiryType] = useState("정규");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("문의 제출", data);
    alert("문의가 접수되었습니다. 확인 후 연락드리겠습니다.");
    event.currentTarget.reset();
    setInquiryType(formType === "consult" ? "정규" : "레벨 진단");
  };

  return (
    <section id="contact" className="section">
      <div className="container space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            상담 예약 / 레벨 진단 신청 / 커리큘럼 문의
          </h2>
          <p className="text-base text-slate-600">
            김포 영어학원 상담이 필요하시다면 지금 편하게 문의해 주세요.
          </p>
          <CTAButtons />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setFormType("consult");
                  setInquiryType("정규");
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium",
                  formType === "consult"
                    ? "bg-brand-600 text-white"
                    : "border border-slate-200 text-slate-600"
                )}
              >
                상담 예약
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormType("level");
                  setInquiryType("레벨 진단");
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium",
                  formType === "level"
                    ? "bg-brand-600 text-white"
                    : "border border-slate-200 text-slate-600"
                )}
              >
                레벨 진단 신청
              </button>
            </div>
            <p className="text-sm text-slate-600">
              {formType === "consult"
                ? "현재 고민과 목표를 알려주시면 맞춤 상담을 안내드립니다."
                : "간단한 진단 절차와 일정 조율을 진행합니다."}
            </p>
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  학부모/학생
                  <select
                    name="role"
                    required
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="">선택</option>
                    <option value="parent">학부모</option>
                    <option value="student">학생</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  학년
                  <input
                    name="grade"
                    required
                    placeholder="예: 중2, 고1"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  학교
                  <input
                    name="school"
                    required
                    placeholder="예: 하늘빛중, 모담중"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  연락처
                  <input
                    name="contact"
                    required
                    placeholder="010-0000-0000"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  문의 유형
                  <select
                    name="inquiryType"
                    required
                    value={inquiryType}
                    onChange={(event) => setInquiryType(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="내신">내신</option>
                    <option value="정규">정규</option>
                    <option value="서술형">서술형</option>
                    <option value="문법">문법</option>
                    <option value="독해">독해</option>
                    <option value="레벨 진단">레벨 진단</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  메모
                  <input
                    name="memo"
                    placeholder="궁금한 내용을 간단히 적어주세요."
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <Button type="submit" size="lg">
                문의 제출
              </Button>
            </form>
          </Card>
          <div className="space-y-4">
            <Card className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">운영 안내</h3>
              <div className="space-y-2 text-sm text-slate-600">
                {notices.map((notice) => (
                  <div key={notice.title}>
                    <span className="block font-semibold text-slate-700">{notice.title}</span>
                    <span className="block">{notice.description}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900">오시는 길</h3>
              <div className="aspect-[4/3] w-full rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-500">
                지도 임베드 영역 (네이버/카카오맵 교체 가능)
              </div>
              <p className="text-sm text-slate-600">
                경기도 김포시 운양동 000-0 (상세 주소는 상담 시 안내)
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

