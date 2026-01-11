import { headers } from "next/headers";
import styles from "./page.module.css";

export default async function HomePage() {
  // 获取租户子域名（Next.js 15: headers() 现在是异步的）
  const headersList = await headers();
  const subdomain = headersList.get("x-tenant-subdomain") || "default";

  return (
    <main className={styles.main}>
      <div className={styles.geometricPattern}></div>
      <div className={styles.container}>
        <div className={styles.artDecoBorder}>
          <h1 className={styles.title}>Shiftasa</h1>
          <div className={styles.subtitleContainer}>
            <p className={styles.subtitle}>班次管理系统</p>
            <div className={styles.divider}></div>
          </div>
          <div className={styles.content}>
            <p className={styles.description}>
              优雅的多租户班次管理解决方案
            </p>
            <div className={styles.tenantInfo}>
              <span className={styles.tenantLabel}>当前租户</span>
              <span className={styles.tenantValue}>{subdomain}</span>
            </div>
          </div>
          <div className={styles.buttonGroup}>
            <button className={styles.btnArtDeco}>开始使用</button>
            <button className={styles.btnArtDecoSecondary}>了解更多</button>
          </div>
        </div>
        
        {/* Art Deco 装饰元素 */}
        <div className={styles.decorativeElements}>
          <div className={styles.sunburst}></div>
          <div className={styles.chevron}></div>
        </div>
      </div>
    </main>
  );
}
