// ======================
// 全局数据
// ======================

let songsMetadata = [];
let songRelations = [];

// ======================
// 加载数据
// ======================

async function loadData() {

    // songs.json
    const songsResponse = await fetch("./data/songs_metadata.json");
    songsMetadata = await songsResponse.json();

    // song_relations.json
    const relationsResponse = await fetch("./data/song_relations.json");
    songRelations = await relationsResponse.json();

    // 渲染左侧列表
    renderSongList(songsMetadata);

    // 初始化路由
    setupRouter();
}

// ======================
// 左侧曲目列表
// ======================

function renderSongList(songList) {

    const container = document.getElementById("song-list");

    container.innerHTML = "";

    songList.forEach(song => {

        const div = document.createElement("div");

        div.className = "song-item";

        div.innerHTML = `
            <div class="song-title">
                ${song["曲名"]}
            </div>

            <div class="song-subtitle">
                ${song.th_id}
            </div>
        `;

        div.addEventListener("click", () => {

            location.hash = `/song/${song.th_id}`;

        });

        container.appendChild(div);

    });

}
// ======================
// 搜索
// ======================

document.getElementById("search-input").addEventListener("input", e => {

    const keyword = e.target.value.toLowerCase();

    const filtered = songsMetadata.filter(song =>
        song["曲名"].toLowerCase().includes(keyword)
    );

    renderSongList(filtered);
});

// ======================
// 路由
// ======================

function setupRouter() {

    window.addEventListener("hashchange", handleRoute);

    handleRoute();
}

function handleRoute() {

    const hash = location.hash;

    if (hash.startsWith("#/song/")) {

        const th_id = hash.split("/")[2];

        showSongDetail(th_id);
    }
}

// ======================
// 曲目详情
// ======================

function showSongDetail(th_id) {

    const container = document.getElementById("song-detail");

    // 找曲目基础信息
    const song = songsMetadata.find(s => s.th_id === th_id);

    if (!song) {

        container.innerHTML = `
            <h2>未找到曲目</h2>
        `;

        return;
    }

    // 找关联信息
    const relations = songRelations.filter(r => r.th_id === th_id);

    // ======================
    // 聚合信息
    // ======================

    const works = [];
    const characters = [];
    const originals = [];

    relations.forEach(r => {

        if (Array.isArray(r["原作"])) {
            works.push(...r["原作"]);
        }

        if (Array.isArray(r["关联对象"])) {
            characters.push(...r["关联对象"]);
        }

        if (Array.isArray(r["原曲"])) {
            originals.push(...r["原曲"]);
        }
    });

    const uniqueWorks = [...new Set(works)];
    const uniqueCharacters = [...new Set(characters)];
    const uniqueOriginals = [...new Set(originals)];

    // ======================
    // 关联详情
    // ======================

    let relationDetailsHTML = "";

    relations.forEach(r => {

        relationDetailsHTML += `

            <div class="relation-block">

                <div class="relation-row">

                    <div class="relation-label">
                        原作
                    </div>

                    <div class="tag-group">

                        ${(r["原作"] || []).map(v =>
                            `<span class="tag work-tag">${v}</span>`
                        ).join("")}

                    </div>

                </div>

                <div class="relation-row">

                    <div class="relation-label">
                        角色
                    </div>

                    <div class="tag-group">

                        ${(r["关联对象"] || []).map(v =>
                            `<span class="tag char-tag">${v}</span>`
                        ).join("")}

                    </div>

                </div>

                <div class="relation-row">

                    <div class="relation-label">
                        原曲
                    </div>

                    <div class="tag-group">

                        ${(r["原曲"] || []).map(v =>
                            `<span class="tag song-tag">${v}</span>`
                        ).join("")}

                    </div>

                </div>

            </div>
        `;
    });

    // ======================
    // 渲染
    // ======================

    container.innerHTML = `

        <h1>
            ${song["曲名"]}
        </h1>

        <p class="song-meta">
            ${song.th_id} · maimai_id: ${song.maimai_id}
        </p>

        <!-- 聚合信息 -->

        <div class="info-card">

            <h2>聚合信息</h2>

            <div class="section-block">

                <h3>相关角色</h3>

                <div class="tag-group">

                    ${uniqueCharacters.map(v =>
                        `<span class="tag char-tag">${v}</span>`
                    ).join("")}

                </div>

            </div>

            <div class="section-block">

                <h3>相关原作</h3>

                <div class="tag-group">

                    ${uniqueWorks.map(v =>
                        `<span class="tag work-tag">${v}</span>`
                    ).join("")}

                </div>

            </div>

            <div class="section-block">

                <h3>相关原曲</h3>

                <div class="tag-group">

                    ${uniqueOriginals.map(v =>
                        `<span class="tag song-tag">${v}</span>`
                    ).join("")}

                </div>

            </div>

        </div>

        <!-- 关联详情 -->

        <div class="info-card">

            <h2>关联详情</h2>

            ${relationDetailsHTML}

        </div>
    `;
}

// ======================
// 启动
// ======================

loadData();