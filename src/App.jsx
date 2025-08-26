import MatrixGrid from "./components/MatrixGrid";
import Hero from "./components/Hero";
import ProfileImage from "./components/ProfileImage";
import InfoPanels from "./components/InfoPanels";
import HireButton from "./components/HireButton";

export default function App() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      <MatrixGrid />
      <div className="relative z-10 flex flex-col items-center h-screen">
        <Hero />
        <ProfileImage />
        <InfoPanels />
        <HireButton />
      </div>
    </div>
  );
}
