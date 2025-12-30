async function fetchData() {
    console.log("Start fetching data");

    
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json(); 

    console.log("response.json");
    console.log("response: ", data);
}

fetchData();
