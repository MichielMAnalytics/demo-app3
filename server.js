const http = require("http");

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
	res.writeHead(200, { "Content-Type": "application/json" });
	res.end(
		JSON.stringify({
			status: "ok",
			message: "demo-app3 is running",
			env: {
				NODE_ENV: process.env.NODE_ENV || "development",
				HAS_TEST_SECRET: !!process.env.TEST_SECRET,
			},
		}),
	);
});

server.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});
