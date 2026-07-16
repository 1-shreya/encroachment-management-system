import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [list, setList] = useState([]);

 
const API = "https://super-duper-zebra-5gqqqxrv464hv454-5205.app.github.dev/api/encroachment";
  const loadData = async () => {
    const res = await fetch(API);
    const data = await res.json();
      console.log("GET DATA:", data); 
    setList(data);
  };
console.log(API);
const submit = async () => {
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
  id: 0,
  name: name,
  aadharNo: aadhar,
  mobile: "",
  address: ""
})
    });

    console.log("Status:", res.status);

    alert("Saved!");

    await loadData();

  } catch (err) {
    console.error("REAL ERROR:", err);
    
  }
};
  const deleteItem = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

 
  return (
    <div>
      <h2>Encroachment Form</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Aadhar" onChange={(e) => setAadhar(e.target.value)} />

     <button type="button" onClick={submit}>Submit</button>

      <h3>Data List</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Aadhar</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.aadharNo}</td>
              <td>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;