import { useEffect, useState } from 'react';

export const ROUTES = ['home', 'create', 'library', 'reciters', 'templates', 'projects', 'settings'] as const;
export type Route = (typeof ROUTES)[number];

function read(): Route {
  const h = window.location.hash.replace('#/', '');
  return (ROUTES as readonly string[]).includes(h) ? (h as Route) : 'home';
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
