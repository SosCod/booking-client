const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/rooms`;

export async function getAllRooms() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Error al obtener las habitaciones');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
}

export async function getRoomById(id: string | number) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener la habitación');
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching room ${id}:`, error);
    throw error;
  }
}
