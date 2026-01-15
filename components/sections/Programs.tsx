"use client";

import { useState } from "react";
import { Card } from "../ui/Card";
import { programs } from "../../lib/content";
import { cn } from "../../lib/utils";

export default function Programs() {
  const [tab, setTab] = useState<"middle" | "high">("middle");
  const data = programs[tab];

  return (
    <section className="section bg-slate-50">
      <div className="container space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">중등/고등 과정</h2>
          <p className="text-base text-slate-600">
            학교별 흐름과 학습 목표를 연결해, 이해와 문제 해결을 함께 완성합니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["middle", "high"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                tab === key
                  ? "bg-brand-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200"
              )}
            >
              {programs[key].label}
            </button>
          ))}
        </div>
        <Card className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-brand-600">{data.label}</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">{data.target}</h3>
            <p className="mt-2 text-base text-slate-600">{data.goal}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {data.composition.map((item) => (
              <div key={item} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600">
              숙제·복습 루틴: {data.routine}
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600">
              피드백 리포트: {data.feedback}
            </div>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm text-slate-700">
            학교별 내신 범위를 반영해 맞춤 설계를 진행합니다.
          </div>
        </Card>
      </div>
    </section>
  );
}

