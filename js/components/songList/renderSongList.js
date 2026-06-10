export function renderSongList(songList) {

    const listContainer = document.getElementById("song-list");

    listContainer.innerHTML = "";

    songList.forEach(song => {

        const item = document.createElement("div");

        item.className = "song-item";

        item.innerHTML = `
            <div class="song-title">
                ${song["曲名"]}
            </div>

            <div class="song-id">
                ${song.th_id}
            </div>
        `;

        item.addEventListener("click", () => {

            location.hash = `/song/${song.th_id}`;

        });

        listContainer.appendChild(item);

    });

}