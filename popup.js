document.addEventListener('DOMContentLoaded', () => {
  const upload = document.getElementById('upload');
  const fileNameDisplay = document.getElementById('file-name');
  const deleteButton = document.getElementById('delete');
  const jobDetails = document.getElementById('job-details');
  const llmEndpoint = document.getElementById('llm-endpoint');
  const generateButton = document.getElementById('generate');
  const result = document.getElementById('result');

  let templateContent = '';

  // Load the stored file name and content when the popup opens
  chrome.storage.local.get(['templateFileName', 'templateFileContent'], (data) => {
    if (data.templateFileName) {
      fileNameDisplay.textContent = `Loaded file: ${data.templateFileName}`;
      templateContent = data.templateFileContent;
    }
  });

  upload.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/plain') {
      try {
        templateContent = await file.text();
        fileNameDisplay.textContent = `Loaded file: ${file.name}`;
        // Store the file name and content
        await chrome.storage.local.set({
          templateFileName: file.name,
          templateFileContent: templateContent
        });
      } catch (error) {
        fileNameDisplay.textContent = 'Error reading file.';
        console.error('Error reading file:', error);
      }
    } else {
      fileNameDisplay.textContent = 'Please upload a .txt file.';
    }
  });

  deleteButton.addEventListener('click', () => {
    templateContent = '';
    fileNameDisplay.textContent = '';
    upload.value = '';
    // Remove the stored file
    chrome.storage.local.remove(['templateFileName', 'templateFileContent']);
  });

  generateButton.addEventListener('click', async () => {
    const jobDetailsText = jobDetails.value;
    const endpoint = llmEndpoint.value;

    if (!templateContent) {
      result.textContent = 'Please upload a template file.';
      return;
    }

    if (!jobDetailsText) {
      result.textContent = 'Please enter the job details.';
      return;
    }

    if (!endpoint) {
      result.textContent = 'Please enter the LLM endpoint.';
      return;
    }

    // This is a placeholder for the actual API call
    result.textContent = 'Generating...';
    try {
      const response = await callLlmEndpoint(endpoint, templateContent, jobDetailsText);
      result.textContent = response;
    } catch (error) {
      result.textContent = `Error: ${error.message}`;
    }
  });

  // Function to call the LLM endpoint
  async function callLlmEndpoint(endpoint, template, jobDetails) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          template: template,
          jobDetails: jobDetails
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // Assuming the LLM returns a JSON with a "result" field
      return data.result || 'No result field in the response';
    } catch (error) {
      console.error('Error calling LLM endpoint:', error);
      throw error;
    }
  }
});
