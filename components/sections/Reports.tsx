import { Card } from "../ui/Card";
import { reportExample } from "../../lib/content";

export default function Reports() {
  return (
    <section className="section bg-slate-50">
      <div className="container space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">리포트/소통</h2>
          <p className="text-base text-slate-600">
            학부모가 이해하기 쉬운 언어로 학습 과정을 공유합니다.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="space-y-5">
            <h3 className="text-lg font-semibold text-slate-900">{reportExample.title}</h3>
            <div className="grid gap-3 md:grid-cols-2">
              {reportExample.points.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600"
                >
                  <span className="block text-xs font-semibold text-brand-600">{item.label}</span>
                  <span className="mt-2 block text-sm text-slate-700">{item.value}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500">{reportExample.note}</p>
          </Card>
          <div className="space-y-4">
            <Card className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900">피드백 흐름</h3>
              <p className="text-sm text-slate-600">
                수업 후 이해도 점검 → 학습 리포트 작성 → 가정 공유 → 다음 주 전략 설계
              </p>
            </Card>
            <Card className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900">관리 루틴</h3>
              <p className="text-sm text-slate-600">
                출결/과제/복습 체크를 통해 학습 흐름이 끊기지 않도록 돕습니다.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

