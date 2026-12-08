const BASE_URL = "http://localhost:5067/api"

export const get = async (path) => {
    const token = localStorage.getItem("token")
     const response = await fetch(BASE_URL + path, {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  const data = await response.json();
  return data;
}

export const post = async (path, body) => {
    const token = localStorage.getItem("token")
    const response = await fetch(BASE_URL + path, {
        method: "POST",
        headers: {
            "Authorization": "Bearer" + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })
    const data = await response.json();
  return data;
}

export const put = async (path, body) => {
     const token = localStorage.getItem("token")
    const response = await fetch(BASE_URL + path, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer" + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })
    const data = await response.json();
  return data;
}

export const remove = async (path) => {
      const token = localStorage.getItem("token");

  const response = await fetch(BASE_URL + path, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  const data = await response.json();
  return data;
}