import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FormattedMessage } from 'react-intl';

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid #393939;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
  width: 250px;
  background-color: ${(props) => (props.hovered ? '#ffd700' : '#606062')};
  transition: 0.1s;
  cursor: pointer;
  &:hover {
    /* box-shadow: 0 4px 6px rgba(0, 0, 0, 0.4); */
    cursor: pointer;
    transform: translateY(-5px);
    /* transform: scale(1.07); */

  }
`;

const CardTitle = styled.h2`
  font-family:
    Ubuntu,
    DejaVu Sans,
    Verdana,
    Arial,
    sans-serif;
  color: ${(props) => (props.hovered ? '#474747' : '#e5e7eb')};
  font-size: 1.125rem;
  font-weight: 500;
  text-decoration: ${(props) => (props.hovered ? 'underline' : 'unset')};
`;

const Logo = styled.img`
  height: 50px;
  margin: 8px auto 10px;
`;

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalBox = styled.div`
  background: #fff;
  padding: 24px;
  border-radius: 10px;
  width: 350px;
  text-align: center;
`;

const Btn = styled.button`
  padding: 10px 16px;
  background: #ffd700;
  border: none;
  margin: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
`;

function CategoryCard({ name, category, bkglogo, logo, slug }) {
  const fallbackLogo = '/images/fallback-logo.png';
  const [hovered, setHovered] = useState(false);
  const [show18, setShow18] = useState(false);
  const navigate = useNavigate();

  const logoSrc = hovered ? bkglogo : logo || fallbackLogo;

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => setHovered(false);
  const handleTouchStart = () => setHovered(true);
  const handleTouchEnd = () => setHovered(false);

  const handleCardClick = (e) => {
    e.preventDefault();

    // Adult category only
    if (slug === 'Adult') {
      setShow18(true);
    } else {
      navigate(`/category/${slug}`);
    }
  };

  const confirm18 = () => {
    setShow18(false);
    navigate(`/category/${slug}`);
  };

  return (
    <>
      <Card
        as={Link}
        to={`/category/${slug}`}
        hovered={hovered}
        onClick={handleCardClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Logo
          src={logoSrc}
          alt={`${name} logo`}
          loading="lazy"
          onError={(e) => {
            e.target.src = fallbackLogo;
          }}
        />

        <CardTitle hovered={hovered}>
          <FormattedMessage id={category.int} defaultMessage={name} />
        </CardTitle>
      </Card>

      {show18 && (
        <ModalBackdrop>
          <ModalBox>
            <h3>
              <FormattedMessage id="adult_text" defaultMessage="18 წლის ხარ?" />
            </h3>
            <p>
              <FormattedMessage
                id="adult_info"
                defaultMessage="კატეგორიაში შესვლა შეზღუდულია არასრულწლოვნებისთვის."
              />
            </p>
            <Btn onClick={confirm18}>
              <FormattedMessage
                id="adult_age"
                defaultMessage="დიახ, მე ვარ 18+ წლის"
              />
            </Btn>
            <Btn onClick={() => setShow18(false)}>
              <FormattedMessage id="adult_confirm" defaultMessage="არა" />
            </Btn>
          </ModalBox>
        </ModalBackdrop>
      )}
    </>
  );
}

export default React.memo(CategoryCard);
