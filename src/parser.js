const parseRss = (data) => {
  const parser = new DOMParser()
  const document = parser.parseFromString(data, 'application/xml')

  const parserError = document.querySelector('parsererror')

  if (parserError) {
    throw new Error('RSS parsing error')
  }

  const channel = document.querySelector('channel')

  if (!channel) {
    throw new Error('RSS channel not found')
  }

  const title = channel.querySelector('title')?.textContent
  const description = channel.querySelector('description')?.textContent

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