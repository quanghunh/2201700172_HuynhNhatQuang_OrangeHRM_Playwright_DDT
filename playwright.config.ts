import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Tăng thời gian timeout tổng quát cho project do trang demo khá chậm */
  timeout: 60000, 
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  
  /* Cấu hình xuất Report ra thư mục 'Reports' theo chuẩn, mở tự động sau khi chạy xong */
  reporter: [
    ['html', { outputFolder: 'Reports', open: 'always' }],
    ['list']
  ],
  
  /* Shared settings for all the projects below. */
  use: {
    /* Mở trình duyệt khi test (headless: false) để dễ quan sát */
    headless: false,
    navigationTimeout: 60000,
    actionTimeout: 15000,
    
    /* Tự động chụp ảnh và lưu video, log nếu test case bị fail */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

   
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

   
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});