import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Main } from "@/components/Main";
import { Form } from "@/components/Main/Form";
import { Guide } from "@/components/Main/Guide";
import { Mv } from "@/components/Main/Mv";

export default function TopPage() {
  return (
    <>
      <Header />
      <Main>
        <Mv />
        <Form />
        <Guide />
      </Main>
      <Footer />
    </>
  );
}
