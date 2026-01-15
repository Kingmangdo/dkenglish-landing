import { Card } from "../ui/Card";
import { notices } from "../../lib/content";

export default function Notices() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">공지</h2>
          <p className="text-base text-slate-600">운영과 관련된 주요 안내입니다.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {notices.map((notice) => (
            <Card key={notice.title} className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900">{notice.title}</h3>
              <p className="text-sm text-slate-600">{notice.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

