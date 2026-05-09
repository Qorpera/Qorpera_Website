import { QorperaBrandMark } from "@/components/qorpera-brand";

interface QorperaLogoProps {
  width?: number;
  height?: number;
  className?: string;
  color?: string;
}

export function QorperaLogo({
  width = 80,
  height,
  className,
  color,
}: QorperaLogoProps) {
  return (
    <QorperaBrandMark
      className={className}
      color={color}
      height={height ?? width}
      title="Qorpera"
      width={width}
    />
  );
}
