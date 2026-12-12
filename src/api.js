import axios from 'axios'

const fetchRss = (url) => {
  const allOriginsUrl = 'https://allorigins.hexlet.app/get'

  return axios.get(allOriginsUrl, {
    params: {
      url,
      disableCache: true,
    },
  })
    .then((response) => response.data.contents)
    .catch(() => {
      const networkError = new Error('Network error')
      networkError.code = 'networkError'
      throw networkError
    })
}

export default fetchRss