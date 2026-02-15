import { useEffect, useState } from "react";
import styled from "styled-components";

export default function RickAndMorty() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const response = await fetch(
          "https://rickandmortyapi.com/api/character",
        );
        const data = await response.json();
        setList(data.results ?? []);
      } catch (error) {
        console.error("Error loading characters:", error);
      }
    };

    loadCharacters();
  }, []);

  return (
    <Container>
      <h2>Rick & Morty Characters</h2>
      <CardsGrid>
        {list.map((item) => (
          <CharacterCard key={item.id}>
            <CharacterImage src={item.image} alt={item.name} />
            <CharacterName>{item.name}</CharacterName>
          </CharacterCard>
        ))}
      </CardsGrid>
    </Container>
  );
}

const Container = styled.section`
  padding: 20px;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
`;

const CharacterCard = styled.article`
  background: #6f7072;
  color: #fff;
  border-radius: 12px;
  overflow: hidden;
  text-align: center;
`;

const CharacterImage = styled.img`
  width: 100%;
  height: auto;
  object-fit: cover;
`;

const CharacterName = styled.h4`
  margin: 10px 0;
`;
