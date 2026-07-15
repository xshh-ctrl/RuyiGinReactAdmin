#!/usr/bin/env bash
# ============================================================
# 如意通用后台管理系统 · CLI 脚手架
# 用法: bash scripts/init-project.sh <新项目目录名>
# 示例: bash scripts/init-project.sh my-admin
# ============================================================
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:-my-admin}"
TARGET_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/$TARGET"

echo "🔧 如意脚手架 —— 初始化新项目: $TARGET"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 1. 检查源是否存在
if [ ! -d "$SCRIPT_DIR" ]; then
  echo "❌ 源项目目录不存在: $SCRIPT_DIR"
  exit 1
fi

# 2. 复制
echo "📦 复制模板文件..."
mkdir -p "$TARGET_DIR"
rsync -av --progress "$SCRIPT_DIR/" "$TARGET_DIR/" \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='.git' \
  --exclude='scripts' \
  --exclude='*.log' \
  > /dev/null 2>&1 || cp -r "$SCRIPT_DIR"/* "$TARGET_DIR/" 2>/dev/null

# 3. 清理无用文件
rm -f "$TARGET_DIR/ARCHITECTURE_PLAN.md" 2>/dev/null
rm -rf "$TARGET_DIR/scripts" 2>/dev/null

# 4. 初始化 Git
cd "$TARGET_DIR"
git init 2>/dev/null || true

# 5. 安装依赖
echo "📦 安装 npm 依赖..."
cd "$TARGET_DIR/frontend"
npm install 2>&1 | tail -3

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 项目已创建: $TARGET_DIR"
echo ""
echo "启动开发服务器:"
echo "  cd $TARGET_DIR/frontend"
echo "  npm run dev"
echo ""
echo "开始二次开发:"
echo "  1. 修改 frontend/src/config/app.config.ts"
echo "  2. 替换 frontend/public/ 下的 favicon"
echo "  3. 在 frontend/src/pages/ 下添加新页面"
echo "  4. 在 frontend/src/router/index.tsx 添加路由"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"