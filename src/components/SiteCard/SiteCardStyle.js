// import styled from 'styled-components';

// export const Card = styled.div`
//   position: relative;
//   border: 2px solid #3f3f3f;
//   border-radius: 8px;
//   /* background-color: #fff; */
//   background-color: #606062;
//   /* background-image: ${props => props.bkgurl ? `url(${props.bkgurl})` : 'unset'};
//   background-repeat: no-repeat;
//   background-size: cover; */
//   padding: 10px;
//   margin: 8px;
//   width: 272px;
//   /* height: 110px; */
//    transition: box-shadow 0.1s ease;
//   &:hover {
//     /* box-shadow: 0 4px 6px rgba(190, 37, 37, 0.1); */
//     box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
//     /* transform: translateY(-5px); */
//     margin-top: -5px;
//     cursor: pointer;
//   }`;

// export const CardTitle = styled.h2`
//   /* color: #2563eb; */
//   margin-top: 4px;
//   color: #ffd700;
//   font-size: 16px;
//   /* text-decoration: underline; */
//   font-weight:600;
//   ${Card}:hover & {
//     text-decoration: underline;
//   }`;

// export const Description = styled.p`
// font-family: "BPG Nino Nuskha", sans-serif;
//   color: #b7b7b7;
//   margin-top: 8px;
//   font-size: 12px;
// `;

// export const LogoPreview = styled.div`
//   position: absolute;
//   display: none;
//   top: 200px;
//   right: -63px;
//   background: #ffffff;
//   border: 1px solid #e5e7eb;
//   border-radius: 8px;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//   padding: 4px;
//   z-index: 999;
//   ${Card}:hover & {
//     display: block;
//   }`;

// export const Preview = styled.img`
//   max-width: 390px;
//   height: auto;
// `;

// export const Logo = styled.img`
//   height: auto;
// `;

import styled from 'styled-components';

export const Card = styled.div`
  position: relative;
  border: 2px solid #393939;
  border-radius: 8px;
  background-color: #606062;
  padding: 10px;
  margin: 8px;
  width: 272px;
  max-height: 200px;
  transition:
    box-shadow 0.1s ease,
    margin-top 0.1s ease;
  display: flex;
  flex-direction: column;
  align-items: start;
  text-decoration: none;
  color: inherit;

  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    margin-top: -5px;
    cursor: pointer;
  }
`;

export const CardTitle = styled.h2`
  margin-top: 4px;
  color: #ffd700;
  font-size: 1rem;
  font-weight: 600;
  /* height: 50px; */
  ${Card}:hover & {
    text-decoration: underline;
  }
`;

export const Description = styled.p`
  font-family:
    Ubuntu,
    DejaVu Sans,
    Verdana,
    Arial,
    sans-serif;

  color: #dfdfdf;
  /* margin-top: 4px; */
  font-size: 0.75rem;

  display: -webkit-box;
  -webkit-line-clamp: 3; /* максимум 3 строки */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const LogoPreview = styled.div`
  position: absolute;
  display: none;
  right: -63px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 4px;
  z-index: 999;

  ${Card}:hover & {
    display: block;
  }
`;

export const Preview = styled.img`
  max-width: 390px;
  height: auto;
`;

export const Logo = styled.img`
  /* max-height: 40px; */
  width: auto;
`;

export const FavoriteCont = styled.div`
 display: flex;
 justify-content: space-between;
 width: 100%;
`;

export const FavoriteBtn = styled.button`
color: #ffd700;
font-size: 1.3rem;
  /* max-height: 40px; */
  /* width: auto; */
`;
