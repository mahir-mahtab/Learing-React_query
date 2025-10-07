import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Todos from './components/Todos'

function App() {
  const queryClient = new QueryClient()
  return (
   <QueryClientProvider client={queryClient}>
    hi
      <Todos />
    </QueryClientProvider>
  )
}

export default App
