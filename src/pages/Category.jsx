// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { Helmet } from 'react-helmet-async';
// import styled from 'styled-components';
// import SiteCard from '../components/SiteCard/SiteCard';
// import sitesData from '../data/sites.json';
// import { FormattedMessage } from 'react-intl';

// const Container = styled.div`
//   padding: 16px;
// `;

// const Title = styled.h1`
//   font-size: 30px;
//   font-weight: 700;
//   text-align: center;
//   margin-bottom: 16px;
//   color: #e5e7eb;
// `;

// const Description = styled.p`
//   color: #e9e9e9;
//   text-align: center;
//   margin-bottom: 16px;
// `;

// const CardGrid = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
// `;

// function Category() {
//   const { category } = useParams();
//   const categoryData = sitesData.categories.find((cat) => cat.slug === category);

//   if (!categoryData) return <Container>Категория не найдена</Container>;

//   return (
//     <Container>
//       <Helmet>
//         <title>{categoryData.name} - Всё в одном</title>
//         <meta name="description" content={categoryData.description} />
//       </Helmet>
//       <Title>
//   {categoryData.int ? (
//     <FormattedMessage id={categoryData.int} defaultMessage={categoryData.name} />
//   ) : (
//     categoryData.name
//   )}
// </Title>

// <Description>
//   {categoryData.desc ? (
//     <FormattedMessage id={categoryData.desc} defaultMessage={categoryData.description} />
//   ) : (
//     categoryData.description
//   )}
// </Description>

// <CardGrid>
//   {categoryData.sites.map((site) => (
//     <SiteCard
//       key={site.id}
//       title={site.title}
//       description={
//         site.intDesc ? (
//           <FormattedMessage id={site.intDesc} defaultMessage={site.description} />
//         ) : (
//           site.description
//         )
//       }
//       url={site.url}
//       logo={site.logo}
//       preview={site.preview}
//     />
//   ))}
// </CardGrid>

//     </Container>
//   );
// }

// export default Category;

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import SiteCard from '../components/SiteCard/SiteCard';
import sitesData from '../data/sites.json';
import { FormattedMessage } from 'react-intl';

const Container = styled.div`
  padding: 0 16px;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 16px;
  color: #e5e7eb;
`;

const Description = styled.p`
  color: #e9e9e9;
  text-align: center;
  margin-bottom: 16px;
`;

const CardGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

const BackButton = styled.button`
  font-size: 0.875rem;
  /* color: #ffd700;
  font-weight: 600;
  border: none;
  border: 2px solid #373737;
  background-color: #606062;
  border-radius: 8px;
  padding: 8px 16px;
  margin-left: 100px;
  cursor: pointer;
  transition: background 0.2s ease; */
  color: #ffd700;
  font-weight: 600;
  border: none;
  border-left: 1px solid #ffd700;
  border-right: 1px solid #ffd700;
  border-bottom: 1px solid #ffd700;
  background-color: #313131;
  border-radius: 0 0 5px 5px;
  /* line-height: 1; */
  /* border-radius: 8px; */
  padding: 8px 16px 6px;
  /* margin-left: 100px; */
  cursor: pointer;
  /* transition: background 0.2s ease; */

  &:hover {
    /* background-color: #313131; */
    box-shadow: 0 4px 40px #ffd70096;
    background-color: #ffd700;
    color: #313131;
  }
  &::before {
    content: '';
    display: inline-block;
    width: 0;
    height: 0;
    margin-right: 8px;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
    border-right: 8px solid #e5c100; /* цвет стрелки */
  }
`;

const Dropdown = styled.div`
  position: relative;
  display: inline-block;
  cursor: pointer;
  border-left: 1px solid #ffd700;
  border-right: 1px solid #ffd700;
  border-bottom: 1px solid #ffd700;
  background-color: #313131;
  border-radius: 0 0 5px 5px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const DropdownMenu = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  position: fixed;
  background-color: #313131;
  width: 100%;
  max-width: 1728px;
  overflow-y: auto;
  top: 108px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;

  /* 🔑 Анимация */
  max-height: ${({ open }) => (open ? '90vh' : '0')};
  opacity: ${({ open }) => (open ? 1 : 0)};
  visibility: ${({ open }) => (open ? 'visible' : 'hidden')};
  transition:
    max-height 0.4s ease-in-out,
    opacity 0.3s ease-in-out;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(140px, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 10px 12px;
  font-family:
    Ubuntu,
    DejaVu Sans,
    Verdana,
    Arial,
    sans-serif;
  border: 1px solid #444;
  color: ${({ active }) => (active ? '#313131' : '#adadad')};
  background-color: ${({ active }) => (active ? '#ffd700' : 'transparent')};
  text-decoration: none;
  font-size: 0.875rem;
  transition: background 0.2s;

  &::before {
    content: '›';
    margin-right: 8px;
    color: ${({ active }) => (active ? '#313131' : '#ffd700')};
    transition: color 0.2s;
  }

  &:hover {
    background-color: #ffd700;
    color: #313131;
  }
  &:hover::before {
    color: #313131;
  }
`;

