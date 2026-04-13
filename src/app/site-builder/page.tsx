export const metadata = {
  title: 'AI Site Builder — Evolve Smarter',
  description: 'Generate enriched GHL AI Studio prompts for any local business in seconds.',
};

export default function SiteBuilderPage() {
  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
      <SiteBuilderApp />
    </div>
  );
}

function SiteBuilderApp() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: '' }}
      suppressHydrationWarning
    />
  );
}
