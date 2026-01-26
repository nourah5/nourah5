from playwright.sync_api import sync_playwright

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # 1. Landing Page
        print("Visiting Landing Page...")
        page.goto("http://localhost:3000")
        page.wait_for_selector("h1")  # Wait for title
        page.screenshot(path="landing_page.png", full_page=True)
        print("Landing page screenshot saved.")

        # 2. Studio Page
        print("Visiting Studio Page...")
        page.goto("http://localhost:3000/studio")
        page.wait_for_selector("aside") # Wait for sidebar
        page.screenshot(path="studio_page.png", full_page=True)
        print("Studio page screenshot saved.")

        browser.close()

if __name__ == "__main__":
    verify_app()
