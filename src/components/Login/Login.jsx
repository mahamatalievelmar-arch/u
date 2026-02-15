import { useState, useEffect } from "react";
import styled from "styled-components";

export default function Login({ onLogin }) {
  const [mail, setMail] = useState("");
  const [pass, setPass] = useState("");
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const checkValid = mail.includes("@") && pass.trim().length >= 6;
    setIsValid(checkValid);
  }, [mail, pass]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    onLogin();
  };

  return (
    <Wrapper>
      <LoginForm onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          placeholder="Email"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button type="submit" disabled={!isValid}>
          Login
        </button>
      </LoginForm>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoginForm = styled.form`
  background: ${({ theme }) => theme.cardBg};
  padding: 28px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 280px;

  input {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    outline: none;
  }

  button {
    padding: 10px;
    border-radius: 8px;
    border: none;
    background-color: #466fec;
    color: #fff;
    cursor: pointer;
    transition: 0.2s ease;

    &:disabled {
      background-color: #aaa;
      cursor: not-allowed;
    }
  }
`;
