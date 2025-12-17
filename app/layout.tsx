import type { Metadata } from "next";
import { ConfigProvider } from "antd";
import "./globals.scss";
import Providers from "./providers";
import { AntdRegistry } from "@ant-design/nextjs-registry";

export const metadata: Metadata = {
  title: "Todo Manager - MERN Stack",
  description: "Professional todo management application with auto-logout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#667eea",
                borderRadius: 8,
              },
            }}
          >
            <Providers>{children}</Providers>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
