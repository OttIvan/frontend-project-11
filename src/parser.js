const parseRss = (data) => {
  const parser = new DOMParser()
  const document = parser.parseFromString(data, 'application/xml')

  const parserError = document.querySelector('parsererror')
  const channel = document.querySelector('channel')

  if (parserError || !channel) {
    const invalidRssError = new Error('Invalid RSS')
    invalidRssError.code = 'invalidRss'
    throw invalidRssError
  }

  const title = channel.querySelector('title')?.textContent
  const description = channel.querySelector('description')?.textContent

  if (!title || !description) {
    const invalidRssError = new Error('Invalid RSS')
    invalidRssError.code = 'invalidRss'
    throw invalidRssError
  }

  const posts = [...channel.querySelectorAll('item')].map((item) => ({
    title: item.querySelector('title')?.textContent,
    link: item.querySelector('link')?.textContent,
    description: item.querySelector('description')?.textContent,
  }))

  return {
    title,
    description,
    posts,
  }
}

export default parseRss