export function handleSectionNavigation({
  event,
  item,
  location,
  navigate,
  navigateWithTransition,
  onBeforeNavigate,
}) {
  event.preventDefault();
  if (onBeforeNavigate) onBeforeNavigate();

  if (location.pathname === '/') {
    const targetEl = document.getElementById(item.sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const base = import.meta.env.BASE_URL || '/';
    const nextUrl = item.sectionId === 'top' ? base : `${base}#${item.sectionId}`;
    window.history.replaceState(null, '', nextUrl);
    return;
  }

  if (navigateWithTransition) {
    navigateWithTransition(item.to);
  } else {
    navigate(item.to);
  }
}
