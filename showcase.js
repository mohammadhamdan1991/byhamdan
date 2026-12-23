const picker = document.querySelector('.switch')
const choices = [...picker.querySelectorAll('button')]
const cases = document.querySelectorAll('.cases article')
const screens = document.querySelectorAll('.screen')
const headlines = ['I build the apps you travel with.', 'One membership for four apps.', 'One photo. One word.']
function showcase(index) {
  choices.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index))
    cases[i].hidden = screens[i].hidden = i !== index
  })
  document.querySelector('h1').textContent = headlines[index]
  document.querySelector('.stage').dataset.app = ['travel','careem','game'][index]
}
choices.forEach((button, i) => button.addEventListener('click', () => showcase(i)))
showcase(0)
picker.hidden = false
