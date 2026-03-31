import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [pets, setPets] = useState([]);       

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get("http://localhost:4000/pets");
        setPets(response.data);  
      } catch (error) {
        console.error("Error fetching pets:", error);
      }
    };
    fetchPets();
  }, []);  

  return (
    <div className="min-h-screen bg-amber-100 p-10">
      <h1>Pets: {pets.length}</h1>
      <div className="grid gap-4 mt-4">
        {pets.map((pet, index) => (  
          <div className="text-black font-semibold p-4 bg-white rounded shadow" key={pet.id || index}>
            <h2 className="text-xl">Name: {pet.name}</h2>
            <p>Species: {pet.species}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;