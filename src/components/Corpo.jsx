import { useState } from "react";
import AddItem from "./AddItem";
import Card from "./Card";
import SubTitulo from "./SubTitulo";

function Corpo() {
  const [dadosForm, setDadosForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
  });

  const [dadosEnviados, setDadosEnviados] = useState([]);

  const handleSubmitPai = (dados) => {
    setDadosEnviados([...dadosEnviados, { ...dados }]);
    setDadosForm({ nome: "", descricao: "", preco: "" });
  };

  const handleDelete = (indexToDelete) => {
    setDadosEnviados(
      dadosEnviados.filter((_, index) => index !== indexToDelete),
    );
  };

  return (
    <>
      <section className="flex flex-col items-center">
        <div className="flex flex-col items-center pt-4 mb-6 gap-6">
            <SubTitulo>Meus Itens</SubTitulo>
        <AddItem
          dadosForm={dadosForm}
          setDadosForm={setDadosForm}
          onSubmit={handleSubmitPai}
        />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {dadosEnviados.map((dados, index) => (
            <Card
              key={index}
              dadosForm={dados}
              onDelete={() => handleDelete(index)}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Corpo;
