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
        <h2 class="mb-4 text-xl font-semibold text-gray-900">
          ${i18next.t('ui.feeds')}
        </h2>
        <div id="feeds" class="space-y-4"></div>
      </section>

      <section class="rounded-xl bg-white p-6 shadow-md">
        <h2 class="mb-4 text-xl font-semibold text-gray-900">
          ${i18next.t('ui.posts')}
        </h2>
        <ul id="posts" class="space-y-3 list-none p-0"></ul>
      </section>
    `

    form.closest('section').after(sections)

    feedsContainer = document.querySelector('#feeds')
    postsContainer = document.querySelector('#posts')
  }

  let modal = document.querySelector('#post-modal')

  if (!modal) {
    modal = document.createElement('dialog')
    modal.id = 'post-modal'
    modal.className = 'w-full max-w-lg rounded-xl p-6 shadow-xl backdrop:bg-black/50'

    modal.innerHTML = `
      <div data-test="modal-body" class="mb-6">
        <h2 id="modal-title" class="mb-3 text-xl font-bold text-gray-900"></h2>
        <p id="modal-description" class="text-gray-700"></p>
      </div>

      <div class="flex justify-between gap-4">
        <button
          id="modal-close"
          type="button"
          class="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-800 hover:bg-gray-300"
        >
          ${i18next.t('ui.close')}
        </button>

        <a
          id="modal-link"
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
        >
          ${i18next.t('ui.readFull')}
        </a>
      </div>
    `

    document.body.append(modal)

    modal.querySelector('#modal-close').addEventListener('click', () => {
      modal.close()
    })
  }

  if (state.form.processState === 'loading') {
    feedback.textContent = i18next.t('ui.loading')
    feedback.classList.remove('text-red-600', 'text-green-600')
    feedback.classList.add('text-blue-600')

    input.disabled = true
    form.querySelector('button').disabled = true
  } else {
    input.disabled = false
    form.querySelector('button').disabled = false

    if (state.form.error) {
      input.classList.add('border-red-500')
      input.classList.remove('border-gray-300')

      feedback.textContent = i18next.t(`errors.${state.form.error}`)
      feedback.classList.add('text-red-600')
      feedback.classList.remove('text-blue-600', 'text-green-600')
    } else if (state.form.success) {
      input.classList.remove('border-red-500')
      input.classList.add('border-gray-300')

      feedback.textContent = i18next.t(`success.${state.form.success}`)
      feedback.classList.add('text-green-600')
      feedback.classList.remove('text-red-600', 'text-blue-600')
    } else {
      input.classList.remove('border-red-500')
      input.classList.add('border-gray-300')

      feedback.textContent = ''
      feedback.classList.remove('text-red-600', 'text-blue-600', 'text-green-600')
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
    const postElement = document.createElement('li')
    postElement.className = 'flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3 last:border-0'
    postElement.dataset.seen = String(post.seen)

    const link = document.createElement('a')
    link.className = post.seen
      ? 'text-blue-600 hover:text-blue-800 hover:underline'
      : 'font-bold text-blue-600 hover:text-blue-800 hover:underline'

    link.href = post.link
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.dataset.seen = String(post.seen)
    link.textContent = post.title

    const previewButton = document.createElement('button')
    previewButton.type = 'button'
    previewButton.className = 'rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300'
    previewButton.textContent = i18next.t('ui.preview')

    previewButton.addEventListener('click', () => {
      const currentPost = state.posts.find((item) => item.id === post.id)

      currentPost.seen = true

      modal.querySelector('#modal-title').textContent = currentPost.title
      modal.querySelector('#modal-description').textContent = currentPost.description ?? ''
      modal.querySelector('#modal-link').href = currentPost.link

      modal.showModal()
    })

    postElement.append(link, previewButton)
    postsContainer.append(postElement)
  })
}

subscribe(state, render)

queueMicrotask(render)

export default render