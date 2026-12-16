export type { AdminProduct, ProductFieldChanges } from "./model/admin-product";
export {
  fetchAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteProductImage,
  buildProductForm,
  quickUpdateProduct,
} from "./api/adminProductApi";
