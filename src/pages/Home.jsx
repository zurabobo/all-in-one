import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import CategoryCard from '../components/CategoryCard/CategoryCard';
import sitesData from '../data/sites.json';
import { FormattedMessage, useIntl } from 'react-intl';


const Container = styled.div`
  padding: 16px;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 16px;
  color: #e5e7eb;
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 448px;
  margin: 0 auto 16px;
  font-family: 'BPG Nino Nuskha', sans-serif;
  padding: 8px;
  border: 2px solid #3f3f3f;
  border-radius: 8px;
  display: block;
`;

const CardGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

const AdBanner = styled.div`
  background-color: #e5e7eb;
  padding: 16px;
  text-align: center;
  margin: 16px 0;
`;

function Home() {
  const [search, setSearch] = useState('');
  const intl = useIntl();
  // const filteredCategories = sitesData.categories.filter(
  //   (category) =>
  //     category.name.toLowerCase().includes(search.toLowerCase())
  //   ||      category.description.toLowerCase().includes(search.toLowerCase())
  // );
  const filteredCategories = sitesData.categories.filter((category) => {
    const localizedName = intl.formatMessage({
      id: category.int,
      defaultMessage: category.name,
    });

    return (
      localizedName.toLowerCase().includes(search.toLowerCase()) ||
      category.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <Container>
      <Helmet>
        <title title={<FormattedMessage id="header_contact" />}></title>
        <meta
          name="description"
          content="Каталог лучших сайтов: спорт, фильмы, мода, учёба, онлайн ТВ и другие."
        />
      </Helmet>
      <Title>
        <FormattedMessage id="home_title1" />
      </Title>
      <SearchInput
        type="text"
        placeholder={intl.formatMessage({ id: 'home_placeholder' })}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
            <CardGrid>
        {filteredCategories.map((category) => (
          <CategoryCard
            key={category.slug}
            name={category.name}
            description={category.description}
            logo={category.logo}
            bkglogo={category.bkglogo}
            slug={category.slug}
            category={category}
          />
        ))}
      </CardGrid>
      <AdBanner>რაკლამა Google AdSense</AdBanner>
    </Container>
  );
}

export default Home;
