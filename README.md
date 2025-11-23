# AI Page Summarizer

A Chrome extension that automatically summarizes web pages using OpenAI's GPT-4o-mini model.

## What It Does

The AI Page Summarizer automates the daily browser task of quickly understanding long articles and web pages. Instead of reading through entire pages, you can:

1. Click the extension icon
2. The extension extracts the visible text from the current page
3. Sends it to OpenAI for summarization
4. Displays a clear, concise summary in the popup

## Features

- **Secure API Key Storage**: Your OpenAI API key is stored locally in your browser using Chrome's sync storage
- **Customizable Summary Length**: Choose from Short (bullet points), Medium (paragraphs), or Detailed summaries
- **Clean UI**: Modern, compact interface that's easy to use
- **Real-time Status**: See what the extension is doing at each step
- **Error Handling**: Clear error messages if something goes wrong

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top right)
3. Click "Load unpacked"
4. Select the folder containing this extension (`ai-page-summarizer`)
5. The extension icon should appear in your Chrome toolbar

## Setup

1. Click the extension icon
2. Enter your OpenAI API key in the input field at the top
   - Your API key starts with `sk-`
   - Get one from [OpenAI's website](https://platform.openai.com/api-keys)
3. The key is automatically saved and will be remembered for future use

## Usage

1. Navigate to any web page you want to summarize
2. Click the extension icon
3. Select your preferred summary length (Short, Medium, or Detailed)
4. Click "Summarize this page"
5. Wait a few seconds for the AI to process the content
6. Read the summary in the text area below

## How It Automates Browser Tasks

This extension automates the process of:
- **Reading long articles**: Instead of scrolling through entire pages, get instant summaries
- **Research**: Quickly understand multiple pages without reading each one fully
- **Content review**: Get quick overviews of pages before deciding to read them in detail

The extension uses Chrome's content scripts to automatically extract text from any webpage, then leverages AI to condense that information into digestible summaries.

## Technical Details

- **Manifest V3**: Built with the latest Chrome extension standard
- **Content Scripts**: Extracts text from pages automatically
- **Chrome Storage API**: Securely stores your API key locally
- **OpenAI API**: Uses GPT-4o-mini for fast, cost-effective summarization

## Privacy

- Your API key is stored only in your browser's local storage
- Page content is sent directly to OpenAI (not through any intermediate server)
- No data is collected or stored by the extension itself

