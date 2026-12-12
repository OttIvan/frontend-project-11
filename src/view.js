import { subscribe } from 'valtio/vanilla'
import state from './state.js'
import i18next from './i18n.js'

const render = () => {
  const input = document.querySelector('#rss-url')
  const feedback = document.querySelector('#feedback')
  const form = document.querySelector('#rss-form')

  let feedsContainer = document.querySelector('#feeds')
  let postsContainer = document.querySelector('#posts')

  if (!feedsContainer) {
    const sections = document.createElement('div')
    sections.className = 'mt-8 grid gap-6'

    sections.innerHTML = `
      <section class="rounded-xl bg-white p-6 shadow-md">
        <h2 class="mb-4 text-xl font-semibold text-gray-900">Фиды</h2>
        <div id="feeds" class="space-y-4"></div>
      </section>

      <section class="rounded-xl bg-white p-6 shadow-md">
        <h2 class="mb-4 text-xl font-semibold text-gray-900">Посты</h2>
        <div id="posts" class="space-y-3"></div>
      </section>
    `

    form.closest('section').after(sections)

    feedsContainer = document.querySelector('#feeds')
    postsContainer = document.querySelector('#posts')
  }

  if (state.form.processState === 'loading') {
    feedback.textContent = 'Загружаем RSS...'
    feedback.classList.remove('text-red-600')
    feedback.classList.add('text-blue-600')
    input.disabled = true
    form.querySelector('button').disabled = true
  } else {
    input.disabled = false
    form.querySelector('button').disabled = false

    if (state.form.error) {
      input.classList.add('border-red-500')
      input.classList.remove('border-gray-300')

      feedback.textContent = state.form.error === 'loadingError'
        ? 'Не удалось загрузить или разобрать RSS. Проверьте ссылку.'
        : i18next.t(`errors.${state.form.error}`)

      feedback.classList.add('text-red-600')
      feedback.classList.remove('text-blue-600')
    } else {
      input.classList.remove('border-red-500')
      input.classList.add('border-gray-300')
      feedback.textContent = ''
      feedback.classList.remove('text-red-600', 'text-blue-600')
    }
  }

  feedsContainer.innerHTML = ''

  state.feeds.forEach((feed) => {
    const feedElement = document.createElement('article')
    feedElement.className = 'border-b border-gray-200 pb-4 last:border-0'

    const title = document.createElement('h3')
    title.className = 'font-semibold text-gray-900'
    title.textContent = feed.title

    const description = document.createElement('p')
    description.className = 'mt-1 text-sm text-gray-600'
    description.textContent = feed.description

    feedElement.append(title, description)
    feedsContainer.append(feedElement)
  })

  postsContainer.innerHTML = ''

  state.posts.forEach((post) => {
    const postElement = document.createElement('article')
    postElement.className = 'border-b border-gray-200 pb-3 last:border-0'

    const link = document.createElement('a')
    link.className = 'text-blue-600 hover:text-blue-800 hover:underline'
    link.href = post.link
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = post.title

    postElement.append(link)
    postsContainer.append(postElement)
  })
}

subscribe(state, render)

queueMicrotask(render)

export default render