import './App.css';
import Registration from './components/organisms/Registration/Registration';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Registration />
        </QueryClientProvider>
    )
}

export default App
