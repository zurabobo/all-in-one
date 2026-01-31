import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { FormattedMessage, useIntl } from 'react-intl';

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

function About() {
  return (
    <Container>
      <Helmet>
        <title>О нас - Всё в одном</title>
        <meta name="description" content="Узнайте больше о проекте Всё в одном." />
      </Helmet>
      <Title><FormattedMessage id='about_title'/></Title>
      <Text>
       <FormattedMessage id='about_text'/>
      </Text>
    </Container>
  );
}

export default About;