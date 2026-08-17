#!/bin/bash
# 双击即可在浏览器中打开 LaunchFolio 节奏作品集（本地 HTTP，避免部分浏览器限制 file://）
cd "$(dirname "$0")"
PORT=8767

if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  open "http://127.0.0.1:${PORT}/"
  echo "端口 ${PORT} 已在使用，已直接打开页面。"
  echo "若页面不对，请关闭占用该端口的进程后重试。"
  read -r -p "按回车键关闭此窗口…"
  exit 0
fi

python3 -m http.server "$PORT" >/tmp/linxiaoxia-portfolio-launchfolio-server.log 2>&1 &
PID=$!
sleep 0.6

if ! kill -0 "$PID" 2>/dev/null; then
  echo "启动失败，请查看 /tmp/linxiaoxia-portfolio-launchfolio-server.log"
  read -r -p "按回车键关闭此窗口…"
  exit 1
fi

open "http://127.0.0.1:${PORT}/"
echo "作品集（LaunchFolio 节奏）已打开：http://127.0.0.1:${PORT}/"
echo "关闭本窗口将停止本地预览服务。"
trap 'kill "$PID" 2>/dev/null' EXIT
wait "$PID"
