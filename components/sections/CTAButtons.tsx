import Button from "../ui/Button";

type CTAButtonsProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function CTAButtons({ className, size = "md" }: CTAButtonsProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        <Button href="#contact" size={size}>
          상담 예약
        </Button>
        <Button href="#contact" size={size} variant="secondary">
          레벨 진단 신청
        </Button>
        <Button href="#contact" size={size} variant="ghost">
          커리큘럼 문의
        </Button>
      </div>
    </div>
  );
}

