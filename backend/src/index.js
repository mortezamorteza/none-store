export default {
    async fetch(request, env) {

        const url = new URL(request.url);

        const routes = {
            "/": {
                name: "None Store API",
                version: "1.0.0",
                status: "online"
            }
        };

        if (url.pathname === "/") {
            return Response.json({
                success: true,
                data: routes["/"]
            });
        }

        return Response.json({
            success: false,
            message: "Route not found"
        }, {
            status: 404
        });
    }
};
