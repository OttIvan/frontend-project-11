import * as yup from 'yup'

const createUrlSchema = (feeds) => yup.string()
  .required('Не должно быть пустым')
  .url('Ссылка должна быть валидным URL')
  .notOneOf(
    feeds.map((feed) => feed.url),
    'RSS уже существует',
  )

export default createUrlSchema
