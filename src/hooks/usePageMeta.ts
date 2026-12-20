import { useEffect } from 'react';
import { useCopy } from '@/hooks/useSiteCopy';
import { siteConfig } from '@/config/content';

/**
 * Sets the browser tab title and the search-engine description.
 * Pass a page title for inner pages ("Pricing · BROOK AI"); omit it on the home page.
 */
export const usePageMeta = (pageTitle?: string) => {
  const { c } = useCopy();
  const home = c('site.seo_title');
  const description = c('site.seo_description');

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${siteConfig.name}` : home;
  }, [pageTitle, home]);

  useEffect(() => {
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, [description]);
};
