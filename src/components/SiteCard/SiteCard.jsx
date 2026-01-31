// import React from 'react';
// import { Card, CardTitle, Description, Logo, Preview, LogoPreview } from '../SiteCard/SiteCardStyle';
// import { Link } from 'react-router-dom';
// import { FormattedMessage } from 'react-intl';

// function SiteCard({ title, description, url, logo, preview }) {
//   const fallbackLogo = '/images/fallback-logo.png';

//   return (
//     <Card as={Link} target="_blank" rel="noopener noreferrer" to={url}>
//       <Logo
//           src={logo || fallbackLogo}
//           alt={`${title} logo`}
//           loading="lazy"
//           onError={(e) => { e.target.src = fallbackLogo; }}
//         />
//       <CardTitle >
//       <FormattedMessage id={title} />
//       </CardTitle>
//       <Description>{description}</Description>
//       <LogoPreview>
//         <Preview
//           src={preview || fallbackLogo}
//           alt={`${title} logo`}
//           loading="lazy"
//           onError={(e) => { e.target.src = fallbackLogo; }}
//         />
//       </LogoPreview>
//     </Card>
//   );
// }

// export default React.memo(SiteCard);

// ...existing code...
// ...existing code...
import React, { useState, useRef, useEffect } from 'react';
import {
  Card,
  CardTitle,
  Description,
  Logo,
  Preview,
  LogoPreview,
  FavoriteBtn,
  FavoriteCont,
} from './SiteCardStyle';
import { Link } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { isFavorite, toggleFavorite } from '../../utils/favorites';

function SiteCard({ title, description, url, logo, preview, site, intDesc }) {
  const fallbackLogo = '/images/fallback-logo.png';
  const [previewPosition, setPreviewPosition] = useState('200px');
  const cardRef = useRef(null);

  // normalize incoming site: accept string id or object
  const incomingSite =
    typeof site === 'string'
      ? { id: site, title: site, url: site }
      : site || {};
  const siteId =
    incomingSite.id ?? url ?? title ?? incomingSite.url ?? incomingSite.title;
  if (!siteId) return null;

  const displayTitle = title ?? incomingSite.title ?? siteId;
  const fmId = `site.${siteId}`;

  const [favorite, setFavorite] = useState(() => isFavorite(siteId));

  useEffect(() => {
    function onStorage(e) {
      if (e.key === 'favorites_v1') {
        setFavorite(isFavorite(siteId));
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [siteId]);

  function handleToggleFavorite(e) {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    // pass object when possible so favorites store some metadata
    toggleFavorite(incomingSite.id ? incomingSite : siteId);
    setFavorite((prev) => !prev);
  }

  const handleMouseEnter = () => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.bottom + 200 > windowHeight) {
        setPreviewPosition('auto');
      } else {
        setPreviewPosition('200px');
      }
    }
  };

  return (
    <Card
      as={Link}
      target="_blank"
      rel="noopener noreferrer"
      to={url ?? incomingSite.url ?? '#'}
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
    >
      {/* <FavoriteBtn
        aria-pressed={favorite}
        onClick={handleToggleFavorite}
        title={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        className="favorite-btn"
      >
        {favorite ? '★' : '☆'}
      </FavoriteBtn> */}
      <Logo
        src={logo || incomingSite.logo || fallbackLogo}
        alt={`${displayTitle} logo`}
        loading="lazy"
        onError={(e) => {
          e.target.src = fallbackLogo;
        }}
      />
      <FavoriteCont>
        <CardTitle>
          <FormattedMessage id={fmId} defaultMessage={displayTitle} />
        </CardTitle>
        <FavoriteBtn
          aria-pressed={favorite}
          onClick={handleToggleFavorite}
          title={favorite ? 'ამოშალეთ ფავორიტებიდან' : 'დაამატეთ ფავორიტებში'}
          className="favorite-btn"
        >
          {favorite ? '★' : '☆'}
        </FavoriteBtn>
      </FavoriteCont>
      {intDesc ? (
        <Description>
          {' '}
          <FormattedMessage id={intDesc} defaultMessage={description} />
        </Description>
      ) : (
        <Description>{description ?? incomingSite.description}</Description>
      )}
      <LogoPreview
        style={{
          top: previewPosition,
          bottom: previewPosition === 'auto' ? '103%' : 'auto',
        }}
      >
        <Preview
          src={preview || incomingSite.preview || fallbackLogo}
          alt={`${displayTitle} preview`}
          loading="lazy"
          onError={(e) => {
            e.target.src = fallbackLogo;
          }}
        />
      </LogoPreview>
    </Card>
  );
}

export default React.memo(SiteCard);
// ...existing code...
