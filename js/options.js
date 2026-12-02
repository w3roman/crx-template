
document.addEventListener('DOMContentLoaded', () => {
  chrome.runtime.sendMessage({ type: 'getConfig' }).then((response) => {
    document.querySelector('h1').textContent = response.config.manifest.name
  })
})
