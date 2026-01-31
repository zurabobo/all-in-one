// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// // import { HelmetProvider } from 'react-helmet-async';
// import styled from 'styled-components';
// import Header from './components/Header/Header';
// import Footer from './components/Footer/Footer';
// import Home from './pages/Home';
// import Category from './pages/Category';
// import About from './pages/About';
// import Privacy from './pages/Privacy';
// import Contacts from './pages/Contacts';

// const AppContainer = styled.div`
//   min-height: 100vh;
//   display: flex;
//   flex-direction: column;
//   /* background: #ff7c7c; */
//   background: #434343;
// `;

// const MainContent = styled.main`
//   flex: 1;
// `;

// function App() {
//   return (
//          <Router>
//         <AppContainer>
//           <Header />
//           <MainContent>
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/category/:category" element={<Category />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/privacy" element={<Privacy />} />
//               <Route path="/contacts" element={<Contacts />} />
//             </Routes>
//           </MainContent>
//           <Footer />
//         </AppContainer>
//       </Router>

//   );
// }

// export default App;

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { HelmetProvider } from 'react-helmet-async';
import styled from 'styled-components';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Contacts from './pages/Contacts';
import { LOCALES } from './translation/locales';
import { messages } from './translation/messages';
import { IntlProvider } from 'react-intl';
import DateTime from './components/DateTime/DateTime';
import FavoritesPage from './pages/Favorites';


const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  /* background: #ff7c7c; */
  background: #434343;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 0 16px;
`;

function App() {
  const [currentLocale, setCurrentLocale] = useState(getInitialLocal());
  const [isClicked, setIsClicked] = useState(false);

  const languageChange = (evt) => {
    setCurrentLocale(evt.target.value);
    localStorage.setItem('locale', evt.target.value);
    setIsClicked({ active: evt.target.value });
  };

  function getInitialLocal() {
    const savedLocale = localStorage.getItem('locale');
    return savedLocale || LOCALES.RUSSIAN;
  }
  React.useEffect(() => {
    setIsClicked(JSON.parse(localStorage.getItem('language')) || false);
  }, []);

  React.useEffect(() => {
    localStorage.setItem('language', JSON.stringify(isClicked));
  }, [isClicked]);

  return (
    <IntlProvider
      messages={messages[currentLocale]}
      locale={currentLocale}
      defaultLocale={LOCALES.GEORGIAN}
    >
      <Router>
        <AppContainer>
          <Header currentLocale={currentLocale}
          languageChange={languageChange}
          isClicked={isClicked}/>

          <MainContent>
      {/* <DateTime currentLocale={currentLocale} /> */}

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/category/:category" element={<Category />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/contacts" element={<Contacts />} />
            </Routes>
          </MainContent>
          <Footer />
        </AppContainer>
      </Router>
    </IntlProvider>
  );
}

export default App;
