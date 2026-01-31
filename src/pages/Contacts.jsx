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

function Contacts() {
  return (
    <Container>
      <Helmet>
        <title>Контакты - Всё в одном</title>
        <meta name="description" content="Свяжитесь с нами для обратной связи." />
      </Helmet>
      <Title>Контакты</Title>
      <Text>
        Свяжитесь с нами по email: zura.bobo@gmail.com. Мы рады вашим предложениям и отзывам!
      </Text>
    </Container>
  );
}

export default Contacts;