import {
  addSongsByHand,
  generalSongsEmptyMessage,
  listGeneralSongs,
  songsInSessionOrder,
} from './sessionSongs';
import type { Song } from '../../../shared/types';

const catalog = [
  { id: 'b', name: 'Bravo', level: 2, version: 'v1' },
  { id: 'a', name: 'Alfa', level: 1, version: 'v2' },
  { id: 'c', name: 'Alfa', level: 3, version: 'v1' },
];

const song = (id: string, name: string): Song => ({
  id,
  name,
  level: 1,
  perceivedLevel: 1,
  bodyImpact: 1,
  version: 'v1',
  kcalsAverage: 10,
});

describe('listGeneralSongs', () => {
  it('lists the whole catalog by name and version, including songs already in a cycle', () => {
    expect(listGeneralSongs(catalog)).toEqual([
      { id: 'c', label: 'Alfa · nivel 3 · v1' },
      { id: 'a', label: 'Alfa · nivel 1 · v2' },
      { id: 'b', label: 'Bravo · nivel 2 · v1' },
    ]);
  });
});

describe('generalSongsEmptyMessage', () => {
  it('describes loading, error, and an empty catalog', () => {
    expect(generalSongsEmptyMessage('loading')).toBe('Cargando canciones…');
    expect(generalSongsEmptyMessage('error')).toBe(
      'No se pudo cargar el catálogo.',
    );
    expect(generalSongsEmptyMessage('ready')).toBe(
      'No hay canciones en el listado.',
    );
  });
});

describe('addSongsByHand', () => {
  it('appends a song the cycle already detected', () => {
    expect(addSongsByHand(['a'], ['b'])).toEqual(['a', 'b']);
  });

  it('appends every newly chosen song and keeps the session order', () => {
    expect(addSongsByHand(['a'], ['c', 'b'])).toEqual(['a', 'c', 'b']);
  });

  it('does not repeat a song that is already in the session', () => {
    expect(addSongsByHand(['a', 'b'], ['b', 'c', 'b'])).toEqual(['a', 'b', 'c']);
  });
});

describe('songsInSessionOrder', () => {
  it('returns the session songs in playlist order', () => {
    const alfa = song('a', 'Alfa');
    const bravo = song('b', 'Bravo');

    expect(songsInSessionOrder([bravo, alfa], ['a', 'b'])).toEqual([
      alfa,
      bravo,
    ]);
  });

  it('keeps the song already stored in the session when the same id is chosen again', () => {
    const current = song('a', 'Alfa actual');
    const chosen = song('a', 'Alfa elegida');

    expect(songsInSessionOrder([current, chosen], ['a'])).toEqual([current]);
  });

  it('drops an id that has no song data', () => {
    expect(songsInSessionOrder([song('a', 'Alfa')], ['a', 'missing'])).toEqual([
      song('a', 'Alfa'),
    ]);
  });
});
