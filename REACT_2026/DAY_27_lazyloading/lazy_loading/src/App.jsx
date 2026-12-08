

import { ThemeProvider} from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import AppContent from "./components/AppContent"


const App = () => {

    return (

      <>
      
        <ThemeProvider>

            <CartProvider>

                <AppContent />

            </CartProvider>

        </ThemeProvider>

      
      </>
    );

};

export default App;
