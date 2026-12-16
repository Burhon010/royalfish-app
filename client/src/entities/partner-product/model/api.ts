import { partnerApi } from "@/shared/api";
import type { PartnerProduct } from "./types";

export const fetchPartnerCatalog = () => partnerApi.get<PartnerProduct[]>("/api/partners/catalog");
