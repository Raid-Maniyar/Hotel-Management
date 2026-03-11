export const fetchRooms = () => {
    return async (dispatch) => {
        try {
            const res = await fetch("http://localhost:5000/rooms");
            const data = await res.json();
            dispatch({
                type: "FETCH_ROOMS",
                payload: data
            });
        } catch (error) {
            console.error("Error fetching rooms:", error);
        }
    };
};