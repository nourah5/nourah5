from playwright.sync_api import sync_playwright, expect
import time

def verify_studio_page():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Wait for the server to be ready
        time.sleep(3)

        # Navigate to the studio page
        page.goto("http://localhost:3000/studio")

        # Wait for some content to load to ensure it rendered
        page.wait_for_selector("text=البحث العالمي وإنشاء")

        # Take a screenshot
        page.screenshot(path="studio_page.png", full_page=True)

        # Click a different tab to trigger a state change (testing if memoization works without errors)
        page.click("text=صور")
        time.sleep(1) # wait for render
        page.screenshot(path="studio_page_images_tab.png", full_page=True)

        browser.close()

if __name__ == "__main__":
    verify_studio_page()
