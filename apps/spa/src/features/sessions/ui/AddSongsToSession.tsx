import { useMemo } from 'react';
import type { Song } from '../../../shared/types';
import { useToggle } from '../../../shared/hooks/useToggle';
import { useSongCatalog } from '../hooks/useSongCatalog';
import {
  generalSongsEmptyMessage,
  listGeneralSongs,
  songsInSessionOrder,
} from '../model/sessionSongs';
import { AddSongsToSessionView } from './AddSongsToSessionView';

type AddSongsToSessionProps = {
  onAddSongs: (songs: Song[]) => void;
};

export const AddSongsToSession = ({ onAddSongs }: AddSongsToSessionProps) => {
  const { catalog, status } = useSongCatalog();
  const { isOn, toggle } = useToggle(false);
  const songs = useMemo(() => listGeneralSongs(catalog), [catalog]);

  const handleAdd = (songIds: string[]) => {
    onAddSongs(songsInSessionOrder(catalog, songIds));
  };

  return (
    <AddSongsToSessionView
      songs={songs}
      emptyMessage={generalSongsEmptyMessage(status)}
      isOpen={isOn}
      onToggle={toggle}
      onAdd={handleAdd}
    />
  );
};
