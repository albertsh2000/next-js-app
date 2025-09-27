async function fetchFromAPI(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Failed to fetch from ${url}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
}

export async function getData(id = 1) {
  return fetchFromAPI(`https://jsonplaceholder.typicode.com/posts/${id}`);
}

export async function fetchPost() {
  return fetchFromAPI("https://jsonplaceholder.typicode.com/posts/1");
}

export async function fetchUser(id) {
  return fetchFromAPI(`https://jsonplaceholder.typicode.com/users/${id}`);
}

export async function createPost(data) {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  return fetchFromAPI("https://jsonplaceholder.typicode.com/posts", options);
}
