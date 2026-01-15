import CTAButtons from "./CTAButtons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="container space-y-6">
        <CTAButtons size="sm" />
        <div className="space-y-2 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">독강영어 | 김포 운양동 중·고등 영어학원</p>
          <p>사업자 등록번호: 000-00-00000 (placeholder)</p>
          <p>주소: 경기도 김포시 운양동 000-0 (placeholder)</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
          <a href="#" className="hover:text-slate-700">
            개인정보처리방침
          </a>
          <a href="#" className="hover:text-slate-700">
            이용약관
          </a>
        </div>
      </div>
    </footer>
  );
}

