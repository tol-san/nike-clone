import Home from "./pages/Home";
import MainNavigation from "./components/navigation/MainNavigation";
import MegaMenu from "./components/navigation/MegaMenu";
import Slide from "./components/Hero/Slide";
import Button from "./components/ui/Button";
import { Play } from "lucide-react";

function App() {
  return (
    <div className="bg-black w-screen h-screen">
      <Button>Shop
        <Play fill="black"  size={16} className="inline ml-1.5"/>
      </Button>
     
    </div>
  );
}

export default App;
