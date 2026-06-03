import {test} from '@playwright/test';

test('Url launching', async ({ page }) => {
await page.goto('https://www.myntra.com/boy-tshirts');
let count = await page.locator('.product-price').count();
await page.waitForTimeout(2000);
console.log('Number of products listed on the page:',count);
});

test('Count Myntra products', async ({ page }) => {
await page.goto ('https://www.myntra.com/boy-tshirts');
const price= await page .locator('//li[@class="product-base"]//descendant::span[@class="product-discountedPrice"]').allTextContents();
console.log(price);
const prices = price.map(p => p.replace('Rs.', '').trim());
console.log(prices);
const lowesprice= prices.sort();
console.log(lowesprice);
const lowestprice= lowesprice[0];
console.log(lowestprice);
});