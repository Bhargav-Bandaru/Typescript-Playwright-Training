
///1. Promise Example  

function fetchData(): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully!");
        }, 1000);
    });
}

//2. Async Function Example

async function getData(): Promise<void> {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error("Error occurred:", error);
    }
}

// 3. Await Example with Multiple Promises


function fetchUser(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("User fetched successfully!");
        }, 1000);
    });
}



fetchData().then((result) => {
    console.log("Promise Example Output:", result);
}).catch((error) => {
    console.error("Promise Example Error:", error);
}); 

getData().then(() => {
    console.log("Async Function Example Output: Data fetched successfully!");
}).catch((error) => {
    console.error("Async Function Example Error:", error);
});

async function getUserData(): Promise<void> {
    try {
        const [data, user] = await Promise.all([fetchData(), fetchUser()]);
        console.log("Await Example Output:", data, user);
    } catch (error) {
        console.error("Await Example Error:", error);
    }
}

getUserData().then(() => {
    console.log("Await Example Output: Data fetched successfully! User fetched successfully!");
}).catch((error) => {
    console.error("Await Example Error:", error);
});


