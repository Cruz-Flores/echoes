import type { Song } from '../../../shared/types';
import {
  formatSongLabel,
  type SongCatalogStatus,
  type SongLabel,
} from './cycleSongs';

type SongIdentity = Pick<Song, 'id' | 'name' | 'level' | 'version'>;

export function listGeneralSongs(
  catalog: readonly SongIdentity[],
): SongLabel[] {
  return [...catalog]
    .sort(
      (a, b) =>
        a.name.localeCompare(b.name, 'es') ||
        a.version.localeCompare(b.version, 'es'),
    )
    .map((song) => ({
      id: song.id,
      label: formatSongLabel(song),
    }));
}

export function generalSongsEmptyMessage(status: SongCatalogStatus): string {
  if (status === 'loading') {
    return 'Cargando canciones…';
  }
  if (status === 'error') {
    return 'No se pudo cargar el catálogo.';
  }
  return 'No hay canciones en el listado.';
}

export function addSongsByHand(
  sessionSongIds: readonly string[],
  chosenSongIds: readonly string[],
): string[] {
  const inSession = new Set(sessionSongIds);
  const added: string[] = [];

  for (const songId of chosenSongIds) {
    if (inSession.has(songId)) {
      continue;
    }
    inSession.add(songId);
    added.push(songId);
  }

  return [...sessionSongIds, ...added];
}

export function songsInSessionOrder(
  knownSongs: readonly Song[],
  sessionSongIds: readonly string[],
): Song[] {
  const songsById = new Map<string, Song>();

  for (const song of knownSongs) {
    if (!songsById.has(song.id)) {
      songsById.set(song.id, song);
    }
  }

  return sessionSongIds.flatMap((songId) => {
    const song = songsById.get(songId);
    return song ? [song] : [];
  });
}
