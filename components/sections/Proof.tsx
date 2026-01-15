import { Card } from "../ui/Card";
import { deepLearningExample } from "../../lib/content";

export default function Proof() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">깊이 있는 학습 예시</h2>
          <p className="text-base text-slate-600">
            한 문장을 끝까지 파고들어, 해석과 서술형을 동시에 완성하는 방식입니다.
          </p>
        </div>
        <Card className="space-y-5">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-base text-slate-700">
            “{deepLearningExample.sentence}”
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-white p-4">
              <p className="text-sm font-semibold text-brand-600">어법 포인트</p>
              <p className="mt-2 text-sm text-slate-600">{deepLearningExample.grammarPoint}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4">
              <p className="text-sm font-semibold text-brand-600">해석 포인트</p>
              <p className="mt-2 text-sm text-slate-600">{deepLearningExample.interpretation}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4">
              <p className="text-sm font-semibold text-brand-600">서술형 전환</p>
              <p className="mt-2 text-sm text-slate-600">{deepLearningExample.transformation}</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

