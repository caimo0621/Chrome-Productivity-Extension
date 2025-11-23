// Content script to extract visible text from the page
const MAX_LENGTH = 12000;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GET_PAGE_CONTENT') {
    try {
      // Extract visible text from the page
      let text = document.body.innerText || document.body.textContent || '';
      
      // Trim whitespace
      text = text.trim();
      
      // Limit length
      if (text.length > MAX_LENGTH) {
        text = text.substring(0, MAX_LENGTH) + '...';
      }
      
      // Send response
      sendResponse({ content: text });
    } catch (error) {
      sendResponse({ content: '', error: error.message });
    }
    
    // Return true to indicate we will send a response asynchronously
    return true;
  }
});

