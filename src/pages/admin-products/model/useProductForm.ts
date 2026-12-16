import { useEffect, useState } from "react";
import type { AdminProduct } from "@/entities/admin-product";

export interface ProductFormValues {
  name: string;
  category: string;
  weight: string;
  description: string;
  price: string;
  discount: string;
  isNew: boolean;
  inStock: boolean;
  wholesalePrice: string;
  wholesaleMinQty: string;
  availableRetail: boolean;
  availableWholesale: boolean;
}

const fromProduct = (p: AdminProduct | null, defaultCategory: string): ProductFormValues =>
  p
    ? {
        name: p.name,
        category: p.category,
        weight: p.weight,
        description: p.description || "",
        price: String(p.price),
        discount: String(p.discountPercent),
        isNew: p.isNew,
        inStock: p.inStock,
        wholesalePrice: p.wholesalePrice === null ? "" : String(p.wholesalePrice),
        wholesaleMinQty: String(p.wholesaleMinQty || 1),
        availableRetail: p.availableRetail,
        availableWholesale: p.availableWholesale,
      }
    : {
        name: "",
        category: defaultCategory,
        weight: "",
        description: "",
        price: "",
        discount: "0",
        isNew: false,
        inStock: true,
        wholesalePrice: "",
        wholesaleMinQty: "20",
        availableRetail: true,
        availableWholesale: true,
      };

/** Состояние формы товара + фото (новый файл / удаление текущего). */
export function useProductForm(product: AdminProduct | null, open: boolean, defaultCategory: string) {
  const [values, setValues] = useState<ProductFormValues>(() => fromProduct(product, defaultCategory));
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [removeImage, setRemoveImage] = useState(false);

  useEffect(() => {
    if (!open) return;
    setValues(fromProduct(product, defaultCategory));
    setFile(null);
    setPreview(product?.image ?? null);
    setRemoveImage(false);
  }, [open, product, defaultCategory]);

  const set = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => setValues((v) => ({ ...v, [key]: value }));

  const pickFile = (f: File | null) => {
    if (!f) return;
    setFile(f);
    setRemoveImage(false);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(String(e.target?.result ?? ""));
    reader.readAsDataURL(f);
  };

  const clearPhoto = () => {
    setFile(null);
    setRemoveImage(true);
    setPreview(null);
  };

  /** Проверка и сборка multipart-формы. Возвращает текст ошибки или FormData. */
  const build = (): string | FormData => {
    const name = values.name.trim();
    const weight = values.weight.trim();
    if (!name || !weight || values.price === "") return "Заполните название, вес и розничную цену.";
    if (!values.availableRetail && !values.availableWholesale)
      return "Товар должен быть доступен хотя бы в одном канале — рознице или опте.";
    if (values.availableWholesale && !values.wholesalePrice) return "Чтобы включить товар в опт, укажите оптовую цену.";

    const fd = new FormData();
    fd.append("name", name);
    fd.append("category", values.category);
    fd.append("weight", weight);
    fd.append("description", values.description.trim());
    fd.append("price", values.price);
    fd.append("discountPercent", values.discount || "0");
    fd.append("isNew", String(values.isNew));
    fd.append("inStock", String(values.inStock));
    if (values.wholesalePrice) fd.append("wholesalePrice", values.wholesalePrice);
    fd.append("wholesaleMinQty", values.wholesaleMinQty || "1");
    fd.append("availableRetail", String(values.availableRetail));
    fd.append("availableWholesale", String(values.availableWholesale));
    if (file) fd.append("image", file);
    else if (removeImage) fd.append("removeImage", "true");
    return fd;
  };

  return { values, set, preview, pickFile, clearPhoto, build };
}
