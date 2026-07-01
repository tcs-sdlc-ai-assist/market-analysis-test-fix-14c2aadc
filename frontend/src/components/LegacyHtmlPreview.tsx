import DOMPurify from "dompurify";
interface LegacyHtmlPreviewProps {
  html: string;
}

export function LegacyHtmlPreview({ html }: LegacyHtmlPreviewProps) {
  const sanitizedHtml = DOMPurify.sanitize(html);
  return <section className="legacy-preview" dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;
}
