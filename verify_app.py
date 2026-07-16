import time
from playwright.sync_api import sync_playwright, expect

def run_verification():
    print("Launching Playwright...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Log console messages and full errors with stack trace
        page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))
        page.on("pageerror", lambda err: print(f"PAGE ERROR: {err}\nSTACK: {err.stack if hasattr(err, 'stack') else 'No stack'}"))

        # Navigate to local prototype server
        url = "http://localhost:3000"
        print(f"Navigating to {url}...")
        page.goto(url)

        # Log all element IDs in the DOM
        all_ids = page.evaluate("() => Array.from(document.querySelectorAll('[id]')).map(e => e.id)")
        print("ALL ELEMENT IDs IN DOM:", all_ids)

        # Verify initial state of home screen
        print("Verifying initial home screen...")
        expect(page.locator(".profile-text .name")).to_have_text("Cami")
        expect(page.locator(".profile-text .title")).to_have_text("Silver Attuner")
        expect(page.locator("#res-val-harmonics")).to_have_text("320")

        # Go to Threads tab
        print("Navigating to Threads tab...")
        page.locator("#tab-threads").click()
        expect(page.locator("#screen-threads .section-title", has_text="Current Campaign Thread")).to_be_visible()

        # Complete step three checklist item
        print("Completing step three of thread...")
        page.locator("#step-three-row").click()
        expect(page.locator("#step-three-chip")).to_have_text("Done")

        # Click "Prepare and Submit Echoes" to open Turn-In modal
        print("Opening Completion modal...")
        page.locator("#threads-cta-btn").click()
        time.sleep(0.5)

        # Verify modal visibility with CSS display rule
        print("Verifying modal visibility...")
        expect(page.locator("#modal-completion")).to_have_class("modal-overlay active")

        # Fill out Notes & Link
        print("Filling out Completion form...")
        page.locator("#completion-notes").fill("Rigorous stakeholder synthesis gathered from 12 developer interviews.")
        page.locator("#completion-link").fill("https://github.com/glaedn/Resonera/pull/1")

        # Select screenshot upload & criteria checkbox
        print("Checking verification parameters...")
        page.locator("#screenshot-upload-box").click()
        page.locator("#criteria-checkbox-row").click()

        # Setup dialog handler to automatically accept alerts
        page.on("dialog", lambda dialog: dialog.accept())

        # Submit Harmonization and transition back to Home HUD
        print("Submitting Harmonization & Attuning thread...")
        page.get_by_text("Attune & Harmonize Thread").click()

        # Verify the success state on Home tab
        print("Verifying updated state on Home HUD...")
        expect(page.locator("#res-val-harmonics")).to_have_text("470")
        expect(page.locator("#res-val-resonance")).to_have_text("90")
        expect(page.locator("#active-thread-status")).to_have_text("Harmonized")

        # Open Whisper Console overlay
        print("Opening Whisper Console modal...")
        page.locator("#home-whisper-bar").click()
        expect(page.locator("#modal-whisper")).to_have_class("modal-overlay active")

        # Send a chat message to Kamiya
        print("Sending message to Kamiya...")
        page.locator("#whisper-chat-input").fill("Tell me about the Echo Gateway.")
        page.locator(".send-icon-btn").click()

        # Wait a brief moment for Kamiya typing response
        time.sleep(1.5)

        # Close Whisper Modal
        print("Closing Whisper Console...")
        page.locator("#modal-whisper .modal-header span", has_text="✕").click()

        # Go to Map Screen to inspect unlocked pathways
        print("Navigating to Expanded Map...")
        page.locator("#tab-map").click()

        # Toggle Technical Graph Mode to show technical flowchart view
        print("Toggling Technical Graph Mode...")
        page.get_by_text("Technical Graph").click()

        # Take a high-fidelity visual screenshot
        screenshot_path = "prototype_screenshot.png"
        print(f"Capturing high-fidelity screenshot to {screenshot_path}...")
        page.screenshot(path=screenshot_path)

        browser.close()
        print("Verification completed successfully!")

if __name__ == "__main__":
    run_verification()
