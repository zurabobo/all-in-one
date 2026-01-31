import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
  height: 180px;
  width: 320px;
  transition: box-shadow 0.3s ease;
   &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    cursor: pointer;
  }
`;

// export const CardLink = styled(Link)`
//   color: #2563eb;
//   text-decoration: none;
//   font-size: 18px;
//   font-weight: 600;
//   &:hover {
//     text-decoration: underline;
//   }
// `;

export const Description = styled.p`
  color: #4b5563;
  margin-top: 8px;
  font-size: 14px;
`;

export const Logo = styled.img`
  /* max-width: 100px; */
  height: 100px;
  margin: 8px auto 0;
  display: block;
`;
