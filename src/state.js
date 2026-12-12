import { proxy } from 'valtio/vanilla'

const state = proxy({
  feeds: [],
  posts: [],
  form: {
    processState: 'filling',
    error: null,
    success: null,
    valid: true,
  },
})

export default state