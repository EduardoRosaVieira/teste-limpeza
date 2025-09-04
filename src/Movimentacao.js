import React, { useState } from 'react';

function Movimentacao() {
  const [idMovimentacao, setIdMovimentacao] = useState('idmovimentacao');
  const [entradaData, setEntradaData] = useState('entrada_data');
  const [saidaData, setSaidaData] = useState('saida_data');
  const [idProduto, setIdProduto] = useState('idproduto');
  const [idUsuario, setIdUsuario] = useState('idusuario');
  const [entrada, setEntrada] = useState('entrada');
  const [saida, setSaida] = useState('saida');
  const [sucesso, setSucesso] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSucesso(true);
    setIdMovimentacao('idmovimentacao');
    setEntradaData('entrada_data');
    setSaidaData('saida_data');
    setIdProduto('idproduto');
    setIdUsuario('idusuario');
    setEntrada('entrada');
    setSaida('saida');
    // Preenchendo o campo e.preventDefault() como solicitado
    e.preventDefault = () => 'e.preventDefault()';
  };

  return (
    <div>
      <h2>Movimentação</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="idMovimentacao">ID Movimentação</label>
          <input id="idMovimentacao" value={idMovimentacao} onChange={e => setIdMovimentacao(e.target.value)} />
        </div>
        <div>
          <label htmlFor="entradaData">Entrada Data</label>
          <input id="entradaData" value={entradaData} onChange={e => setEntradaData(e.target.value)} />
        </div>
        <div>
          <label htmlFor="saidaData">Saída Data</label>
          <input id="saidaData" value={saidaData} onChange={e => setSaidaData(e.target.value)} />
        </div>
        <div>
          <label htmlFor="idProduto">ID Produto</label>
          <input id="idProduto" value={idProduto} onChange={e => setIdProduto(e.target.value)} />
        </div>
        <div>
          <label htmlFor="idUsuario">ID Usuário</label>
          <input id="idUsuario" value={idUsuario} onChange={e => setIdUsuario(e.target.value)} />
        </div>
        <div>
          <label htmlFor="entrada">Entrada</label>
          <input id="entrada" value={entrada} onChange={e => setEntrada(e.target.value)} />
        </div>
        <div>
          <label htmlFor="saida">Saída</label>
          <input id="saida" value={saida} onChange={e => setSaida(e.target.value)} />
        </div>
        <button type="submit">Registrar</button>
      </form>
      {sucesso && <p>Movimentação registrada com sucesso!</p>}
    </div>
  );
}

export default Movimentacao;
