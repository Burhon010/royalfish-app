import { STORE_INFO } from "@/shared/config/constants";
import { Container } from "@/shared/ui";
import { InfoCard } from "./InfoCard";

export function ContactInfo() {
  return (
    <section className="info-band" id="contacts">
      <Container className="info-grid">
        <InfoCard icon="clock" title="Часы работы" value={STORE_INFO.hours} note={STORE_INFO.hoursNote} />
        <InfoCard
          icon="pin"
          title="Адрес"
          value={STORE_INFO.address}
          note={
            <>
              {STORE_INFO.city} ·{" "}
              <a className="map-link" href={STORE_INFO.mapUrl} target="_blank" rel="noopener">
                Открыть на карте
              </a>
            </>
          }
        />
      </Container>
    </section>
  );
}
