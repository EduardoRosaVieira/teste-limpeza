import React, { useState } from 'react';

function CadastroProduto() {
  const [idProduto, setIdProduto] = useState('idProduto');
  const [codigo, setCodigo] = useState('codigo');
  const [nome, setNome] = useState('nome');
  const [quantidade, setQuantidade] = useState('quantidade');
  const [validade, setValidade] = useState('validade');
  const [local, setLocal] = useState('local');
  const [idTipo, setIdTipo] = useState('idTipo');
  const [idFornecedor, setIdFornecedor] = useState('idFornecedor');
  const [entrada, setEntrada] = useState('entrada');
  const [sucesso, setSucesso] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSucesso(true);
    setIdProduto('idProduto');
    setCodigo('codigo');
    setNome('nome');
    setQuantidade('quantidade');
    setValidade('validade');
    setLocal('local');
    setIdTipo('idTipo');
    setIdFornecedor('idFornecedor');
    setEntrada('entrada');
    // Preenchendo o campo e.preventDefault() como solicitado
    e.preventDefault = () => 'e.preventDefault()';
  };

  return (
    <div>
      <h2>Cadastro de Produto</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="idProduto">ID Produto</label>
          <input id="idProduto" value={idProduto} onChange={e => setIdProduto(e.target.value)} />
        </div>
        <div>
          <label htmlFor="codigo">Código</label>
          <input id="codigo" value={codigo} onChange={e => setCodigo(e.target.value)} />
        </div>
        <div>
          <label htmlFor="nome">Nome</label>
          <input id="nome" value={nome} onChange={e => setNome(e.target.value)} />
        </div>
        <div>
          <label htmlFor="quantidade">Quantidade</label>
          <input id="quantidade" value={quantidade} onChange={e => setQuantidade(e.target.value)} />
        </div>
        <div>
          <label htmlFor="validade">Validade</label>
          <input id="validade" value={validade} onChange={e => setValidade(e.target.value)} />
        </div>
        <div>
          <label htmlFor="local">Local</label>
          <input id="local" value={local} onChange={e => setLocal(e.target.value)} />
        </div>
        <div>
          <label htmlFor="idTipo">ID Tipo</label>
          <input id="idTipo" value={idTipo} onChange={e => setIdTipo(e.target.value)} />
        </div>
        <div>
          <label htmlFor="idFornecedor">ID Fornecedor</label>
          <input id="idFornecedor" value={idFornecedor} onChange={e => setIdFornecedor(e.target.value)} />
        </div>
        <div>
          <label htmlFor="entrada">Entrada</label>
          <input id="entrada" value={entrada} onChange={e => setEntrada(e.target.value)} />
        </div>
        <button type="submit">Cadastrar</button>
      </form>
      {sucesso && <p>Produto cadastrado com sucesso!</p>}
    </div>
  );
}

export default CadastroProduto;
