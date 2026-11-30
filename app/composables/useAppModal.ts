/**
 * Reusable modal state through the app.
 * Provides a shared modal (for the profile / logout confirm demo) with focus
 * trap helpers handled by the AppModal component.
 */
export function useAppModal() {
  const modal = useState<{ open: boolean; title: string; message: string }>('app:modal', () => ({
    open: false,
    title: '',
    message: ''
  }))

  function openModal(opts: { title: string; message: string }) {
    modal.value = { ...opts, open: true }
  }

  function closeModal() {
    modal.value.open = false
  }

  return { modal, openModal, closeModal }
}