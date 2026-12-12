import state from './state.js'
import fetchRss from './api.js'
import parseRss from './parser.js'

const updateFeeds = () => {
  const promises = state.feeds.map((feed) => {
    return fetchRss(feed.url)
      .then(parseRss)
      .then((data) => {
        const newPosts = data.posts
          .filter((post) => {
            return !state.posts.some((existingPost) => (
              existingPost.feedId === feed.id
              && existingPost.link === post.link
            ))
          })
          .map((post) => ({
            id: crypto.randomUUID(),
            feedId: feed.id,
            title: post.title,
            link: post.link,
            description: post.description,
            seen: false,
          }))

        state.posts.push(...newPosts)
      })
      .catch(() => {})
  })

  return Promise.all(promises)
    .finally(() => {
      setTimeout(updateFeeds, 5000)
    })
}

export default updateFeeds