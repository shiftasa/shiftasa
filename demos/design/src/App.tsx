import React from "react";
import { colors } from "@shiftasa/design-system/tokens";
import { typography } from "@shiftasa/design-system/tokens";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Shiftasa Design System</h1>
        <p>30 年代 Art Deco 风格设计系统</p>
      </header>

      <main className="app-main">
        {/* 颜色展示 */}
        <section className="section">
          <h2>颜色 (Colors)</h2>
          <div className="color-grid">
            <div className="color-group">
              <h3>背景色</h3>
              <ColorSwatch name="Primary" color={colors.bg.primary} />
              <ColorSwatch name="Secondary" color={colors.bg.secondary} />
              <ColorSwatch name="Accent" color={colors.bg.accent} />
            </div>
            <div className="color-group">
              <h3>金色系</h3>
              <ColorSwatch name="Base" color={colors.gold.base} />
              <ColorSwatch name="Light" color={colors.gold.light} />
              <ColorSwatch name="Dark" color={colors.gold.dark} />
            </div>
            <div className="color-group">
              <h3>文本颜色</h3>
              <ColorSwatch name="Primary" color={colors.text.primary} />
              <ColorSwatch name="Secondary" color={colors.text.secondary} />
              <ColorSwatch name="Accent" color={colors.text.accent} />
            </div>
          </div>
        </section>

        {/* 字体展示 */}
        <section className="section">
          <h2>字体 (Typography)</h2>
          <div className="typography-demo">
            <div>
              <h3>Display Font</h3>
              <p
                style={{
                  fontFamily: typography.fontFamily.display,
                  fontSize: typography.fontSize["4xl"],
                }}
              >
                The Quick Brown Fox
              </p>
            </div>
            <div>
              <h3>Body Font</h3>
              <p
                style={{
                  fontFamily: typography.fontFamily.body,
                  fontSize: typography.fontSize.base,
                }}
              >
                The Quick Brown Fox Jumps Over The Lazy Dog
              </p>
            </div>
          </div>
        </section>

        {/* 按钮展示 */}
        <section className="section">
          <h2>按钮 (Buttons)</h2>
          <div className="button-demo">
            <button className="btn-art-deco">Primary Button</button>
            <button className="btn-art-deco-secondary">Secondary Button</button>
          </div>
        </section>

        {/* 卡片展示 */}
        <section className="section">
          <h2>卡片 (Cards)</h2>
          <div className="card-demo">
            <div className="card-art-deco">
              <h3>Art Deco Card</h3>
              <p>这是一个使用 Art Deco 风格的卡片组件示例。</p>
            </div>
            <div className="art-deco-border">
              <h3>Art Deco Border</h3>
              <p>这是一个带有装饰性边框的容器。</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const ColorSwatch: React.FC<{ name: string; color: string }> = ({
  name,
  color,
}) => {
  return (
    <div className="color-swatch">
      <div
        className="color-swatch-box"
        style={{
          backgroundColor: color,
          border: `2px solid ${colors.border.primary}`,
        }}
      />
      <div>
        <div className="color-swatch-name">{name}</div>
        <div className="color-swatch-value">{color}</div>
      </div>
    </div>
  );
};

export default App;
