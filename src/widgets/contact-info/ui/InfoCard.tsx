import type { ReactNode } from "react";
import { Icon, type IconName } from "@/shared/ui/icon";

interface InfoCardProps {
  icon: IconName;
  title: string;
  value: string;
  note: ReactNode;
}

export function InfoCard({ icon, title, value, note }: InfoCardProps) {
  return (
    <div className="info-card">
      <Icon name={icon} className="info-icon" />
      <h3>{title}</h3>
      <p className="info-value">{value}</p>
      <p className="info-note">{note}</p>
    </div>
  );
}
