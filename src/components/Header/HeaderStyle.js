import styled from 'styled-components';
import { NavLink as RouterNavLink, Link as RouterLink } from 'react-router-dom';

export const HeaderContainer = styled.header`
  background-color: #313131;
  color: #ffffff;
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #ffd700;

  @media (max-width: 1024px) {
    padding: 0 20px;
  }

  @media (max-width: 768px) {
    padding: 8px 16px;
    flex-wrap: wrap;
    align-items: center;
  }

  @media (max-width: 480px) {
    padding: 8px 12px;
  }
`;

export const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 12px;

  @media (max-width: 768px) {
    font-size: 1.25rem;
    margin-bottom: 8px;
  }

  @media (max-width: 480px) {
    font-size: 1.125rem;
    margin-bottom: 6px;
  }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled(RouterNavLink)`
  color: #ffd700;
  font-weight: 600;
  /* border-radius: 5px 5px 0 0; */
  padding: 0 6px 0;
  /* border-left: 1px solid #ffd700;
  border-right: 1px solid #ffd700;
  border-top: 1px solid #ffd700; */
  height: 32px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.1s ease-in-out;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    box-shadow: 0 4px 60px #ffd70096;
    background-color: #ffd700;
    color: #313131;
    border-radius: 5px 5px 0 0;
  }

  &.active {
    /* color: #ffd700;
    border-bottom: 2px solid #fff;
    filter: drop-shadow(0 0 0.75rem #fff); */
    /* border-bottom: 2px solid #fff; */
    box-shadow: 0 4px 60px #ffd70096;
    border-radius: 5px 5px 0 0;
    background-color: #ffd700;
    color: #313131;
  }

  @media (max-width: 768px) {
    height: 36px;
    padding: 0 10px;
    font-size: 0.875rem;
    &:hover {
      border-radius: 0;
    }
    &.active {
      border-radius: 0;
    }
  }

  @media (max-width: 480px) {
    height: 36px;
    padding: 0 10px;
    font-size: 0.8125rem;
    &:hover {
      border-radius: 0;
    }
    &.active {
      border-radius: 0;
    }
  }
`;

export const Logo = styled.img`
  width: 100px;
  /* margin-bottom: 16px; */

  @media (max-width: 768px) {
    width: 90px;
    /* margin-bottom: 12px; */
  }

  @media (max-width: 480px) {
    /* width: 64px; */
    /* margin-bottom: 8px; */
  }
`;

export const DesktopOnly = styled.div`
  @media (max-width: 768px) {
    display: none !important;
  }
`;

export const BurgerButton = styled.button`
  position: relative;
  display: none;
  width: 40px;
  height: 36px;
  border: 1px solid #ffd700;
  border-radius: 6px;
  background: transparent;
  color: #ffd700;
  cursor: pointer;
  outline: none;
  flex: 0 0 auto;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &::before,
  &::after,
  > span {
    content: '';
    position: absolute;
    left: 8px;
    right: 8px;
    height: 2px;
    background: currentColor;
    border-radius: 2px;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  > span { top: 50%; transform: translateY(-50%); }
  &::before { top: 10px; }
  &::after { bottom: 10px; }

  &[aria-expanded='true'] > span { opacity: 0; }
  &[aria-expanded='true']::before { transform: translateY(8px) rotate(45deg); }
  &[aria-expanded='true']::after { transform: translateY(-8px) rotate(-45deg); }
`;

export const Overlay = styled.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background: rgba(0, 0, 0, 0.45);
  opacity: ${({ open }) => (open ? 1 : 0)};
  visibility: ${({ open }) => (open ? 'visible' : 'hidden')};
  pointer-events: ${({ open }) => (open ? 'auto' : 'none')};
  transition: opacity 0.25s ease, visibility 0.25s ease;
  z-index: 900;

  @supports (height: 100svh) {
    height: 100svh;
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const MobileMenu = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: min(92vw, 460px);
  background: #313131;
  color: #ffffff;
  border-left: 1px solid #ffd700;
  box-shadow: -8px 0 24px rgba(0,0,0,0.4);
  transform: ${({ open }) => (open ? 'translateX(0)' : 'translateX(100%)')};
  transition: transform 0.25s ease-in-out;
  z-index: 1000;
  /* padding: 0 16px 16px; */
  /* padding-top: calc(16px + env(safe-area-inset-top));
  padding-bottom: calc(16px + env(safe-area-inset-bottom)); */
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;

  @supports (height: 100svh) {
    height: 100svh;
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const MobileNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 12px;

  a {
    height: 40px;
    justify-content: flex-start;
    padding: 0 12px;
    border-radius: 6px;
  }
`;

// Mobile categories dropdown in burger menu
export const MobileSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const MobileSectionToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  color: #ffd700;
  font-weight: 600;
  font-size: 0.875rem;
  background: #313131;
  border: none;
  border-bottom: 1px solid #ffd700;
  /* border-left: 1px solid #ffd700;
  border-right: 1px solid #ffd700;
  border-bottom: 1px solid #ffd700; */
  /* border-radius: 0 0 5px 5px; */
  padding: 10px 14px 8px;
  cursor: pointer;
  text-align: left;

  &:hover {
    box-shadow: 0 4px 40px #ffd70096;
    background-color: #ffd700;
    color: #313131;
  }

  &::after {
    content: '›';
    display: inline-block;
    margin-left: 8px;
    transform: rotate(${({ open }) => (open ? '270deg' : '90deg')});
    transition: transform 0.2s ease;
  }
`;

export const MobileDropdownGrid = styled.div`
  display: ${({ open }) => (open ? 'grid' : 'none')};
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  /* gap: 8px; */
  max-height: 60vh;
  overflow-y: auto;
  /* padding: 0 6px; */
  -webkit-overflow-scrolling: touch;
  border-bottom: 1px solid #ffd700;

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
  }
`;

// HeaderStyle.js — заменённый фрагмент
export const MobileDropdownItem = styled(RouterNavLink)`
  display: block;
  padding: 10px 12px;
  font-family: Ubuntu, DejaVu Sans, Verdana, Arial, sans-serif;
  border: 1px solid #444;
  color: #adadad;
  text-decoration: none;
  font-size: 0.875rem;
  /* border-radius: 6px; */
  transition: background 0.2s;

  @media (max-width: 490px) {
    font-size: 0.8rem;
  }

  &::before {
    content: '›';
    margin-right: 8px;
    color: #ffd700;
    transition: color 0.2s;
  }

  &:hover {
    background-color: #ffd700;
    color: #313131;
  }

  &:hover::before { color: #313131; }

  /* <-- активный стиль для NavLink (.active) */
  &.active {
    background-color: #ffd700;
    color: #313131;
  }

  &.active::before {
    color: #313131;
  }
`;

