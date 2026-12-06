const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = 'http://localhost:3000';
let browser;
before(async () => { browser = await chromium.launch({ headless: true, ...(process.env.E2E_BROWSER_PATH ? { executablePath: process.env.E2E_BROWSER_PATH } : {}) }); });
after(async () => { if (browser) await browser.close(); });
async function withPage(run) { const context = await browser.newContext(); try { await run(await context.newPage()); } finally { await context.close(); } }
async function add(page, product) {
  await page.goto(base);
  const card = page.locator('article').filter({ has: page.getByRole('heading', { name: product, exact: true }) });
  await card.getByRole('button', { name: 'Añadir al carrito' }).click();
  await card.getByRole('status').getByText('Añadido al carrito de prueba.').waitFor();
  await page.getByRole('link', { name: 'Carrito', exact: true }).click();
}
async function fillDetails(page) { await page.getByLabel('Nombre de prueba').fill('Cliente de prueba'); await page.getByLabel('Correo de prueba').fill('prueba@example.invalid'); }
test('Recogida: confirmar compra simulada y vaciar el carrito', () => withPage(async page => {
  await add(page, 'Martillo de uña');
  assert.equal(await page.getByRole('radio', { name: 'Recogida en tienda (gratis)' }).isChecked(), true);
  await fillDetails(page); await page.getByRole('button', { name: 'Confirmar compra de prueba' }).click();
  await page.getByRole('heading', { name: 'Pedido de prueba confirmado' }).waitFor();
  await page.goto(base + '/carrito'); await page.getByText('Tu carrito está vacío.').waitFor();
}));
test('Envío: solicitar dirección y confirmar compra simulada', () => withPage(async page => {
  await add(page, 'Martillo de uña'); await page.getByRole('radio', { name: 'Envío a domicilio (tarifa pendiente)' }).check();
  await fillDetails(page); await page.getByLabel('Dirección de prueba').fill('Calle de prueba 1');
  await page.getByRole('button', { name: 'Confirmar compra de prueba' }).click(); await page.getByRole('heading', { name: 'Pedido de prueba confirmado' }).waitFor();
}));
test('Producto solo recogida: envío deshabilitado', () => withPage(async page => {
  await add(page, 'Saco de cemento'); assert.equal(await page.getByRole('radio', { name: 'Envío a domicilio (tarifa pendiente)' }).isDisabled(), true);
  await page.getByText('El envío no está disponible porque hay productos de solo recogida.').waitFor();
}));
test('Pago fallido: conserva el carrito y permite reintentar', () => withPage(async page => {
  await add(page, 'Martillo de uña'); await fillDetails(page); await page.getByLabel('Simular fallo de pago').check();
  await page.getByRole('button', { name: 'Confirmar compra de prueba' }).click(); await page.getByRole('alert').getByText(/El pago simulado ha fallado/).waitFor();
  await page.getByLabel('Simular fallo de pago').uncheck(); await page.getByRole('button', { name: 'Confirmar compra de prueba' }).click();
  await page.getByRole('heading', { name: 'Pedido de prueba confirmado' }).waitFor();
}));
