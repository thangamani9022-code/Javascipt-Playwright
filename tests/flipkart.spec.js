import {test} from '@playwright/test'
test('get flipkart link', async ({page}) => {
await page.goto('https://www.flipkart.com/?pageUID=1779874755173');
const products = await page.locator('//div[@id="container"]//descendant::div[@dir="auto"]').allTextContents();
console.log('Products count:',products.length);
console.log('Name of products:',products);
});

console.log('Test completed');
console.log('Test added');
