import { useEffect, useState } from "react";
import "./App.css";
import type Album from "./type";
import Pagination from "./Pagination";

function App() {
  const [albums, setAlbums] = useState<Album[]>([]);

  useEffect(() => {
    const getAlbums = async () => {
      await fetch("https://jsonplaceholder.typicode.com/albums/1/photos")
        .then((res) => res.json())
        .then((album) => console.log(album));
    };
    getAlbums();
  }, []);
  return (
    <>
      <Pagination></Pagination>
    </>
  );
}

export default App;
