import { faqs } from "../../lib/content";

export default function FAQ() {
  return (
    <section className="section bg-slate-50">
      <div className="container space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">FAQ</h2>
          <p className="text-base text-slate-600">자주 문의하시는 내용을 정리했습니다.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <summary className="cursor-pointer text-base font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

