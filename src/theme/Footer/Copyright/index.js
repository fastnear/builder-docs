import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OriginalFooterCopyright from '@theme-original/Footer/Copyright';

// Footer translations (i18n/<locale>/docusaurus-theme-classic/footer.json) are
// static strings, so a locale's copyright cannot compute the year. Every locale's
// copyright carries a `{year}` placeholder instead (docusaurus.config.js for
// English, footer.json for the others), filled here with the build year from
// `customFields.copyrightYear`. Using the build year rather than `new Date()` at
// render time keeps the server-rendered HTML and the hydrated client identical.
export default function FooterCopyright({ copyright, ...props }) {
  const { siteConfig } = useDocusaurusContext();
  const year = String(siteConfig.customFields?.copyrightYear ?? new Date().getFullYear());
  const filled = typeof copyright === 'string' ? copyright.replaceAll('{year}', year) : copyright;

  return <OriginalFooterCopyright {...props} copyright={filled} />;
}
