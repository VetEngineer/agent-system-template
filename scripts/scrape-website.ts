#!/usr/bin/env tsx

import { chromium, Browser, Page } from 'playwright';
import * as fs from 'fs-extra';
import * as path from 'path';
import sharp from 'sharp';

interface ScrapeResult {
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

class WebsiteScraper {
  private browser: Browser | null = null;

  async initialize() {
    this.browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage']
    });
  }

  async scrapeWebsite(url: string, outputPath: string): Promise<ScrapeResult> {
    if (!this.browser) {
      await this.initialize();
    }

    const page = await this.browser!.newPage();

    try {
      // 페이지 로드 및 대기
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(3000); // 추가 로딩 시간

      // 기본 정보 추출
      const title = await page.title();
      const html = await page.content();

      // 스크린샷 생성
      const screenshotBuffer = await page.screenshot({
        fullPage: true,
        type: 'png'
      });

      const screenshotPath = path.join(outputPath, 'full-page.png');
      await fs.ensureDir(outputPath);
      await sharp(screenshotBuffer).png().toFile(screenshotPath);

      // CSS 파일 목록 추출
      const cssLinks = await page.$$eval('link[rel="stylesheet"]', links =>
        links.map(link => (link as HTMLLinkElement).href)
      );

      // 폰트 정보 추출
      const fonts = await page.evaluate(() => {
        const fontFaces = Array.from(document.styleSheets)
          .flatMap(sheet => {
            try {
              return Array.from(sheet.cssRules || []);
            } catch {
              return [];
            }
          })
          .filter(rule => rule instanceof CSSFontFaceRule)
          .map(rule => (rule as CSSFontFaceRule).style.fontFamily);

        return [...new Set(fontFaces)];
      });

      // 주요 색상 추출
      const colors = await this.extractColors(page);

      // 섹션별 분석
      const sections = await this.analyzeSections(page, outputPath);

      const result: ScrapeResult = {
        url,
        title,
        screenshot: screenshotPath,
        html,
        css: cssLinks,
        fonts,
        colors,
        sections
      };

      // 결과를 JSON으로 저장
      await fs.writeJSON(path.join(outputPath, 'analysis.json'), result, { spaces: 2 });

      return result;

    } finally {
      await page.close();
    }
  }

  private async extractColors(page: Page): Promise<string[]> {
    return await page.evaluate(() => {
      const colors = new Set<string>();

      const elements = document.querySelectorAll('*');
      elements.forEach(el => {
        const style = window.getComputedStyle(el);
        [style.color, style.backgroundColor, style.borderColor].forEach(color => {
          if (color && color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') {
            colors.add(color);
          }
        });
      });

      return Array.from(colors).slice(0, 20); // 상위 20개만
    });
  }

  private async analyzeSections(page: Page, outputPath: string): Promise<Section[]> {
    const sections: Section[] = [];

    const selectors = [
      { selector: 'header', type: 'header' as const },
      { selector: 'nav', type: 'navigation' as const },
      { selector: 'main', type: 'main' as const },
      { selector: 'footer', type: 'footer' as const },
      { selector: 'aside', type: 'sidebar' as const },
      { selector: '.hero', type: 'content' as const },
      { selector: '.section', type: 'content' as const }
    ];

    for (const { selector, type } of selectors) {
      const elements = await page.$$(selector);

      for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        const bounds = await element.boundingBox();

        if (bounds && bounds.width > 50 && bounds.height > 50) {
          const sectionScreenshot = await element.screenshot({ type: 'png' });
          const sectionPath = path.join(outputPath, `section-${type}-${i}.png`);

          await sharp(sectionScreenshot).png().toFile(sectionPath);

          sections.push({
            selector: `${selector}:nth-child(${i + 1})`,
            type,
            bounds,
            screenshot: sectionPath
          });
        }
      }
    }

    return sections;
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

// CLI 실행 부분
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.error('Usage: tsx scrape-website.ts <url> <output-path>');
    process.exit(1);
  }

  const [url, outputPath] = args;
  const scraper = new WebsiteScraper();

  try {
    console.log(`Scraping ${url}...`);
    const result = await scraper.scrapeWebsite(url, outputPath);
    console.log(`✅ Scraping completed! Results saved to ${outputPath}`);
    console.log(`📊 Found ${result.sections.length} sections`);
    console.log(`🎨 Extracted ${result.colors.length} colors`);
    console.log(`🔤 Found ${result.fonts.length} fonts`);
  } catch (error) {
    console.error('❌ Scraping failed:', error);
    process.exit(1);
  } finally {
    await scraper.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}