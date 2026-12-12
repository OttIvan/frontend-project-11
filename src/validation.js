import * as yup from 'yup'
import i18next from './i18n.js'

yup.setLocale({
  mixed: {
    required: () => i18next.t('errors.required'),
    notOneOf: () => i18next.t('errors.duplicate'),
  },
  string: {
    url: () => i18next.t('errors.invalidUrl'),
  },
})

const createUrlSchema = (feeds) => yup.string()
  .required()
  .url()
  .notOneOf(
    feeds.map((feed) => feed.url),
  )

export default createUrlSchema