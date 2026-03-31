import { test, expect } from '@playwright/test'

const APP_URL = 'http://localhost:5173'
const SCREENSHOT_DIR = './screenshots'

test.use({
  headless: false,
  viewport: { width: 1280, height: 720 },
})

test('capture wallet disconnected state', async ({ page }) => {
  await page.goto(APP_URL)
  await expect(page.getByText('Connect Wallet')).toBeVisible()
  await page.screenshot({ path: `${SCREENSHOT_DIR}/wallet-disconnected.png`, fullPage: true })
  console.log('Screenshot saved: wallet-disconnected.png')
})

test('capture wallet connected state', async ({ page }) => {
  await page.goto(APP_URL)
  console.log('Please connect your Freighter wallet manually...')
  await expect(page.getByText('Disconnect')).toBeVisible({ timeout: 60000 })
  await page.screenshot({ path: `${SCREENSHOT_DIR}/wallet-connected.png`, fullPage: true })
  console.log('Screenshot saved: wallet-connected.png')
})

test('capture send payment form', async ({ page }) => {
  await page.goto(APP_URL)
  console.log('Please connect your Freighter wallet manually...')
  await expect(page.getByText('Send XLM')).toBeVisible({ timeout: 60000 })
  await page.getByLabel('Destination Address').fill('GDWZV4QBQNP2DCXPGAZMHFGSKHEXDGA2BPBCRSNM67LECKUJ3HAJFGRT')
  await page.getByLabel('Amount (XLM)').fill('10')
  await page.screenshot({ path: `${SCREENSHOT_DIR}/send-payment.png`, fullPage: true })
  console.log('Screenshot saved: send-payment.png')
})

test('capture transaction success', async ({ page }) => {
  await page.goto(APP_URL)
  console.log('Please connect wallet, fill the form, and submit the transaction...')
  console.log('Approve the transaction in Freighter when prompted...')
  await expect(page.getByText('Transaction Successful')).toBeVisible({ timeout: 120000 })
  await page.screenshot({ path: `${SCREENSHOT_DIR}/transaction-success.png`, fullPage: true })
  console.log('Screenshot saved: transaction-success.png')
})
