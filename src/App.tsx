// Project files
import Header from "./components/Header";
import Footer from "./components/Footer";
import stories from "./data/stories";
import Article from "./pages/Article";
import Home from "./pages/Home";

export default function App() {
  // Properties
  const path = window.location.pathname;
  const slug = path.startsWith("/article/") ? path.split("/")[2] : undefined;
  const story = stories.find((item) => item.slug === slug);

  return (
    <div className="site">
      <Header />
      {story ? <Article story={story} /> : <Home />}
      <Footer />
    </div>
  );
}
