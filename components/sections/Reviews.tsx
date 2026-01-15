import { Card } from "../ui/Card";
import { reviews } from "../../lib/content";

export default function Reviews() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">수업 후기</h2>
          <p className="text-base text-slate-600">
            과장 없이, 실제 학습 경험에서 느낀 변화를 담았습니다.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <Card key={review.name} className="space-y-3">
              <p className="text-sm text-slate-600">“{review.quote}”</p>
              <p className="text-sm font-semibold text-slate-900">{review.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

