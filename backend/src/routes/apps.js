export async function appsRoute(request, env, url) {
    const path = url.pathname;

    if (path === "/api/apps" && request.method === "GET") {
        const search = url.searchParams.get("search");
        const category = url.searchParams.get("category");
        const sort = url.searchParams.get("sort") || "newest";

        let query = `
            SELECT apps.*, categories.name AS category_name,
            (SELECT COUNT(*) FROM downloads
             WHERE downloads.app_id = apps.id) AS download_count
            FROM apps
            LEFT JOIN categories
            ON apps.category_id = categories.id
            WHERE apps.status = 'published'
        `;

        const params = [];

        if (search) {
            query += ` AND (
                apps.title LIKE ?
                OR apps.description LIKE ?
            )`;
            params.push(`%${search}%`, `%${search}%`);
        }

        if (category) {
            query += ` AND categories.slug = ?`;
            params.push(category);
        }

        if (sort === "popular") {
            query += ` ORDER BY download_count DESC`;
        } else {
            query += ` ORDER BY apps.id DESC`;
        }

        const { results } = await env.DB
            .prepare(query)
            .bind(...params)
            .all();

        return {
            success: true,
            data: results
        };
    }

    if (path.startsWith("/api/apps/") && request.method === "GET") {
        const slug = path.split("/")[3];

        const app = await env.DB.prepare(`
            SELECT * FROM apps
            WHERE slug = ?
            AND status = 'published'
        `).bind(slug).first();

        if (!app) {
            return null;
        }

        const { results } = await env.DB.prepare(`
            SELECT * FROM app_versions
            WHERE app_id = ?
            ORDER BY version_code DESC
        `).bind(app.id).all();

        return {
            success: true,
            data: {
                ...app,
                versions: results
            }
        };
    }

    return undefined;
}