const CategoryTitle = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #ffd700;
  font-size: 0.875rem;
  /* background: #ffd700; */
  font-weight: 600;
  /* line-height: 1; */
  /* border-radius: 5px 5px 0 0; */
  padding: 8px 16px 6px;

  /* border-left: 1px solid #ffd700;
  border-right: 1px solid #ffd700;
  border-top: 1px solid #ffd700; */
  /* height: 32px; */
  &:hover {
    box-shadow: 0 4px 40px #ffd70096;

    background-color: #ffd700;
    color: #313131;
  }
  &::after {
    content: '›'; /* тот же символ */
    display: inline-block;
    margin-left: 6px;
    transform: rotate(90deg); /* повернули вниз */
    transition: transform 0.2s;
  }
`;

const CategoryContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 65%;
  margin: 0 auto;
`;

function Category() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [show18, setShow18] = useState(false);
  const [pendingSlug, setPendingSlug] = useState(null);

  const categoryData = sitesData.categories.find(
    (cat) => cat.slug === category
  );

  if (!categoryData) return <Container>Категория не найдена</Container>;

  return (
    <Container>
      <Helmet>
        <title>{categoryData.name} - Всё в одном</title>
        <meta name="description" content={categoryData.description} />
      </Helmet>
      <CategoryContainer>
        {/* <BackButton onClick={() => navigate(-1)}>
          <FormattedMessage id="back_button" defaultMessage="Назад" />
        </BackButton> */}
        <Dropdown
          onClick={() => setOpen((o) => !o)}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <CategoryTitle>
            <FormattedMessage
              id="header_categories"
              defaultMessage="Categories"
            />
          </CategoryTitle>
          <DropdownMenu open={open}>
            {sitesData.categories.map((cat) => (
              <DropdownItem
                key={cat.slug}
                to="#"
                active={cat.slug === category}
                onClick={(e) => {
                  e.preventDefault();

                  if (cat.slug === 'Adult') {
                    setPendingSlug(cat.slug);
                    setShow18(true);
                  } else {
                    navigate(`/category/${cat.slug}`);
                  }
                }}
              >
                <FormattedMessage id={cat.int} defaultMessage={cat.name} />
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      </CategoryContainer>
      <Title>
        {categoryData.int ? (
          <FormattedMessage
            id={categoryData.int}
            defaultMessage={categoryData.name}
          />
        ) : (
          categoryData.name
        )}
      </Title>

      <Description>
        {categoryData.desc ? (
          <FormattedMessage
            id={categoryData.desc}
            defaultMessage={categoryData.description}
          />
        ) : (
          categoryData.description
        )}
      </Description>

      <CardGrid>
        {categoryData.sites.map((site) => (
          <SiteCard
            key={site.id}
            title={site.title}
            description={
              site.intDesc ? (
                <FormattedMessage
                  id={site.intDesc}
                  defaultMessage={site.description}
                />
              ) : (
                site.description
              )
            }
            url={site.url}
            logo={site.logo}
            preview={site.preview}
          />
        ))}
      </CardGrid>
      {show18 && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: '#fff',
              padding: '24px',
              borderRadius: '10px',
              width: '350px',
              textAlign: 'center',
            }}
          >
            <h3>
              <FormattedMessage id="adult_text" defaultMessage="18 წლის ხარ?" />
            </h3>

            <p>
              <FormattedMessage
                id="adult_info"
                defaultMessage="კატეგორიაში შესვლა შეზღუდულია არასრულწლოვნებისთვის."
              />
            </p>

            <button
              style={{
                padding: '10px 16px',
                background: '#ffd700',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                margin: '10px',
              }}
              onClick={() => {
                setShow18(false);
                navigate(`/category/${pendingSlug}`);
              }}
            >
              <FormattedMessage
                id="adult_age"
                defaultMessage="დიახ, მე ვარ 18+ წლის"
              />
            </button>

            <button
              style={{
                padding: '10px 16px',
                background: '#ccc',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                margin: '10px',
              }}
              onClick={() => setShow18(false)}
            >
              <FormattedMessage id="adult_confirm" defaultMessage="არა" />
            </button>
          </div>
        </div>
      )}
    </Container>
  );
}

export default Category;
