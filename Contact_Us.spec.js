import { test, expect } from '@playwright/test';

//To check whether Success message is displayed after filling the form with correct details and clicking on Send Message button
test('asserting a successful submission message', async ({ page }) => {
  await page.goto('https://safora.se/en/');
  await page.getByRole('link', { name: 'Contact Us' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill('Harshi');
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).fill('harshisandunika@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('0772676606');
  await page.getByRole('textbox', { name: 'Your Message' }).click();
  await page.getByRole('textbox', { name: 'Your Message' }).fill('Hi, I\'m testing this website');  
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.locator('#swal2-title')).toContainText('Success!');
  await expect(page.locator('#swal2-html-container')).toContainText('Your message has been sent successfully.');
});

//To check whether validation error messages are displayed when trying to submit the form with empty required fields
test('Verifying validation errors if fields are left blank', async ({ page }) => {
  await page.goto('https://safora.se/en/');
  await page.getByRole('link', { name: 'Contact Us' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill('Harshi'); 
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.locator('#contact-form')).toContainText('Email address is required.');
  await page.getByText('Phone number is required.').click();
  await expect(page.locator('#contact-form')).toContainText('Phone number is required.');
  await expect(page.locator('#contact-form')).toContainText('Message is required.');
});
