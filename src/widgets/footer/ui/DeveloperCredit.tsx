import { STORE_INFO } from "@/shared/config";
import { Icon } from "@/shared/ui/icon";

export function DeveloperCredit() {
  return (
    <a
      className="dev-credit"
      href={STORE_INFO.developerUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Developer — Instagram"
    >
      <span>Developer</span>
      <Icon name="instagram" />
    </a>
  );
}
