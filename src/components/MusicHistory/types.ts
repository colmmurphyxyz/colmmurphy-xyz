export type Track = {
    artistName: string;
    albumName: string;
    trackName: string;
    playingNow: boolean;
    timestampMs?: number;
    image: {
        url?: string;
    };
};
