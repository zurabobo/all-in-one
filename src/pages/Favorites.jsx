// ...existing code...
import React, { useEffect, useState } from 'react';
import { getFavorites } from '../utils/favorites';
import SiteCard from '../components/SiteCard/SiteCard';
import sitesData from '../data/sites.json';
import styled from 'styled-components';

export default function FavoritesPage() {
  const [favs, setFavs] = useState(() => getFavorites());

  const CardGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 20px;
  `;

  // flatten all sites from categories
  const allSites = (sitesData?.categories || [])
    .flatMap((cat) => cat.sites || [])
    .filter((s) => s && Object.keys(s).length);

  function findFullSite(item) {
    if (!item) return null;
    // if item is primitive string/number
    if (typeof item === 'string' || typeof item === 'number') {
      const str = String(item).toLowerCase();
      return (
        allSites.find(
          (s) =>
            String(s.id ?? '').toLowerCase() === str ||
            String(s.url ?? '').toLowerCase() === str ||
            String(s.title ?? '').toLowerCase() === str ||
            (s.url && s.url.toLowerCase().includes(str))
        ) || null
      );
    }
    // if item is object with id/url/title
    if (typeof item === 'object') {
      const id = item.id ?? item.url ?? item.title;
      if (!id) return null;
      const str = String(id).toLowerCase();
      return (
        allSites.find(
          (s) =>
            String(s.id ?? '').toLowerCase() === str ||
            String(s.url ?? '').toLowerCase() === str ||
            String(s.title ?? '').toLowerCase() === str
        ) || null
      );
    }
    return null;
  }

  useEffect(() => {
    function reload() {
      setFavs(getFavorites());
    }
    window.addEventListener('favorites_updated', reload);
    window.addEventListener('storage', reload);
    return () => {
      window.removeEventListener('favorites_updated', reload);
      window.removeEventListener('storage', reload);
    };
  }, []);

  if (!favs || favs.length === 0)
    return <div>У вас пока нет избранных сайтов.</div>;
  return (
    <CardGrid>
      {favs.map((site, idx) => {
        const resolved = findFullSite(site);
        // ensure we pass object to SiteCard (minimal fallback if resolved is primitive)
        const toPass =
          typeof resolved === 'object'
            ? resolved
            : { id: resolved, title: resolved, url: resolved };

        // pass explicit props so SiteCard has title/description/url/logo/preview and site for id
        const key = toPass.id ?? toPass.url ?? idx;
        return (
          <SiteCard
            key={key}
            site={site}
            title={toPass.title}
            description={toPass.description}
            intDesc={toPass.intDesc}
            url={toPass.url}
            logo={toPass.logo}
            preview={toPass.preview}
          />
        );
      })}
    </CardGrid>
  );
}
// ...existing code...
