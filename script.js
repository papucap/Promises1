//1

const Promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("OK");
        reject("Error");
    }   , 2000);
});

Promise.then((message) => {
    console.log(message);
}).catch((error) => {
    console.error(error);
});

//2
const MyPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(3);
        reject("Failure");
    }   , 3000);
});

MyPromise.then((message) => {
    message *= 5;
}).then((message) => {
    message += 1;
    console.log(message);
}).catch((error) => {
    console.error(error);
});

//3

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
    });


//4