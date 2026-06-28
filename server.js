const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const TARGET = "https://api.pioneer.ai/v1";

app.use(express.json());

app.use(
  "/v1",
  createProxyMiddleware({
    target: TARGET,
    changeOrigin: true,
    secure: true,
    timeout: 60000,
    proxyTimeout: 60000
  })
);

app.get("/", (req, res) => {
  res.send("API proxy running");
});

const port = process.env.PORT || 8080;
app.listen(port);
