import { render, screen, fireEvent } from '@testing-library/react';
import Movimentacao from '../Movimentacao';

describe('Movimentacao', () => {
  test('renderiza o formulário de movimentação', () => {
    render(<Movimentacao />);
    expect(screen.getByLabelText(/ID Movimentação/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Entrada Data/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Saída Data/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ID Produto/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ID Usuário/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Entrada/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Saída/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Registrar/i })).toBeInTheDocument();
  });

  test('permite preencher e submeter o formulário de movimentação', () => {
    render(<Movimentacao />);
    fireEvent.change(screen.getByLabelText(/ID Movimentação/i), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText(/Entrada Data/i), { target: { value: '2025-09-04' } });
    fireEvent.change(screen.getByLabelText(/Saída Data/i), { target: { value: '2025-09-05' } });
    fireEvent.change(screen.getByLabelText(/ID Produto/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/ID Usuário/i), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText(/Entrada/i), { target: { value: '10' } });
    fireEvent.change(screen.getByLabelText(/Saída/i), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: /Registrar/i }));
    expect(screen.getByText(/Movimentação registrada com sucesso!/i)).toBeInTheDocument();
  });
});
