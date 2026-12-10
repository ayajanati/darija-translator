chrome.runtime.onInstalled.addListener(() => {

    chrome.contextMenus.create({
        id: "translate-to-darija",
        title: "Translate to Darija",
        contexts: ["selection"]
    });
});

chrome.contextMenus.onClicked.addListener(
    async (info, tab) => {

        if (info.menuItemId !== "translate-to-darija") {
            return;
        }

        const selectedText = info.selectionText;

        if (!selectedText || !tab.id) {
            return;
        }

        // Store the selected text temporarily
        await chrome.storage.session.set({
            selectedText: selectedText
        });

        // Open the side panel
        await chrome.sidePanel.open({
            tabId: tab.id
        });

    }
);

chrome.sidePanel.setPanelBehavior({
    openPanelOnActionClick: true
});