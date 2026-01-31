import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage } from 'react-intl';
import sitesData from '../../data/sites.json';
import logo from '../../logo.png';
import DateTime from '../DateTime/DateTime';
import LangBar from '../LangBar/LangBar';
import {
  HeaderContainer,
  Logo,
  Nav,
  NavLink,
  BurgerButton,
  Overlay,
  MobileMenu,
  MobileNav,
  MobileSection,
  MobileSectionToggle,
  MobileDropdownGrid,
  MobileDropdownItem,
  DesktopOnly,
} from './HeaderStyle';

// 🔒 Хук для блокировки скролла при открытом меню
function useLockBodyScroll(lock) {
  useEffect(() => {
    const body = document.body;
    if (lock) {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      body.dataset.prevScrollY = String(scrollY);
      Object.assign(body.style, {
        position: 'fixed',
        top: `-${scrollY}px`,
        left: '0',
        right: '0',
        width: '100%',
        overflow: 'hidden',
        touchAction: 'none',
        overscrollBehavior: 'none',
      });
    } else {
      const prev = body.dataset.prevScrollY;
      Object.assign(body.style, {
        position: '',
        top: '',
        left: '',
        right: '',
        width: '',
        overflow: '',
        touchAction: '',
        overscrollBehavior: '',
      });
      if (prev !== undefined) {
        window.scrollTo(0, parseInt(prev, 10) || 0);
        delete body.dataset.prevScrollY;
      }
    }
  }, [lock]);
}

