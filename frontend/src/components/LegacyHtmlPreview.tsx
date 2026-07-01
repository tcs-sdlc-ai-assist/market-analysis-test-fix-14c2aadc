import DOMPurify from "dompurify";
interface LegacyHtmlPreviewProps {
  html: string;
}

export function LegacyHtmlPreview({ html }: LegacyHtmlPreviewProps) {
  return <section className="legacy-preview" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />;
}
