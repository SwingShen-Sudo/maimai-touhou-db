export function showStatsPage(

    songsMetadata,
    songRelations

) {

    const detailContainer = document.getElementById(

        "song-detail"

    );

    // =========================
    // 统计函数
    // =========================

    function countItems(key) {

        const counter = {};

        songRelations.forEach(r => {

            (r[key] || []).forEach(v => {

                counter[v] = (

                    counter[v] || 0

                ) + 1;

            });

        });

        return Object.entries(counter)

            .sort((a, b) => b[1] - a[1])

            .slice(0, 20);

    }

    // =========================
    // 数据统计
    // =========================

    const workStats = countItems("原作");

    const characterStats = countItems("关联对象");

    const originalStats = countItems("原曲");

    // =========================
    // 曲目复杂度统计
    // =========================

    const songComplexity = songsMetadata.map(song => {

        const relations = songRelations.filter(

            r => r.th_id === song.th_id

        );

        const total = relations.reduce(

            (sum, r) => {

                return sum +

                    (r["原作"] || []).length +

                    (r["关联对象"] || []).length +

                    (r["原曲"] || []).length;

            },

            0

        );

        return {

            title: song["曲名"],

            th_id: song.th_id,

            total

        };

    })

    .sort((a, b) => b.total - a.total)

    .slice(0, 20);

    // =========================
    // 页面渲染
    // =========================

    detailContainer.innerHTML = `

        <div class="song-header">

            <div class="song-detail-title">

                数据统计

            </div>

            <div class="song-detail-sub">

                maimai × 东方Project 数据分析

            </div>

        </div>

        ${renderStatsSection(

            "原作引用排行",

            workStats,

            "work",

            "work-tag"

        )}

        ${renderStatsSection(

            "角色出现排行",

            characterStats,

            "character",

            "character-tag"

        )}

        ${renderStatsSection(

            "原曲引用排行",

            originalStats,

            "original",

            "original-tag"

        )}

        <div class="info-card">

            <div class="detail-section-title">

                曲目复杂度排行

            </div>

            <div class="stats-list">

                ${songComplexity.map(

                    (song, index) => `

                    <div class="stats-row">

                        <div class="stats-left">

                            <span class="stats-rank">

                                ${index + 1}.

                            </span>

                            <a
                                href="#/song/${song.th_id}"
                                class="song-link"
                            >

                                ${song.title}

                            </a>

                        </div>

                        <div class="stats-count">

                            ${song.total}

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

    `;

    // =========================
    // section 渲染
    // =========================

    function renderStatsSection(

        title,
        data,
        type,
        tagClass

    ) {

        return `

            <div class="info-card">

                <div class="detail-section-title">

                    ${title}

                </div>

                <div class="stats-list">

                    ${data.map(

                        ([name, count], index) => `

                        <div class="stats-row">

                            <div class="stats-left">

                                <span class="stats-rank">

                                    ${index + 1}.

                                </span>

                                <a
                                    href="#/${type}/${encodeURIComponent(name)}"
                                    class="tag ${tagClass}"
                                >

                                    ${name}

                                </a>

                            </div>

                            <div class="stats-count">

                                ${count}

                            </div>

                        </div>

                    `).join("")}

                </div>

            </div>

        `;
    }

}