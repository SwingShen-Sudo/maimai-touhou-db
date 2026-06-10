export async function loadSongsMetadata() {

    const response = await fetch("./data/songs_metadata.json");

    return await response.json();

}

export async function loadSongRelations() {

    const response = await fetch("./data/song_relations.json");

    return await response.json();

}