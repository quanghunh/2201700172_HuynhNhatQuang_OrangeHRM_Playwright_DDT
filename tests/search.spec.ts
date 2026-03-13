import { test, expect } from '@playwright/test';
import searchData from '../test-data/search.json';

// Tăng thời gian tối đa để chống nghẽn mạng
test.setTimeout(90000);

test.use({ storageState: 'auth/auth.json' });

// Case 1: Search có kết quả
for (const item of searchData.validSearch) {
  test(`Search thành công - ${item.description}`, async ({ page }) => {
    // 1. Vào Dashboard trước rồi chuyển sang PIM (Employee List) để tránh lỗi kẹt trang
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.getByRole('link', { name: 'PIM' }).click();

    // 2. Nhập từ khóa search và bấm nút Search (Bỏ qua click dropdown gợi ý)
    await page.getByPlaceholder('Type for hints...').first().fill(item.employeeName);
    await page.getByRole('button', { name: 'Search' }).click();

    // 3. Verify có kết quả (chờ bảng dữ liệu hiện dòng đầu tiên)
    await expect(page.getByRole('row').nth(1)).toBeVisible({ timeout: 15000 });
  });
}

// Case 2: Search không có kết quả
for (const item of searchData.invalidSearch) {
  test(`Search không có kết quả - "${item.description}"`, async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.getByRole('link', { name: 'PIM' }).click();

    await page.getByPlaceholder('Type for hints...').first().fill(item.employeeName);
    await page.getByRole('button', { name: 'Search' }).click();

    // Verify thông báo 'No Records Found'
    await expect(page.getByText(item.expectedMessage).first()).toBeVisible({ timeout: 15000 });
  });
}