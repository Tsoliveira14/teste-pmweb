import { test, expect } from '@playwright/test';

test('Validar campos obrigatórios vazios', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(page.getByText(/check-in/i)).toBeVisible();
  await expect(page.getByText(/check-out/i)).toBeVisible();
  await expect(page.getByText(/nome/i)).toBeVisible();
  await expect(page.getByText(/e-mail/i)).toBeVisible();
  await expect(page.getByText(/telefone/i)).toBeVisible();

});

test('Validar nome obrigatório', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Check-in')
    .fill('2026-06-12');

  await page.getByPlaceholder('Check-out')
    .fill('2026-06-15');

  await page.getByPlaceholder('E-mail')
    .fill('teste@email.com');

  await page.getByPlaceholder('Telefone')
    .fill('11999999999');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(page.getByText(/nome obrigatório/i))
    .toBeVisible();

});

test('Validar email obrigatório', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Check-in')
    .fill('2026-06-12');

  await page.getByPlaceholder('Check-out')
    .fill('2026-06-15');

  await page.getByPlaceholder('Nome completo')
    .fill('Thaís Oliveira');

  await page.getByPlaceholder('Telefone')
    .fill('11999999999');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(page.getByText(/email obrigatório/i))
    .toBeVisible();

});


test('Validar formato de email inválido', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Nome completo')
    .fill('Thaís Oliveira');

  await page.getByPlaceholder('E-mail')
    .fill('teste@');

  await page.getByPlaceholder('Telefone')
    .fill('11999999999');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(page.getByText(/email inválido/i))
    .toBeVisible();

});


test('Validar telefone inválido', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Telefone')
    .fill('123');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(page.getByText(/telefone inválido/i))
    .toBeVisible();

});


test('Não permitir checkout anterior ao checkin', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Check-in')
    .fill('2026-06-20');

  await page.getByPlaceholder('Check-out')
    .fill('2026-06-15');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(
    page.getByText(/data de saída deve ser maior/i)
  ).toBeVisible();

});


test('Reserva realizada com sucesso', async ({ page }) => {

  await page.goto('https://lets-teste-qa.lovable.app/reservas');

  await page.getByPlaceholder('Check-in')
    .fill('2026-06-12');

  await page.getByPlaceholder('Check-out')
    .fill('2026-06-19');

  await page.getByPlaceholder('Nome completo')
    .fill('Thaís Oliveira');

  await page.getByPlaceholder('E-mail')
    .fill('thais@email.com');

  await page.getByPlaceholder('Telefone')
    .fill('11999999999');

  await page.getByRole('button', {
    name: 'Confirmar Reserva'
  }).click();

  await expect(
    page.getByText(/reserva confirmada/i)
  ).toBeVisible();

});