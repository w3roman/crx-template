
document.addEventListener('DOMContentLoaded', () => {
  document.title = config.manifest.name
  document.querySelector('h1').textContent = config.manifest.name

  // chrome.runtime.sendMessage({ type: 'getConfig' }).then((response) => {
  //   document.title = response.config.manifest.name
  //   document.querySelector('h1').textContent = config.manifest.name
  // })
})
