// import React from 'react';
// import { LOCALES } from '../../translation/locales';
// import styled from 'styled-components';

// const LangBar = ({ currentLocale, isClicked, languageChange }) => {
//   const languages = [
//     {
//       name: 'ქართული',
//       code: LOCALES.GEORGIAN,
//       activeFlag: '/images/ka-flag-color.png',
//       inactiveFlag: '/images/ka-flag-bw.png',
//     },
//     {
//       name: 'English',
//       code: LOCALES.ENGLISH,
//       activeFlag: '/images/en-flag-color.png',
//       inactiveFlag: '/images/en-flag.png',
//     },
//     {
//       name: 'Русский',
//       code: LOCALES.RUSSIAN,
//       activeFlag: '/images/ru-flag-color.png',
//       inactiveFlag: '/images/ru-flag-bw.png',
//     },
//   ];

//   const Container = styled.div`
//     display: flex;
//     width: 13%;
//     justify-content: space-between;
//     align-items: center;
//   `;

//   const Button = styled.button`
//     /* width: 50px;
//     height: 30px;
//     background-image: ${(props) => `url(${props.flagImage})`}; */
//     /* background-image: url('/images/en-flag.png'); */
//     /* background-size: cover;
//     background-position: center; */
//     font-family: 'BPG Nino Nuskha', sans-serif;
//     font-size: ${(props) => (props.active ? '13px' : '10px')};
//     opacity: ${(props) => (props.active ? '1' : '0.5')};
//     border: none;
//     cursor: pointer;
//   `;

//   return (
//     <Container value={currentLocale}>
//       {languages.map(({ name, code}) => (
//         <Button
//           type="buttom"
//           key={code}
//           value={code}
//           onClick={languageChange}
//           // active={isClicked}
//           // flagImage={isClicked?.active === code ? activeFlag : inactiveFlag}
//           // active={isClicked?.active === code}
//           active={currentLocale === code}
//         >
//           {name}
//         </Button>
//       ))}
//     </Container>
//   );
// };

// export default LangBar;

import styled from 'styled-components';
import { useState } from 'react';
import { LOCALES } from '../../translation/locales';
import langIcon from './langicon.png';
// import { ReactComponent as LangIcon } from "./icons/language-switch.svg";

const languages = [
  {
    name: 'ქართული',
    code: LOCALES.GEORGIAN,
    flag: '/images/ka-flag-color.png',
  },
  {
    name: 'English',
    code: LOCALES.ENGLISH,
    flag: '/images/en-flag-color.png',
  },
  {
    name: 'Русский',
    code: LOCALES.RUSSIAN,
    flag: '/images/ru-flag-color.png',
  },
];


const Container = styled.div`
  position: relative;
  display: inline-block;
  font-family:
    Ubuntu,
    DejaVu Sans,
    Verdana,
    Arial,
    sans-serif;
`;

const Current = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  /* border: 2px solid #444; */
  border-radius: 6px;
  background: #313131;
  color: #fff;
  font-size: 0.8125rem;
  cursor: pointer;
  user-select: none;
`;

const Flag = styled.img`
  width: 20px;
  height: 14px;
  object-fit: cover;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: #313131;
  border-radius: 6px;
  margin-top: 4px;
  padding: 4px 0;
  display: ${(props) => (props.open ? 'flex' : 'none')};
  flex-direction: column;
  min-width: 100%;
  z-index: 10;
`;

const Option = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  font-size: 0.75rem;
  border: none;
  background: none;
  color: #fff;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: #444;
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  /* border: 1px solid #fff; */
  /* border-radius: 50%; */
  border-right: 2px solid #444;
  color: #fff; /* белый цвет по умолчанию */
  width: 38px;
  height: 20px;
  /* margin-left: 6px;
  padding-right: 6px; */
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 126px;
  border: 2px solid #444;
  border-radius: 6px;
  /* margin-bottom: 18px; */
  @media (max-width: 768px) {
    margin-left: 12px;
  }
`;

const Img = styled.img`
  width: 18px;
  height: 18px;
  /* border-right: 1px solid #fff; */
`;


const LangBar = ({ currentLocale, languageChange }) => {
  const [open, setOpen] = useState(false);
  const currentLang = languages.find((l) => l.code === currentLocale);

  
  const handleSelect = (code) => {
    languageChange({ target: { value: code } });
    setOpen(false);
  };

  return (
    <Wrapper>
      <IconWrapper>
        <Img src={langIcon} alt="Language" />
      </IconWrapper>
      <Container>
        <Current onClick={() => setOpen(!open)}>
          {/* <Flag src={currentLang.flag} alt={currentLang.name} /> */}
          {currentLang.name}
        </Current>

        <Dropdown open={open}>
          {languages
            .filter((lang) => lang.code !== currentLocale)
            .map(({ name, code, flag }) => (
              <Option key={code} onClick={() => handleSelect(code)}>
                {/* <Flag src={flag} alt={name} /> */}
                {name}
              </Option>
            ))}
        </Dropdown>
      </Container>
    </Wrapper>
  );
};

export default LangBar;
