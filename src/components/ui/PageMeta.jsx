import { useEffect } from 'react';

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — Effortless Productions`
      : 'Effortless Productions — Creativity Without Boundaries';
    document.title = fullTitle;

    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    }

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
  }, [title, description]);

  return null;
}
