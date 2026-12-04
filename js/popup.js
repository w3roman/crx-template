
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('h1').textContent = config.manifest.name

  // chrome.runtime.sendMessage({ type: 'getConfig' }).then((response) => {
  //   document.querySelector('h1').textContent = response.config.manifest.name
  // })
})
