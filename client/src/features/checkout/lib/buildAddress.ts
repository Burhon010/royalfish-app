export interface AddressParts {
  street: string;
  entrance: string;
  intercom: string;
  floor: string;
  apartment: string;
}

/** «улица, подъезд 2, этаж 5, кв. 10, домофон 10» */
export function buildAddress(a: AddressParts): string {
  const street = a.street.trim();
  if (!street) return "";
  const parts = [street];
  if (a.entrance.trim()) parts.push(`подъезд ${a.entrance.trim()}`);
  if (a.floor.trim()) parts.push(`этаж ${a.floor.trim()}`);
  if (a.apartment.trim()) parts.push(`кв. ${a.apartment.trim()}`);
  if (a.intercom.trim()) parts.push(`домофон ${a.intercom.trim()}`);
  return parts.join(", ");
}
