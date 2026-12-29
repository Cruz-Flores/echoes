import type { ComponentProps } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { AddSongsToSessionView } from './AddSongsToSessionView';

const songs = [
  { id: 'a', label: 'Alfa · nivel 1 · v2' },
  { id: 'b', label: 'Bravo · nivel 2 · v1' },
];

const renderView = (
  overrides: Partial<ComponentProps<typeof AddSongsToSessionView>> = {},
) => {
  const onToggle = jest.fn();
  const onAdd = jest.fn();
  render(
    <AddSongsToSessionView
      songs={songs}
      emptyMessage="No hay canciones en el listado."
      isOpen={false}
      onToggle={onToggle}
      onAdd={onAdd}
      {...overrides}
    />,
  );
  return { onToggle, onAdd };
};

describe('AddSongsToSessionView', () => {
  it('keeps the catalog hidden until the list is opened', () => {
    renderView();

    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(
      screen
        .getByRole('button', { name: 'Añadir canción a la sesión actual' })
        .getAttribute('aria-expanded'),
    ).toBe('false');
  });

  it('shows the catalog when opened and reports the chosen songs in list order', () => {
    const { onAdd } = renderView({ isOpen: true });

    fireEvent.click(screen.getByRole('checkbox', { name: 'Bravo · nivel 2 · v1' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Alfa · nivel 1 · v2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Añadir a la sesión' }));

    expect(onAdd).toHaveBeenCalledWith(['a', 'b']);
    expect(
      (
        screen.getByRole('checkbox', {
          name: 'Alfa · nivel 1 · v2',
        }) as HTMLInputElement
      ).checked,
    ).toBe(false);
  });

  it('delegates opening the catalog', () => {
    const { onToggle } = renderView();

    fireEvent.click(
      screen.getByRole('button', { name: 'Añadir canción a la sesión actual' }),
    );

    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('does not add a song that was unchecked', () => {
    const { onAdd } = renderView({ isOpen: true });

    fireEvent.click(screen.getByRole('checkbox', { name: 'Alfa · nivel 1 · v2' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Alfa · nivel 1 · v2' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Bravo · nivel 2 · v1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Añadir a la sesión' }));

    expect(onAdd).toHaveBeenCalledWith(['b']);
  });

  it('keeps add disabled until at least one song is chosen', () => {
    renderView({ isOpen: true });

    expect(
      (
        screen.getByRole('button', {
          name: 'Añadir a la sesión',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });

  it('shows the empty message when the catalog has no songs', () => {
    renderView({ isOpen: true, songs: [] });

    expect(screen.getByText('No hay canciones en el listado.')).toBeTruthy();
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});
