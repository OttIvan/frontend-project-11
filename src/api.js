const fetchRss = (url) => {
  const allOriginsUrl = new URL('https://allorigins.hexlet.app/get')

  allOriginsUrl.searchParams.set('url', url)
  allOriginsUrl.searchParams.set('disableCache', 'true')

  return fetch(allOriginsUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
      }

      return response.json()
    })
    .then((data) => {
      if (typeof data.contents !== 'string') {
        throw new Error('Response does not contain RSS contents')
      }

      return data.contents
    })
    .catch((error) => {
      console.error('RSS loading failed:', error)

      const networkError = new Error('Network error')
      networkError.code = 'networkError'
      networkError.cause = error

      throw networkError
    })
}

export default fetchRss