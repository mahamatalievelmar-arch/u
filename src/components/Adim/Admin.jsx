import styled from "styled-components";

export function Admin() {
  const items = [
    { id: 1, title: "Create User" },
    { id: 2, title: "Delete User" },
    { id: 3, title: "Generate Report" },
  ];

  return (
    <Wrapper>
      <h1>Admin Panel</h1>

      <ActionsGrid>
        {items.map((item) => (
          <ActionCard key={item.id}>{item.title}</ActionCard>
        ))}
      </ActionsGrid>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: 40px;
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`;

const ActionCard = styled.div`
  background: ${({ theme }) => theme.cardBg};
  padding: 22px;
  border-radius: 12px;
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;
