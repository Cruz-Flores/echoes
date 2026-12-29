import { useId, useState } from 'react';
import type { SongLabel } from '../model/cycleSongs';

export type AddSongsToSessionViewProps = {
  songs: SongLabel[];
  emptyMessage: string;
  isOpen: boolean;
  onToggle: () => void;
  onAdd: (songIds: string[]) => void;
};

export const AddSongsToSessionView = ({
  songs,
  emptyMessage,
  isOpen,
  onToggle,
  onAdd,
}: AddSongsToSessionViewProps) => {
  const listId = useId();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const chosenIds = songs
    .map((song) => song.id)
    .filter((songId) => selectedIds.includes(songId));

  const toggleSong = (songId: string) => {
    setSelectedIds((current) =>
      current.includes(songId)
        ? current.filter((id) => id !== songId)
        : [...current, songId],
    );
  };

  const handleAdd = () => {
    if (chosenIds.length === 0) {
      return;
    }
    onAdd(chosenIds);
    setSelectedIds([]);
  };

  return (
    <section>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={onToggle}
        className="rounded-md border border-blue-300 bg-white px-4 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50"
      >
        Añadir canción a la sesión actual
      </button>
      {isOpen ? (
        <div id={listId} className="mt-3">
          {songs.length === 0 ? (
            <p className="text-sm text-gray-600">{emptyMessage}</p>
          ) : (
            <ul className="max-h-64 space-y-1 overflow-y-auto">
              {songs.map((song) => (
                <li key={song.id}>
                  <label className="flex cursor-pointer items-start gap-2 rounded px-1 py-1 text-sm text-gray-800 hover:bg-white">
                    <input
                      type="checkbox"
                      className="mt-0.5"
                      checked={selectedIds.includes(song.id)}
                      onChange={() => toggleSong(song.id)}
                    />
                    <span>{song.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={handleAdd}
            disabled={chosenIds.length === 0}
            className="mt-3 rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Añadir a la sesión
          </button>
        </div>
      ) : null}
    </section>
  );
};
