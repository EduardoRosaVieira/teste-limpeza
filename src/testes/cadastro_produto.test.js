import { render, screen, fireEvent } from '@testing-library/react';
import CadastroProduto from '../CadastroProduto';

describe('CadastroProduto', () => {
  test('renderiza o formulário de cadastro de produto', () => {
    render(<CadastroProduto />);
    expect(screen.getByLabelText(/ID Produto/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Código/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantidade/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Validade/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Local/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ID Tipo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ID Fornecedor/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Entrada/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cadastrar/i })).toBeInTheDocument();
  });

  test('permite preencher e submeter o formulário de produto', () => {
    render(<CadastroProduto />);
    fireEvent.change(screen.getByLabelText(/ID Produto/i), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText(/Código/i), { target: { value: 'ABC123' } });
    fireEvent.change(screen.getByLabelText(/Nome/i), { target: { value: 'Produto X' } });
    fireEvent.change(screen.getByLabelText(/Quantidade/i), { target: { value: '10' } });
    fireEvent.change(screen.getByLabelText(/Validade/i), { target: { value: '2025-12-31' } });
    fireEvent.change(screen.getByLabelText(/Local/i), { target: { value: 'Estoque A' } });
    fireEvent.change(screen.getByLabelText(/ID Tipo/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/ID Fornecedor/i), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText(/Entrada/i), { target: { value: '2025-09-02' } });
    fireEvent.click(screen.getByRole('button', { name: /Cadastrar/i }));
    expect(screen.getByText(/Produto cadastrado com sucesso!/i)).toBeInTheDocument();
  });
});
