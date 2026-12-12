const fetchRss = (url) => {
  const allOriginsUrl = new URL('https://allorigins.hexlet.app/get')

  allOriginsUrl.searchParams.set('url', url)
  allOriginsUrl.searchParams.set('disableCache', 'true')

  return fetch(allOriginsUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Network error')
      }

      return response.json()
    })
    .then((data) => data.contents)
    .catch(() => {
      const networkError = new Error('Network error')
      networkError.code = 'networkError'
      throw networkError
    })
}

export default fetchRss