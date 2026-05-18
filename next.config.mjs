import createMDX from '@next/mdx';

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    mdxRs: true,
    // 增加HTTP超时时间，支持长时间运行的AI生成任务
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  // 优化开发服务器配置，防止连接堆积
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
  // 减少热重载导致的连接问题
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  // 配置HTTP客户端超时（解决5分钟headers超时问题）
  env: {
    NEXT_PUBLIC_HTTP_TIMEOUT: '1800000', // 30分钟
  },
  // 代理后端静态文件（lesson HTML），避免浏览器跨域问题
  async rewrites() {
    return [
      {
        source: '/eduflow-api/lessons/:path*',
        destination: `${process.env.EDUFLOW_SERVICE_URL || 'http://localhost:8000'}/lessons/:path*`,
      },
    ];
  },
};

export default withMDX(nextConfig);

