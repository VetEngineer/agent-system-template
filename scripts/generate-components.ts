#!/usr/bin/env tsx

import * as fs from 'fs-extra';
import * as path from 'path';

interface AnalysisData {
  url: string;
  title: string;
  screenshot: string;
  html: string;
  css: string[];
  fonts: string[];
  colors: string[];
  sections: Section[];
}

interface Section {
  selector: string;
  type: 'header' | 'navigation' | 'main' | 'footer' | 'sidebar' | 'content';
  bounds: { x: number; y: number; width: number; height: number };
  screenshot?: string;
}

interface ComponentConfig {
  name: string;
  type: string;
  framework: 'react' | 'vue' | 'svelte';
  styling: 'css-modules' | 'styled-components' | 'tailwind';
}

class ComponentGenerator {
  private analysisData: AnalysisData;
  private outputPath: string;

  constructor(analysisData: AnalysisData, outputPath: string) {
    this.analysisData = analysisData;
    this.outputPath = outputPath;
  }

  async generateComponents(configs: ComponentConfig[]): Promise<void> {
    await fs.ensureDir(this.outputPath);

    for (const config of configs) {
      await this.generateComponent(config);
    }

    // 인덱스 파일 생성
    await this.generateIndexFile(configs);
  }

  private async generateComponent(config: ComponentConfig): Promise<void> {
    const componentDir = path.join(this.outputPath, config.name);
    await fs.ensureDir(componentDir);

    switch (config.framework) {
      case 'react':
        await this.generateReactComponent(config, componentDir);
        break;
      case 'vue':
        await this.generateVueComponent(config, componentDir);
        break;
      case 'svelte':
        await this.generateSvelteComponent(config, componentDir);
        break;
    }
  }

  private async generateReactComponent(config: ComponentConfig, componentDir: string): Promise<void> {
    const section = this.findSectionByType(config.type);
    if (!section) return;

    // TypeScript 인터페이스 생성
    const interfaceContent = this.generateInterface(config);
    await fs.writeFile(path.join(componentDir, 'types.ts'), interfaceContent);

    // React 컴포넌트 생성
    const componentContent = this.generateReactComponentContent(config, section);
    await fs.writeFile(path.join(componentDir, `${config.name}.tsx`), componentContent);

    // 스타일 파일 생성
    const styleContent = this.generateStyleContent(config, section);
    const styleExt = config.styling === 'css-modules' ? '.module.css' : '.css';
    await fs.writeFile(path.join(componentDir, `${config.name}${styleExt}`), styleContent);

    // 예제 파일 생성
    const exampleContent = this.generateExampleContent(config);
    await fs.writeFile(path.join(componentDir, 'example.tsx'), exampleContent);
  }

  private generateInterface(config: ComponentConfig): string {
    return `export interface ${config.name}Props {
  className?: string;
  children?: React.ReactNode;
  // TODO: 실제 분석 데이터를 기반으로 props 정의
}

export interface ${config.name}Ref {
  // TODO: ref 메서드 정의 (필요한 경우)
}`;
  }

  private generateReactComponentContent(config: ComponentConfig, section: Section): string {
    const propsInterface = `${config.name}Props`;
    const styling = config.styling === 'css-modules'
      ? `import styles from './${config.name}.module.css';`
      : config.styling === 'styled-components'
      ? `import styled from 'styled-components';`
      : `import './${config.name}.css';`;

    return `import React, { forwardRef } from 'react';
import { ${propsInterface} } from './types';
${styling}

export const ${config.name} = forwardRef<HTMLDivElement, ${propsInterface}>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={${config.styling === 'css-modules' ? `styles.${config.name.toLowerCase()}` : `"${config.name.toLowerCase()}"`}}
        {...props}
      >
        {/* TODO: 실제 분석된 구조를 기반으로 JSX 구현 */}
        {children}
      </div>
    );
  }
);

${config.name}.displayName = '${config.name}';

export default ${config.name};`;
  }

