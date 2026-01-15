import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card";
import { painPoints, solutionCopy } from "../../lib/content";

export default function ProblemSolution() {
  return (
    <section className="section bg-slate-50">
      <div className="container space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">학부모가 느끼는 고민</h2>
          <p className="text-base text-slate-600">
            학습 과정에서 생기는 흔들림을 정확히 짚고, 해결까지 이어지는 수업 구조를 설계합니다.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {painPoints.map((point) => (
            <Card key={point}>
              <CardHeader>
                <CardTitle>{point}</CardTitle>
                <CardDescription>정확한 진단 없이 반복되는 학습은 쉽게 지칩니다.</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-soft md:p-8">
          <h3 className="text-xl font-semibold text-slate-900">{solutionCopy.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{solutionCopy.description}</p>
        </div>
      </div>
    </section>
  );
}

