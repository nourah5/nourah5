from playwright.sync_api import sync_playwright

def verify_studio_page():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Go to the studio page
        page.goto('http://localhost:3000/studio')

        # Wait for some elements to ensure the page is loaded
        page.wait_for_selector('text="بناء المشاهد"') # Timeline
        page.wait_for_selector('text="قوالب مقترحة"') # TemplateGrid
        page.wait_for_selector('text="بحث تلقائي"') # MainContent Tabs

        # Take a screenshot
        page.screenshot(path='verification.png', full_page=True)
        print("Screenshot saved to verification.png")

        browser.close()

if __name__ == "__main__":
    verify_studio_page()
