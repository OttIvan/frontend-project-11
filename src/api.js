import axios from 'axios'

const fetchRss = (url) => {
  const allOriginsUrl = 'https://allorigins.hexlet.app/get'

  return axios.get(allOriginsUrl, {
    responseType: 'text',
    transformResponse: [(data) => data],
    params: {
      url,
      disableCache: true,
    },
  })
    .then((response) => {
      const data = typeof response.data === 'string'
        ? JSON.parse(response.data)
        : response.data

      return data.contents
    })
    .catch(() => {
      const networkError = new Error('Network error')
      networkError.code = 'networkError'
      throw networkError
    })
}

export default fetchRss