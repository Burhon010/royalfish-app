import { AdminLayout, AdminToast } from "@/widgets/admin-layout";
import { PromoManager } from "@/widgets/promo-manager";

export function AdminPromoPage() {
  return (
    <AdminLayout title="Реклама на главной">
      <PromoManager toast={<AdminToast />} />
    </AdminLayout>
  );
}
