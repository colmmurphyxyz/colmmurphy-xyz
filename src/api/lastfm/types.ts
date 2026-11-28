export type GetRecentTracksResponse = {
    recentTracks: LastFMTrack[];
};

export type LastFMTrack = {
    artistName: string;
    images: LastFMImagePreview[];
    albumName: string;
    trackName: string;
    playingNow?: boolean;
    timestampMs?: number;
};

export type LastFMImagePreview = {
    size: "small" | "medium" | "large" | "extralarge";
    url?: string | undefined | null;
};
