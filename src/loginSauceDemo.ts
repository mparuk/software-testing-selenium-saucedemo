import { Builder, By, until, WebDriver } from "selenium-webdriver";
import * as assert from "assert";
import * as fs from "fs";

const BASE_URL = "https://www.saucedemo.com";
const USERNAME = "standard_user";
const PASSWORD = "secret_sauce";
const SCREENSHOT_FILE = "evidence_browser_after_login.png";
const TIMEOUT = 10000;

async function runTest(): Promise<boolean> {
  const driver: WebDriver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.manage().window().maximize();

    console.log("[LANGKAH 1] Membuka", BASE_URL);
    await driver.get(BASE_URL);

    console.log("[LANGKAH 2] Mengisi username dan password");
    const usernameField = await driver.wait(
      until.elementLocated(By.id("user-name")),
      TIMEOUT
    );
    await usernameField.sendKeys(USERNAME);
    await driver.findElement(By.id("password")).sendKeys(PASSWORD);

    console.log("[LANGKAH 3] Mengklik tombol Login");
    await driver.findElement(By.id("login-button")).click();

    console.log("[LANGKAH 4] Memverifikasi hasil");
    await driver.wait(until.urlContains("inventory.html"), TIMEOUT);

    await driver.wait(until.elementLocated(By.id("inventory_container")), TIMEOUT);

    const currentUrl = await driver.getCurrentUrl();
    assert.ok(
      currentUrl.includes("inventory.html"),
      `URL tidak sesuai: ${currentUrl}`
    );

    const headingElement = await driver.wait(
      until.elementLocated(By.css('[data-test="title"], .title')),
      TIMEOUT
    );
    const heading = await headingElement.getText();
    assert.strictEqual(
      heading.toLowerCase(),
      "products",
      `Judul halaman tidak sesuai: ${heading}`
    );

    const products = await driver.findElements(By.className("inventory_item"));
    assert.ok(products.length > 0, "Tidak ada produk yang tampil di halaman");

    console.log(`URL: ${currentUrl}`);
    console.log(`Judul: ${heading}`);
    console.log(`Produk: ${products.length} item tampil`);

    const image = await driver.takeScreenshot();
    fs.writeFileSync(SCREENSHOT_FILE, image, "base64");
    console.log(`[INFO] Screenshot disimpan sebagai ${SCREENSHOT_FILE}`);

    await driver.sleep(3000);
    return true;
  } catch (error) {
    console.error("[ERROR]", (error as Error).message);
    try {
      console.error("[DEBUG] URL saat error:", await driver.getCurrentUrl());
      console.error("[DEBUG] Judul tab:", await driver.getTitle());
    } catch {}
    const image = await driver.takeScreenshot();
    fs.writeFileSync("evidence_browser_failed.png", image, "base64");
    return false;
  } finally {
    await driver.quit();
  }
}

runTest().then((passed) => {
  console.log("=".repeat(50));
  console.log(passed ? "HASIL TES: PASSED" : "HASIL TES: FAILED");
  console.log("=".repeat(50));
  process.exit(passed ? 0 : 1);
});
