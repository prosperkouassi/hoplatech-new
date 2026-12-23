import { expect, test } from "@playwright/test";

const portfolio = "/realisations";
const slugs = [
  "creation-du-site-e-commerce-abn-factory",
  "creation-de-l-ecosysteme-digital-d-alteractweb",
  "creation-de-l-application-mobile-elecconso",
  "creation-de-la-plateforme-digitale-de-resolv-consulting",
];

test("le portfolio présente les quatre réalisations et filtre par expertise", async ({ page }) => {
  await page.goto(portfolio);
  await expect(page.locator("main h1")).toContainText("Des idées devenues");
  await expect(page.locator("#projets article")).toHaveCount(4);
  await page.getByRole("button", { name: "SaaS", exact: true }).click();
  await expect(page.locator("#projets article")).toHaveCount(1);
  await expect(page.locator("#projets article")).toContainText("AlteractWeb");
  await page.getByRole("button", { name: "Application mobile", exact: true }).click();
  await expect(page.locator("#projets article")).toHaveCount(1);
  await expect(page.locator("#projets article")).toContainText("ElecConso");
  await page.getByRole("button", { name: "Tous", exact: true }).click();
  await expect(page.locator("#projets article")).toHaveCount(4);
  await page.locator("#projets article").first().getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(slugs[0] + "$"));
  for (const id of ["contexte", "mission", "objectifs", "solution", "resultats", "galerie"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  const caption = page.locator("#galerie figcaption");
  const before = await caption.innerText();
  await page.getByRole("button", { name: "Image suivante" }).click();
  await expect(caption).not.toHaveText(before);
  await page.getByRole("button", { name: "Image précédente" }).click();
  await expect(caption).toHaveText(before);
  await page.getByRole("link", { name: /Projet suivant/ }).click();
  await expect(page).toHaveURL(new RegExp(slugs[1] + "$"));
  await page.getByRole("link", { name: "Toutes les réalisations", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(portfolio + "$"));
});

test("les pages projet sont indexables et présentes dans le sitemap", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain("https://alteractweb.com/realisations</loc>");
  for (const slug of slugs) {
    const path = `${portfolio}/${slug}`;
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    expect(html).toContain(`https://alteractweb.com${path}`);
    expect(html).toContain('rel="canonical"');
    expect(xml).toContain(`https://alteractweb.com${path}</loc>`);
  }
  expect((await request.get(portfolio + "/projet-inexistant")).status()).toBe(404);
});

test("le portfolio reste lisible sur mobile sans débordement horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [portfolio, portfolio + "/" + slugs[1], portfolio + "/" + slugs[2]]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});

test("ElecConso présente ses fonctionnalités, ses visuels et le service mobile", async ({ page, request }) => {
  await page.goto(portfolio + "/" + slugs[2]);
  await expect(page.locator("main h1")).toContainText("ElecConso");
  await expect(page.locator("#objectifs")).toContainText("Anticiper la prochaine recharge");
  await expect(page.locator("#solution")).toContainText("estimations");
  await expect(page.getByRole("link", { name: "Développement d’applications mobiles", exact: true })).toHaveAttribute("href", "/solutions-digitales/application-mobile");
  const gallery = page.locator("#galerie");
  await expect(gallery).toContainText("1 / 3");
  await gallery.getByRole("button", { name: "Image suivante" }).click();
  await expect(gallery).toContainText("2 / 3");
  await gallery.getByRole("button", { name: "Image suivante" }).click();
  await expect(gallery).toContainText("3 / 3");
  await gallery.getByRole("button", { name: "Image suivante" }).click();
  await expect(gallery).toContainText("1 / 3");
  for (const file of ["elecconso-cover", "elecconso-slider-01", "elecconso-slider-02"]) {
    const response = await request.get("/images/realisations/" + file + ".webp");
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/webp");
  }
});
