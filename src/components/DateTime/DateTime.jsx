import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { FaClock, FaCalendarAlt } from "react-icons/fa";

const DateTimeContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  /* align-self: end; */
  /* width: 300px; */
  gap: 20px;
  margin-bottom: 10px;
  /* background-color: #ffd700; */
  color: #b3b2b2;
  padding: 4px 12px;
  /* border-radius: 0 0 6px 6px; */
  font-weight: 500;
  font-size: 0.875rem;
  /* border: 2px solid #444; */
  /* border-left: 2px solid #444;
  border-right: 2px solid #444;
border-bottom: 2px solid #444; */
@media (max-width: 768px) {
    margin-bottom: 0;
  };
  @media (max-width: 425px) {
   display: none;
  }
`;

const Item = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`;

function DateTime({ currentLocale }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const localesMap = {
    ka: "ka",
    ru: "ru-RU",
    en: "en-US",
  };

  const locale = localesMap[currentLocale] || "ka";

  // Время
  let time;
  if (currentLocale === "ka") {
    // 24-часовой формат
    time = now.toLocaleTimeString("ka-GE", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // убираем AM/PM
    });
  } else {
    time = now.toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Дата
  let date;
  if (currentLocale === "ka") {
    const months = [
      "იანვარი",
      "თებერვალი",
      "მარტი",
      "აპრილი",
      "მაისი",
      "ივნისი",
      "ივლისი",
      "აგვისტო",
      "სექტემბერი",
      "ოქტომბერი",
      "ნოემბერი",
      "დეკემბერი",
    ];
    date = `${now.getDate().toString().padStart(2, "0")} ${months[now.getMonth()]} ${now.getFullYear()}`;
  } else {
    date = now.toLocaleDateString(locale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <DateTimeContainer>
      <Item>
        <FaClock /> {time}
      </Item>
      <Item>
        <FaCalendarAlt /> {date}
      </Item>
    </DateTimeContainer>
  );
}

export default DateTime;
