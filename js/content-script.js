
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

function init() {
  chrome.runtime.sendMessage({ type: 'getConfig' }).then((response) => {
    console.log(response)
  })
}
