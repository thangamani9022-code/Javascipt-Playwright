import {test,expect} from '@playwright/test'
test.only('get Myntra link', async ({page}) => {
await page.goto('https://www.myntra.com/boy-tshirts');

// 1. Total product Count
const prices1 = await page.locator("//li[@class='product-base']").count();
console.log("Totat product count:");
console.log(prices1);

// 2. Discount Price and Min value of the products only
const pricestext = await page.locator("//li[@class='product-base']//descendant::span[@class='product-discountedPrice']").allTextContents();
const prices = pricestext.map(price => Number(price.replace(/[^\d]/g,"")));
const Min_Price = (Math.min(...prices));
console.log("Minimum Price of the products:");
console.log(Math.min(...prices));

// 4. Min value and product name
const pricestext2 = await page.locator(`//li[@class='product-base']/descendant::div[@class='product-price']/descendant::span[@class='product-discountedPrice' and text()='${Min_Price}' or (text()='${Min_Price}' and not(@class))]/ancestor::div/h3[@class='product-brand']`).allTextContents();
console.log("Min value of the product name:");
console.log(pricestext2);
});








// // 3. Total products price
// const pricestext1 = await page.locator("//li[@class='product-base']/descendant::div[@class='product-price']/descendant::span[@class='product-discountedPrice' or (text() and not(@class))]").allTextContents();
// console.log("Total Products price:");
// console.log(pricestext1);
//});
