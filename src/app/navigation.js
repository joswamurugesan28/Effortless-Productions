export function handleAppNavigation({
  event,
  to,
  location,
  navigate,
  navigateWithTransition,
  onBeforeNavigate,
}) {
  event.preventDefault();
  if (onBeforeNavigate) onBeforeNavigate();

  if (to === location.pathname && !location.hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (navigateWithTransition) {
    navigateWithTransition(to);
  } else {
    navigate(to);
  }
}

export function isRouteActive(pathname, to) {
  if (to === '/') return pathname === '/';
  if (to === '/games') {
    return pathname === '/games' || pathname.startsWith('/games/');
  }
  return pathname === to;
}
