interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'error') {
    return <p role="alert">Не удалось загрузить товары</p>
  }

  return <p role="status">Загрузка товаров…</p>
}