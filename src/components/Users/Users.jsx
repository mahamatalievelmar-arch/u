import { useEffect, useState } from "react";
import styled from "styled-components";

export default function Users() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setList(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };

    loadUsers();
  }, []);

  return (
    <Wrapper>
      <h2>Users</h2>
      <Cards>
        {list.map((user) => (
          <UserCard key={user.id}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
          </UserCard>
        ))}
      </Cards>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: 40px;
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const UserCard = styled.article`
  background: ${({ theme }) => theme.cardBg};
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(75, 75, 75, 0.1);
`;
