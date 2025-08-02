const Koa = require('koa');
const cors = require('koa2-cors');
const proxy = require('koa-better-http-proxy'); // 使用新的代理包
const app = new Koa();

// 1. 配置跨域（允许前端域名访问）
app.use(cors({
  origin: 'http://43.143.155.96:8188', // 前端页面所在域名
  credentials: true, // 允许携带Cookie
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type', 'Authorization', 'cache-control', 'accept', 'pragma', 'upgrade-insecure-requests']
}));

// 2. 配置代理规则：代理所有以/douyin开头的请求
app.use(
  proxy('43.143.155.96', {  // 目标服务器IP
    port: 9998,              // 目标服务器端口
    pathRewrite: {
      '^/douyin': '/douyin'  // 保持路径不变（将/douyin/*转发到目标服务器的/douyin/*）
    },
    https: false             // 目标服务器是http协议（非https）
  })
);

// 3. 启动服务器（监听8080端口）
const port = 9997;
app.listen(port, () => {
  console.log(`代理服务器启动成功：http://localhost:${port}`);
  console.log(`已代理接口：http://43.143.155.96:9998/douyin/*`);
});