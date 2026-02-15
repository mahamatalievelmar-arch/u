import styled from "styled-components";

export default function Header({ isLoggedIn, onNavigate, onLogout }) {
  return (
    <HeaderBar>
      {isLoggedIn && (
        <NavActions>
          <button type="button" onClick={() => onNavigate("users")}>
            Users
          </button>
          <button type="button" onClick={() => onNavigate("admin")}>
            Admin
          </button>
          <button type="button" onClick={() => onNavigate("rick")}>
            Rick & Morty
          </button>
          <ExitButton type="button" onClick={onLogout}>
            Logout
          </ExitButton>
        </NavActions>
      )}
    </HeaderBar>
  );
}

const HeaderBar = styled.header`
  display: flex;
  align-items: center;
  padding: 12px 40px;
  gap: 20px;
  background-color: ${({ theme }) => theme.headerBg};
  color: #fff;
`;

const NavActions = styled.nav`
  display: flex;
  gap: 12px;

  button {
    padding: 6px 14px;
    border-radius: 8px;
    border: 1px solid #fff;
    background: transparent;
    color: #fff;
    cursor: pointer;
    transition: 0.2s ease;

    &:hover {
      background: #fff;
      color: #000;
    }
  }
`;

const ExitButton = styled.button`
  background-color: red !important;
  border: none !important;
`;
