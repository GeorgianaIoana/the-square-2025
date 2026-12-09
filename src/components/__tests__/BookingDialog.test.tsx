import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookingDialog from '../BookingDialog';
import { LanguageProvider } from '../../contexts/LanguageContext';
import { openBooking } from '../../utils/booking';

function renderDialog() {
  return render(
    <MemoryRouter>
      <LanguageProvider initialLanguage="ro">
        <BookingDialog />
      </LanguageProvider>
    </MemoryRouter>
  );
}

const open = () => act(() => openBooking());

describe('BookingDialog', () => {
  beforeEach(() => vi.restoreAllMocks());
  afterEach(() => vi.restoreAllMocks());

  it('is hidden until a "Programează-te" button opens it', () => {
    renderDialog();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    open();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Cum doriți să participați la cursuri?')).toBeInTheDocument();
  });

  it('walks through every question and emails all answers', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 200 })
    );
    renderDialog();
    open();

    await user.click(screen.getByRole('button', { name: 'Online' }));
    expect(screen.getByText('Doriți să participați la grupe sau individual?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Individual/ }));
    expect(screen.getByText('Doriți cursuri pentru copii sau pentru adulți?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Adulți' }));
    expect(screen.getByText('Aveți vreo preferință de profesor?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Vlad Ghiță/ }));
    await user.type(screen.getByLabelText(/Cum vă numiți/), 'Test Client');
    await user.type(screen.getByLabelText(/Adresa de e-mail/), 'test@example.com');
    await user.type(screen.getByLabelText(/Numărul de telefon/), '0700 000 000');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Trimite' }));

    await waitFor(() =>
      expect(screen.getByText('Mulțumim frumos pentru informații, vom reveni în curând.')).toBeInTheDocument()
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = fetchMock.mock.calls[0][1]!.body as FormData;
    expect(body.get('Participare')).toBe('Online');
    expect(body.get('Tip curs')).toBe('Individual');
    expect(body.get('Cursuri pentru')).toBe('Adulți');
    expect(body.get('Profesor preferat')).toBe('Vlad Ghiță');
    expect(body.get('Nume')).toBe('Test Client');
    expect(body.get('email')).toBe('test@example.com');
    expect(body.get('Telefon')).toBe('0700 000 000');
  });

  it('records "no preference" and lets the visitor go back', async () => {
    const user = userEvent.setup();
    renderDialog();
    open();
    await user.click(screen.getByRole('button', { name: 'Fizic' }));
    await user.click(screen.getByRole('button', { name: 'Înapoi' }));
    expect(screen.getByText('Cum doriți să participați la cursuri?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fizic' }));
    await user.click(screen.getByRole('button', { name: /Grupă/ }));
    await user.click(screen.getByRole('button', { name: 'Copii' }));
    expect(screen.getByRole('button', { name: 'Nu am o preferință' })).toBeInTheDocument();
  });

  it('keeps the answers and shows an error when sending fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    renderDialog();
    open();
    await user.click(screen.getByRole('button', { name: 'Fizic' }));
    await user.click(screen.getByRole('button', { name: /Grupă/ }));
    await user.click(screen.getByRole('button', { name: 'Copii' }));
    await user.click(screen.getByRole('button', { name: 'Nu am o preferință' }));
    await user.type(screen.getByLabelText(/Cum vă numiți/), 'Ana');
    await user.type(screen.getByLabelText(/Adresa de e-mail/), 'ana@example.com');
    await user.type(screen.getByLabelText(/Numărul de telefon/), '0711111111');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Trimite' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Nu am putut trimite');
    expect(screen.getByLabelText(/Cum vă numiți/)).toHaveValue('Ana');
  });

  it('closes with Escape', async () => {
    const user = userEvent.setup();
    renderDialog();
    open();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('BookingPage (/programare)', () => {
  it('shows the same form without a close button and submits it', async () => {
    const { default: BookingPage } = await import('../../pages/BookingPage');
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 200 })
    );
    render(
      <MemoryRouter initialEntries={['/programare']}>
        <LanguageProvider initialLanguage="ro">
          <BookingPage />
        </LanguageProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Programează-te' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Închide' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fizic' }));
    await user.click(screen.getByRole('button', { name: /Grupă/ }));
    await user.click(screen.getByRole('button', { name: 'Copii' }));
    await user.click(screen.getByRole('button', { name: /Daniel Marțian/ }));
    await user.type(screen.getByLabelText(/Cum vă numiți/), 'Pagina Test');
    await user.type(screen.getByLabelText(/Adresa de e-mail/), 'pagina@example.com');
    await user.type(screen.getByLabelText(/Numărul de telefon/), '0722222222');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Trimite' }));
    expect(await screen.findByRole('button', { name: 'Înapoi la site' })).toBeInTheDocument();
    const body = fetchMock.mock.calls[0][1]!.body as FormData;
    expect(body.get('Cursuri pentru')).toBe('Copii');
    expect(body.get('Profesor preferat')).toBe('NM Daniel Marțian');
  });
});
