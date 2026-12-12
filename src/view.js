import { subscribe } from 'valtio/vanilla'
import state from './state.js'
import i18next from './i18n.js'

const render = () => {
  const input = document.querySelector('#rss-url')
  const feedback = document.querySelector('#feedback')

  if (state.form.error) {
    input.classList.add('border-red-500')
    input.classList.remove('border-gray-300')
    feedback.textContent = i18next.t(`errors.${state.form.error}`)
    feedback.classList.add('text-red-600')
  } else {
    input.classList.remove('border-red-500')
    input.classList.add('border-gray-300')
    feedback.textContent = ''
    feedback.classList.remove('text-red-600')
  }
}

const watchedState = () => {
  render()
}

subscribe(state, watchedState)

export default render