import './style.css'
import createUrlSchema from './validation.js'
import state from './state.js'
import i18next from './i18n.js'
import './view.js'
import fetchRss from './api.js'
import parseRss from './parser.js'
import updateFeeds from './updater.js'

const generateId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="min-h-screen bg-gray-100 px-4 py-12">
    <div class="mx-auto max-w-3xl">
      <header class="mb-10 text-center">
        <h1 class="mb-3 text-4xl font-bold text-gray-900">
          ${i18next.t('ui.title')}
        </h1>
        <p class="text-lg text-gray-600">
          ${i18next.t('ui.description')}
        </p>
      </header>

      <section class="rounded-xl bg-white p-6 shadow-md">
        <h2 class="mb-4 text-xl font-semibold text-gray-900">
          ${i18next.t('ui.addFeed')}
        </h2>

        <form id="rss-form" class="flex flex-col gap-4 sm:flex-row">
          <div class="flex-1">
            <label for="rss-url" class="mb-2 block font-medium text-gray-700">
              ${i18next.t('ui.rssLink')}
            </label>
            <input
              id="rss-url"
              name="url"
              type="text"
              placeholder="${i18next.t('ui.placeholder')}"
              aria-describedby="feedback"
              class="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            class="self-end rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            ${i18next.t('ui.addButton')}
          </button>
        </form>

        <p id="feedback" class="mt-4 text-sm text-gray-600" role="status"></p>
      </section>
    </div>
  </main>
`

const form = document.querySelector('#rss-form')
const input = document.querySelector('#rss-url')
const feedback = document.querySelector('#feedback')

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const schema = createUrlSchema(state.feeds)

  state.form.error = null
  state.form.success = null
  feedback.removeAttribute('data-debug-error')

  schema.validate(input.value)
    .then((url) => {
      state.form.processState = 'loading'

      return fetchRss(url)
        .then(parseRss)
        .then((data) => {
          const feedId = generateId()

          state.feeds.push({
            id: feedId,
            title: data.title,
            description: data.description,
            url,
          })

          const posts = data.posts.map((post) => ({
            id: generateId(),
            feedId,
            title: post.title,
            link: post.link,
            description: post.description,
            seen: false,
          }))

          state.posts.push(...posts)

          state.form.processState = 'filling'
          state.form.success = 'rssLoaded'

          input.value = ''
          input.focus()
        })
    })
    .catch((error) => {
      console.error('RSS form submission failed:', error)

      feedback.dataset.debugError = error.cause?.message
        ?? error.message
        ?? 'Unknown error'

      const errorCodes = {
        required: 'required',
        url: 'invalidUrl',
        notOneOf: 'duplicate',
        networkError: 'networkError',
        invalidRss: 'invalidRss',
      }

      state.form.processState = 'filling'
      state.form.error = errorCodes[error.code]
        ?? errorCodes[error.type]
        ?? 'networkError'
    })
})

updateFeeds()