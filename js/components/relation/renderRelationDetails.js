export function renderRelationDetails(relations) {

    if (!relations || relations.length === 0) {

        return `
            <div class="info-card">
                <h2>关联详情</h2>
                <p>暂无关联详情</p>
            </div>
        `;
    }

    return `
        <div class="info-card">

            <h2>关联详情</h2>

            ${relations.map(r => `

                <div class="relation-block">

                    <h3>${r["原曲"].join(" / ")}</h3>

                    <p>
                        <strong>原作：</strong>
                        ${r["原作"].join(" / ")}
                    </p>

                    <p>
                        <strong>关联对象：</strong>
                        ${r["关联对象"].join(" / ")}
                    </p>

                </div>

            `).join("")}

        </div>
    `;
}