function Header({ languageChange, isClicked, currentLocale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);

  const location = useLocation();
  const match = location.pathname.match(/^\/category\/([^/]+)/);
  const currentCategorySlug = match ? match[1] : null;
  const currentCategory = sitesData.categories.find(
    (c) => c.slug === currentCategorySlug
  );

  // 🚫 Блокируем скролл при открытом меню
  useLockBodyScroll(menuOpen);

  return (
    <HeaderContainer>
      <Helmet>
        <title>All in One</title>
      </Helmet>

      <Link to="/" aria-label="Home">
        <Logo src={logo} alt="All in One Logo" loading="lazy" />
      </Link>
      <div>
        <DateTime currentLocale={currentLocale} />

        {/* 📌 Desktop версия */}
        <DesktopOnly>
          <div>
            {/* <DateTime currentLocale={currentLocale} /> */}
            <Nav>
              <NavLink to="/">
                <FormattedMessage id="header_navlink" defaultMessage="Home" />
              </NavLink>
              <NavLink to="/favorites">
                <FormattedMessage
                  id="header_favorites"
                  defaultMessage="Favorites"
                />
              </NavLink>
              {sitesData.categories
                .filter((cat) => ['weather', 'tv', 'sports'].includes(cat.slug))
                .map((cat) => (
                  <NavLink key={cat.slug} to={`/category/${cat.slug}`}>
                    <FormattedMessage id={cat.int} defaultMessage={cat.name} />
                  </NavLink>
                ))}
              <NavLink to="/contacts">
                <FormattedMessage
                  id="header_contact"
                  defaultMessage="Contacts"
                />
              </NavLink>
            </Nav>
          </div>
        </DesktopOnly>
      </div>
      <DesktopOnly>
        <LangBar
          languageChange={languageChange}
          isClicked={isClicked}
          currentLocale={currentLocale}
        />
      </DesktopOnly>

      {/* 🍔 Mobile версия */}
      <BurgerButton
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
      </BurgerButton>

      <Overlay open={menuOpen} onClick={() => setMenuOpen(false)} />
      <MobileMenu
        id="mobile-menu"
        open={menuOpen}
        onClick={(e) => e.stopPropagation()}
      >
        <MobileSection>
          <MobileSectionToggle
            type="button"
            onClick={() => setCatsOpen((o) => !o)}
            aria-expanded={catsOpen}
          >
            <FormattedMessage
              id="header_categories"
              defaultMessage="Categories"
            />
          </MobileSectionToggle>
          <MobileDropdownGrid open={catsOpen}>
            {sitesData.categories.map((cat) => (
              <MobileDropdownItem
                key={cat.slug}
                to={`/category/${cat.slug}`}
                end
                onClick={() => setMenuOpen(false)}
              >
                <FormattedMessage id={cat.int} defaultMessage={cat.name} />
              </MobileDropdownItem>
            ))}
          </MobileDropdownGrid>
        </MobileSection>

        <MobileNav>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            <FormattedMessage id="header_navlink" defaultMessage="Home" />
          </NavLink>
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>
            <FormattedMessage
              id="header_favorites"
              defaultMessage="Favorites"
            />
          </NavLink>
          {sitesData.categories
            .filter((cat) => ['weather', 'tv', 'sports'].includes(cat.slug))
            .map((cat) => (
              <NavLink
                key={cat.slug}
                to={`/category/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
              >
                <FormattedMessage id={cat.int} defaultMessage={cat.name} />
              </NavLink>
            ))}
          <NavLink to="/contacts" onClick={() => setMenuOpen(false)}>
            <FormattedMessage id="header_contact" defaultMessage="Contacts" />
          </NavLink>
        </MobileNav>

        <LangBar
          languageChange={languageChange}
          isClicked={isClicked}
          currentLocale={currentLocale}
        />
      </MobileMenu>
    </HeaderContainer>
  );
}

export default Header;

// Header.jsx
// Header.jsx
// import React, { useState } from 'react';
// import sitesData from '../../data/sites.json';
// import { HeaderContainer, Nav, NavLink, Logo } from './HeaderStyle';
// import LangBar from '../LangBar/LangBar';
// import { FormattedMessage } from 'react-intl';
// import logo from '../../logo.png';
// import { Link, useLocation } from 'react-router-dom';
// import DateTime from '../DateTime/DateTime';
// import styled from 'styled-components';

// const Dropdown = styled.div`
//   position: relative;
//   display: inline-block;
//   cursor: pointer;
// `;

// const DropdownMenu = styled.div`
//   display: ${({ open }) => (open ? 'grid' : 'none')};
//   grid-template-columns: repeat(4, minmax(180px, 1fr)); /* 4 столбца */
//   position: absolute;
//   background-color: #313131;
//   min-width: 820px;
//   max-width: 95vw; /* адаптивно под экран */
//   max-height: 90vh;
//   overflow-y: auto;
//   top: 102%;
//   left: 50%;
//   transform: translateX(-50%);
//    z-index: 999;
//   @media (max-width: 768px) {
//   grid-template-columns: repeat(2, minmax(140px, 1fr)); /* 2 столбца */
//   min-width: 90vw;
// }

// @media (max-width: 480px) {
//   grid-template-columns: 1fr; /* в один столбец */
//   min-width: 95vw;
// }

// `;

// const DropdownItem = styled(Link)`
//   display: block;
//   padding: 10px 12px;
//   font-family: Ubuntu, DejaVu Sans, Verdana, Arial, sans-serif;
//   border: 1px solid #444;
//   color: #adadad;
//   text-decoration: none;
//   font-size: 14px;
//   /* border-radius: 6px; */
//   transition: background 0.2s;
//   &::before {
//     content: "›";
//     margin-right: 8px;
//     color: #ffd700;
//     transition: color 0.2s;
//   }
//   &:hover {
//     background-color: #ffd700;
//     color: #313131;
//   }
//   &:hover::before {
//     color: #313131; /* при hover меняется цвет стрелки */
//   }
// `;

// const CategoryTitle = styled.div`
//   position: relative;
//   display: flex;
//   align-items: center;
//   cursor: pointer;
//   color: #ffd700;
//   /* background: #ffd700; */
//   font-weight: 600;
//   border-radius: 5px 5px 0 0;
//   padding: 0 6px 0;
//   border-left: 1px solid #ffd700;
//   border-right: 1px solid #ffd700;
//   border-top: 1px solid #ffd700;
//   height: 32px;
//   &:hover {
//     background-color: #ffd700;
//     color: #313131;
//   }
//   &::after {
//     content: "›"; /* тот же символ */
//     display: inline-block;
//     margin-left: 6px;
//     transform: rotate(90deg); /* повернули вниз */
//     transition: transform 0.2s;
//   }

// `;

// function Header({ languageChange, isClicked, currentLocale }) {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();

//   // Проверяем: мы НЕ на главной странице
//   const isCategoryPage = location.pathname.startsWith('/category/');

//   return (
//     <HeaderContainer>
//       <Link to="/">
//         <Logo src={logo}></Logo>
//       </Link>

//       <div>
//         <DateTime currentLocale={currentLocale} />
//         <Nav>
//           <NavLink to="/">
//             <FormattedMessage id="header_navlink" />
//           </NavLink>

//           <NavLink to="/contacts">
//             <FormattedMessage id="header_contact" />
//           </NavLink>
//           {/* Dropdown только внутри категорий */}
//           {isCategoryPage ? (
//             <Dropdown
//               onMouseEnter={() => setOpen(true)}
//               onMouseLeave={() => setOpen(false)}
//             >
//               <CategoryTitle>
//                 <FormattedMessage
//                   id="header_categories"
//                   defaultMessage="Categories"
//                 />
//               </CategoryTitle>
//               <DropdownMenu open={open}>
//                 {sitesData.categories.map((category) => (
//                   <DropdownItem
//                     key={category.slug}
//                     to={`/category/${category.slug}`}
//                   >
//                     <FormattedMessage
//                       id={category.int}
//                       defaultMessage={category.name}
//                     />
//                   </DropdownItem>
//                 ))}
//               </DropdownMenu>
//             </Dropdown>
//           ) : (
//             sitesData.categories
//               .filter((category) =>
//                 ['weather', 'tv', 'sports'].includes(category.slug)
//               )
//               .map((category) => (
//                 <NavLink key={category.slug} to={`/category/${category.slug}`}>
//                   <FormattedMessage
//                     id={category.int}
//                     defaultMessage={category.name}
//                   />
//                 </NavLink>
//               ))
//           )}
//         </Nav>
//       </div>

//       <LangBar
//         languageChange={languageChange}
//         isClicked={isClicked}
//         currentLocale={currentLocale}
//       />
//     </HeaderContainer>
//   );
// }

// export default Header;
