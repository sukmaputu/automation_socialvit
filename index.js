const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");

puppeteer.use(StealthPlugin());

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath:
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    userDataDir: "./session", // profile khusus automation
    defaultViewport: null,
    args: [
      "--start-maximized",
      "--disable-blink-features=AutomationControlled",
    ],
  });

  const page = await browser.newPage();

  console.log("Membuka halaman payment...");

  await page.goto(
    "https://dev.socialvit.com/app/payment/payment-method?hide-navbar=true&hide-menu=true&class_id=4222&show-package=910&redirect=http%3A%2F%2Fsocialvit.com%2Fapp%2Flearning%2Fvirtual-internship%2F4222%2Fcourses",
    {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    },
  );

  console.log("Jika belum login, login manual sekarang.");
})();

// const puppeteer = require("puppeteer");

// (async () => {
//   const browser = await puppeteer.launch({
//     product: "firefox",
//     executablePath: "C:\\Program Files\\Mozilla Firefox\\firefox.exe",
//     headless: false,
//     defaultViewport: null,
//     args: ["--start-maximized"],
//   });

//   const page = await browser.newPage();

//   console.log("Membuka halaman payment...");

//   await page.goto(
//     "https://socialvit.com/app/payment/payment-method?hide-navbar=true&hide-menu=true&class_id=4222&show-package=910&redirect=http%3A%2F%2Fsocialvit.com%2Fapp%2Flearning%2Fvirtual-internship%2F4222%2Fcourses",
//     {
//       waitUntil: "domcontentloaded",
//       timeout: 60000,
//     },
//   );

//   console.log("Login manual");
// })();
