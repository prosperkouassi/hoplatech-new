import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

const adminHeading = 'Administration HoplaTech';
const dashboardHeading = 'Dashboard Leads';

async function submitContact(page: Page, email: string, firstName: string) {
  await page.goto('/contact');
  const form = page.locator('form').filter({
    has: page.getByRole('button', { name: 'Envoyer ma demande' }),
  });
  await form.locator('[name="prenom"]').fill(firstName);
  await form.locator('[name="nom"]').fill('Lead fictif');
  await form.locator('[name="email"]').fill(email);
  await form.locator('[name="message"]').fill('Demande fictive de la suite Chromium.');
  await form.getByRole('checkbox', { name: /politique de confidentialité/i }).check();
  const [response] = await Promise.all([
    page.waitForResponse(
      (result) => new URL(result.url()).pathname === '/api/contact' && result.request().method() === 'POST',
      { timeout: 20_000 },
    ),
    form.getByRole('button', { name: 'Envoyer ma demande' }).click(),
  ]);
  return response;
}

test('administration : affiche le formulaire et refuse un mot de passe incorrect', async ({ page }) => {
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: adminHeading })).toBeVisible();
  await page.getByLabel('Mot de passe').fill(randomUUID());
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Identifiants incorrects.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: dashboardHeading })).toHaveCount(0);
});

test('contact : affiche une erreur de validation renvoyée par le serveur', async ({ page }) => {
  const response = await submitContact(page, 'chromium-validation@example.invalid', '   ');
  expect(response.status()).toBe(400);
  await expect(page.getByText('Veuillez remplir tous les champs obligatoires.')).toBeVisible();
  await expect(page).toHaveURL(/\/contact$/);
});

test('parcours complet : confirmation, connexion, consultation du lead et déconnexion', async ({ page }) => {
  const adminPassword = process.env.HOPLA_TEST_ADMIN_PASSWORD;
  if (!adminPassword) throw new Error('Mot de passe administrateur de la suite locale manquant.');
  const email = `hopla-e2e-${randomUUID()}@example.invalid`;

  await test.step('Soumettre le contact et vérifier les deux confirmations', async () => {
    const response = await submitContact(page, email, 'Chromium');
    expect(response.status()).toBe(201);
    await expect(page.getByText(/Message envoyé avec succès/)).toBeVisible();
    await expect(page).toHaveURL(/\/merci$/);
    await expect(page.getByRole('heading', { name: 'Message envoyé !' })).toBeVisible();
  });

  await test.step('Se connecter et consulter le lead enregistré', async () => {
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: adminHeading })).toBeVisible();
    await page.getByLabel('Mot de passe').fill(adminPassword);
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await expect(page.getByRole('heading', { name: dashboardHeading })).toBeVisible();
    const lead = page.getByRole('row').filter({ has: page.getByRole('link', { name: email, exact: true }) });
    await expect(lead).toContainText('Chromium Lead fictif');
    await expect(lead).toContainText('Demande fictive de la suite Chromium.');
    await page.reload();
    await expect(lead).toBeVisible();
  });

  await test.step('Se déconnecter et vérifier la perte de la session après rechargement', async () => {
    await page.getByRole('button', { name: 'Déconnexion' }).click();
    await expect(page.getByRole('heading', { name: adminHeading })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: adminHeading })).toBeVisible();
    await expect(page.getByRole('heading', { name: dashboardHeading })).toHaveCount(0);
  });
});
