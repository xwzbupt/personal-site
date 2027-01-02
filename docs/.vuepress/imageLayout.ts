import { readFileSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { imageSize } from "image-size";
import type { Markdown } from "vuepress/markdown";

const docsRoot = fileURLToPath(new URL("../", import.meta.url));

function dimensions(file: string | null | undefined, url: string) {
  const src = url.split(/[?#]/)[0];
  if (!file || /^(?:[a-z]+:|\/\/|@)/i.test(src) || !/\.(?:png|jpe?g|webp|gif|avif)$/i.test(src)) return;
  try {
    const base = src.startsWith("/") ? resolve(docsRoot, ".vuepress/public") : dirname(file);
    const path = resolve(base, decodeURIComponent(src.replace(/^\//, "")));
    if (!path.startsWith(resolve(docsRoot) + sep)) return;
    const { width, height, orientation = 1 } = imageSize(readFileSync(path));
    return orientation >= 5 ? { width: height, height: width } : { width, height };
  } catch {
    // 路径不存在或格式无法识别时，保留原有渲染行为。
    return;
  }
}

// 在构建阶段预留图片空间，避免懒加载改变后续章节的锚点位置。
export function reserveImageSpace(md: Markdown) {
  const rules = md.renderer.rules;
  const renderImage = rules.image!;
  rules.image = (tokens, index, options, env, renderer) => {
    const token = tokens[index];
    const size = dimensions(env.filePath, token.attrGet("src") ?? "");
    if (size && !token.attrGet("width") && !token.attrGet("height")) {
      token.attrSet("width", String(size.width));
      token.attrSet("height", String(size.height));
      token.attrJoin("class", "intrinsic-image");
      token.attrSet("style", "--image-ratio:" + size.width / size.height + ";" + (token.attrGet("style") ?? ""));
    }
    return renderImage(tokens, index, options, env, renderer);
  };

  // 旅行相册使用手写的 HTML 网格，无法命中 Markdown 的图片规则。
  for (const name of ["html_block", "html_inline"] as const) {
    const render = rules[name]!;
    rules[name] = (tokens, index, options, env, renderer) => {
      const token = tokens[index];
      token.content = token.content.replace(/<img\s+src=(["'])([^"']+)\1[^>]*>/gi, (tag: string, _, src: string) => {
        if (/\s(?:width|height|loading|class)=/i.test(tag)) return tag;
        const size = dimensions(env.filePath, src);
        if (!size) return tag;
        const ratio = "--image-ratio:" + size.width / size.height + ";";
        const styled = /\sstyle=["']/i.test(tag)
          ? tag.replace(/(\sstyle=)(["'])(.*?)\2/i, (_, name, quote, css: string) => {
              // 宽高都为 auto 的竖图在解码前尺寸为零，用原图比例和作者的限高推算宽度。
              const maxHeight = css.match(/max-height:\s*([\d.]+px)/i)?.[1] ?? "76vh";
              const width = "min(" + size.width + "px, calc(" + maxHeight + " * var(--image-ratio)))";
              const style = css.replace(/(^|;)\s*width:\s*auto\b/i, "$1width:" + width);
              return name + quote + ratio + style + quote;
            })
          : tag.replace(/^<img/i, '<img style="' + ratio + '"');
        return styled.replace(/^<img/i, '<img loading="lazy" class="intrinsic-image" width="' +
          size.width + '" height="' + size.height + '"');
      });
      return render(tokens, index, options, env, renderer);
    };
  }
}