  private generateStyleContent(config: ComponentConfig, section: Section): string {
    const colors = this.analysisData.colors.slice(0, 3);
    const className = config.styling === 'css-modules'
      ? `.${config.name.toLowerCase()}`
      : `.${config.name.toLowerCase()}`;

    return `${className} {
  /* 분석된 섹션 기반 스타일 */
  width: ${section.bounds.width}px;
  height: ${section.bounds.height}px;
  position: relative;

  /* 추출된 색상 활용 */
  ${colors.length > 0 ? `color: ${colors[0]};` : ''}
  ${colors.length > 1 ? `background-color: ${colors[1]};` : ''}

  /* 반응형 디자인 */
  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
}

${className}:hover {
  /* 호버 효과 */
  transition: all 0.2s ease-in-out;
}`;
  }

  private generateExampleContent(config: ComponentConfig): string {
    return `import React from 'react';
import ${config.name} from './${config.name}';

export const Example = () => {
  return (
    <${config.name}>
      {/* 사용 예제 */}
      <h2>Example Content</h2>
      <p>이 컴포넌트는 ${this.analysisData.url}에서 추출되었습니다.</p>
    </${config.name}>
  );
};

export default Example;`;
  }

  private generateVueComponent(config: ComponentConfig, componentDir: string): Promise<void> {
    // Vue 컴포넌트 생성 로직
    const content = `<template>
  <div class="${config.name.toLowerCase()}">
    <!-- TODO: Vue 컴포넌트 구현 -->
    <slot />
  </div>
</template>

<script setup lang="ts">
// TODO: Vue 컴포넌트 로직
</script>

<style scoped>
/* TODO: 스타일 구현 */
</style>`;

    return fs.writeFile(path.join(componentDir, `${config.name}.vue`), content);
  }

  private generateSvelteComponent(config: ComponentConfig, componentDir: string): Promise<void> {
    // Svelte 컴포넌트 생성 로직
    const content = `<script lang="ts">
  // TODO: Svelte 컴포넌트 로직
</script>

<div class="${config.name.toLowerCase()}">
  <!-- TODO: Svelte 컴포넌트 구현 -->
  <slot />
</div>

<style>
/* TODO: 스타일 구현 */
</style>`;

    return fs.writeFile(path.join(componentDir, `${config.name}.svelte`), content);
  }

  private async generateIndexFile(configs: ComponentConfig[]): Promise<void> {
    const exports = configs
      .map(config => `export { default as ${config.name} } from './${config.name}/${config.name}';`)
      .join('\n');

    const indexContent = `// Auto-generated index file
${exports}

// 타입 export
${configs.map(config => `export type { ${config.name}Props } from './${config.name}/types';`).join('\n')}`;

    await fs.writeFile(path.join(this.outputPath, 'index.ts'), indexContent);
  }

  private findSectionByType(type: string): Section | undefined {
    return this.analysisData.sections.find(section => section.type === type);
  }
}

// CLI 실행 부분
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.error('Usage: tsx generate-components.ts <analysis-file> <output-path>');
    process.exit(1);
  }

  const [analysisFile, outputPath] = args;

  try {
    const analysisData: AnalysisData = await fs.readJSON(analysisFile);

    const configs: ComponentConfig[] = [
      { name: 'Header', type: 'header', framework: 'react', styling: 'css-modules' },
      { name: 'Navigation', type: 'navigation', framework: 'react', styling: 'css-modules' },
      { name: 'MainContent', type: 'main', framework: 'react', styling: 'css-modules' },
      { name: 'Footer', type: 'footer', framework: 'react', styling: 'css-modules' },
    ];

    const generator = new ComponentGenerator(analysisData, outputPath);
    await generator.generateComponents(configs);

    console.log(`✅ Components generated successfully in ${outputPath}`);
    console.log(`📦 Generated ${configs.length} components`);

  } catch (error) {
    console.error('❌ Component generation failed:', error);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}