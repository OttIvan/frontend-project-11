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
}

export default fetchRss