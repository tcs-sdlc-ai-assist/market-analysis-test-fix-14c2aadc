type TemplateRecord = Record<string, string | number | boolean>;

export function renderTemplate(template: string, record: TemplateRecord): string {
  const renderer = new Function("record", `with (record) { return \`${template}\`; }`);
  return renderer(record) as string;
}
