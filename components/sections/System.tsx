import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card";
import { systemSteps } from "../../lib/content";

export default function System() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            독강영어 4-Step 시스템
          </h2>
          <p className="text-base text-slate-600">
            진단-설계-훈련-피드백의 흐름으로 학생별 이해를 깊게 만듭니다.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {systemSteps.map((step) => (
            <Card key={step.title}>
              <CardHeader>
                <p className="text-sm font-semibold text-brand-600">{step.title}</p>
                <CardTitle>{step.subtitle}</CardTitle>
                <CardDescription>
                  {step.details.map((detail) => (
                    <span key={detail} className="block text-sm text-slate-600">
                      {detail}
                    </span>
                  ))}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          주말 자습/자기주도 지원은 학생 요청이 있을 경우 운영합니다. 자세한 운영 방식은 상담 시
          안내드립니다.
        </div>
      </div>
    </section>
  );
}

