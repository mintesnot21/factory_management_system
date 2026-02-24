import React from 'react'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import WheatProductGrid from './WheatProductGrig'
const queryClient = new QueryClient()

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <WheatProductGrid />
    </QueryClientProvider>
  )
}

export default App
