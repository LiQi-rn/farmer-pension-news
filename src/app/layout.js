import "./globals.css";

export const metadata = {
  title: "中国农民养老的制度突围",
  description: "数据新闻作品",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}