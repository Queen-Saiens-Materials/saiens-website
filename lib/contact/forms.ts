export const CONTACT_FORM_IDS = [
  // 新增收件表單頁時，須在此登記其 formId。
  "mobius-contact",
] as const;

export function isContactFormId(value: string): boolean {
  return (CONTACT_FORM_IDS as readonly string[]).includes(value);
}
