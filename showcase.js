const picker = document.querySelector('.switch')
const choices = [...picker.querySelectorAll('button')]
const cases = document.querySelectorAll('.cases article')
const screens = document.querySelectorAll('.screen')
function showcase(index) {
  choices.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index))
    cases[i].hidden = screens[i].hidden = i !== index
  })
  document.querySelector('h1').textContent = choices[index].dataset.title
  document.querySelector('.stage').dataset.app = choices[index].dataset.app
}
choices.forEach((button, i) => button.addEventListener('click', () => showcase(i)))
showcase(0)
picker.hidden = false
