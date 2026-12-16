import { partnerApi } from "@/shared/api";
import type { PartnerProduct } from "../model/partner-product";

export const fetchPartnerCatalog = () => partnerApi.get<PartnerProduct[]>("/api/partners/catalog");
