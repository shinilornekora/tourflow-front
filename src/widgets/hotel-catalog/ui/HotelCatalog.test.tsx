import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '@/test/setup';
import { renderWithStore } from '@/test/render';
import { hotel } from '@/test/fixtures';
import { HotelCatalog } from './HotelCatalog';

describe('виджет: каталог отелей', () => {
  it('при открытии грузит отели и города', async () => {
    renderWithStore(<HotelCatalog />);
    expect(await screen.findByRole('link', { name: 'Морской бриз' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Горный приют' })).toBeInTheDocument();
    expect(await screen.findByRole('option', { name: 'Красная Поляна' })).toBeInTheDocument();
  });

  it('передаёт фильтры в запрос и сбрасывает страницу на первую', async () => {
    const urls: URL[] = [];
    server.use(
      http.get('*/api/hotels', ({ request }) => {
        urls.push(new URL(request.url));
        return HttpResponse.json({ items: [hotel()], page: 1, page_size: 12, total: 30 });
      }),
    );
    const user = userEvent.setup();
    renderWithStore(<HotelCatalog />);
    await user.click(await screen.findByRole('button', { name: 'Вперёд' }));
    await waitFor(() => expect(urls.at(-1)?.searchParams.get('page')).toBe('2'));

    await user.selectOptions(await screen.findByLabelText('Город'), 'Сочи');
    await user.selectOptions(screen.getByLabelText('Звёзд от'), '4');
    await user.click(screen.getByRole('button', { name: 'Найти' }));
    await waitFor(() => expect(urls.at(-1)?.searchParams.get('city')).toBe('Сочи'));
    const p = urls.at(-1)?.searchParams;
    expect(p?.get('stars_min')).toBe('4');
    expect(p?.get('page')).toBe('1');
    expect(p?.has('q')).toBe(false);
  });

  it('«Сбросить» возвращает начальные фильтры', async () => {
    const user = userEvent.setup();
    renderWithStore(<HotelCatalog />);
    await user.type(await screen.findByLabelText('Название'), 'море');
    await user.click(screen.getByRole('button', { name: 'Сбросить' }));
    expect(screen.getByLabelText('Название')).toHaveValue('');
  });
});
