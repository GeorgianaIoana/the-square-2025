import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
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
type User = ReturnType<typeof userEvent.setup>;

/** Click an option and wait for the next question to appear. */
async function pick(user: User, name: RegExp | string, nextQuestion: string) {
  await user.click(screen.getByRole('button', { name }));
  await screen.findByText(nextQuestion, undefined, { timeout: 3000 });
}

async function chooseSchedule(user: User) {
  await user.click(screen.getByRole('button', { name: 'Marți' }));
  await user.click(screen.getByRole('button', { name: '18:00 – 19:00' }));
  await user.click(screen.getByRole('button', { name: 'Continuă' }));
  await screen.findByText('Cum vă putem contacta?', undefined, { timeout: 3000 });
}

async function fillContact(user: User, name: string, email: string, phone: string) {
  await user.type(screen.getByLabelText(/Cum vă numiți/), name);
  await user.type(screen.getByLabelText(/Adresa de e-mail/), email);
  await user.type(screen.getByLabelText(/Numărul de telefon/), phone);
  await user.click(screen.getByRole('checkbox'));
}

describe('BookingDialog', () => {
  beforeEach(() => vi.restoreAllMocks());
  afterEach(() => vi.restoreAllMocks());

  it('is hidden until a "Programează-te" button opens it', () => {
    renderDialog();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    open();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Cum doriți să participați la cursuri?')).toBeInTheDocument();
    expect(screen.getByText('Pasul 1 din 6')).toBeInTheDocument();
  });

  it('walks through every question and emails all answers', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 200 })
    );
    renderDialog();
    open();

    await pick(user, /Online/, 'Doriți să participați la grupe sau individual?');
    await pick(user, /Individual/, 'Doriți cursuri pentru copii sau pentru adulți?');
    await pick(user, /Adulți/, 'Aveți vreo preferință de profesor?');
    await pick(user, /Vlad Ghiță/, 'Când v-ar fi cel mai convenabil?');
    await chooseSchedule(user);
    await fillContact(user, 'Test Client', 'test@example.com', '0700 000 000');
    await user.click(screen.getByRole('button', { name: 'Trimite' }));

    expect(await screen.findByText('Mulțumim frumos pentru informații, vom reveni în curând.')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = fetchMock.mock.calls[0][1]!.body as FormData;
    expect(body.get('Participare')).toBe('Online');
    expect(body.get('Tip curs')).toBe('Individual');
    expect(body.get('Cursuri pentru')).toBe('Adulți');
    expect(body.get('Profesor preferat')).toBe('Vlad Ghiță');
    expect(body.get('Zile preferate')).toBe('Marți');
    expect(body.get('Interval orar')).toBe('18–19');
    expect(body.get('Nume')).toBe('Test Client');
    expect(body.get('email')).toBe('test@example.com');
    expect(body.get('Telefon')).toBe('0700 000 000');
  });

  it('only offers coaches who teach the chosen format and age group', async () => {
    const user = userEvent.setup();
    renderDialog();
    open();
    await pick(user, /Online/, 'Doriți să participați la grupe sau individual?');
    await pick(user, /Grupă/, 'Doriți cursuri pentru copii sau pentru adulți?');
    await pick(user, /Copii/, 'Aveți vreo preferință de profesor?');
    for (const name of ['WNM Georgiana Stanciu', 'Cristiana Stanciu', 'Mustafa Hamdan', 'NM Daniel Marțian', 'Cosmin Gulie']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
    for (const name of ['Vlad Ghiță', 'Răzvan Tudoroiu', 'GM Levente Vajda']) {
      expect(screen.queryByRole('button', { name })).not.toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: 'Nu am o preferință' })).toBeInTheDocument();
  });

  it('needs at least one day and one time range before continuing', async () => {
    const user = userEvent.setup();
    renderDialog();
    open();
    await pick(user, /Fizic/, 'Doriți să participați la grupe sau individual?');
    await pick(user, /Grupă/, 'Doriți cursuri pentru copii sau pentru adulți?');
    await pick(user, /Copii/, 'Aveți vreo preferință de profesor?');
    await pick(user, 'Nu am o preferință', 'Când v-ar fi cel mai convenabil?');
    const next = screen.getByRole('button', { name: 'Continuă' });
    expect(next).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Sâmbătă' }));
    expect(next).toBeDisabled();
    await user.click(screen.getByRole('button', { name: '08:00 – 09:00' }));
    expect(next).toBeEnabled();
  });

  it('lets the visitor go back', async () => {
    const user = userEvent.setup();
    renderDialog();
    open();
    await pick(user, /Fizic/, 'Doriți să participați la grupe sau individual?');
    await user.click(screen.getByRole('button', { name: 'Înapoi' }));
    expect(screen.getByText('Cum doriți să participați la cursuri?')).toBeInTheDocument();
  });

  it('keeps the answers and shows an error when sending fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    renderDialog();
    open();
    await pick(user, /Fizic/, 'Doriți să participați la grupe sau individual?');
    await pick(user, /Grupă/, 'Doriți cursuri pentru copii sau pentru adulți?');
    await pick(user, /Copii/, 'Aveți vreo preferință de profesor?');
    await pick(user, 'Nu am o preferință', 'Când v-ar fi cel mai convenabil?');
    await chooseSchedule(user);
    await fillContact(user, 'Ana', 'ana@example.com', '0711111111');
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
    await pick(user, /Fizic/, 'Doriți să participați la grupe sau individual?');
    await pick(user, /Grupă/, 'Doriți cursuri pentru copii sau pentru adulți?');
    await pick(user, /Copii/, 'Aveți vreo preferință de profesor?');
    await pick(user, /Daniel Marțian/, 'Când v-ar fi cel mai convenabil?');
    await chooseSchedule(user);
    await fillContact(user, 'Pagina Test', 'pagina@example.com', '0722222222');
    await user.click(screen.getByRole('button', { name: 'Trimite' }));
    expect(await screen.findByRole('button', { name: 'Înapoi la site' })).toBeInTheDocument();
    const body = fetchMock.mock.calls[0][1]!.body as FormData;
    expect(body.get('Cursuri pentru')).toBe('Copii');
    expect(body.get('Profesor preferat')).toBe('NM Daniel Marțian');
  });
});
