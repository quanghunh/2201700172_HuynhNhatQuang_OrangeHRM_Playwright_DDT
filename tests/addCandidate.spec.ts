import { test, expect } from '@playwright/test';
import candidateData from '../test-data/candidate.json';

// Tăng thời gian tối đa của mỗi test case trong file này lên 90 giây để chống timeout
test.setTimeout(90000);

// Đường dẫn trực tiếp đến trang danh sách ứng viên (Recruitment)
const RECRUITMENT_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates';

// Sử dụng lại phiên đăng nhập đã lưu ở Bước 2
test.use({ storageState: 'auth/auth.json' });

// Case 1: Thêm ứng viên thành công
for (const candidate of candidateData.validCandidates) {
  test(`Add Candidate thành công - ${candidate.description}`, async ({ page }) => {
    // 1. Vào trang Recruitment
    await page.goto(RECRUITMENT_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    // 2. Bấm nút Add
    await page.getByRole('button', { name: 'Add' }).click();

    // 3. Điền thông tin
    await page.getByPlaceholder('First Name').fill(candidate.firstName);
    await page.getByPlaceholder('Last Name').fill(candidate.lastName);
    
    const emailInput = page.locator('div').filter({ hasText: /^Email$/ }).getByPlaceholder('Type here');
    await emailInput.fill(candidate.email);

    // 4. Bấm Save
    await page.getByRole('button', { name: 'Save' }).click();

    // 5. Verify kết quả
    await expect(page.locator('.oxd-toast--success')).toBeVisible({ timeout: 10000 });
  });
}

// Case 2: Thêm ứng viên thất bại (Bỏ trống Email)
for (const candidate of candidateData.invalidCandidates) {
  test(`Add Candidate thất bại - ${candidate.description}`, async ({ page }) => {
    await page.goto(RECRUITMENT_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.getByRole('button', { name: 'Add' }).click();

    await page.getByPlaceholder('First Name').fill(candidate.firstName);
    await page.getByPlaceholder('Last Name').fill(candidate.lastName);
    
    await page.getByRole('button', { name: 'Save' }).click();

    // Verify lỗi báo đỏ 'Required' xuất hiện dưới ô Email
    await expect(page.getByText(candidate.expectedError).first()).toBeVisible();
  });
}