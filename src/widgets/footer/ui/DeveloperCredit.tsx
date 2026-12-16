import { STORE_INFO } from "@/shared/config/constants";
import { Icon } from "@/shared/ui";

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
