export function renderAggregateInfo(relations) {

    if (!relations || relations.length === 0) {

        return `
            <p>暂无聚合信息</p>
        `;
    }

    const characters = new Set();

    const works = new Set();

    const originals = new Set();

    relations.forEach(r => {

        (r["关联对象"] || []).forEach(v => characters.add(v));

        (r["原作"] || []).forEach(v => works.add(v));

        (r["原曲"] || []).forEach(v => originals.add(v));

    });

    return `

        <h2>聚合信息</h2>

        <h3>相关角色</h3>

        <div class="tag-group">

            ${[...characters].map(v => `

                <span
                    class="tag character-tag clickable"
                    onclick="location.hash='#/character/${encodeURIComponent(v)}'"
                >

                    ${v}

                </span>

            `).join("")}

        </div>

        <h3>相关原作</h3>

        <div class="tag-group">

            ${[...works].map(v => `

                <span
                    class="tag work-tag clickable"
                    onclick="location.hash='#/work/${encodeURIComponent(v)}'"
                >
                    ${v}

                </span>

            `).join("")}

        </div>

        <h3>相关原曲</h3>

        <div class="tag-group">

            ${[...originals].map(v => `

                <span
                    class="tag original-tag clickable"
                    onclick="location.hash='#/original/${encodeURIComponent(v)}'"
                >

                    ${v}

                </span>

            `).join("")}

        </div>
    `;
}