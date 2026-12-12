const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.google.com/?zx=1796359842950');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('QA role');
  await page.getByRole('link', { name: 'AI Mode' }).click();
  await page.locator('iframe[name="a-txzlb3bzl3g9"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.goto('https://www.google.com/search?q=QA+role&sca_esv=67871cdcbb277a0d&sxsrf=AKL5yDjLn5Qmu0BGKE4WwIFLEtlHDZ_pIw%3A1796359840895&source=hp&ei=oEYSa4PHNcemhbIPhemlgQo&iflsig=AHSINFcAAAAAaxJUsAAz8vczYUp4I4oCCEb-SasGVRF-&aep=22&udm=50&ved=2ahUKEwiDl9Hx-biYAxVHU0EAHYV0KaAQteYPegQIARAU&cs=0&oq=QA+role&gs_lp=Egdnd3Mtd2l6IgdRQSByb2xlMgUQABiABDIFEAAYgAQyBRAAGIAEMggQABiABBi0BzIFEAAYgAQyCBAAGIAEGLQHMggQABiABBi0BzIFEAAYgAQyCBAAGIAEGLQHMgUQABiABEjGK1CjEFjYHXABeACQAQCYAVOgAa0EqgEBN7gBAcgBAPgBAZgCCKACzQSoAgrCAgoQABgDGI8BGOoCwgIIEAAYgAQYsQPCAgsQABiABBixAxiDAcICCBAuGIAEGLEDwgILEC4YgAQYxwEY0QPCAg4QLhiABBixAxjHARjRA8ICDhAAGIAEGIoFGLEDGIMBwgIFEC4YgASYAwfxBTzfa2H9xWVKkgcBOKAH3yyyBwE3uAfGBMIHBTAuNy4xyAcSgAgB&sclient=gws-wiz&sei=qkYSa9jAO4PuseMPt8yy0Q4&mstk=AUtExfBGPr81_Z5r3PUlx-Q8IM-8D5SfodRJoFAiB6F89UeqX27GYEuH1lrtvgyfCW7WrCf3ps7gKAvc7MG8fWUhMv9ItlN6EtUZGv2RQpmgsd2WAW3ZVSQ3e0_o11LIgqbjvGAfn2Vx6WW4uhDOfHHrGFqsq3-5bkxbPxU&csuir=1');
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3DQA%2Brole%26sca_esv%3D67871cdcbb277a0d%26sxsrf%3DAKL5yDjLn5Qmu0BGKE4WwIFLEtlHDZ_pIw%253A1796359840895%26source%3Dhp%26ei%3DoEYSa4PHNcemhbIPhemlgQo%26iflsig%3DAHSINFcAAAAAaxJUsAAz8vczYUp4I4oCCEb-SasGVRF-%26aep%3D22%26udm%3D50%26ved%3D2ahUKEwiDl9Hx-biYAxVHU0EAHYV0KaAQteYPegQIARAU%26cs%3D0%26oq%3DQA%2Brole%26gs_lp%3DEgdnd3Mtd2l6IgdRQSByb2xlMgUQABiABDIFEAAYgAQyBRAAGIAEMggQABiABBi0BzIFEAAYgAQyCBAAGIAEGLQHMggQABiABBi0BzIFEAAYgAQyCBAAGIAEGLQHMgUQABiABEjGK1CjEFjYHXABeACQAQCYAVOgAa0EqgEBN7gBAcgBAPgBAZgCCKACzQSoAgrCAgoQABgDGI8BGOoCwgIIEAAYgAQYsQPCAgsQABiABBixAxiDAcICCBAuGIAEGLEDwgILEC4YgAQYxwEY0QPCAg4QLhiABBixAxjHARjRA8ICDhAAGIAEGIoFGLEDGIMBwgIFEC4YgASYAwfxBTzfa2H9xWVKkgcBOKAH3yyyBwE3uAfGBMIHBTAuNy4xyAcSgAgB%26sclient%3Dgws-wiz%26sei%3DqkYSa9jAO4PuseMPt8yy0Q4&q=EhAkBQIB8A84sr1K_vRBs_kzGKuNydgGIjDmN5TnpAWemoBmR1UuAn1od6X7LBRV4BKelO9V7zy01f36sv7OTDV4fijyYwS1xi8yAVJaAUNgnYeO55G-wOaUAQ');
  await page.close();

  // ---------------------
  await context.close();
  await browser.close();
})();