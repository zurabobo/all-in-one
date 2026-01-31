import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FormattedMessage, useIntl } from 'react-intl';

const FooterContainer = styled.footer`
  background-color: #313131;
  color: #ffffff;
  padding: 16px;
  text-align: center;
  border-top: 1px solid #ffd700;
`;

const FooterLink = styled(Link)`
  color: #ffd700;
  text-decoration: none;
  margin: 0 8px;
  &:hover {
    text-decoration: underline;
  }
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterLink to="/about">
        <FormattedMessage id="about_title" />
      </FooterLink>
      <FooterLink to="/privacy">
        <FormattedMessage id="about_privacy" />
      </FooterLink>
      <FooterLink to="/contacts">
        <FormattedMessage id="header_contact" />
      </FooterLink>
      <p>
        &copy; 2025 ALL IN ONE
      </p>
    </FooterContainer>
  );
}

export default Footer;
