import Image from "next/image";
import CTAButtons from "./CTAButtons";
import { heroContent } from "../../lib/content";

export default function Hero() {
  return (
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold text-brand-600">김포 운양동 영어학원</p>
          <h1 className="text-3xl font-semibold leading-tight text-slate-900 md:text-5xl">
            {heroContent.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-600 md:text-lg">
            {heroContent.subtitle}
          </p>
          <CTAButtons />
          <p className="text-sm text-slate-500">{heroContent.contactNote}</p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 shadow-soft">
          <div className="absolute inset-0 grid-line opacity-60" aria-hidden="true" />
          <div className="relative p-6">
            <Image
              src="/hero-placeholder.svg"
              alt="독강영어 학습 장면"
              width={520}
              height={420}
              className="h-auto w-full rounded-2xl"
              priority
            />
            <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600">
              운양동 중등 영어·운양동 고등 영어 과정에 맞춘 진단과 설계가 시작점입니다.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

