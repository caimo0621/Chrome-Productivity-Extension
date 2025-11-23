// Load stored API key on popup open
document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const lengthSelect = document.getElementById('length');
  const summarizeBtn = document.getElementById('summarizeBtn');
  const statusDiv = document.getElementById('status');
  const summaryTextarea = document.getElementById('summary');

  // Load stored API key
  chrome.storage.sync.get(['apiKey'], (result) => {
    if (result.apiKey) {
      apiKeyInput.value = result.apiKey;
    }
  });

  // Save API key when changed
  apiKeyInput.addEventListener('input', () => {
    const apiKey = apiKeyInput.value.trim();
    chrome.storage.sync.set({ apiKey });
  });

  // Utility function to set status
  function setStatus(text, type = '') {
    statusDiv.textContent = text;
    statusDiv.className = `status ${type}`;
  }

  // Utility function to set loading state
  function setLoading(isLoading) {
    summarizeBtn.disabled = isLoading;
    summarizeBtn.textContent = isLoading ? 'Summarizing...' : 'Summarize this page';
  }

  // Summarize with OpenAI
  async function summarizeWithOpenAI(apiKey, text, length) {
    const lengthPrompts = {
      short: "Summarize the following content in 3-4 concise bullet points. Focus on the key takeaways.",
      medium: "Summarize the following content in 1-2 short paragraphs. Provide a clear, readable overview.",
      detailed: "Summarize the following content in 3-4 paragraphs. Include important details and context."
    };

    const prompt = `${lengthPrompts[length]}\n\nContent:\n"""\n${text}\n"""`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that creates clear, accurate summaries of web page content.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  }

  // Handle summarize button click
  summarizeBtn.addEventListener('click', async () => {
    // Clear previous summary
    summaryTextarea.value = '';
    setStatus('');
    setLoading(true);

    try {
      // Check if API key exists
      const apiKey = apiKeyInput.value.trim();
      if (!apiKey) {
        setStatus('Please enter your OpenAI API key.', 'error');
        setLoading(false);
        return;
      }

      if (!apiKey.startsWith('sk-')) {
        setStatus('API key should start with "sk-"', 'error');
        setLoading(false);
        return;
      }

      setStatus('Fetching page content...');

      // Get active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab) {
        throw new Error('Could not find active tab');
      }

      // Request page content from content script
      let content;
      try {
        const response = await chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_CONTENT' });
        content = response?.content;
      } catch (error) {
        throw new Error('Could not extract page content. Please refresh the page and try again.');
      }

      if (!content || content.trim().length === 0) {
        throw new Error('No text content found on this page.');
      }

      setStatus('Asking AI to summarize...');

      // Call OpenAI API
      const summary = await summarizeWithOpenAI(apiKey, content, lengthSelect.value);

      // Display summary
      summaryTextarea.value = summary;
      setStatus('Done ✅', 'success');

    } catch (error) {
      setStatus(`Error: ${error.message}`, 'error');
      summaryTextarea.value = '';
    } finally {
      setLoading(false);
    }
  });
});

