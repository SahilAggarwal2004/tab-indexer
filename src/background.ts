import { Message } from "./types";

chrome.runtime.onMessage.addListener((message: Message) => {
  switch (message.action) {
    case "openPopup":
      chrome.action.openPopup().catch(() => console.error("Could not auto-open popup"));
  }
});
