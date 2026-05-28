import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("mobile marketing shell", () => {
  test("exposes complete navigation in a phone drawer", () => {
    const shell = readRepoFile("src/components/operator-shell.tsx");
    const downloads = readRepoFile("src/lib/downloads.ts");

    expect(shell).toContain("const AI_ANALYSIS_LINK");
    expect(shell).toContain("const STANDALONE_MOBILE_LINKS");
    expect(shell).toContain("function MobileNavCategory");
    expect(shell).toContain("function MobileNavSubcategory");
    expect(shell).toContain("function MobileNavLink");
    expect(shell).toContain("function MobileNav");
    expect(shell).toContain("const [mobileOpen, setMobileOpen] = useState(false)");
    expect(shell).toContain("aria-label=\"Open navigation\"");
    expect(shell).toContain("aria-label=\"Close navigation\"");
    expect(shell).toContain("aria-controls=\"mobile-navigation\"");
    expect(shell).toContain("id=\"mobile-navigation\"");
    expect(shell).toContain("role=\"dialog\"");
    expect(shell).toContain("aria-modal=\"true\"");
    expect(shell).toContain("aria-label=\"Mobile navigation\"");
    expect(shell).toContain("className=\"absolute inset-x-0 top-0");
    expect(shell).toContain("returnFocusRef");
    expect(shell).toContain("closeButtonRef.current?.focus()");
    expect(shell).toContain("returnFocusElement?.focus()");
    expect(shell).toContain("focusableElements");
    expect(shell).toContain("event.key !== \"Tab\"");
    expect(shell).toContain("event.shiftKey");
    expect(shell).toContain("document.body.style.overflow = \"hidden\"");
    expect(shell).toContain("const previousOverflow = document.body.style.overflow");
    expect(shell).toContain("document.body.style.overflow = previousOverflow");
    expect(shell).toContain("event.key === \"Escape\"");
    expect(shell).toContain("window.matchMedia(\"(min-width: 640px)\")");
    expect(shell).toContain("mediaQuery.addEventListener(\"change\", closeOnDesktop)");
    expect(shell).toContain("mediaQuery.removeEventListener(\"change\", closeOnDesktop)");
    expect(shell).toContain("setMobileOpen(false)");
    expect(shell).toContain("setOpenCategory");
    expect(shell).toContain("setOpenSubcategory");
    expect(shell).toContain("aria-expanded={isOpen}");
    expect(shell).toContain("onClick={onClose}");
    expect(shell).toContain("event.stopPropagation()");
    expect(shell).toContain("mobile-nav-scroll");
    expect(shell).toContain("overflow-y-auto overflow-x-hidden");
    expect(shell).toContain("gap-3 overflow-y-auto overflow-x-hidden py-3");
    expect(shell).toContain("min-h-10");
    expect(shell).toContain("py-1.5");
    expect(shell).toContain("STANDALONE_MOBILE_LINKS.map");
    expect(shell).toContain("NAV.filter(isGroup).map");
    expect(shell).toContain("item.sections ? (");
    expect(shell).toContain("item.key === \"learn\"");
    expect(shell).toContain("section.children?.map");
    expect(shell).toContain("subcategoryKey={section.key}");
    expect(shell).toContain("en: \"Products\"");
    expect(shell).toContain("en: \"Download Qorpera\"");
    expect(shell).toContain("const DOWNLOAD_LINK");
    expect(shell).toContain("function DownloadQorperaButton");
    expect(shell).toContain("QORPERA_DESKTOP_DOWNLOAD_URL");
    expect(shell).toContain("item.href.startsWith(\"http\")");
    expect(downloads).toContain("Qorpera-Windows-x64-setup.exe");
    expect(shell).not.toContain("en: \"Explore\"");

    const desktopTopLevelBeforeProduct = shell.slice(
      shell.indexOf("const NAV: NavItem[] = ["),
      shell.indexOf("key: \"product\""),
    );
    expect(desktopTopLevelBeforeProduct).toContain("AI_ANALYSIS_LINK");
    expect(desktopTopLevelBeforeProduct).not.toContain("DATA_HOSTING_LINK");

    for (const href of [
      "/ai-check",
      "/cloud",
      "/desktop",
      "/learn/tutorials",
      "/learn/faq",
      "/documents",
      "/about",
      "/research",
      "/news",
    ]) {
      expect(shell).toContain(`href: "${href}"`);
    }

    expect(shell).not.toContain('href: "/atlas"');
    expect(shell).not.toContain('href: "/work"');
    expect(shell).not.toContain('href: "/signup?product=qorpera-atlas"');
    expect(shell).not.toContain('href: "/signup?product=qorpera-cloud"');
    expect(shell).not.toContain('href: "/signup?product=qorpera-desktop"');
    expect(shell).not.toContain("TRY_OPTIONS");
    expect(shell).not.toContain("Kolpra");
    expect(shell).not.toContain("Try Qorpera");
    expect(shell).not.toContain("Qorpera Atlas");
    expect(shell).not.toContain("DATA_HOSTING_LINK");
    expect(shell).not.toContain("href: \"/data-hosting\"");
    expect(shell).not.toContain("href: \"/use-cases\"");
    expect(shell).not.toContain("<div className=\"sm:hidden\">\n            <TryQorperaMenu");
    expect(shell).not.toContain("const ALL_MOBILE_LINKS");
    expect(shell).not.toContain("const PRIMARY_MOBILE_LINKS");
    expect(shell).not.toContain("en: \"Primary\"");
    expect(shell).not.toContain("en: \"Product\"");
    expect(shell).not.toContain("inset-x-3 top-3");
    expect(shell).not.toContain("overflow-y-auto py-4 pr-1");
    expect(shell).not.toContain("min-h-11");
  });
});
