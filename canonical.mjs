export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'www.trimahi.homes' ||
        (url.hostname === 'trimahi.homes' && url.protocol === 'http:')) {
      url.protocol = 'https:'
      url.host = 'trimahi.homes'
      url.port = ''
      return Response.redirect(url.href, 308)
    }
    return env.ASSETS.fetch(request)
  }
}
