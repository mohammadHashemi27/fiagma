import { Header } from "./components/header/Hedaer";
import { Main } from "./components/main/main";

function App() {
  return (
    <>
      <div className="min-h-screen  dark:bg-slate-900">
        <Header />
        <Main />
      </div>
    </>
  );
}

export default App;
