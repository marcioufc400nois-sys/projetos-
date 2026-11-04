import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { supabase } from "./supabase";


export default function Alteracao() {
  // pega o codigo que veio na URL (/alteração/:codigo)
  const { codigo } = useParams();
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [mensagem, setmensagem] = useState("");
  const [aguardando, setAguardando] = useState(false);

  //busca o aluno pelo codigo e preenche os campos
  async function carregar() {
    const { data, error } = await supabase.from("alunos")
      .select("*").eq("codigo",codigo).single();

    if (error) {
      alert("erro ao buscar aluno:" + error.message);
      return;
    }

    setNome(data.nome);
    setCidade(data.Cidade);
    setEstado(data.estado);
  }

  useEffect(() => { carregar() }, []);

  async function alterar() {

    //Desabilita o botão enquanto aguardo o retorno
    setAguardando(true);

    const alterado = {
      nome:nome,
      cidade:cidade,
      estado:estado
    };

    //Alterar o aluno no supabase
    const {erro} = await supabase.from("alunos")
    .update(alterado).eq("codigo,codigo");

    //Habilita o botão novamente
    setAguardando(false);

   //Verifica se ocorreu algum erro
   if(erro)
   {
    alert("erro ao alterar" + error.messegem);
    return;
   }

   setmensagem("alunos alterado com sucesso");

  }

  return (
    <div>

      <h1>alteração de Aluno</h1>

      <div className="conteudo">
        <form>
          <p>
            Digite o nome do aluno <br />
            <input type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </p>
          <p>
            Digite a Cidade <br />
            <input type="text"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
            />
          </p>

          <p>
            Digite Estado <br />
            <input type="text"
              onChange={(e) => setEstado(e.target.value)}
              maxLength={2}
            />
          </p>
          <p>
            <input type="button"
              value={aguardando ? "aguarde..." : "Alterar"}
              onClick={alterar}
              disabled={aguardando}

            />
          </p>

          <p>
            {mensagem}
          </p>

        </form>

        <p>
          <Link to="/consulta">Voltar</Link>
        </p>

      </div>


    </div>
  );
}