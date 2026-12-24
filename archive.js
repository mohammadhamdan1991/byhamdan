const filters = document.querySelector('.filters')
const groups = [...document.querySelectorAll('#list .group')]
const buttons = [...filters.querySelectorAll('button')]
const search = filters.querySelector('input')
let group = 'all'
function refresh(){
  const query = search.value.trim().toLowerCase()
  let count = 0
  for (const section of groups){
    const inGroup = group === 'all' || section.dataset.group === group
    let shown = 0
    for (const row of section.querySelectorAll('li')){
      row.hidden = !inGroup || !row.textContent.toLowerCase().includes(query)
      if (!row.hidden) shown++
    }
    section.hidden = !shown
    count += shown
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(group === button.dataset.filter))
  document.querySelector('#result').textContent = count ? count + (count === 1 ? ' project' : ' projects') : 'No matches. Try another name or category.'
}
buttons.forEach(button => button.onclick = () => {group = button.dataset.filter; refresh()})
search.oninput = refresh
filters.hidden = false
refresh()
