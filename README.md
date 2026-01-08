# LLM Content Generator Chrome Extension

This extension allows you to generate content using an LLM with your own templates.

## How to Install

1.  **Download the extension files:** Make sure you have all the files (`manifest.json`, `popup.html`, `style.css`, and `popup.js`) in a single directory.
2.  **Open Chrome Extensions:** Open Google Chrome and navigate to `chrome://extensions`.
3.  **Enable Developer Mode:** In the top right corner of the Extensions page, you'll see a toggle for "Developer mode." Make sure it's enabled.
4.  **Load the Extension:** Click on the "Load unpacked" button that appears after enabling Developer mode.
5.  **Select the Directory:** In the file selection dialog, navigate to the directory where you saved the extension files and select it.
6.  **Done!** The extension should now be loaded and visible in your extensions list. You can click on the extension's icon in the Chrome toolbar to open the popup.

## How to Use

1.  **Upload a Template:** Click the "Choose File" button to upload a `.txt` file that will serve as your template.
2.  **Enter Job Details:** Paste the job details or any other relevant text into the text area.
3.  **Provide LLM Endpoint:** Enter the URL of the LLM endpoint you want to use.
4.  **Generate:** Click the "Generate" button to send the template and job details to the LLM and get the result.
5.  **Delete Template:** If you want to remove the template, click the "Delete File" button.
