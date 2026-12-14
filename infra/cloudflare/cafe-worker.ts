type Environment = {
  ASSETS: { fetch(request: Request): Promise<Response> };
};

export default {
  fetch(request: Request, env: Environment) {
    const url = new URL(request.url);
    if (url.pathname === '/' || url.pathname === '/cafe/' || url.pathname === '/cafe/index.html') {
      url.pathname = '/cafe';
      return Response.redirect(url, 308);
    }
    if (url.pathname === '/cafe/lemon-cider/' || url.pathname === '/cafe/lemon-cider/index.html') {
      url.pathname = '/cafe/lemon-cider';
      return Response.redirect(url, 308);
    }
    if (url.pathname === '/cafe/lemon-cider') {
      url.pathname = '/lemon-cider/index.html';
    } else if (url.pathname === '/cafe') {
      url.pathname = '/index.html';
    } else if (url.pathname.startsWith('/cafe/')) {
      url.pathname = url.pathname.slice('/cafe'.length);
    } else {
      return new Response('Not found', { status: 404 });
    }
    return env.ASSETS.fetch(new Request(url, request));
  },
};
