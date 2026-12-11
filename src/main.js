import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="min-h-screen bg-gray-100 px-4 py-12">
    <div class="mx-auto max-w-3xl">
      <header class="mb-10 text-center">
        <h1 class="mb-3 text-4xl font-bold text-gray-900">
          RSS Агрегатор
        </h1>
        <p class="text-lg text-gray-600">
          Читайте новости из любимых источников в одном месте
        </p>
      </header>

      <section class="rounded-xl bg-white p-6 shadow-md">
        <h2 class="mb-4 text-xl font-semibold text-gray-900">
          Добавить RSS-источник
        </h2>

        <form id="rss-form" class="flex flex-col gap-4 sm:flex-row">
          <input
            id="rss-url"
            type="url"
            placeholder="https://example.com/rss.xml"
            required
            class="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none"
          />

          <button
            type="submit"
            class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Добавить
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

  feedback.textContent = `Ссылка ${input.value} готова к обработке.`
  input.value = ''
})