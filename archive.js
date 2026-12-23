const filters = document.querySelector('.filters')
const rows = [...document.querySelectorAll('#list li')]
const buttons = [...filters.querySelectorAll('button')]
const search = filters.querySelector('input')
let group = 'all'
function refresh(){
  const query = search.value.trim().toLowerCase()
  let count = 0
  for (const row of rows){
    row.hidden = !(group === 'all' || row.dataset.group === group) || !row.querySelector('bdi').textContent.toLowerCase().includes(query)
    if (!row.hidden) count++
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(group === button.dataset.filter))
  document.querySelector('#result').textContent = count ? count + (count === 1 ? ' project' : ' projects') : 'No matches. Try another name or category.'
}
buttons.forEach(button => button.onclick = () => {group = button.dataset.filter; refresh()})
search.oninput = refresh
filters.hidden = false
refresh()
