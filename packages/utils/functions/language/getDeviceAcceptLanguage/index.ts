import { getLocales } from 'expo-localization'

import { isMobilePlatform } from '../../os'

/**
 * The device's preferred languages as an `Accept-Language` value, most preferred first, e.g.
 * `pt-BR, en-US;q=0.9`. Read on every call, so a change of the system (or per-app) language
 * applies to the next request.
 *
 * Native only: a browser already sends its own `Accept-Language`, and a server has no device, so
 * on the web it returns `undefined`, as it does when the device reports no language.
 */
export const getDeviceAcceptLanguage = (): string | undefined => {
  if (!isMobilePlatform()) return undefined

  const languageTags = getLocales()
    .map((locale) => locale.languageTag)
    .filter((tag, index, tags): tag is string => !!tag && tags.indexOf(tag) === index)

  if (languageTags.length === 0) return undefined

  return languageTags
    .map((tag, index) => {
      if (index === 0) return tag
      // q goes down by 0.1 per position and never reaches 0, which would mean "not acceptable".
      const quality = Math.max(10 - index, 1) / 10
      return `${tag};q=${quality}`
    })
    .join(', ')
}
