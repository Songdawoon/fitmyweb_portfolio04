import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // 상위 폴더의 다른 lockfile로 인한 워크스페이스 루트 오탐을 방지합니다.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
