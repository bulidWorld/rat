import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import requirementsRoutes from './routes/requirements.js';
import path from 'path';
import { fileURLToPath } from 'url';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 获取当前文件和目录路径
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/requirements', requirementsRoutes);

// 健康检查路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// 静态文件服务 - 提供前端构建后的文件
const frontendBuildPath = path.join(__dirname, '../dist');
app.use(express.static(frontendBuildPath));

// 前端路由代理 - 处理单页应用的路由
app.get(/^[^.]+$/, (req, res) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
  console.log(`Frontend available at http://localhost:${PORT}`);
});