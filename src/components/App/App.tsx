import Section from "../Section/Section";
import Container from "../Container/Container";
import Form from "../Form/Form"
import { getPhotos } from "../../services/photos";

export default function App() {
  const handleSearch = async (query: string) => {
    const fetchPhotos = await getPhotos(query)
  console.log(fetchPhotos);
  
  }
  return (
    <>
      <Section>
        <Container><Form onSubmit={handleSearch }/></Container>
      </Section>
    </>
  );
}
