'use server';

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json',
  },
  cache: 'no-store',
};

export async function fetchJson(url) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/${url}`,
      options,
    );

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(
        data?.message ||
          data?.error ||
          `Request failed with status ${res.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
