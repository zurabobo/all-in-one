import React from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';

const Container = styled.div`
  padding: 16px;
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 16px;
`;

const Text = styled.p`
  max-width: 600px;
  margin: 0 auto 16px;
`;

function Privacy() {
  return (
    <Container>
      <Helmet>
        <title>Политика конфиденциальности - Всё в одном</title>
        <meta name="description" content="Политика конфиденциальности сайта Всё в одном." />
      </Helmet>
      <Title>Политика конфиденциальности</Title>
      <Text>
        Мы уважаем вашу конфиденциальность. На сайте «Всё в одном» не собираются личные данные без вашего согласия. Используемые данные (например, cookies) применяются только для улучшения работы сайта и показа релевантной рекламы.
      </Text>
    </Container>
  );
}

export default Privacy;