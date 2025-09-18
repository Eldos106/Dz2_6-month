import { useEffect, useState } from "react";

function Cats() {
  const [cat, setCat] = useState(null);

  const fetchCat = () => {
    fetch("https://api.thecatapi.com/v1/images/search")
      .then(res => res.json())
      .then(data => setCat(data[0].url));
  };

  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div>
      <h2>Случайный котик</h2>
      {cat && <img src={cat} alt="cat" width="300" />}
      <br />
      <button onClick={fetchCat}>Загрузить нового</button>
    </div>
  );
}

export default Cats;
