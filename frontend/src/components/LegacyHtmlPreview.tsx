interface LegacyHtmlPreviewProps {
  html: string;
}

export function LegacyHtmlPreview({ html }: LegacyHtmlPreviewProps) {
  return <section className="legacy-preview" dangerouslySetInnerHTML={{ __html: html }} />;
}
