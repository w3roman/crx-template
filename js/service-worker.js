
importScripts('config.js')

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Extension has been installed')
  } else if (details.reason === 'update') {
    console.log(`Extension has been updated from v${details.previousVersion} to ${chrome.runtime.getManifest().version}`)
  } else if (details.reason === 'chrome_update') {
    console.log('Browser has been updated')
  } else if (details.reason === 'shared_module_update') {
    console.log('Shared module has been updated')
  }
})

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'getConfig') {
    sendResponse({config})
  }
  return true // For an asynchronous response
})

// Opens the Options page instead of a popup (requires removing `action.default_popup`)
// chrome.action.onClicked.addListener(() => {
//   chrome.runtime.openOptionsPage(() => {})
// })
